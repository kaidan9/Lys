param(
    [Parameter(Position=0)]
    [string]$Target
)
$ErrorActionPreference = 'Stop'
$patchRoot = [System.IO.Path]::GetFullPath((Split-Path -Parent $MyInvocation.MyCommand.Path))
$sourceJs = [System.IO.Path]::GetFullPath((Join-Path $patchRoot 'politique-correctifs-v236.js'))

function Get-NormalPath([string]$Path) {
    $full = [System.IO.Path]::GetFullPath($Path)
    $root = [System.IO.Path]::GetPathRoot($full)
    if ($full.Length -gt $root.Length) {
        $full = $full.TrimEnd([char[]]@('\', '/'))
    }
    return $full
}

try {
    if (-not (Test-Path -LiteralPath $sourceJs -PathType Leaf)) {
        throw 'Le fichier politique-correctifs-v236.js est introuvable. Extrais tout le ZIP avant de lancer le BAT.'
    }

    # Si le patch a été extrait directement à la racine du site, utilise ce dossier automatiquement.
    $patchIsSiteRoot = @('index.html', 'script.js', 'politique-ajouts-v235.js') | ForEach-Object {
        Test-Path -LiteralPath (Join-Path $patchRoot $_) -PathType Leaf
    } | Where-Object { -not $_ } | Measure-Object | Select-Object -ExpandProperty Count

    if ([string]::IsNullOrWhiteSpace($Target) -and $patchIsSiteRoot -eq 0) {
        Add-Type -AssemblyName System.Windows.Forms
        $dialog = New-Object System.Windows.Forms.FolderBrowserDialog
        $dialog.Description = 'Sélectionne le dossier racine de LYS (celui qui contient index.html et script.js).'
        $dialog.ShowNewFolderButton = $false
        $dialog.SelectedPath = Split-Path -Parent $patchRoot
        if ($dialog.ShowDialog() -ne [System.Windows.Forms.DialogResult]::OK) {
            Write-Host 'Installation annulée.' -ForegroundColor Yellow
            exit 2
        }
        $Target = $dialog.SelectedPath
    }
    elseif ([string]::IsNullOrWhiteSpace($Target)) {
        $Target = $patchRoot
        Write-Host 'Le patch est déjà dans le dossier du site LYS : installation sur place.' -ForegroundColor Cyan
    }

    $Target = (Resolve-Path -LiteralPath $Target).Path
    $targetRoot = Get-NormalPath $Target

    foreach ($required in @('index.html', 'script.js', 'politique-ajouts-v235.js')) {
        if (-not (Test-Path -LiteralPath (Join-Path $targetRoot $required) -PathType Leaf)) {
            throw "Version V235 non détectée : fichier requis manquant : $required. Sélectionne le dossier du site LYS déjà mis à jour."
        }
    }

    $indexPath = Join-Path $targetRoot 'index.html'
    $newJsPath = [System.IO.Path]::GetFullPath((Join-Path $targetRoot 'politique-correctifs-v236.js'))
    $html = Get-Content -LiteralPath $indexPath -Raw -Encoding UTF8
    if ($html -notmatch 'politique-ajouts-v235\.js') {
        throw 'Le fichier index.html ne référence pas le complément V235. Choisis le dossier de ton site LYS déjà mis à jour.'
    }

    $stamp = Get-Date -Format 'yyyyMMdd_HHmmss'
    $backup = Join-Path $targetRoot ("_sauvegarde_affiliations_LYS_V236_" + $stamp)
    New-Item -ItemType Directory -Path $backup -Force | Out-Null
    Copy-Item -LiteralPath $indexPath -Destination $backup -Force
    if (Test-Path -LiteralPath $newJsPath -PathType Leaf) {
        Copy-Item -LiteralPath $newJsPath -Destination $backup -Force
    }

    # IMPORTANT : ne pas copier un fichier sur lui-même lorsque patchRoot = dossier du site.
    $sourceFull = Get-NormalPath $sourceJs
    $destinationFull = Get-NormalPath $newJsPath
    if (-not [string]::Equals($sourceFull, $destinationFull, [System.StringComparison]::OrdinalIgnoreCase)) {
        Copy-Item -LiteralPath $sourceJs -Destination $newJsPath -Force
        Write-Host 'Fichier correctif copié dans le dossier du site.' -ForegroundColor Green
    }
    else {
        Write-Host 'Le fichier correctif est déjà à son emplacement final : copie ignorée.' -ForegroundColor Cyan
    }

    $scriptTag = '<script src="politique-correctifs-v236.js?v=236"></script>'
    if ($html -notmatch 'politique-correctifs-v236\.js') {
        if ($html -notmatch '</body>') {
            throw 'Balise </body> introuvable dans index.html ; la sauvegarde est disponible.'
        }
        $html = $html -replace '</body>', ($scriptTag + "`r`n</body>")
        Set-Content -LiteralPath $indexPath -Value $html -Encoding UTF8
    }

    $checkHtml = Get-Content -LiteralPath $indexPath -Raw -Encoding UTF8
    $checkJs = Get-Content -LiteralPath $newJsPath -Raw -Encoding UTF8
    if ($checkHtml -notmatch 'politique-correctifs-v236\.js') {
        throw 'La référence au nouveau script est absente de index.html.'
    }
    foreach ($term in @('Carl Lang', 'Thomas Joly', 'Guillaume Kasbarian', 'Nouvelle Énergie')) {
        if ($checkJs -notmatch [regex]::Escape($term)) {
            throw "Vérification du correctif échouée : $term"
        }
    }

    Write-Host ''
    Write-Host 'Correctifs d’affiliations LYS V236 installés ou déjà présents.' -ForegroundColor Green
    Write-Host 'Carl Lang : Parti de la France (cofondateur, depuis mars 2009).' -ForegroundColor Green
    Write-Host 'Thomas Joly : Parti de la France (président).' -ForegroundColor Green
    Write-Host 'Guillaume Kasbarian : Nouvelle Énergie (adhésion personnelle annoncée le 6 décembre 2026).' -ForegroundColor Green
    Write-Host ("Sauvegarde créée : {0}" -f $backup)
    Write-Host 'Recharge le site avec Ctrl + F5 si les anciennes affiliations restent affichées.'
    exit 0
}
catch {
    Write-Host ''
    Write-Host ('ERREUR : ' + $_.Exception.Message) -ForegroundColor Red
    exit 1
}
