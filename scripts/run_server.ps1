param(
    [int]$Port = 8080
)

$ErrorActionPreference = "Stop"
$PackageRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$SiteRoot = Join-Path $PackageRoot "site"

if (-not (Test-Path (Join-Path $SiteRoot "index.html"))) {
    Write-Host "ERROR: site\index.html was not found."
    Write-Host "Package root: $PackageRoot"
    exit 1
}

Write-Host "SOTA local dashboard"
Write-Host "URL: http://localhost:$Port"
Write-Host "Site root: $SiteRoot"
Write-Host ""

$python = Get-Command python -ErrorAction SilentlyContinue
$py = Get-Command py -ErrorAction SilentlyContinue

if ($python) {
    Push-Location $SiteRoot
    try {
        python -m http.server $Port --bind 127.0.0.1
    }
    finally {
        Pop-Location
    }
}
elseif ($py) {
    Push-Location $SiteRoot
    try {
        py -3 -m http.server $Port --bind 127.0.0.1
    }
    finally {
        Pop-Location
    }
}
else {
    & (Join-Path $PSScriptRoot "serve-powershell.ps1") -Port $Port -Root $SiteRoot
}
