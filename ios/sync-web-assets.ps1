<#
.SYNOPSIS
    Syncs web assets from ../src into ios/OhioPlumbingExam/www for Xcode bundling.
#>
[CmdletBinding()]
param()

$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoRoot = Split-Path -Parent $ScriptDir
$SrcDir = Join-Path $RepoRoot "src"
$DestDir = Join-Path $ScriptDir "OhioPlumbingExam\www"

if (-not (Test-Path -LiteralPath (Join-Path $SrcDir "index.html"))) {
    throw "Source web directory not found or missing index.html: $SrcDir"
}

if (Test-Path -LiteralPath $DestDir) {
    Remove-Item -LiteralPath $DestDir -Recurse -Force
}
New-Item -ItemType Directory -Force -Path $DestDir | Out-Null

$SrcPrefixLen = $SrcDir.TrimEnd('\', '/').Length + 1
$Files = Get-ChildItem -LiteralPath $SrcDir -Recurse -File | Where-Object {
    $_.Name -notlike "*.map" -and
    $_.Name -ne ".DS_Store" -and
    $_.Name -ne "Thumbs.db"
}

$TotalBytes = 0L
foreach ($File in $Files) {
    $RelPath = $File.FullName.Substring($SrcPrefixLen)
    $TargetPath = Join-Path $DestDir $RelPath
    $TargetParent = Split-Path -Parent $TargetPath
    if (-not (Test-Path -LiteralPath $TargetParent)) {
        New-Item -ItemType Directory -Force -Path $TargetParent | Out-Null
    }
    Copy-Item -LiteralPath $File.FullName -Destination $TargetPath -Force
    $TotalBytes += $File.Length
}

$SizeMB = [Math]::Round($TotalBytes / 1MB, 2)
Write-Host ("Synced {0} files ({1} MB) from {2} to {3}" -f $Files.Count, $SizeMB, $SrcDir, $DestDir)
