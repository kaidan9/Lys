$ErrorActionPreference = "Stop"

$installFolder = $PSScriptRoot
$parent = [System.IO.Directory]::GetParent($installFolder)
if ($null -eq $parent) {
    throw "Unable to locate the LYS folder."
}
$siteRoot = $parent.FullName
$indexPath = Join-Path $siteRoot "index.html"
$sourceCss = Join-Path $installFolder "payload\lys-v215-nav-glow-clearance.css"
$targetCss = Join-Path $siteRoot "lys-v215-nav-glow-clearance.css"

if (-not (Test-Path -LiteralPath $indexPath -PathType Leaf)) {
    throw "index.html was not found. Extract INSTALLATION_V215 next to index.html."
}
if (-not (Test-Path -LiteralPath $sourceCss -PathType Leaf)) {
    throw "The V215 stylesheet is missing from the payload folder."
}

$sourceFull = [System.IO.Path]::GetFullPath($sourceCss)
$targetFull = [System.IO.Path]::GetFullPath($targetCss)
if (-not [string]::Equals($sourceFull, $targetFull, [System.StringComparison]::OrdinalIgnoreCase)) {
    [System.IO.File]::Copy($sourceFull, $targetFull, $true)
}

$html = [System.IO.File]::ReadAllText($indexPath, [System.Text.Encoding]::UTF8)
$v214Matches = [System.Text.RegularExpressions.Regex]::Matches(
    $html,
    '(?is)<link\b[^>]*lys-v214-navigation\.css[^>]*>'
)
if ($v214Matches.Count -ne 1) {
    throw "The V214 navigation stylesheet reference was not found exactly once. Install V214 first."
}

$backupStamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backupPath = Join-Path $siteRoot ("index.html.avant-v215-" + $backupStamp + ".bak")
[System.IO.File]::Copy($indexPath, $backupPath, $false)

$html = [System.Text.RegularExpressions.Regex]::Replace(
    $html,
    '(?is)<link\b[^>]*lys-v215-nav-glow-clearance\.css[^>]*>',
    ""
)
$v214Match = [System.Text.RegularExpressions.Regex]::Match(
    $html,
    '(?is)<link\b[^>]*lys-v214-navigation\.css[^>]*>'
)
if (-not $v214Match.Success) {
    throw "The V214 stylesheet reference could not be located after cleanup."
}
$v215Link = '<link rel="stylesheet" href="lys-v215-nav-glow-clearance.css?v=215">'
$insertAt = $v214Match.Index + $v214Match.Length
$html = $html.Insert($insertAt, [Environment]::NewLine + $v215Link)
[System.IO.File]::WriteAllText($indexPath, $html, [System.Text.UTF8Encoding]::new($false))

$referenceCount = [System.Text.RegularExpressions.Regex]::Matches(
    $html,
    '(?is)<link\b[^>]*lys-v215-nav-glow-clearance\.css[^>]*>'
).Count
if ($referenceCount -ne 1 -or -not (Test-Path -LiteralPath $targetCss -PathType Leaf)) {
    throw "V215 final verification failed. Check index.html and lys-v215-nav-glow-clearance.css."
}

Write-Host ""
Write-Host "LYS V215 installed successfully." -ForegroundColor Green
Write-Host "- Only the clipping layer above the navigation glow was removed on wide desktop screens."
Write-Host "- The V214 buttons, colors, active state, spacing and animated border are unchanged."
Write-Host "- Tablet and mobile horizontal navigation behavior is unchanged."
Write-Host ("- Backup created: " + $backupPath)
Write-Host ""
Write-Host "Publish index.html and lys-v215-nav-glow-clearance.css with GitHub Desktop."
Write-Host "Then reload the site with Ctrl + F5."
