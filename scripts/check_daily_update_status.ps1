$TaskName = "SOTA Daily Update Agent"
try {
    Get-ScheduledTask -TaskName $TaskName | Format-List TaskName, State, Description
    Write-Host ""
    Get-ScheduledTaskInfo -TaskName $TaskName | Format-List LastRunTime, LastTaskResult, NextRunTime, NumberOfMissedRuns
} catch {
    Write-Host "Scheduled task not found: $TaskName"
}
