$ErrorActionPreference = 'Stop'
$installDir = [System.IO.Path]::GetFullPath($PSScriptRoot)
$siteRoot = [System.IO.Path]::GetFullPath((Join-Path $installDir '..'))
$payload = Join-Path $installDir 'payload'
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss-fff'

$indexPath = Join-Path $siteRoot 'index.html'
if (-not (Test-Path -LiteralPath $indexPath -PathType Leaf)) {
    throw 'index.html was not found in the LYS site root.'
}

$required = @(
    'lys-v208-corrections.js',
    'lys-v211-event-audio.js',
    'assets\audio\revolution-francaise-ambiance.mp3'
)
foreach ($relative in $required) {
    $requiredPath = Join-Path $payload $relative
    if (-not (Test-Path -LiteralPath $requiredPath -PathType Leaf)) {
        throw "Required payload file is missing: payload\$relative"
    }
}

function Copy-FileIfDifferent {
    param(
        [Parameter(Mandatory = $true)][string]$Source,
        [Parameter(Mandatory = $true)][string]$Destination
    )
    if (-not (Test-Path -LiteralPath $Source -PathType Leaf)) {
        throw "Source file is missing: $Source"
    }
    $sourceFull = [System.IO.Path]::GetFullPath((Resolve-Path -LiteralPath $Source).ProviderPath)
    $destinationFull = [System.IO.Path]::GetFullPath($Destination)
    if ([string]::Equals($sourceFull, $destinationFull, [System.StringComparison]::OrdinalIgnoreCase)) {
        Write-Host "Copy skipped; file is already at destination: $destinationFull" -ForegroundColor Yellow
        return
    }
    $destinationDirectory = [System.IO.Path]::GetDirectoryName($destinationFull)
    if (-not (Test-Path -LiteralPath $destinationDirectory -PathType Container)) {
        New-Item -ItemType Directory -Path $destinationDirectory -Force | Out-Null
    }
    Copy-Item -LiteralPath $sourceFull -Destination $destinationFull -Force
}

function Backup-IfPresent {
    param([Parameter(Mandatory = $true)][string]$Path)
    if (Test-Path -LiteralPath $Path -PathType Leaf) {
        $backupPath = "$Path.avant-v213-$stamp.bak"
        Copy-FileIfDifferent -Source $Path -Destination $backupPath
        Write-Host "Backup created: $backupPath" -ForegroundColor DarkGray
    }
}

$html = [System.IO.File]::ReadAllText($indexPath, [System.Text.Encoding]::UTF8)
if ($html -notmatch '(?is)</head>' -or $html -notmatch '(?is)</body>') {
    throw 'Required HTML closing tag is missing from index.html.'
}

$cssPattern = '(?i)(lys-v208-corrections\.js)(?:\?v=\d+)?'
$audioPattern = '(?i)(lys-v211-event-audio\.js)(?:\?v=\d+)?'
$cssCount = [System.Text.RegularExpressions.Regex]::Matches($html, $cssPattern).Count
$audioCount = [System.Text.RegularExpressions.Regex]::Matches($html, $audioPattern).Count
if ($cssCount -lt 1 -or $audioCount -lt 1) {
    throw "V212 references were not found. css=$cssCount audio=$audioCount. Install V212 first."
}
$html = [System.Text.RegularExpressions.Regex]::Replace($html, $cssPattern, '$1?v=213')
$html = [System.Text.RegularExpressions.Regex]::Replace($html, $audioPattern, '$1?v=213')

Backup-IfPresent -Path $indexPath
Backup-IfPresent -Path (Join-Path $siteRoot 'lys-v208-corrections.js')
Backup-IfPresent -Path (Join-Path $siteRoot 'lys-v211-event-audio.js')
Backup-IfPresent -Path (Join-Path $siteRoot 'assets\audio\revolution-francaise-ambiance.mp3')

Copy-FileIfDifferent -Source (Join-Path $payload 'lys-v208-corrections.js') -Destination (Join-Path $siteRoot 'lys-v208-corrections.js')
Copy-FileIfDifferent -Source (Join-Path $payload 'lys-v211-event-audio.js') -Destination (Join-Path $siteRoot 'lys-v211-event-audio.js')
Copy-FileIfDifferent -Source (Join-Path $payload 'assets\audio\revolution-francaise-ambiance.mp3') -Destination (Join-Path $siteRoot 'assets\audio\revolution-francaise-ambiance.mp3')

[System.IO.File]::WriteAllText($indexPath, $html, [System.Text.UTF8Encoding]::new($false))

$cssFinal = [System.Text.RegularExpressions.Regex]::Matches($html, 'lys-v208-corrections\.js\?v=213').Count
$audioFinal = [System.Text.RegularExpressions.Regex]::Matches($html, 'lys-v211-event-audio\.js\?v=213').Count
if ($cssFinal -ne $cssCount -or $audioFinal -ne $audioCount) {
    throw "HTML cache verification failed. css=$cssFinal audio=$audioFinal"
}

Write-Host ''
Write-Host 'LYS V213 installed successfully.' -ForegroundColor Green
Write-Host ' - Chapters 05, 10, 15, 20, 25 and all other multiples of five now match the regular chapter layout.'
Write-Host ' - The empty blue full-width panels have been removed.'
Write-Host ' - The audio player is above the scrollytelling layers and responds to clicks.'
Write-Host ' - Play/Pause, loop playback and 15 percent initial volume are retained.'
Write-Host ' - The player is removed when the Revolution dossier closes.'
Write-Host ' - Timestamped backups were created before replacing files.'
Write-Host ''
Write-Host 'Publish the modified files with GitHub Desktop, then reload with Ctrl + F5.'
