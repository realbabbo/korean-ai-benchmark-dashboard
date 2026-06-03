$ErrorActionPreference = "Stop"
$TaskName = "SOTA Daily Update Agent"
$task = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
if ($task) {
    Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false
    Write-Host "Removed: $TaskName"
} else {
    Write-Host "No registered task found: $TaskName"
}
