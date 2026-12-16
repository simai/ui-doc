---
title: "Installer le framework dans un projet"
description: "Ajoutez la distribution du framework au projet, chargez-la sur une page et vérifiez l’installation."
---

# Installer le framework dans un projet

Ajoutez au modèle de page la feuille de style et le script de Core. Définissez les options globales avant son démarrage. Cette page décrit l’ordre de chargement, la configuration et l’ajout de composants propres au projet.

## Installer le framework

### Contenu de la distribution

Le dossier `distr/` contient cinq dossiers principaux :

```text
distr/
├── core/       Styles et scripts de Core (core.css, core.js et ses modules),
│               socle commun des composants intelligents (smart-base.js), polices et contrats
├── utility/    Modules utilitaires, un dossier par module et par point de rupture
├── component/  Composants, un dossier par composant
├── rule/       Registre des règles de chargement (rule.json)
└── smart/      Composants intelligents, un dossier par composant avec son script js/<name>.js
                et son manifeste smart.manifest.json
```

Dans la distribution complète, chaque feuille de style et chaque script possède une version lisible et une version minifiée. Core fournit par exemple `core/css/core.css` et `core/css/core.min.css`, ainsi que `core/js/core.js` et `core/js/core.min.js`. Les modules suivent la même convention. Voir les [fichiers minifiés](/fr/guide/connection/loader/#fichiers-minifiés). Ci-dessous, `core.css` et `core.js` désignent indifféremment les deux versions.

Pour héberger les fichiers, récupérez le commit de publication complet dans `simai/ui` et vérifiez son empreinte à l’aide de la [fiche de version](/fr/guide/connection/delivery/#version-et-fiche-de-version). La même version est disponible sur CDN sous forme de [paquet npm `@simai-studio/ui`](/fr/guide/connection/delivery/#paquet-npm), avec Core complet et les versions minifiées des utilitaires, composants et composants intelligents.

Un paquet produit compilé reprend la structure de `distr/smart/` : un dossier par composant et un fichier `rule.js` pour les règles de chargement. Voir les [paquets de composants](/fr/guide/connection/loader/#paquets-de-composants).

Copiez le dossier en entier. Le chargeur déduit les URL de cette structure. Une copie partielle risque de laisser des dépendances introuvables.

### Ordre de chargement

Ajoutez les éléments suivants dans cet ordre :

1. La feuille de style de Core, `core.min.css`.
2. Les paramètres globaux, avant le démarrage de Core.
3. Le script de Core, `core.min.js`.

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Core lit les paramètres au démarrage. Si vous définissez `sfPath` après l’exécution de `core.js`, il aura déjà choisi son URL de base.

Incluez `core.css` explicitement. En son absence, le chargeur peut récupérer les modules d’utilitaires et de composants, mais la page sera privée des tokens et des styles de base.

Dans la couche `sf.base`, la feuille définit pour `body` le fond `--sf-surface-page`, la couleur de texte `--sf-on-surface`, ainsi que la police, sa taille et la hauteur de ligne par défaut. Pour modifier le fond ou la couleur du texte du corps de page, utilisez la couche du projet. Voir les [couches de cascade](/fr/guide/colour/cascade-layers/).

Le chargeur récupère les autres fichiers CSS et JavaScript du framework.

SIMAI Framework ne prend en charge que les pages encodées en UTF-8
(`<meta charset="utf-8">`) ; les autres encodages, par exemple windows-1251, ne
sont pas pris en charge.

### Paramètres globaux

| Paramètre | Rôle | Valeur par défaut |
|:---|:---|:---|
| `window.sfPath` | URL du dossier `distr/` de la distribution | Dossier `distr/` contenant le script de Core (`core/js/core.js` ou sa version minifiée). Si Core ne peut déterminer son URL, il utilise la branche mobile `main` de `simai/ui` sur un CDN et émet un avertissement. |
| `window.sfSmartPath` | URL du dossier contenant `smart/` lorsque les composants intelligents sont servis séparément | `sfPath`. Les composants intelligents sont chargés depuis `<sfPath>/smart/`. |
| `window.SF_BOOT_CONFIG` | Options de démarrage : `preloader`, `theme` (seul `false` est accepté, pour désactiver la [sélection automatique du thème](/fr/guide/colour/themes/#comment-une-page-sélectionne-son-thème)), `icons`, `smart`, [`packages`](/fr/guide/connection/loader/#paquets-de-composants), [`minified`](/fr/guide/connection/loader/#fichiers-minifiés), `spinner` (ancien réglage d’apparence de l’indicateur de page, voir [Indicateur de chargement](/fr/components/feedback/spinner/#balisage)), `cacheVersion` et `pluginListVersion`. L’indicateur a une seule apparence. | Objet vide |
| `window.SF_PRELOADED` | [Plan des modules préchargés](/fr/guide/connection/loader/#plan-de-préchargement-pour-la-production) | Aucun |
| `window.SF_SMART_TEMPLATE_PATH` | Dossier des modèles externes pour les composants intelligents du projet. Voir les [composants du projet](#composants-du-projet). | `/local/smart/templates` |

Ces paramètres déterminent la provenance des ressources et la gestion du cache par le chargeur.

**Laissez `sfSmartPath` indéfini avec la distribution standard.** Le chargeur cherche les composants intelligents dans `<sfPath>/smart/`, conformément à la distribution `ui`. Indiquez une valeur uniquement pour un autre emplacement. Une valeur vide équivaut à une absence de réglage. Les [paquets de composants](/fr/guide/connection/loader/#paquets-de-composants) déclarent leurs propres URL.

**Core charge ses modules au même emplacement que `core.js`.** Le petit script d’entrée charge les règles, le chargeur et le socle commun depuis son dossier. Une entrée minifiée charge des modules minifiés et une entrée lisible des modules lisibles. Le chargeur utilise `sfPath` pour les utilitaires et les composants. Pointez les deux URL vers le même dossier `distr/` pour éviter de mélanger deux versions dans une page.

**Pour vos fichiers hébergés, utilisez l’identifiant de version pour les deux clés de cache.** Le chargeur accepte des chaînes non vides pour `cacheVersion` et `pluginListVersion` et les compare directement aux valeurs de `localStorage`. Affectez aux deux l’identifiant de version, par exemple `ui-87018fb0417e`. Modifiez les deux à chaque mise à jour. Le chargeur efface alors les listes de modules enregistrées et ajoute un nouveau paramètre `sf_v` aux URL. Voir le [cache et les versions des URL](/fr/guide/connection/loader/#cache-et-versions-des-url).

```html
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    cacheVersion: 'ui-87018fb0417e',
    pluginListVersion: 'ui-87018fb0417e',
  };
</script>
```

**`sfPath` est facultatif.** Core peut déduire `…/distr/` d’une URL de script terminée par `…/distr/core/js/core.js`. Avec une URL npm versionnée, la page charge les modules de cette même version. En auto-hébergement, elle les charge depuis la même copie. Les exemples indiquent explicitement `sfPath` pour montrer la provenance des modules. Précisez cette valeur si Core se trouve hors de son emplacement habituel `distr/core/js/`, par exemple après regroupement ou renommage.

Si `sfPath` est indéfini et que Core ne peut retrouver l’URL de son script, il demande les fichiers de la branche `main` de `simai/ui` sur un CDN. L’avertissement de la console commence ainsi :

```text
SIMAI Framework: window.sfPath is not set and Core could not tell where it was loaded from, …
```

La branche `main` évolue entre les versions. De plus, le dépôt `simai/ui` dépasse les limites de diffusion des dépôts GitHub sur jsDelivr, de sorte que certains fichiers sont inaccessibles par cette URL. Si cet avertissement paraît, pointez `sfPath` sur votre copie de `distr/` ou sur l’URL npm versionnée. Chaque document dans un iframe doit définir sa propre configuration `sfPath`. Voir [CDN ou fichiers auto-hébergés](#cdn-ou-fichiers-auto-hébergés).

Une valeur relative de `sfPath` se résout par rapport à l’URL de base du document, en tenant compte d’une éventuelle balise `<base>`.

### CDN ou fichiers auto-hébergés

| Méthode | Usage |
|:---|:---|
| CDN avec la version publiée de `@simai-studio/ui` | Prise en main, prototypes et documentation |
| Distribution auto-hébergée | Projets de production ayant besoin de leur propre cache et d’une indépendance vis-à-vis d’un CDN externe |

Pour l’auto-hébergement, copiez le dossier `distr/` entier d’une même version dans un dossier public tel que `public/assets/simai-framework/ui/distr/`. Conservez son contenu intact et séparé des autres versions.

Récupérez les fichiers depuis `simai/ui` au commit de publication complet. Avant d’extraire l’archive dans le dossier public, comparez son empreinte au champ `runtime_sources.core.archive_sha256` de la [fiche de version](/fr/guide/connection/delivery/#version-et-fiche-de-version). Lisez cette fiche dans la branche `main` du dépôt. Le [fichier de verrouillage du site de documentation](/ai/framework-lock.json) indique aussi cette empreinte sous `runtime.ui.sha256` :

```bash
git clone https://github.com/simai/ui.git simai-ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | shasum -a 256
# correspond à runtime_sources.core.archive_sha256 dans simai-ui/contracts/releases/ui-87018fb0417e.lock.json
# et à runtime.ui.sha256 dans le fichier /ai/framework-lock.json du site de documentation
mkdir -p public/assets/simai-framework/ui
git -C simai-ui archive --format=tar 87018fb0417e44798c45131c1a679827e6b441eb distr | tar -x -C public/assets/simai-framework/ui
```

Le dossier obtenu est `public/assets/simai-framework/ui/distr/`.

Pour le CDN, utilisez la même version de `@simai-studio/ui` dans les trois URL :

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
```

La version `5.20261213.2224` correspond à `ui-87018fb0417e`. Le [paquet npm](/fr/guide/connection/delivery/#paquet-npm) décrit la règle de correspondance entre commits de publication et numéros de version. Le même paquet est disponible sur unpkg avec des URL telles que `https://unpkg.com/@simai-studio/ui@5.20261213.2224/distr/`. Le [démarrage rapide](/fr/guide/introduction/quick-start/#créer-une-page-avec-core) donne une page complète.

Le paquet npm contient uniquement les modules minifiés des utilitaires, des composants et des composants intelligents. Il omet les copies `.gz`. Vous pouvez charger les deux variantes de Core depuis un CDN. Le débogage (`?sf-debug`, `data-sf-debug` ou `minified: false`) fonctionne aussi avec l’URL du paquet. Le chargeur utilise le module minifié si le fichier lisible est absent. Pour les [modules lisibles](/fr/guide/connection/loader/#fichiers-minifiés), hébergez la distribution complète. Les paquets produits sont livrés avec le produit et déclarés comme [paquets de composants](/fr/guide/connection/loader/#paquets-de-composants).

Sur un site statique, ajoutez les balises dans le HTML. Dans une application web, placez-les dans le modèle commun des pages. Aucun adaptateur serveur n’est nécessaire.

Le serveur peut attribuer une longue durée de cache aux fichiers de la distribution, car le chargeur ajoute une [version aux URL des modules](/fr/guide/connection/loader/#cache-et-versions-des-url). Choisissez une durée plus courte pour le document HTML qui sélectionne la distribution.

### Vérifier l’installation

1. Dans l’onglet Réseau, vérifiez que tous les fichiers du framework proviennent de l’emplacement fixé et qu’aucun ne renvoie `404`.
2. Consultez les erreurs de chargement et l’avertissement sur la branche `main` non fixée dans la console. Sur un CDN, toutes les URL du framework doivent contenir la même version de `@simai-studio/ui`.
3. Vérifiez que `window.SF?.Loader` renvoie le chargeur.
4. Affichez les pages principales aux largeurs mobile et ordinateur, dans les thèmes clair et sombre.
5. Consignez l’identifiant de version et le reçu de chaque paquet produit avec les autres dépendances du projet.

## Composants du projet

Le framework fournit le socle des composants personnalisés. **Le projet conserve la responsabilité de ses fichiers de composants.**

Le chargeur reconnaît les règles du framework et celles des [paquets de composants](/fr/guide/connection/loader/#paquets-de-composants) déclarés. Il cherche les fichiers uniquement dans la distribution et les dossiers de ces paquets. Gardez les fichiers du projet hors de [`distr/`](/fr/guide/connection/delivery/#sources-et-fichiers-compilés) et choisissez une approche :

Ce dont dispose le projet :

- **Composant intelligent personnalisé.** Chargez le script du projet, attendez `SF.ready`, appelez `SF.loadSmartBase()`, étendez `SF.smart.SfBaseElement` et enregistrez une balise telle que `ProjectGreeting.define('project-greeting')`. Préférez un préfixe propre au projet pour éviter les conflits avec de futures balises `sf-` du framework. Pour les noms absents des [règles des paquets](/fr/guide/connection/loader/#paquets-de-composants), `SF.whenDefined()` et `SF.create()` ajoutent `sf-`. Pour attendre une balise du projet, utilisez `customElements.whenDefined('project-greeting')`. Pour que le chargeur puisse charger le composant par sa balise, distribuez-le sous forme de [paquet de composants du produit](/fr/guide/introduction/structure/#paquets-de-composants-des-produits).
- **Modèle externe d’un composant intelligent du framework.** Pour adapter l’apparence en conservant le comportement, placez le modèle dans un dossier du projet et réglez `window.SF_SMART_TEMPLATE_PATH` sur ce dossier. `<sf-button template="compact">` chargera alors `<directory>/button/compact/index.js`. Le modèle s’exécute avec les privilèges du code du projet.
- **Composant à base de classes.** Assemblez le balisage avec les utilitaires et les classes de composants du framework. Le chargeur récupère les modules utilisés par ces classes.

Voir [Dossier du composant et manifeste](/fr/guide/smart-components/folder/) pour l’arborescence et [où développer les composants](/fr/guide/smart-components/folder/#où-développer-des-composants) pour leur emplacement. Voir [Balisage et modèles](/fr/guide/smart-components/markup/) pour écrire un modèle.
