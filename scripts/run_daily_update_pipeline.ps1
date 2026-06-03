$ErrorActionPreference = "Stop"
$PackageRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$AgentScript = Join-Path $PackageRoot "agent\sota_score_agent.py"
$ConfigPath = Join-Path $PackageRoot "agent\agent_config.json"
$LogPath = Join-Path $PackageRoot "agent\logs\daily_pipeline.log"
$PythonCommand = "python"

function Write-PipelineLog($Message) {
    $stamp = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss KST")
    $line = "[$stamp] $Message"
    Write-Host $line
    Add-Content -Path $LogPath -Value $line -Encoding UTF8
}

New-Item -ItemType Directory -Force -Path (Split-Path -Parent $LogPath) | Out-Null
Write-PipelineLog "==== Daily SOTA AI Agent pipeline started ===="
Write-PipelineLog "PackageRoot=$PackageRoot"
Write-PipelineLog "Update basis time=06:00 KST"

if (-not (Test-Path $AgentScript)) {
    throw "Agent script not found: $AgentScript"
}

try {
    $pyver = & $PythonCommand --version 2>&1
    Write-PipelineLog "Python=$pyver"
} catch {
    throw "Python was not found. Install Python and check 'Add python.exe to PATH'."
}

& $PythonCommand $AgentScript run --apply --root $PackageRoot --config $ConfigPath
if ($LASTEXITCODE -ne 0) {
    throw "AI Agent failed with exit code $LASTEXITCODE"
}

Write-PipelineLog "==== Daily SOTA AI Agent pipeline finished ===="
