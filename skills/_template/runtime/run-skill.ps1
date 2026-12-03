<#
.SYNOPSIS
  Portable runtime detector & fallback runner for skill scripts (Windows).
.EXAMPLE
  .\run-skill.ps1 -Script tool -InputArgs ...
  .\run-skill.ps1 -Script tool hello world
  .\run-skill.ps1 -CheckOnly
#>
param(
  [string]$Script = "main",
  [switch]$CheckOnly,
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$ScriptArgs
)

$ErrorActionPreference = "Stop"
$ScriptsDir = Split-Path -Parent $MyInvocation.MyCommand.Path
if ($ScriptArgs -and $ScriptArgs[0] -eq "--") {
  $ScriptArgs = if ($ScriptArgs.Count -gt 1) { $ScriptArgs[1..($ScriptArgs.Count - 1)] } else { @() }
}

function Test-Cmd($Name) {
  $cmd = Get-Command $Name -ErrorAction SilentlyContinue
  if ($null -eq $cmd) { return $null }
  return $cmd.Source
}

function Get-PythonCmd {
  foreach ($candidate in @("python3", "python", "py")) {
    $path = Test-Cmd $candidate
    if ($path) {
      # Skip Windows Store alias stub if it fails --version
      try {
        $null = & $candidate --version 2>&1
        if ($LASTEXITCODE -eq 0) { return $candidate }
      } catch {}
    }
  }
  return $null
}

$runtimes = [ordered]@{
  python = Get-PythonCmd
  node   = Test-Cmd "node"
  java   = Test-Cmd "java"
  pwsh   = if (Test-Cmd "pwsh") { "pwsh" } else { Test-Cmd "powershell" }
  bash   = Test-Cmd "bash"
}

if ($CheckOnly) {
  Write-Output "Detected runtimes:"
  foreach ($k in $runtimes.Keys) {
    $status = if ($runtimes[$k]) { $runtimes[$k] } else { "NOT FOUND" }
    Write-Output ("  {0,-8}: {1}" -f $k, $status)
  }
  exit 0
}

# Candidate priority order: Python -> Node -> Java -> PowerShell -> Bash
$candidates = @(
  @{ Runtime = "python"; File = "$Script.py";  Exec = { param($f, $a) & $runtimes.python $f @a } },
  @{ Runtime = "node";   File = "$Script.mjs"; Exec = { param($f, $a) & $runtimes.node $f @a } },
  @{ Runtime = "node";   File = "$Script.js";  Exec = { param($f, $a) & $runtimes.node $f @a } },
  @{ Runtime = "java";   File = "$Script.java";Exec = { param($f, $a) & $runtimes.java $f @a } },
  @{ Runtime = "java";   File = "$Script.jar"; Exec = { param($f, $a) & $runtimes.java -jar $f @a } },
  @{ Runtime = "pwsh";   File = "$Script.ps1"; Exec = { param($f, $a) & $runtimes.pwsh -ExecutionPolicy Bypass -File $f @a } },
  @{ Runtime = "bash";   File = "$Script.sh";  Exec = { param($f, $a) & $runtimes.bash $f @a } }
)

foreach ($c in $candidates) {
  $fullPath = Join-Path $ScriptsDir $c.File
  if ((Test-Path $fullPath) -and ($null -ne $runtimes[$c.Runtime])) {
    Write-Host "[runtime] Using $($c.Runtime) -> $($c.File)"
    & $c.Exec $fullPath $ScriptArgs
    exit $LASTEXITCODE
  }
}

Write-Error @"
No compatible runtime/script pair found for '$Script' in $ScriptsDir.
Available runtimes on this machine:
$(($runtimes.GetEnumerator() | ForEach-Object { "  - $($_.Key): $(if ($_.Value) { $_.Value } else { 'missing' })" }) -join "`n")
Scripts present in skill:
$( (Get-ChildItem -Path $ScriptsDir -File | Where-Object { $_.Name -notlike 'run-skill.*' } | ForEach-Object { "  - $($_.Name)" }) -join "`n" )
Install a required runtime or adapt the script to one of the available runtimes above.
"@
exit 1
