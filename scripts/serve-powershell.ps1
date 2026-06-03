param(
    [int]$Port = 8080,
    [string]$Root = ""
)

$ErrorActionPreference = "Stop"
if ([string]::IsNullOrWhiteSpace($Root)) {
    $PackageRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
    $Root = Join-Path $PackageRoot "site"
}
$Root = [System.IO.Path]::GetFullPath($Root)

$Listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Parse("127.0.0.1"), $Port)
$Listener.Start()
Write-Host "Serving SOTA local dashboard at http://localhost:$Port"
Write-Host "Document root: $Root"
Write-Host "Keep this window open while using the site. Press Ctrl+C to stop."

function Get-MimeType($Path) {
    $ext = [System.IO.Path]::GetExtension($Path).ToLowerInvariant()
    switch ($ext) {
        ".html" { "text/html; charset=utf-8" }
        ".htm"  { "text/html; charset=utf-8" }
        ".css"  { "text/css; charset=utf-8" }
        ".js"   { "application/javascript; charset=utf-8" }
        ".json" { "application/json; charset=utf-8" }
        ".svg"  { "image/svg+xml" }
        ".png"  { "image/png" }
        ".jpg"  { "image/jpeg" }
        ".jpeg" { "image/jpeg" }
        ".ico"  { "image/x-icon" }
        default  { "application/octet-stream" }
    }
}

try {
    while ($true) {
        $client = $Listener.AcceptTcpClient()
        try {
            $stream = $client.GetStream()
            $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
            $requestLine = $reader.ReadLine()
            if ([string]::IsNullOrWhiteSpace($requestLine)) { $client.Close(); continue }

            while (($line = $reader.ReadLine()) -ne $null -and $line -ne "") { }

            $parts = $requestLine.Split(' ')
            $method = $parts[0]
            $rawPath = $parts[1]
            if ($method -ne "GET" -and $method -ne "HEAD") {
                $body = [System.Text.Encoding]::UTF8.GetBytes("Method Not Allowed")
                $header = "HTTP/1.1 405 Method Not Allowed`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
                $stream.Write([System.Text.Encoding]::ASCII.GetBytes($header),0,$header.Length)
                if ($method -ne "HEAD") { $stream.Write($body,0,$body.Length) }
                $client.Close(); continue
            }

            $pathOnly = $rawPath.Split('?')[0]
            $pathOnly = [System.Uri]::UnescapeDataString($pathOnly)
            if ($pathOnly -eq "/") { $pathOnly = "/index.html" }
            $relative = $pathOnly.TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar)
            $file = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($Root, $relative))
            $rootFull = [System.IO.Path]::GetFullPath($Root)

            if (-not $file.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase)) {
                $body = [System.Text.Encoding]::UTF8.GetBytes("Forbidden")
                $header = "HTTP/1.1 403 Forbidden`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
                $stream.Write([System.Text.Encoding]::ASCII.GetBytes($header),0,$header.Length)
                if ($method -ne "HEAD") { $stream.Write($body,0,$body.Length) }
                $client.Close(); continue
            }

            if (-not [System.IO.File]::Exists($file)) {
                $body = [System.Text.Encoding]::UTF8.GetBytes("Not Found")
                $header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
                $bytes = [System.Text.Encoding]::ASCII.GetBytes($header)
                $stream.Write($bytes,0,$bytes.Length)
                if ($method -ne "HEAD") { $stream.Write($body,0,$body.Length) }
                $client.Close(); continue
            }

            $body = [System.IO.File]::ReadAllBytes($file)
            $mime = Get-MimeType $file
            $header = "HTTP/1.1 200 OK`r`nContent-Type: $mime`r`nContent-Length: $($body.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
            $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
            $stream.Write($headerBytes,0,$headerBytes.Length)
            if ($method -ne "HEAD") { $stream.Write($body,0,$body.Length) }
        }
        catch {
            Write-Host "Request error: $($_.Exception.Message)"
        }
        finally {
            if ($client) { $client.Close() }
        }
    }
}
finally {
    $Listener.Stop()
}
