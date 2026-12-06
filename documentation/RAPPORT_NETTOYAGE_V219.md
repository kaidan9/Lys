# LYS V219 — rangement du projet

## Organisation conservée

- `index.html` reste le point d'entrée du site.
- Les scripts JavaScript et feuilles CSS chargés par `index.html` restent à la racine pour ne pas casser leurs chemins relatifs.
- `assets/` et `data/` sont conservés sans renommage des ressources de contenu.
- Les documents de méthode, de sources et de licences sont regroupés dans `documentation/`.
- `biographies-complements.json` est conservé comme source de données.

## Nettoyage effectué

Les anciennes sauvegardes `.bak` / `.avant-...`, les sauvegardes d'images/audio, et le fichier `script.js.v209` (identique octet pour octet au `script.js` actif) sont retirés du site déployable.

Le dossier `payload/` est un ancien ensemble de livraison V210 qui n'est pas référencé par la page actuelle. `INSTALLATION_V215/` est un ancien installateur ponctuel ; la feuille V215 correspondante est déjà présente et référencée à la racine. Ces deux dossiers sont donc sortis du paquet déployable, mais conservés dans l'archive de sauvegarde.

`build_biographies.py` est également conservé dans l'archive de sauvegarde plutôt que dans le site : il pointe vers l'ancien chemin temporaire absolu `/mnt/data/lys2_work`, et ne constitue pas un outil autonome utilisable depuis cette archive.

## Vérifications effectuées

- Contrôle CRC de l'archive source : réussi.
- Références locales `src` / `href` dans le HTML : aucune référence manquante.
- Références locales `url()` dans les CSS actifs : aucune référence manquante.
- Les 9 scripts JavaScript chargés par `index.html` passent `node --check`.
- Les trois feuilles CSS actives sont analysées sans erreur de syntaxe.
- 154 identifiants HTML contrôlés, aucun doublon.

## Limite de la vérification visuelle

Le serveur HTTP local a bien servi `index.html` (HTTP 200). En revanche, le navigateur Chromium disponible dans l'environnement d'exécution a refusé la navigation locale avec `ERR_BLOCKED_BY_ADMINISTRATOR`, y compris avec une URL `file://`. Le rendu visuel interactif n'a donc pas pu être inspecté dans ce bac à sable. Aucun test visuel ou clic fonctionnel n'est revendiqué ici.

## Sauvegardes

Les fichiers écartés du paquet déployable sont conservés avec leurs chemins d'origine dans `LYS_V219_archives_retirees.zip`.
