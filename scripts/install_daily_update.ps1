$ErrorActionPreference = "Stop"
$PackageRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$PipelineScript = Join-Path $PSScriptRoot "run_daily_update_pipeline.ps1"
$TaskName = "SOTA Daily Update Agent"
$At = [datetime]::ParseExact("06:00", "HH:mm", $null)

if (-not (Test-Path $PipelineScript)) {
    throw "run_daily_update_pipeline.ps1 was not found: $PipelineScript"
}

try {
    $tz = (Get-TimeZone).Id
} catch {
    $tz = "Unknown"
}

$Action = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$PipelineScript`""
$Trigger = New-ScheduledTaskTrigger -Daily -At $At
$Settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -MultipleInstances IgnoreNew -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -RunOnlyIfNetworkAvailable
$Description = "Runs the local SOTA benchmark data collection AI Agent every day at 06:00 KST. If the PC is off at 06:00, it starts when available."

Register-ScheduledTask -TaskName $TaskName -Action $Action -Trigger $Trigger -Settings $Settings -Description $Description -Force | Out-Null

Write-Host "Installed: $TaskName"
Write-Host "Update basis time: 06:00 KST / scheduled as PC local time 06:00"
Write-Host "Current Windows timezone: $tz"
Write-Host "Pipeline script: $PipelineScript"
Write-Host "Package root: $PackageRoot"
Write-Host ""
Write-Host "You can test it immediately by running UPDATE_NOW_AI_AGENT.bat."
Write-Host "You can check registration with CHECK_DAILY_UPDATE_STATUS.bat."
