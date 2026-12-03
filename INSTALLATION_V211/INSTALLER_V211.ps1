$ErrorActionPreference = 'Stop'
$installDir = [System.IO.Path]::GetFullPath($PSScriptRoot)
$siteRoot = [System.IO.Path]::GetFullPath((Join-Path $installDir '..'))
$payload = Join-Path $installDir 'payload'
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss-fff'

$indexPath = Join-Path $siteRoot 'index.html'
if (-not (Test-Path -LiteralPath $indexPath -PathType Leaf)) {
    throw 'index.html est introuvable dans le dossier parent. Extrais INSTALLATION_V211 directement à la racine du dossier LYS.'
}

$requiredPayload = @(
    'revolution-francaise-v209.js',
    'lys-v208-corrections.js',
    'lys-v211-event-audio.js',
    'assets\audio\revolution-francaise-ambiance.mp3',
    'assets\favicon.ico',
    'assets\favicon-32.png',
    'assets\favicon-192.png',
    'assets\apple-touch-icon.png'
)
foreach ($relative in $requiredPayload) {
    $requiredPath = Join-Path $payload $relative
    if (-not (Test-Path -LiteralPath $requiredPath -PathType Leaf)) {
        throw "Fichier nécessaire absent du paquet : payload\$relative"
    }
}

function Copy-FileIfDifferent {
    param(
        [Parameter(Mandatory = $true)][string]$Source,
        [Parameter(Mandatory = $true)][string]$Destination
    )

    if (-not (Test-Path -LiteralPath $Source -PathType Leaf)) {
        throw "Fichier source introuvable : $Source"
    }

    $sourceResolved = (Resolve-Path -LiteralPath $Source).ProviderPath
    $sourceFull = [System.IO.Path]::GetFullPath($sourceResolved)
    $destinationFull = [System.IO.Path]::GetFullPath($Destination)

    if ([string]::Equals($sourceFull, $destinationFull, [System.StringComparison]::OrdinalIgnoreCase)) {
        Write-Host "Copie ignorée (déjà à destination) : $destinationFull" -ForegroundColor Yellow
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
        $backup = "$Path.avant-v211-$stamp.bak"
        Copy-FileIfDifferent -Source $Path -Destination $backup
        Write-Host "Sauvegarde : $backup" -ForegroundColor DarkGray
    }
}

# Prépare les modifications HTML avant toute copie ou remplacement.
$html = [System.IO.File]::ReadAllText($indexPath, [System.Text.Encoding]::UTF8)
if ($html -notmatch '(?is)</head>') { throw 'Balise </head> introuvable dans index.html.' }
if ($html -notmatch '(?is)</body>') { throw 'Balise </body> introuvable dans index.html.' }

# Remplace les éventuels favicons précédents par la fleur de lys du site.
$html = [System.Text.RegularExpressions.Regex]::Replace(
    $html,
    '(?is)<link\b(?=[^>]*\brel\s*=\s*["''](?:shortcut\s+icon|icon)["''])[^>]*>',
    ''
)
$html = [System.Text.RegularExpressions.Regex]::Replace(
    $html,
    '(?is)<link\b(?=[^>]*\brel\s*=\s*["'']apple-touch-icon["''])[^>]*>',
    ''
)
$faviconMarkup = @'
<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png?v=211">
<link rel="icon" type="image/x-icon" href="assets/favicon.ico?v=211">
<link rel="apple-touch-icon" sizes="180x180" href="assets/apple-touch-icon.png?v=211">
'@
$headClose = $html.IndexOf('</head>', [System.StringComparison]::OrdinalIgnoreCase)
$html = $html.Insert($headClose, $faviconMarkup + [Environment]::NewLine)

# Évite les doublons et force l'ordre : dossier V209, correction V208, lecteur audio V211.
$scriptPatterns = @(
    '(?is)<script\b[^>]*\bsrc\s*=\s*["''][^"'']*revolution-francaise-v209\.js[^"'']*["''][^>]*>\s*</script>',
    '(?is)<script\b[^>]*\bsrc\s*=\s*["''][^"'']*lys-v208-corrections\.js[^"'']*["''][^>]*>\s*</script>',
    '(?is)<script\b[^>]*\bsrc\s*=\s*["''][^"'']*lys-v211-event-audio\.js[^"'']*["''][^>]*>\s*</script>'
)
foreach ($pattern in $scriptPatterns) {
    $html = [System.Text.RegularExpressions.Regex]::Replace($html, $pattern, '')
}
$scriptMarkup = @'
<script src="revolution-francaise-v209.js?v=211"></script>
<script src="lys-v208-corrections.js?v=211"></script>
<script src="lys-v211-event-audio.js?v=211"></script>
'@
$bodyClose = $html.LastIndexOf('</body>', [System.StringComparison]::OrdinalIgnoreCase)
$html = $html.Insert($bodyClose, $scriptMarkup + [Environment]::NewLine)

# Sauvegarde avant toute modification des fichiers du site.
Backup-IfPresent -Path $indexPath
Backup-IfPresent -Path (Join-Path $siteRoot 'revolution-francaise-v209.js')
Backup-IfPresent -Path (Join-Path $siteRoot 'lys-v208-corrections.js')
Backup-IfPresent -Path (Join-Path $siteRoot 'lys-v211-event-audio.js')

# Copie des scripts.
Copy-FileIfDifferent -Source (Join-Path $payload 'revolution-francaise-v209.js') -Destination (Join-Path $siteRoot 'revolution-francaise-v209.js')
Copy-FileIfDifferent -Source (Join-Path $payload 'lys-v208-corrections.js') -Destination (Join-Path $siteRoot 'lys-v208-corrections.js')
Copy-FileIfDifferent -Source (Join-Path $payload 'lys-v211-event-audio.js') -Destination (Join-Path $siteRoot 'lys-v211-event-audio.js')

# Copie des médias et icônes dans les mêmes chemins relatifs sous assets/.
$assetSource = Join-Path $payload 'assets'
Get-ChildItem -LiteralPath $assetSource -File -Recurse | ForEach-Object {
    $relative = $_.FullName.Substring($assetSource.Length).TrimStart([char[]]@('\','/'))
    $destination = Join-Path (Join-Path $siteRoot 'assets') $relative
    Backup-IfPresent -Path $destination
    Copy-FileIfDifferent -Source $_.FullName -Destination $destination
}

# Écrit index.html une seule fois après la préparation et les copies.
[System.IO.File]::WriteAllText($indexPath, $html, [System.Text.UTF8Encoding]::new($false))

# Contrôle de présence : un seul lien favicon principal et un seul chargement audio V211.
$storyCount = [System.Text.RegularExpressions.Regex]::Matches($html, 'revolution-francaise-v209\.js\?v=211').Count
$audioCount = [System.Text.RegularExpressions.Regex]::Matches($html, 'lys-v211-event-audio\.js\?v=211').Count
$faviconCount = [System.Text.RegularExpressions.Regex]::Matches($html, 'assets/favicon-32\.png\?v=211').Count
if ($storyCount -ne 1 -or $audioCount -ne 1 -or $faviconCount -ne 1) {
    throw "Vérification HTML échouée : story=$storyCount, audio=$audioCount, favicon=$faviconCount."
}

Write-Host ''
Write-Host 'LYS V211 installé.' -ForegroundColor Green
Write-Host ' - Fleur de lys installée comme favicon du navigateur.'
Write-Host ' - Audio ajouté uniquement au dossier Révolution française.'
Write-Host ' - Lecture en boucle, volume initial fixé à 10 %, bouton Lecture/Pause.'
Write-Host ' - La lecture musicale prend fin lorsque le dossier est fermé ou quitté.'
Write-Host ' - Les 52 scènes, textes et visuels V209 sont conservés.'
Write-Host ' - Les fichiers remplacés ont une sauvegarde horodatée.'
Write-Host ''
Write-Host 'Publie les fichiers modifiés et ajoutés avec GitHub Desktop, puis recharge avec Ctrl + F5.'
