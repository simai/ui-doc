---
title: "Fonctionnement du chargeur"
description: "Le chargeur repère les classes et les balises du framework dans la page, puis récupère les modules dont elles dépendent."
---

# Fonctionnement du chargeur

Le chargeur repère les classes et les balises du framework dans la page et charge uniquement les modules nécessaires. Les règles, les dépendances, le cache, les événements et les paquets de composants déterminent quels fichiers charger et à quel moment ils deviennent disponibles.

## Comment le chargeur choisit les modules

Une page utilise généralement une fraction du framework. Le chargeur examine le balisage rendu, reconnaît les classes et les balises du framework et récupère les modules CSS et JavaScript correspondants.

**Inscrivez les classes et les balises du framework dans le balisage.** Le chargeur retrouve leurs fichiers, y compris pour le [balisage ajouté ultérieurement](#observer-les-changements-de-la-page).

## Règles de chargement

Dans le dépôt source, chaque module possède un fichier `rule.js` qui permet au chargeur de le reconnaître dans le balisage. La compilation réunit les règles dans le registre `SF.RuleLoader` (`distr/rule/` dans la distribution). Chaque [paquet de composants](#paquets-de-composants) fournit un fichier de règles distinct.

Il existe trois types de règles.

**Utilitaire.** Une expression régulière reconnaît le nom d’une classe. La clé de la règle indique le module et le point de rupture :

```js
SF.RuleLoader["gap/default"] = new RegExp("^(?:gap-(?:0|1(?:\\/(?:2|3|4))?|2|…))(?![\\s\\S])");
```

L’expression ci-dessus est abrégée. La classe `gap-2` y correspond. Le chargeur récupère donc `gap/default`.

**Composant à base de classes.** La règle précise l’expression de détection et les ressources à charger :

```js
SF.RuleLoader['buttons'] = {
  regex: /class\s*=\s*["'][^"']*\bsf-button\b/i,
  type: 'component',
  css: true,
  js: true,
};
```

**Composant intelligent.** La règle indique les balises et les dépendances :

```js
SF.RuleLoader['cl-input-date'] = {
  tags: ['sf-input-date'],
  type: 'smart',
  mode: 'smart',
  js: true,
  relation: [
    { name: 'datepicker' },
    { name: 'cl-input' },
    { name: 'cl-button' },
    { name: 'cl-button-icon' },
    { name: 'cl-icon' },
    { name: 'cl-drawer', lazy: true },
  ],
};
```

En interne, les règles des composants intelligents utilisent le préfixe `cl-`. Il est absent des dossiers de distribution : `cl-input-date` correspond à `smart/input-date/`. Utilisez la balise `<sf-input-date>` dans le code et le balisage du projet.

Le registre complet de la version, `distr/rule/rule.json`, répertorie le nom, les balises, le type et les dépendances de chaque règle. Core inclut les mêmes règles dans `distr/core/js/core-rules.js`.

## Modules utilitaires et points de rupture

Les utilitaires sont regroupés par fonction (`gap`, `display`, `font-size`, etc.). Chaque module possède des fichiers distincts pour les points de rupture `default`, `sm`, `md`, `lg`, `xl` et `xxl`. Certains proposent aussi des fichiers pour les états `hover`, `focus`, `focus-visible` et `active`. La classe `gap-2` charge uniquement `utility/gap/default/`. Une classe soumise à la condition `md:` charge également `utility/gap/md/`. Voir les [conditions des utilitaires](/fr/guide/utilities/conditions/).

Certains modules ont des extensions comme `width-ext` ou `background-size-ext`. Elles regroupent les valeurs moins fréquentes et se chargent uniquement si la page utilise ces valeurs.

Le chargeur déduit l’URL du fichier du nom et du type du module :

| Module | URL |
|:---|:---|
| Utilitaire `gap/md` | `<sfPath>/utility/gap/md/css/md.min.css` |
| Composant `buttons` | `<sfPath>/component/buttons/css/buttons.min.css` et `…/js/buttons.min.js` |
| Composant intelligent `cl-input-date` | `<sfPath>/smart/input-date/js/input-date.min.js` |
| Composant intelligent `cl-catalog` du paquet `shop` | `<base>/catalog/js/catalog.min.js`, où `<base>` désigne le [dossier du paquet](#paquets-de-composants) |

Le tableau indique les fichiers minifiés demandés par défaut. En mode débogage, le chargeur utilise les mêmes URL sans `.min`. Voir les [fichiers minifiés](#fichiers-minifiés).

Par défaut, les styles d’un composant intelligent proviennent d’un composant à base de classes chargé comme dépendance. Le composant intelligent ne charge alors aucune feuille de style supplémentaire.

## Dépendances

Le champ `relation` énumère les modules nécessaires au composant. Pour `<sf-input-date>`, il s’agit du calendrier à base de classes, du champ intelligent, des boutons, des boutons à icône et des icônes. Le chargeur récupère ces dépendances avant le composant et attend qu’elles soient prêtes. L’auteur insère simplement la balise du champ de date.

Chaque dépendance se charge une seule fois dans la page, même si plusieurs composants l’utilisent.

**Dépendances différées.** Certaines fonctions apparaissent après une interaction : éditeur de filtre, sélecteur de date ou éditeur d’un type de cellule qui pourrait ne jamais s’afficher. Marquez ces dépendances avec `lazy: true`. L’extrait suivant provient de la règle `sf-table` du paquet `pro` :

```js
relation: [
  { name: "cl-checkbox" },
  { name: "cl-input-date", lazy: true },
  { name: "cl-modal", lazy: true },
],
```

Ni le composant ni le premier affichage de la page n’attendent les dépendances différées. Après `sf-loader-ready`, le chargeur les récupère par petits groupes lorsque le navigateur est inactif. Il charge immédiatement une dépendance si son élément apparaît dans le balisage ou si le code la demande, par exemple avec `SF.Loader.ensurePlugin('cl-input-date')`. Si votre code crée l’élément pour l’utiliser aussitôt, attendez d’abord `customElements.whenDefined('sf-input-date')`.

## Démarrage de la page

1. **Core.** `core.js` applique la classe de thème à `<html>` selon le cookie `sf-theme` ou la préférence du système. Il définit `dir` si nécessaire et masque `body` jusqu’à ce que la page soit prête afin d’éviter un affichage fugace sans styles.
2. **Règles et chargeur.** Core récupère le registre des règles et le chargeur.
3. **Cache.** Si la page a déjà été visitée et que `cacheVersion` et `pluginListVersion` sont définis, le chargeur commence par récupérer les modules de la [liste en cache](#cache-et-versions-des-url) avant d’analyser le balisage.
4. **Analyse du balisage.** Une fois le document chargé, le chargeur parcourt le DOM et compare les balises intelligentes, icônes, attributs et classes à ses règles. Il ignore `script`, `style`, `head`, `meta`, `link` et les éléments marqués `data-sf-observer="ignore"`, descendants compris. Il analyse les SVG intégrés : les classes `svg-*`, `fill-*` et `stroke-*` sur `<svg>`, `<g>` et les formes chargent leurs modules.
5. **Chargement.** Le chargeur récupère en parallèle les modules et leurs dépendances, en donnant la priorité aux conteneurs, flex, grilles, espacements et dimensions. Dès l’entrée du premier élément intelligent dans la file, Core demande le [socle commun des composants intelligents](#socle-commun-des-composants-intelligents).
6. **Disponibilité.** Une fois le premier lot chargé et le socle reçu s’il a été demandé, le chargeur émet `sf-loader-ready` et affiche `body`.
7. **Dépendances différées.** Après `sf-loader-ready`, il récupère les [dépendances différées](#dépendances) restantes.

Si le chargement dépasse 300 ms, un indicateur apparaît. Désactivez-le avec `SF_BOOT_CONFIG = {preloader: {enabled: false}}`.

## Observer les changements de la page

Après l’analyse initiale, le chargeur utilise `MutationObserver` pour détecter les nouveaux nœuds et les changements de classes ou d’attributs. Il regroupe les mutations sur environ 100 ms. L’insertion d’un grand fragment entraîne ainsi une seule analyse du lot.

Le balisage reçu par AJAX, généré par un modèle côté client ou ajouté par un script déclenche le même chargement que le balisage initial.

Pour exclure une branche du DOM, par exemple un widget externe ou un éditeur de code, marquez sa racine avec `data-sf-observer="ignore"`.

Sur les pages utilisant Hotwire Turbo, le chargeur réinitialise son état à chaque navigation et analyse la nouvelle page.

## Cache et versions des URL

Le chargeur gère séparément la liste des modules d’une page, les identifiants de version et les fichiers introuvables.

**Liste des modules par page.** Après le chargement, le chargeur enregistre la liste dans `localStorage`. Cette liste et les références aux fichiers introuvables survivent au rechargement uniquement si `cacheVersion` et `pluginListVersion` sont définis. En l’absence de l’un des identifiants, le chargeur efface les données au démarrage. La clé de stockage dérive de l’URL de la page. Pour une URL terminée par un identifiant, le dernier segment est omis : les pages de détail du même type partagent ainsi la liste. À la prochaine visite, le chargeur récupère immédiatement les modules enregistrés, puis analyse le balisage pour compléter la liste.

**Version dans les URL.** Lorsque `cacheVersion` ou `pluginListVersion` est défini, le chargeur ajoute `sf_v=<version>` à chaque URL de fichier. Un nouvel identifiant donne de nouvelles clés de cache au navigateur et au CDN. Le chargeur efface également sa liste de modules enregistrés.

**Choix des identifiants.** Utilisez une chaîne non vide. Le chargeur la compare directement à la valeur enregistrée. En auto-hébergement, utilisez l’identifiant de version, par exemple `ui-22467e65a6a9`, pour les deux clés. Modifiez-les en changeant de version. Voir les [paramètres globaux](/fr/guide/connection/project-setup/#paramètres-globaux).

**Fichiers introuvables.** Le chargeur mémorise l’absence d’un module JavaScript pour éviter de répéter la requête. En cas d’échec de chargement d’un fichier CSS, il retire la référence incomplète et retente l’opération au prochain chargement de page.

Pour effacer la liste enregistrée, ouvrez la page avec `?loader_clear=Y`. Les données de cache suivent un format préfixé. Le chargeur ignore les autres formats et reconstruit son cache.

## Plan de préchargement pour la production

Avec la détection dynamique, le premier affichage attend l’analyse du balisage. Un projet qui compile ses pages peut déterminer et inclure à l’avance les premiers modules. La distribution `ui` comprend `scripts/plan-framework-assets.py`, un outil qui lit le HTML final et le registre de règles du chargeur pour produire le plan des ressources nécessaires au premier affichage.

Déclarez les modules préchargés dans `window.SF_PRELOADED` avant le démarrage de Core. Le chargeur :

- considère les modules indiqués comme déjà chargés ;
- laisse `body` visible et signale immédiatement que la page est prête ;
- ignore la liste des modules dans `localStorage` ;
- continue de détecter et de charger les modules du balisage ajouté ensuite.

En l’absence de `SF_PRELOADED`, il effectue l’analyse dynamique habituelle. Les projets sans compilation n’ont rien à changer.

## Fichiers minifiés

Le chargeur demande les modules minifiés (`<name>.min.js` et `<name>.min.css`). La page peut inclure Core minifié (`core/css/core.min.css` et `core/js/core.min.js`) ou lisible (`core/css/core.css` et `core/js/core.js`). L’entrée minifiée récupère les modules minifiés de Core. Si un module ne possède pas de fichier minifié, le chargeur tente une fois la version lisible.

Pour demander les modules lisibles en débogage, choisissez l’une des méthodes suivantes :

- Définissez `window.SF_BOOT_CONFIG = {minified: false}` avant `core.js`.
- Ajoutez `?sf-debug` à l’URL de la page.
- Ajoutez `data-sf-debug` à `<html>`.

Ces options concernent les modules récupérés par le chargeur. Le script d’entrée de Core détermine la forme de ses propres modules : `core.js` charge les fichiers lisibles, `core.min.js` les fichiers minifiés. Si la page a déjà inclus une forme du fichier, le chargeur ne le charge pas à nouveau.

Les modules lisibles se trouvent dans la distribution complète du dépôt `ui`. Le [paquet npm `@simai-studio/ui`](/fr/guide/connection/delivery/#paquet-npm) distribué par les CDN contient Core dans les deux formats et les modules d’utilitaires, de composants et de composants intelligents uniquement sous forme minifiée. Si une feuille de style ou un script lisible est introuvable, le chargeur tente une fois la version minifiée. Le mode débogage fonctionne donc avec le paquet npm et les éléments intelligents sont définis, même si leur code reste minifié. Hébergez la distribution complète pour examiner les modules lisibles.

## Socle commun des composants intelligents

Les composants intelligents de la page partagent `core/js/smart-base.js` (ou `smart-base.min.js`). Ce socle contient Lit, la classe de base, la gestion de la langue, le positionnement et l’espacement des contrôles. Dès l’ajout du premier composant intelligent à la file, Core charge le socle à côté de son script d’entrée et dans le même format : `smart-base.min.js` pour `core.min.js` ou `smart-base.js` pour `core.js`. Une page sans élément intelligent ne le charge pas automatiquement.

Les modules des composants intelligents excluent ce socle. Chaque module l’attend via `SF.runtimeModule(id)`, puis enregistre son élément. À la fin du chargement du script, il se peut que la balise ne soit pas encore définie. Attendez-la avec `SF.whenDefined(name)` ou `customElements.whenDefined(name)`. À la réception du socle, `window` reçoit `sf-runtime-ready`.

Si vous incluez manuellement les scripts sans chargeur, placez `smart-base.js` après `core.js`. Si vous omettez aussi Core, placez-le avant les modules des composants intelligents.

## Icônes

Une page n’utilise souvent que quelques dizaines de glyphes de la police Material Symbols. Le chargeur repère les icônes dans `.sf-icon` et `<sf-icon>` et demande au service d’icônes une police limitée à ces glyphes. Il remplace la police dès qu’elle est prête. Si d’autres icônes apparaissent, il demande une version enrichie. Il suit séparément les styles `outlined`, `rounded` et `sharp`.

Les icônes visibles restent en place pendant le téléchargement de la police enrichie ; seule la nouvelle icône attend. Si un bouton de thème passe de `light_mode` à `dark_mode`, par exemple, la nouvelle icône reste masquée jusqu’à l’arrivée du glyphe. Son nom n’apparaît donc pas sous forme de texte ordinaire.

Si le service est indisponible, le chargeur utilise les polices complètes de `<sfPath>/component/icons/fonts/` et consigne un diagnostic par style. Il n’utilise jamais d’URL `@latest`. Le basculement ne demande aucune configuration du balisage. Pour régler le chargement des icônes, le style par défaut ou l’URL du service, utilisez `SF_BOOT_CONFIG.icons`.

Chaque requête renvoie une police contenant toutes les icônes repérées jusqu’alors. Une icône découverte après l’arrivée de données peut donc déclencher une deuxième requête. Déclarez les icônes prévisibles dans `SF_BOOT_CONFIG.icons.preload` sous forme de noms ou d’entrées `{icon, weight, filled, grade, opticalSize, type}`. Un composant qui découvre ses icônes à l’exécution peut transmettre ces entrées à `SF.Loader.preloadIcons([...])` à temps pour la première requête. Pendant le chargement initial, la racine porte `data-sf-icons="subset-pending"` et les icônes sont masquées. Voir les [icônes](/fr/components/content/icons/#javascript).

## Événements du chargeur

| Événement | Cible | Déclenchement |
|:---|:---|:---|
| `sf-loader-init` | `window` | Le chargeur est initialisé. `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers` et `SF.RuleLoader.registerPackage` sont disponibles. `SF.ready` se résout à cet instant. Un écouteur enregistré ensuite manque l’événement. Utilisez `SF.ready` en cas de doute sur le moment de l’appel. |
| `sf-loader-ready` | `window` | Le premier lot de modules est chargé. Cet événement est émis une seule fois. |
| `sf-runtime-ready` | `window` | Le [socle commun des composants intelligents](#socle-commun-des-composants-intelligents) est chargé avec les modules d’exécution utilisés pour compiler leurs scripts. |
| `sf-smart-base-ready` | `window` | La classe de base est chargée et `SF.smart` est disponible. Émis une fois par page. Utilisez `await SF.loadSmartBase()` pour gérer aussi un socle déjà chargé. |
| `sf-theme-change` | `window` | Le thème ou sa préférence a changé. Contient `detail: {theme, preference}`. Également émis au choix initial du thème par le chargeur. Voir le [choix du thème de la page](/fr/guide/colour/themes/#comment-une-page-sélectionne-son-thème). |
| `component:ready` | `document` | Un composant à base de classes a été enregistré. `detail.name` désigne son nom dans le registre, par exemple `Inputs`. Son objet `SF.<Name>` est déjà affecté. |

**Disponibilité des noms de `SF.*`.** Core se charge par étapes. Appeler une API avant son étape peut produire `undefined` ou une erreur `TypeError`.

| API | Disponibilité | Comment attendre |
|:---|:---|:---|
| `SF.Composition`, `SF.Position`, `SF.Mask`, [`SF.RegionNavigation`](/fr/guide/layouts/building/region-navigation/), [`SF.Effects`](/fr/guide/layouts/building/background-effects/), [`SF.Preferences`](/fr/guide/smart-components/view-preferences/), [`SF.notify` et `SF.notifications`](/fr/guide/functions/actions/notify/), `SF.language`, `SF.pageLanguage`, `SF.pageText`, `SF.deprecations`, `SF.loadRuntime`, `SF.runtimeModule`, `SF.ready` et `SF.RuleLoader`, initialement vide | Dès l’exécution de `core.js` | Accès immédiat |
| `SF.Loader`, `SF.create`, `SF.createAsync`, `SF.whenDefined`, `SF.loadSmartBase`, `SF.smartBaseReady`, `SF.whenFieldRenderers`, `SF.RuleLoader.registerPackage` | Ensemble, après le chargement asynchrone du chargeur | `await SF.ready` |
| `SF.Loader.theme` (`light` ou `dark`, thème actif) et `SF.Loader.themePreference` (`system`, `light` ou `dark`, préférence de l’utilisateur) | Les propriétés apparaissent avec `SF.Loader` et reçoivent leurs valeurs au choix initial du thème. | `sf-theme-change` est émis pour la première fois au démarrage. |
| `SF.smart` (`SfBaseElement`, `html`, `nothing` et fonctions auxiliaires) | Au chargement du premier élément intelligent ou après `await SF.loadSmartBase()`. Absent d’une page sans élément intelligent, sauf chargement explicite. | Après `sf-loader-init`, utilisez `await SF.loadSmartBase()`. |
| Objets de composants à base de classes tels que `SF.Input`, `SF.Toast` et `SF.Tabs` | Lorsque le chargeur repère le balisage et charge le composant. Sans ce balisage, l’objet est absent. | Après `sf-loader-init`, utilisez `SF.Loader.ready('Inputs', () => SF.Input.setState(…))`. La fonction de rappel s’exécute immédiatement si le composant est déjà chargé, sinon après son enregistrement et l’affectation de `SF.<Name>`. Le nom du registre (`Inputs`, `Modal`) peut différer du nom de l’objet (`SF.Input`). |
| Élément intelligent dans la page | Après chargement et enregistrement de sa balise | Pour un nouvel élément, utilisez `await SF.createAsync('input-date')`. Pour le balisage existant, utilisez `await SF.whenDefined('sf-input-date')` puis `await element.whenRendered()`. Voir [Attendre la définition d’un élément](/fr/guide/smart-components/page/#attendez-la-définition-de-l-élément). |

L’exemple suivant attend le chargeur et le socle des composants intelligents. Il fonctionne avant comme après `sf-loader-init` :

```js
const SF = await window.SF.ready;   // window.SF, une fois le chargeur prêt
await SF.loadSmartBase();           // SF.smart est disponible
```

**`SF.ready` signale l’initialisation du chargeur.** Il est disponible sur `window.SF` dès l’exécution de `core.js`, avant le script suivant.

- `await SF.ready`, `SF.ready.then(fn)` et `Promise.resolve(SF.ready)` se résolvent en `window.SF` lorsque le chargeur émet `sf-loader-init`. Les appels ultérieurs reçoivent une promesse déjà résolue, qui n’est jamais rejetée.
- Un appel à `SF.ready(fn)` déclenche `fn` lorsque le chargeur est prêt et le document analysé. Si ces deux conditions sont déjà remplies, le rappel est synchrone.
- Une page possède un seul `SF.ready`. Un deuxième script de Core ou un lot de composants le conserve.
- Pour un script exécuté avant `core.js`, placez un rappel dans `SF_ON_READY`. Il reçoit `window.SF` lorsque `SF.ready` se résout :

  ```html
  <script>
    (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
  </script>
  <script src=".../distr/core/js/core.js"></script>
  ```

Pour créer ou attendre un élément :

- `SF.whenDefined()` attend l’enregistrement sans charger le module. Placez l’élément dans le balisage ou chargez-le autrement. Pour un élément encore absent, utilisez `SF.createAsync()` : l’appel crée l’élément, charge son module et attend l’enregistrement de la balise.
- Les noms courts de `SF.create()`, `SF.createAsync()` et `SF.whenDefined()` désignent les éléments du framework. Par exemple, `'button'` signifie `sf-button`. Une balise de paquet complète telle que `shop-catalog` conserve son nom si elle figure dans les [règles du paquet](#paquets-de-composants).
- **Vous pouvez attendre une balise de paquet avant l’arrivée des règles.** Avant l’enregistrement du paquet, `SF.whenDefined('shop-catalog')` attend à la fois `shop-catalog` et `sf-shop-catalog` et se résout dès que l’un des deux est défini. Un nom sans trait d’union désigne toujours un élément du framework.
- Pour appeler `SF.RuleLoader.registerPackage()` juste après `core.js`, utilisez d’abord `await SF.ready`.

## Paquets de composants

Un **paquet de composants** rassemble des composants intelligents dans son propre dossier avec ses propres règles. Le même chargeur gère le framework et les paquets. La distribution `ui` et ses règles omettent les composants de ces paquets. Le produit déclare son paquet sous son propre nom. Voir [Paquets de composants des produits](/fr/guide/introduction/structure/#paquets-de-composants-des-produits).

Le paquet produit `pro` contient dix-sept éléments, dont `sf-table`, `sf-data-view`, `sf-property-view`, `sf-admin-menu`, les éléments de conversation `sf-chat-*`, ceux de l’éditeur de courriels `sf-mail-*` et `sf-content-editor`. Déclarez [`pro`](/fr/guide/introduction/structure/#paquets-de-composants-des-produits) dans les pages qui les utilisent. Le paquet précompilé est publié dans les versions de `simai/ui-pro`. Voir le [paquet pro précompilé](/fr/guide/introduction/structure/#paquet-pro-précompilé). Les exemples utilisent un paquet fictif `shop` pour illustrer le même mécanisme.

Jusqu’au 1ᵉʳ janvier 2027, le chargeur traite l’ancienne [déclaration `packages.larena`](/fr/guide/introduction/structure/#paquets-de-composants-des-produits) comme `pro` et en consigne l’usage dans `SF.deprecations`.

Les paquets suivent la [norme `simai.component-package`](/fr/guide/standards/map/#paquet-de-composants-simai-component-package) et sont compilés avec [`sf-build`](/fr/guide/introduction/structure/#construire-un-paquet-avec-sf-build). La déclaration du paquet et son fichier de règles étendent le chargeur en préservant le code et les fichiers du framework. Voir le huitième [principe](/fr/guide/introduction/principles/). L’édition 1.1.1 de la norme valide les manifestes selon le schéma 2.5.0, comme pour les composants du framework. L’édition 1.0.0 fixait la version 2.2.0. Les exigences restent les mêmes.

**Déclarer le paquet.** Indiquez l’emplacement de chaque paquet dans `window.SF_BOOT_CONFIG.packages` avant d’inclure `core.js`. Cet exemple charge une copie auto-hébergée du framework et du paquet `shop` :

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>
  window.sfPath = '/assets/simai-framework/ui/distr/';
  window.SF_BOOT_CONFIG = {
    packages: {
      shop: {base: '/assets/shop/smart'},
    },
  };
</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

Avec cette configuration :

- Le chargeur récupère `<base>/rule.js` avant la première analyse du balisage. La page n’a pas besoin d’une balise script supplémentaire pour les règles.
- Utilisez les balises du paquet telles que `<shop-catalog>` comme les autres balises intelligentes. Le chargeur trouve les fichiers dans le dossier du paquet.
- Les composants du paquet étendent `SfBaseElement`. Leurs textes suivent la langue de la page. Lorsque `SF.language.use()` la change, leur rendu est actualisé.

**Préfixes des balises.** Pour une nouvelle balise de paquet, utilisez le [préfixe du propriétaire](/fr/guide/standards/map/#paquet-de-composants-simai-component-package), par exemple `shop-catalog`. Le framework réserve `sf-` à ses propres éléments. Le chargeur reconnaît chaque balise déclarée par une règle de paquet. Seules ces règles peuvent déclarer des balises hors de `sf-`. La règle déclare le nom complet : aucun réglage de préfixe distinct n’est nécessaire. `SF.create('shop-catalog')` conserve le nom, alors que `SF.create('button')` désigne `sf-button`. Les composants transférés du framework à un paquet conservent leurs balises `sf-`, comme `sf-table`, `sf-data-view`, `sf-property-view` et `sf-admin-menu` dans `pro`.

Champs de la déclaration :

| Champ | Signification |
|:---|:---|
| Nom (clé dans `packages`) | Lettres latines minuscules, chiffres et traits d’union, avec une lettre en première position. Le chargeur enregistre les règles sous ce nom. |
| `base` | Dossier contenant les dossiers de composants. Même structure que `distr/smart/` : `<base>/<folder>/js/<folder>.js` et `<base>/<folder>/css/<folder>.css` |
| `rule` | URL facultative du fichier de règles. Par défaut, `<base>/rule.js`. |

**Fichier de règles.** Utilisez un script ordinaire appelant `SF.RuleLoader.registerPackage` une seule fois :

```js
SF.RuleLoader.registerPackage('shop', {
  rules: {
    'cl-catalog': {
      tags: ['shop-catalog'],
      type: 'smart',
      mode: 'smart',
      js: true,
      css: true,
      relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
    },
  },
});
```

Écrivez les règles du paquet dans le même format que les [règles des composants intelligents du framework](#règles-de-chargement). Le chargeur associe chaque règle au nom du paquet et charge le composant depuis son dossier. Chaque dépendance conserve sa source. Par exemple, une règle dépendant de `cl-icons` charge les icônes depuis le dossier `distr/smart/` de la distribution du framework.

Le deuxième argument de `registerPackage` peut aussi indiquer le dossier dans `{rules, base}`. Si la déclaration de page et cet argument précisent tous deux une base, la déclaration de page prime. Le déploiement détermine l’emplacement des fichiers.

Vous pouvez appeler `registerPackage` après le démarrage. Le chargeur analyse de nouveau la page et charge les éléments apparus avant l’arrivée de leurs règles.

**Échecs de chargement.** Le chargeur distingue la recherche des composants de paquets de celle des composants intelligents du framework. Il écrit un seul avertissement par règle en indiquant la balise et la cause :

- La règle désigne un paquet qui n’est pas déclaré.
- Aucun dossier `base` n’est défini pour le paquet.
- Le fichier de règles n’a pas été chargé ou n’a enregistré aucune règle.

**Fichiers introuvables.** Le chargeur enregistre les absences sous un nom qualifié, par exemple `shop::cl-catalog`. Une réponse `404` d’un paquet ne masque donc pas un fichier homonyme du framework, et inversement. Voir le [cache et les versions des URL](#cache-et-versions-des-url).

**Langue.** Les composants de paquets suivent la même langue de page que ceux du framework. `SF.language.use()` actualise les deux. Voir la [langue de l’interface](/fr/guide/size-and-type/language/).

**Référence du paquet.** Une version du framework peut fournir une référence lisible par machine à l’emplacement `distr/core/contracts/packages/<name>.package.json`. Elle répertorie les éléments, les règles, les dossiers et les dépendances envers le framework. Les fichiers des composants sont livrés séparément. Si cette référence existe, les règles du paquet sont comparées à celles de la référence lors de l’établissement du reçu. Une différence empêche sa génération. Voir [Paquets de composants des produits](/fr/guide/introduction/structure/#paquets-de-composants-des-produits).

Conditions d’utilisation d’un paquet :

- Déclarez le paquet dans `SF_BOOT_CONFIG.packages` avant `core.js`.
- Chargez une compilation dont le reçu désigne la [version du framework](/fr/guide/connection/versions/) utilisée sur la page.
- Préférez un chemin distinct pour chaque compilation, contenant son commit source, par exemple `/assets/pro/<package-commit>/smart`. Les exemples suivent cette convention. Les fichiers de Core et du paquet reçoivent la même [version dans leur URL](#cache-et-versions-des-url). Un chemin distinct garantit donc de nouvelles URL à chaque compilation du paquet.
- Gardez les fichiers du paquet hors de `distr/smart/`. Le chargeur les cherche dans le dossier déclaré.
