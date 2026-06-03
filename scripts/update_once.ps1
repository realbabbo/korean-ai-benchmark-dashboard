param(
    [switch]$Manual
)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"

$PackageRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$SiteDir = Join-Path $PackageRoot "site"
$AgentDir = Join-Path $PackageRoot "agent"
$LogDir = Join-Path $AgentDir "logs"
$ReportDir = Join-Path $AgentDir "reports"
$BackupRoot = Join-Path $AgentDir "backups"
$DownloadRoot = Join-Path $PackageRoot "_downloads"
$UpstreamRoot = Join-Path $PackageRoot "_upstream"
$UpstreamDir = Join-Path $UpstreamRoot "SOTA-gh-pages"

New-Item -ItemType Directory -Force -Path $SiteDir, $AgentDir, $LogDir, $ReportDir, $BackupRoot, $DownloadRoot, $UpstreamRoot | Out-Null

$KstZone = [System.TimeZoneInfo]::FindSystemTimeZoneById("Korea Standard Time")
$StartedUtc = [System.DateTime]::UtcNow
$StartedKst = [System.TimeZoneInfo]::ConvertTimeFromUtc($StartedUtc, $KstZone)
$DateStamp = $StartedKst.ToString("yyyy-MM-dd")
$TimeStamp = $StartedKst.ToString("yyyyMMdd-HHmmss")
$LogFile = Join-Path $LogDir ("update-" + $DateStamp + ".log")

function Write-Log {
    param([string]$Message)
    $nowKst = [System.TimeZoneInfo]::ConvertTimeFromUtc([System.DateTime]::UtcNow, $KstZone)
    $line = "[{0}] {1}" -f $nowKst.ToString("yyyy-MM-dd HH:mm:ss KST"), $Message
    $line | Tee-Object -FilePath $LogFile -Append
}

function HtmlEncode {
    param([string]$Text)
    return [System.Net.WebUtility]::HtmlEncode($Text)
}

function Invoke-RobocopyMirror {
    param(
        [string]$Source,
        [string]$Destination,
        [string[]]$ExcludeDirs = @(),
        [string[]]$ExcludeFiles = @()
    )
    New-Item -ItemType Directory -Force -Path $Destination | Out-Null
    $args = @($Source, $Destination, "/MIR", "/R:2", "/W:2", "/NFL", "/NDL", "/NJH", "/NJS", "/NC", "/NS", "/NP")
    if ($ExcludeDirs.Count -gt 0) { $args += "/XD"; $args += $ExcludeDirs }
    if ($ExcludeFiles.Count -gt 0) { $args += "/XF"; $args += $ExcludeFiles }
    & robocopy @args | Out-Null
    $code = $LASTEXITCODE
    if ($code -gt 7) {
        throw "robocopy failed with exit code $code. Source=$Source Destination=$Destination"
    }
}

function Test-SiteSource {
    param([string]$Source)
    if (-not (Test-Path (Join-Path $Source "index.html"))) {
        throw "Upstream package is invalid: index.html was not found in $Source"
    }
    return $true
}

function Write-StatusAndReport {
    param(
        [string]$Status,
        [string]$Message,
        [string]$SourceMode,
        [string]$Commit,
        [bool]$SiteUpdated,
        [string]$ReportExtra = ""
    )
    $FinishedUtc = [System.DateTime]::UtcNow
    $FinishedKst = [System.TimeZoneInfo]::ConvertTimeFromUtc($FinishedUtc, $KstZone)
    $statusObject = [ordered]@{
        status = $Status
        message = $Message
        update_reference_time_kst = "06:00"
        timezone = "Korea Standard Time"
        started_kst = $StartedKst.ToString("yyyy-MM-dd HH:mm:ss KST")
        finished_kst = $FinishedKst.ToString("yyyy-MM-dd HH:mm:ss KST")
        manual_run = [bool]$Manual
        mode = "public_source_update"
        upstream_repository = "https://github.com/hollobit/SOTA"
        upstream_branch = "gh-pages"
        source_mode = $SourceMode
        upstream_commit = $Commit
        site_updated = $SiteUpdated
        log_file = $LogFile
    }
    $statusJson = $statusObject | ConvertTo-Json -Depth 6
    $statusPath = Join-Path $SiteDir "local-update-status.json"
    $statusJson | Out-File -FilePath $statusPath -Encoding utf8
    New-Item -ItemType Directory -Force -Path (Join-Path $SiteDir "data") | Out-Null
    $statusJson | Out-File -FilePath (Join-Path $SiteDir "data\local-update-status.json") -Encoding utf8

    $safeStatus = HtmlEncode $Status
    $safeMessage = HtmlEncode $Message
    $safeMode = HtmlEncode $SourceMode
    $safeCommit = HtmlEncode $Commit
    $safeLog = HtmlEncode $LogFile
    $safeExtra = HtmlEncode $ReportExtra
    $html = @"
<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>SOTA Daily Update Report</title>
  <style>
    body{font-family:Arial,'Malgun Gothic',sans-serif;background:#f8fafc;color:#111827;margin:0;padding:32px;line-height:1.65}
    .card{max-width:960px;margin:0 auto;background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:28px;box-shadow:0 10px 30px rgba(15,23,42,.08)}
    h1{margin:0 0 8px;font-size:28px}.meta{color:#64748b}.ok{color:#047857}.fail{color:#b91c1c}code{background:#f1f5f9;padding:2px 6px;border-radius:6px}table{border-collapse:collapse;width:100%;margin-top:18px}th,td{border:1px solid #e5e7eb;padding:10px;text-align:left}th{background:#f8fafc}.note{margin-top:20px;padding:14px;background:#f8fafc;border-radius:12px;color:#475569;white-space:pre-wrap}
  </style>
</head>
<body>
  <main class="card">
    <h1>SOTA Daily Update Report</h1>
    <p class="meta">Update reference time: <strong>06:00 KST</strong></p>
    <table>
      <tr><th>Status</th><td><strong>$safeStatus</strong></td></tr>
      <tr><th>Message</th><td>$safeMessage</td></tr>
      <tr><th>Started</th><td>$($StartedKst.ToString("yyyy-MM-dd HH:mm:ss KST"))</td></tr>
      <tr><th>Finished</th><td>$($FinishedKst.ToString("yyyy-MM-dd HH:mm:ss KST"))</td></tr>
      <tr><th>Source mode</th><td>$safeMode</td></tr>
      <tr><th>Upstream repository</th><td>https://github.com/hollobit/SOTA</td></tr>
      <tr><th>Upstream branch</th><td>gh-pages</td></tr>
      <tr><th>Upstream commit</th><td><code>$safeCommit</code></td></tr>
      <tr><th>Site updated</th><td>$SiteUpdated</td></tr>
      <tr><th>Log file</th><td><code>$safeLog</code></td></tr>
    </table>
    <div class="note">$safeExtra</div>
  </main>
</body>
</html>
"@
    $reportPath = Join-Path $ReportDir ("daily_update_" + $StartedKst.ToString("yyyy-MM-dd_HHmmss") + ".html")
    $html | Out-File -FilePath $reportPath -Encoding utf8
    Copy-Item -Path $reportPath -Destination (Join-Path $ReportDir "daily_update_latest.html") -Force
    Copy-Item -Path $reportPath -Destination (Join-Path $SiteDir "daily_update_latest.html") -Force
    Write-Log "Report written: $reportPath"
}

Write-Log "=== SOTA update started. Reference time: 06:00 KST. Manual=$Manual ==="

$SourceMode = "unknown"
$Commit = ""
$SiteUpdated = $false
$ReportExtra = ""

try {
    $git = Get-Command git -ErrorAction SilentlyContinue
    if ($git) {
        $SourceMode = "git"
        if (Test-Path (Join-Path $UpstreamDir ".git")) {
            Write-Log "Existing upstream repository found. Fetching gh-pages."
            $BeforeCommit = (& git -C $UpstreamDir rev-parse HEAD).Trim()
            & git -C $UpstreamDir fetch origin gh-pages --prune | Out-Null
            $RemoteCommit = (& git -C $UpstreamDir rev-parse origin/gh-pages).Trim()
            if ($BeforeCommit -ne $RemoteCommit) {
                Write-Log "New upstream commit detected: $RemoteCommit"
                & git -C $UpstreamDir pull --ff-only origin gh-pages | Out-Null
                $SiteUpdated = $true
            }
            else {
                Write-Log "No new upstream commit. Current commit: $BeforeCommit"
            }
            $Commit = (& git -C $UpstreamDir rev-parse --short HEAD).Trim()
        }
        else {
            Write-Log "Cloning upstream gh-pages branch."
            Remove-Item -Recurse -Force -ErrorAction SilentlyContinue $UpstreamDir
            & git clone --depth 1 --branch gh-pages --single-branch https://github.com/hollobit/SOTA.git $UpstreamDir | Out-Null
            $Commit = (& git -C $UpstreamDir rev-parse --short HEAD).Trim()
            $SiteUpdated = $true
        }
        Test-SiteSource -Source $UpstreamDir | Out-Null
        $SourceForCopy = $UpstreamDir
    }
    else {
        $SourceMode = "github_zip"
        Write-Log "Git was not found. Downloading gh-pages ZIP archive."
        $ZipPath = Join-Path $DownloadRoot ("SOTA-gh-pages-" + $TimeStamp + ".zip")
        $ExpandDir = Join-Path $DownloadRoot ("expand-" + $TimeStamp)
        Invoke-WebRequest -Uri "https://github.com/hollobit/SOTA/archive/refs/heads/gh-pages.zip" -OutFile $ZipPath
        Expand-Archive -Path $ZipPath -DestinationPath $ExpandDir -Force
        $Candidate = Get-ChildItem -Path $ExpandDir -Directory | Where-Object { $_.Name -like "SOTA-*" } | Select-Object -First 1
        if (-not $Candidate) { throw "Downloaded ZIP archive did not contain a SOTA source directory." }
        Test-SiteSource -Source $Candidate.FullName | Out-Null
        Remove-Item -Recurse -Force -ErrorAction SilentlyContinue $UpstreamDir
        New-Item -ItemType Directory -Force -Path $UpstreamRoot | Out-Null
        Move-Item -Path $Candidate.FullName -Destination $UpstreamDir
        $Commit = "zip-download-" + $TimeStamp
        $SiteUpdated = $true
        $SourceForCopy = $UpstreamDir
    }

    if ($SiteUpdated -or -not (Test-Path (Join-Path $SiteDir "index.html"))) {
        if (Test-Path (Join-Path $SiteDir "index.html")) {
            $BackupDir = Join-Path $BackupRoot ("site-before-update-" + $TimeStamp)
            Write-Log "Creating backup: $BackupDir"
            Invoke-RobocopyMirror -Source $SiteDir -Destination $BackupDir -ExcludeDirs @() -ExcludeFiles @()
        }
        Write-Log "Applying upstream public site to local site folder."
        Invoke-RobocopyMirror -Source $SourceForCopy -Destination $SiteDir -ExcludeDirs @(".git", ".github", ".vscode", "node_modules") -ExcludeFiles @(".gitignore")
        $ReportExtra = "The local dashboard files were updated from the public gh-pages source. Refresh the browser to see the current version."
    }
    else {
        $ReportExtra = "No upstream file change was detected. The local dashboard was left as-is."
    }

    Write-StatusAndReport -Status "success" -Message "SOTA daily update completed." -SourceMode $SourceMode -Commit $Commit -SiteUpdated $SiteUpdated -ReportExtra $ReportExtra
    Write-Log "=== SOTA update completed successfully. ==="
    exit 0
}
catch {
    $err = $_.Exception.Message
    Write-Log "ERROR: $err"
    try {
        Write-StatusAndReport -Status "failed" -Message $err -SourceMode $SourceMode -Commit $Commit -SiteUpdated $false -ReportExtra "The existing local site was preserved. Check the log file for details."
    }
    catch {
        Write-Log "Could not write failure report: $($_.Exception.Message)"
    }
    Write-Log "=== SOTA update failed. ==="
    exit 1
}
