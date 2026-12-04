---
title: "Éditeur de pages"
description: "Modifiez la mise en page et le texte des blocs dans le même document. Naviguez dans les niveaux du document pour passer de la saisie à l’édition d’un bloc."
---

# Éditeur de pages

:badge[sf-editor]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

`<sf-editor>` réunit les blocs, la mise en page et le texte dans un seul document. Cliquez sur le texte pour écrire ou à côté pour sélectionner le bloc. `Esc` remonte d’un niveau et `Enter` descend d’un niveau. Il n’est pas nécessaire de changer de mode d’édition.

Cet élément ne stocke aucune donnée : après chaque modification, il envoie `change` avec un nouveau document, tout en conservant l’hôte. Les nouvelles pages sont créées via `<sf-editor>` : il ajuste la mise en page, le texte et ouvre les documents de l’ancien éditeur en une seule opération de texte, [Rédacteur du contenu](/fr/pro/editor/editor-content/). `<sf-editor>` fournit un ensemble de [`editor`](/fr/sets/editor/). Il décrit la page [Blocs personnalisés](/fr/sets/editor/blocks/) pour la liste des éléments du rédacteur.

## Exemple

Cliquez sur texte pour saisir, ou cliquez à côté pour sélectionner le bloc. Appuyez sur `Esc` pour remonter un niveau. Le journal affiche un événement `change` après chaque modification. La page enregistre le document.

:::example {id="smart-components/editor/overview" label="Page «Livraison et paiement» dans l’éditeur." preview=sandbox log="change" log_console=true log_open=false}
:::

## Données

```js
editor.document = doc;           // Composition Document, Profil ui-layout
editor.types = [cardsType];      // ses types de blocs d’hôte
editor.renderers = {'site.cards': renderCards};
editor.editorManifests = [cardsEditor];
editor.siteBlocks = savedBlocks; // éléments de site créés à partir d’un constructeur de sites.
editor.words = {ru: {...}, en: {...}};
editor.rights = {layout: true, template: false, builder: true};
editor.theme = {name: 'brand', label: 'Propriétaire.', settings_url: '/admin/theme', defaults: {}};
editor.addEventListener('change', (event) => save(event.detail.document, event.detail.scope));
editor.addEventListener('sf-editor-block-save', (event) => keepBlock(event.detail.manifest, event.detail.words));
editor.connectPort({sources, fields, preview, saveBlock});
```

Une page utilisant le modèle du site est un `layout.regions` avec les régions `banner`, `main` et `contentinfo`. L’en-tête et le pied de page apparaissent atténués avec un cadenas. Pour les modifier, utilisez explicitement « Modifier le modèle » (`edit-template`). `change` avec `scope: 'template'` modifie l’en-tête ou le pied de toutes les pages.

## Barre d’outils et emplacements d’hôte

Une barre d’outils unique en haut contient un désactivation et un redo, un commutateur d’écran au centre, et des boutons d’icônes pour l’aide et la sortie. Un bouton thème n’apparaît que si l’hôte fournit un `theme`. L’exemple n’a pas de thème ou de bouton thème.

```html
<sf-editor>
  <sf-button-icon slot="start" icon="menu" aria-label="Pages"></sf-button-icon>
  <sf-dropdown slot="actions" size="1/2" aria-label="Langue"></sf-dropdown>
</sf-editor>
```

- `start` apparaît au début de la ligne, avant de se défaire et de refaire.
- `actions` apparaît à la fin de la ligne, avant l’aide, la sortie et le thème.
- `page` fournit les réglages propres à la page dans le panneau de droite lorsqu’aucun bloc n’est sélectionné (voir [Paramètres de la page](#paramètres-de-la-page)).

Les éléments sont récupérés lors de la première connexion de l’élément (comme dans `sf-header-page`) ; ceux ajoutés ultérieurement sont placés via `setSlot(name, element)`. La taille des éléments dans la ligne est de `1/2`.

Utilisez `heading` pour le titre de la page et `caption` pour la ligne ci-dessous. Ils apparaissent au début de la ligne:

```html
<sf-editor heading="Page d’accueil" caption="Page du site. · Ébauche"></sf-editor>
```

Éditer le modèle apparaît à côté d’eux comme un lien texte modéré sans icône.

La bibliothèque de gauche liste les sections de SIMAI Framework avec des icônes et des blocs. Les favoris et les blocs récents apparaissent en haut. Un petit indice apparaît lorsque Favorites est vide. Chaque section s’ouvre en place avec un contrôle de dos. Les résultats de recherche montrent leur section. Les variantes de bloc apparaissent comme des cartes avec une image générée à partir de l’arbre de variante. L’étoile Ajouter aux favoris est un bouton de bascule. Lorsqu’elle est active, elle a un fond primaire muet et une bordure mince. L’étoile garde son contour.

La page apparaît comme une feuille avec une ombre sur un fond subduisé. Le bloc sélectionné a un contour et une barre d’outils flottante au-dessus avec son chemin, la poignée de glisser, Déplacer, Déplacer, Dupliquer, et plus encore. Le panneau droit affiche l’icône, le nom et la section du bloc, ainsi que les onglets Paramètres, JSON et HTML. Les champs sont regroupés sous Contenu, Mise en page et Avancé. Chaque champ affiche un point indiquant d’où vient sa valeur, une action Reset et son SIMAI Framework liant dans un petit texte monospace. Reset restaure la valeur de variante si le bloc a été inséré comme variante, puis retourne au thème et tape les valeurs par défaut. Une instance de bloc de site n’expose que les paramètres activés par le constructeur et n’a pas de champ classes supplémentaires.

## Paramètres de la page

Tant qu’aucune des blocs n’a été sélectionné, la barre latérale à droite affiche les paramètres de la page elle-même, si l’hôte les a transmis via la propriété `pageSettings` (attribut `page-settings`) ou par balisage à l’emplacement `page`.

```js
editor.pageSettings = {
  name: 'Page d’accueil', address: '/', status: 'Ébauche · Les modifications n’ont pas été publiées.',
  template: {value: 'main', options: [{value: 'main', text: 'Principal : chapeau et cave.'}, {value: 'none', text: 'Sans chapeau ni cave.'}]},
  theme: {label: 'Ordinaire', settings_url: '/admin/site'},
  publish: {note: 'Tant que la page n’a pas été publiée, les visiteurs voient la version précédente..'},
  history: {count: 12},
};
editor.addEventListener('sf-editor-page-change', (event) => savePage(event.detail.key, event.detail.value));
editor.addEventListener('sf-editor-page-action', (event) => event.detail.action === 'publish' ? publish() : openHistory());
```

Toutes les touches sont optionnelles. Le panneau omet les entrées manquantes. Un modèle avec `options` apparaît comme une liste déroulante. Sans options, il n’affiche que le nom du modèle. L’entrée du thème affiche son nom et un lien vers ses paramètres. Les modifications au nom, à l’adresse ou au gabarit envoient `sf-editor-page-change` avec `{key, value}`, où `key` est `name`, `address` ou `template`. Cliquez sur Publier ou l’historique envoie `sf-editor-page-action` avec `{action}` (`publish` ou `history`). L’hôte enregistre le changement et fournit `pageSettings` à nouveau. S’il n’y a pas de paramètres ou de contenu de fente `page`, le panneau affiche une petite indication.

```html
<sf-editor>
  <div slot="page">…vos paramètres de page…</div>
</sf-editor>
```

## Autorisations et thème

L’éditeur n’a pas de commutateur de rôle. Avec `layout: false`, les auteurs ne peuvent taper que dans les zones de texte (`layout.area`). Le contenu restant est diminué et marqué avec un verrou et une explication. Utilisez `reasons` pour fournir les propres explications de l’hôte.

Le thème est en lecture seule dans l’éditeur. Ses valeurs par défaut contribuent à une couche de paramètres, et ses attributs s’appliquent à la page rendue. Le `settings_url` conduit à l’endroit où les utilisateurs peuvent changer le thème.

## Insertion, déplacement et colonnes

Un catalogue s’ouvre de trois manières : en utilisant le symbole « + » entre les blocs, en utilisant « / » dans une ligne vide, et en sélectionnant le catalogue depuis la gauche (en faisant glisser ou en cliquant). Les symboles « + » et « / » affichent la même liste de sections que le catalogue : une section avec un icône et le nombre de blocs s’ouvre à l’emplacement approprié. Le bouton « Retour » (ou `←` et `Backspace` dans la barre de recherche) renvoie à la liste des sections trouvées par la recherche, qui sont ensuite associées à la section correspondante. Le symbole `catalogue.also_in` (par exemple, un bouton) apparaît à la fois dans sa section et dans la liste des sections. Dans la recherche, il apparaît une seule fois. La section où aucun élément ne correspond, est masquée.

Faites glisser un bloc par sa poignée et suivez la ligne d’insertion, utilisez Alt+Up ou Alt+Down sur le bloc sélectionné, ou utilisez Alt+Shift+Up ou Alt+Shift+Down pendant la saisie. En tombant à côté du bord d’un bloc voisin divise l’espace en colonnes.

## Paramètres et données

Le panneau de droite affiche la source de chaque valeur : type, thème, variante, bloc ou écran. Le commutateur de bureau, tablette et téléphone prévisualise la page sur l’écran sélectionné et détermine à quel écran une valeur s’applique. L’onglet Données relie un bloc à une source hôte à travers le port source. Sélectionnez la source, les champs de carte, définissez le nombre d’éléments et le texte vide, choisissez un état d’aperçu (populé, vide, erreur ou chargement) et liez à un bloc dans la même section. Le bloc ne récupère pas les données lui-même.

## Constructeur de blocs

Créer un bloc personnalisé et faire le bloc du site ouvrir le constructeur. Assembler un bloc à partir des mêmes parties disponibles dans l’éditeur, choisir les paramètres auteurs peuvent changer, et l’enregistrer comme un bloc du site (`sf-editor-block-save`). Modifier un bloc du site enregistre une nouvelle version et migre ses instances sur la page (`upgradeComposed`), en préservant le texte et les valeurs de l’auteur.

## Résultat

La sortie affiche la page sous forme de JSON, HTML avec des classes d’utilité et Markdown pour ses zones de texte. L’action `output` fournit les mêmes formats.

## Touches

La notation correspond à l’attribut `data-sf-shortcut` pour [Claviers](/fr/components/content/kbd/#raccourcis-clavier-dans-le-texte). `mod` signifie `⌘` sur Mac et `Ctrl` ailleurs. `alt` signifie `⌥` sur Mac et `Alt` ailleurs. L’éditeur accepte les deux formulaires.

| Contexte | Clé | Rôle |
|:---|:---|:---|
| Page | `enter` / `escape` | Déplacer vers le bas / vers le haut d’un niveau |
| Page | `up`, `down` | Sélectionnez le bloc adjacent |
| Page | `alt+up`, `alt+down` | Déplacer le bloc |
| Page | `backspace` ou `delete`, `mod+d` | Supprimer ou dupliquer le bloc |
| texte | `enter`, `backspace` au début | Découper ou joindre des blocs |
| texte | `/` | Ouvrir le catalogue |
| texte | `alt+shift+up`, `alt+shift+down` | Déplacer le bloc sans interrompre la saisie |
| N’importe où | `mod+z`, `mod+shift+z` | Annuler ou refaire en utilisant l’historique de texte et de structure partagé |

## Référence de l’API

Cette référence est générée à partir du manifeste du composant dans le paquet `editor`, version `editor-bf638d73f3ea`, pour la version `ui-da57c86bfa12` du framework. Corrigez les descriptions dans le manifeste pour qu’elles soient reprises à la prochaine publication.

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `search-placeholder` donne `searchPlaceholder`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

| | |
|:---|:---|
| Balise | `<sf-editor>` |
| Objet | Éditeur unifié pour la mise en page des pages SIMAI : disposition et texte dans un même document de composition, édition en profondeur. Cliquer sur le texte – impression, cliquer à proximité – sélection du bloc, Échap – haut, Entrée – bas. Un dossier («Texte» et «Blocs», groupes, variantes avec images, recherche, favoris, éléments récents) sert de «+» entre les blocs, «/» dans le texte et la bibliothèque ; les blocs se déplacent avec une poignée avec des lignes de position ou Alt+flèches, et le réinitialisation à côté du bloc divise l’espace en colonnes. La barre des paramètres indique d’où provient chaque valeur (type, thème, variante, bloc, écran) et définit les valeurs par écran ; l’onglet «Données» lie le bloc à la source de l’application via une porte. Le constructeur de blocs crée et modifie les éléments de site partout ; le modèle de site est une modification explicite distincte. Les droits et le thème proviennent de l’application. Une seule histoire d’annulation ; le résultat est JSON, HTML et Markdown. |
| Contrat | `smart.editor`, version `1.6.3` |
| Distribution | paquet `editor` (`SF_BOOT_CONFIG.packages.editor`) |
| [Cycle de vie](/fr/guide/smart-components/quality/#maturité-des-composants) | expérimental : l’API peut changer d’une version à l’autre |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | `host-required` |

### Attributs

- `template` — `string`. Par défaut: `default`. Nom du modèle de rendu. `default` est intégré.
- `root-class` — `string`, vide par défaut. Classes CSS supplémentaires de l’élément affiché.
- `root-style` — `string`, vide par défaut. Styles de l’élément affiché, par exemple `max-width: 20rem`.
- `screen` — `string`, par défaut `desktop`. Valeurs autorisées: `desktop`, `tablet`, `phone`. Détermine l’écran utilisé pour le rendu et l’édition des valeurs: bureau (lg), tablette (md), ou téléphone (xs).
- `readonly` — `boolean`, par défaut `false`. Ouvre la page sans la bibliothèque, insertion, déplacement, suppression, paramètres, téléchargements ou sauvegarde. La sélection, la structure, le commutateur d’écran et la sortie restent disponibles. L’éditeur entre également en mode lecture seule lorsque son port de document renvoie `rights.save: false` ou que la langue tombe en dehors de `rights.languages`.
- `preferences-key` — `string`, vide par défaut. Stocke les blocs préférés et récents par SF.Preferences à sf-editor/&lt;key&gt;. Une clé vide les garde uniquement pour la session.
- `heading` — `string`, vide par défaut. Le titre de la page fourni par l’application au début de la barre d’outils.
- `caption` — `string`, vide par défaut. Texte court sous le titre décrivant l’emplacement ou l’état de la page dans l’application.
- `label` — `string`. Nom accessible de la page.
- `document` — `object`, par défaut `null`. Un document de composition utilisant le profil ui-layout: layout.page ou layout.regions avec bannière, main et contentinfo pour un modèle de site. Un nouveau document commence une nouvelle session d’édition. L’éditeur reconnaît son propre document d’un événement de changement et le conserve.
- `types` — `array`, par défaut `[]`. Types de blocs d’application aux côtés des types de cadres SIMAI.
- `renderers` — `object`, par défaut `null`. Rendus pour les types d’applications, de sorte que l’éditeur rend la page de la même manière que le site.
- `editor-manifests` — `array` de `object`, par défaut `[]`. Descriptions des paramètres pour les types de blocs d’application ou les remplacements pour les intégrés. L’éditeur utilise ces paramètres pour construire le panneau de paramètres.
- `site-blocks` — `array`, par défaut `[]`. Blocs spécifiques au site du constructeur. Le catalogue offre la dernière version de chacun.
- `words` — `object`, par défaut `null`. Les chaînes de blocs d’application par locale.
- `rights` — `object`, par défaut `null`. La mise en page de faux restreint l’édition aux zones de texte. La mise en place de gabarits pour les faux verrous du modèle de site. La mise en place du constructeur de faux masque le constructeur de blocs. L’éditeur n’a pas de commutateur de rôle.
- `theme` — `object`, par défaut `null`. Thème du site. Ses valeurs par défaut fournissent une couche de valeurs de paramètre, et ses attributs s’appliquent à la page rendue. L’éditeur ne change jamais le thème.
- `media` — `object`, par défaut `null`. Les champs d’image montrent un bouton de téléchargement qui passe le fichier à `upload(file)`. Le champ stocke la référence de média retournée. La zone de composition la résout avec `url(ref)`. Sans cet objet, les téléchargements sont cachés, et la référence de média reste une chaîne opaque.
- `page-settings` — `object`, par défaut `null`. Paramètres personnalisés de la page dans le panneau de paramètres lorsqu’aucun bloc n’est sélectionné: nom et adresse modifiables, modèle de site (une liste si `options` sont fournis), lien de thème et de paramètres, publication et historique. Les modifications et les actions produisent `page-change` et `page-action` événements. L’application enregistre les modifications et fournit à nouveau les paramètres. Sans paramètres ou `page` contenu de fente, le panneau affiche une brève allusion.

### Méthodes

- `select(args?: object)` retourne `object`. Sélectionne un bloc comme si clique sur. Omettre l’ID pour effacer la sélection.
- `edit(args: object)` retourne `object`. Place le curseur à la fin d’un bloc de texte.
- `insert(args: object)` retourne `object`. Ajoute un bloc du type et de la variante spécifiés après un bloc ou au premier emplacement admissible. La valeur est le nouvel ID de bloc.
- `undo()` retourne `object`. Annule une modification (⌘Z sur les appareils Apple, Ctrl+Z ailleurs). Le texte et la structure partagent le même historique.
- `redo()`  ce qui renvoie `object`. L’étape est en marche (shift+mod+Z:  largage des dispositifs Apple, Ctrl+Mift+Z pour les autres).
- `setParameter(args: object)` retourne `object`. Définit un paramètre de bloc pour l’écran spécifié lorsque les valeurs varient par écran.
- `editTemplate(args?: object)` retourne `object`. Démarre l’édition du modèle de site (l’en-tête et le pied de page pour toutes les pages). Passez faux à la fin.
- `buildBlock(args?: object)` retourne `object`. Ouvre le constructeur pour créer un bloc de site, en créer un à partir du bloc sélectionné ou mettre à jour un bloc de site partout.
- `output(args: object)` retourne `object`. Renvoie la page en JSON, HTML avec les classes Framework ou Markdown pour le texte. La valeur est une chaîne.

### Événements

Les événements sont émis par l’élément et remontent dans le DOM. Les verbes sont définis dans [Noms et mots courants](/fr/guide/smart-components/names/). Les événements communs figurent dans [Modèle de composant → Interface de base](/fr/guide/smart-components/model/#interface-de-base).

- `change` — `detail`: `{ document: object, reason: string, scope: "page" | "template" }`. La page a changé. L’application enregistre le document. La portée du modèle signifie que le changement affecte l’en-tête ou le pied de page sur toutes les pages.
- `sf-editor-select` — `detail`: `{ ids: array }`. Un bloc a été sélectionné. Le tableau est vide quand rien n’est sélectionné.
- `sf-editor-block-save` — `detail`: `{ manifest: object, words: object, changes: array }`. Un bloc de site a été enregistré. Stocker son manifeste dans des blocs de site.
- `sf-editor-page-change` — `detail`: `{ key: "name" | "address" | "template", value: string }`. Un paramètre de page a changé (`{key: name | address | template, value}`).Enregistrez-le et définissez à nouveau `page-settings`.
- `sf-editor-page-action` — `detail`: `{ action: "publish" | "history" }`. L’utilisateur a cliqué Publier ou Histoire (`{action: publish | history}`). L’application effectue l’action.

### Accessibilité

- Rôle: groupe (`group`).
- Nom accessible: fourni en interne.
- Clés: `Tab`, `Enter`, `Escape`, `ArrowUp`, `ArrowDown`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Meta+Z`.
- Focus : la page est un arrêt d’onglet. Entrez et Esc se déplace entre les niveaux, et les touches fléchées sélectionnent les blocs voisins. Tab se déplace à travers les panneaux.

### Balisage minimal

```html
<sf-editor id="page"></sf-editor> <script>page.document = doc; page.addEventListener('change', (e) => save(e.detail.document));</script>
```

### Source

- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor`
- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor/rule.js#name=cl-editor`

## Voir aussi

- [Rédacteur de contenu](/fr/pro/editor/editor-content/) décrit l’éditeur précédent et la migration vers `<sf-editor>`.
- [Blocs personnalisés](/fr/sets/editor/blocks/) explique comment ajouter un bloc au catalogue de l’éditeur.
- [Maquilleur de disposition](/fr/guide/layouts/editor/overview/) décrit les parties qui composent l’éditeur.
