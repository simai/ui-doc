---
title: "Panneau des propriétés du courriel"
description: "Configurez les blocs d’un courriel avec un panneau de propriétés construit à partir des données de l’application : en-tête, actions, fil d’Ariane, onglets, sections et champs."
---

# Panneau des propriétés du courriel

:badge[sf-mail-inspector]{variant=outline scheme=on-surface size=1/2} :badge[1.1.5]{variant=outline scheme=on-surface size=1/2}

Le panneau de propriétés permet de configurer le bloc sélectionné avec un en-tête, des actions, un fil d’Ariane, des onglets, des sections et des champs. L’application fournit les valeurs, les erreurs, les indices et les textes de remplacement dans la langue de la personne. Elle gère les données de l’e-mail, le stockage, les règles d’adresse et la validation. Le panneau communique les actions et affiche le formulaire mis à jour. Placez-le à droite de l’aperçu.

**Composant du kit `mail`.** Il est distribué avec [SIMAI Mail](/fr/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) sous licence [Pro](/fr/sets/licence/), séparément de SIMAI Framework. Les versions de chaque composant figurent dans [Courriel](/fr/sets/mail/#version-du-kit).

## Exemple

:::example {id="smart-components/mail-inspector/overview" label="Bouton avec tous les types de champs"}
:::

## Balisage

Le balisage n’a besoin que de la balise et de ses attributs. Un script fournit des données dans la langue de l’utilisateur via des propriétés.

## Variantes

### Onglets de courriel avec les champs dans le premier onglet

:::example {id="smart-components/mail-inspector/letter" label="Onglets de courriel avec les champs dans le premier onglet"}
:::

### Lister le chemin et le parent de l’élément

:::example {id="smart-components/mail-inspector/item" label="Lister le chemin et le parent de l’élément"}
:::

## Comportement

### Données

```js
panel.setAttribute('heading', 'Bouton');
panel.setAttribute('heading-icon', 'smart_button');
panel.setAttribute('form-key', 'b7');        // formulaire concerné: id du bloc
panel.headActions = ['duplicate', 'delete']; // ou ['replace'] de l’en-tête et du pied de page
panel.levels = [{text: 'Bouton'}, {text: 'Avancé'}];
panel.notice = {text: 'Le motif de réception et le lien de désabonnement se règlent dans les paramètres du courriel.', action: 'Ouvrir les paramètres du courriel'};
panel.sections = [
  {key: 'button:content', title: 'Contenu', fields: [
    {kind: 'text', path: '/text', label: 'Texte', value: 'En savoir plus', required: true},
    {kind: 'link', path: '/url', label: 'Lien', value: 'htt', placeholder: 'https://', error: 'Une adresse est requise https://'},
  ]},
  {key: 'button:look', title: 'Apparence', fields: [
    {kind: 'select', path: '/tone', label: 'Tonalité', value: '', options: [{value: '', text: '— non —'}, {value: 'accent', text: 'Accent'}]},
  ]},
];
```

Un champ `path` l’identifie dans les événements. Le composant traite le chemin comme opaque. Passez un nouveau tableau pour le formulaire de sorte que le composant reconnaisse la réponse de l’hôte.

### Champs

Champs partagés: `kind`, `path`, `label`, `value`, `error`, `hint`, `placeholder`, `required`, `disabled`.

| `kind` | Rôle | Propriétés supplémentaires |
|:---|:---|:---|
| `text` | `sf-input` | `inputmode`, `inheritedValue`, `ariaLabel` |
| `multiline` | `sf-input-textarea`, pousse de deux à douze lignes | `inheritedValue`, `ariaLabel` |
| `link` | `sf-input` pour une URL | Même chose que `text` |
| `number` | `sf-input` avec clavier numérique | Même chose que `text`. Utilisez `inputmode: 'decimal'` pour un prix. |
| `select` | `sf-dropdown` | `options: [{value, text}]`. `value: ''` ne sélectionne aucune. |
| `switch` | `sf-switch` | Booléenne `value` |
| `group` | Champs sous une seule étiquette, par exemple un prix | `rows: [[champ, champ], [champ]]`. Une ligne à deux champs affiche les champs côte à côte. |
| `image` | `sf-input-image` | `value: {value, label, mime, size, href}` ou `null`, `accept`, `emptyText`, `ariaLabel`, `choices: [{value, text}]`, `chooseLabel`, `choosePlaceholder` |
| `items` | Une liste construite avec `sf-sortable` | `items: [{label, problem, fields}]`, `open`, `min`, `max` |

`hint` apparaît sous le champ, donc un lecteur d’écran peut également annoncer une valeur de marque héritée. Utilisez `inheritedValue` pour la valeur de marque d’un champ vide.

### Texte en cours d ’ édition

Le composant transmet le texte brut dans `change`. Si l’hôte refuse la valeur, il fournit `error` dans le champ. La saisie est conservée jusqu’au retrait de `error`. Les mises à jour ne remplacent jamais la valeur du champ actif, de sorte que le focus et le curseur restent en place. Lorsque l’utilisateur quitte le champ sans erreur, la valeur de l’hôte réapparaît. Le texte saisi n’a pas à figurer dans `value`. Si l’hôte conserve le brouillon au-delà de la durée de vie du formulaire, par exemple lors d’un changement de bloc, il transmet `value` avec `error`.

`form-key` identifie le formulaire. Le modifier rebâtit le formulaire et efface le projet précédent, de sorte qu’un champ de bloc `/title` ne peut pas récupérer un autre texte de bloc.

### Rubriques

Pour plusieurs sections, le composant gère l’expansion comme un état de présentation, émet `toggle` et maintient les touches fermées dans `closedSections`. L’état suit la touche de section: `button:look`, par exemple, se souvient du même état effondré pour chaque bouton. Un hôte qui persiste cette préférence peut passer la liste en arrière.

### Tabs et panneaux d’accueil

Passer `tabs: [{id, label, slot}]` et utiliser `tab` pour identifier l’onglet actif. Le composant met à jour `tab` et émet un événement lorsque l’utilisateur en choisit un. L’hôte peut sélectionner un autre onglet. Un onglet sans `slot` affiche le formulaire (`sections`). Un onglet avec un `slot` affiche un panneau d’éditeur fourni par l’hôte, comme la marque, les images ou les versions.

```html
<sf-mail-inspector id="panel">
  <div slot="brand" class="brand-panel">…</div>
</sf-mail-inspector>
```

Remplacer un panneau par `panel.setSlot('brand', node)`.

### Fil d’Ariane et fuite

`levels` liste la hiérarchie de haut en bas, se terminant à l’emplacement actuel. Deux niveaux ou plus forment un fil d’Ariane. Un seul niveau utilise seulement le titre. Dans le formulaire, Échap demande le parent du dernier niveau. Avec un niveau, `index` est `-1`, ce qui signifie que le parent de la hiérarchie affichée, par exemple d’un bloc aux paramètres du courriel. Sans niveaux, Échap est ignoré. Une opération de dépôt, menu, dialogue ou glisser ouvert gère Échap d’abord.

### Image

L’hôte gère le transfert. À la réception de `attach`, il enregistre le fichier et renvoie `value`. S’il refuse le fichier, il renvoie le dernier `value` et `error` : l’image précédente réapparaît. Si l’utilisateur tente de retirer une image obligatoire, le composant la restaure, explique pourquoi et n’émet aucun événement. Il explique aussi les refus de format. Choisir une image dans `choices` émet `change` avec la valeur sélectionnée.

### Événements

| Événement | Quand | `detail` |
|:---|:---|:---|
| `change` | Un champ a changé. `typed` indique l’entrée du clavier. Le composant émet son événement natif sur l’élément hôte. Les champs individuels `input` et `change` restent à l’intérieur. | `{path, value, typed}` |
| `sf-mail-inspector-attach` | Un fichier a été sélectionné ou déposé sur le champ image. | `{path, files}` |
| `sf-mail-inspector-detach` | Supprimer a été sélectionné pour une image optionnelle. | `{path}` |
| `sf-mail-inspector-toggle` | Une section ouverte ou fermée. | `{key, open}` |
| `sf-mail-inspector-level` | Sélection d’un niveau dans le fil d’Ariane ou pression sur Échap. | `{index}` |
| `sf-mail-inspector-tab` | Un onglet a été sélectionné. | `{id}` |
| `sf-mail-inspector-notice-action` | Le bouton d’action de l’avis a été appuyé. | `{}` |
| `sf-mail-inspector-duplicate` | Le double à côté du cap a été pressé. | `{}` |
| `sf-mail-inspector-delete` | Supprimer à côté du titre a été pressé. | `{}` |
| `sf-mail-inspector-replace` | Variante de changement à côté du titre a été pressé. | `{}` |
| `sf-mail-inspector-item-toggle` | Un élément a été élargi ou effondré. L’hôte passe la valeur `open` mise à jour en arrière. | `{path, index, open}` |
| `sf-mail-inspector-item-add` | Ajouter un élément a été sélectionné. | `{path}` |
| `sf-mail-inspector-item-move` | Faites glisser une ligne, utilisez Alt+Arrow ou choisissez une action de déplacement dans le menu « ⋯ ». | `{path, from, to}` |
| `sf-mail-inspector-item-duplicate` | Choisissez « Dupliquer » dans le menu « ⋯ ». | `{path, index}` |
| `sf-mail-inspector-item-delete` | Choisissez « Supprimer » dans le menu « ⋯ ». | `{path, index}` |

### Actions

| Action | Rôle | Résultat |
|:---|:---|:---|
| `duplicate`, `delete`, `replace` | Comme le bouton à côté du cap. | `applied`; `refused unknown` |
| `level-up` | Comme Échap. | `applied`; `refused top` |
| `go-to-level {index}` | Comme lorsque vous cliquez sur un niveau du fil d’Ariane. | `applied`; `refused unknown` |
| `open-tab {id}` | Demande un onglet. | `applied`; `refused unknown` |
| `toggle-section {key}` | Même chose que de cliquer sur un titre de section. | `applied`; `refused unknown` |
| `item-toggle {path, index}` | Élargir ou effondrer un objet. | `applied`; `refused unknown` |
| `item-add {path}` | Même chose que Ajouter un élément. | `applied`; `refused unknown`, `full` |
| `item-move {path, index, to}` ou `{path, index, by}` | Demande un coup de main. | `applied`; `refused unknown`, `unchanged` |
| `item-duplicate {path, index}` | Demandez une copie. | `applied`; `refused unknown`, `full` |
| `item-delete {path, index}` | Demande de suppression. | `applied`; `refused unknown`, `least` |
| `focus-item {path, index}` | Concentrez l’élément après le rendu. | `applied`; `refused unknown` |

## Accessibilité

Sur la commande de dépliage d’un élément, Entrée et Espace ouvrent l’élément. Alt avec les flèches le déplace et la barre d’état annonce sa position. Maj+F10 ouvre le menu « ⋯ ». Lorsque l’hôte renvoie la liste actualisée, le focus revient à l’élément modifié. Le bouton « ⋯ » porte le nom « Actions de l’élément : … » pour distinguer les différentes lignes.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `heading` | chaîne de caractères | vide | — | Intitulé de l’inspecteur désignant l’objet en cours d’édition, dans la langue de l’utilisateur. |
| `heading-icon` | chaîne de caractères | vide | — | Icône avant le cap. |
| `form-key` | chaîne de caractères | vide | — | Le propriétaire du formulaire, comme un id de bloc. La modification du formulaire renverse le formulaire et rejette le texte entré pour le précédent. |
| `tab` | chaîne de caractères | vide | — | id de l’onglet actif. Par défaut dans le premier onglet. |
| `levels` | liste d’objets | `[]` | — | Fil d’Ariane de haut en bas : [{text}]. Le dernier niveau est l’emplacement actuel. Un sentier est affiché pour deux niveaux ou plus. Avec un niveau, Échap demande toujours son parent. |
| `head-actions` | liste | `[]` | — | Actions commandées à côté du titre : toute action dupliquée, supprimée et remplacée. |
| `notice` | objet | `{}` | — | Remarque ci-dessous l’en-tête : {texte, action}. L’action de fourniture ajoute un bouton avec cette étiquette qui émet une action d’avis. |
| `tabs` | liste d’objets | `[]` | — | Onglet : {id, étiquette, fente}. Un onglet avec fente affiche le panneau hôte dans cette fente. Sans fente, il affiche le formulaire (sections). Si vide, affichez le formulaire sans onglets. |
| `sections` | liste d’objets | `[]` | — | Sections de formulaire : {clé, titre, champs}. Une section unique affiche ses champs sans contrôle de divulgation. Un champ a {type, chemin, étiquette, valeur, erreur, indice, texte indicatif, requis, désactivé, ...}. Voir x-registry.contracts.field pour chaque type. |
| `closed-sections` | liste | `[]` | — | Les touches des sections fermées par l’utilisateur. Le composant met à jour la liste. L’application peut persister et la renvoyer. Les sections partageant une touche entre les formulaires partagent la préférence. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

Chaque attribut correspond à une propriété de l’élément écrite en camelCase : `icon-start` donne `iconStart`. Pour l’attribut `template`, la propriété s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `duplicate()` | objet | Même chose que duplicate. Retourne refusé inconnu si les actions tête-excluent. |
| `delete()` | objet | Même chose que Supprimer. Retourne refusé inconnu si les actions tête-excluent. |
| `replace()` | objet | Même chose que la variante Change. Retourne refusé inconnu si les actions tête l’excluent. |
| `levelUp()` | objet | Même que Échap. Retourne refusé en haut quand il n’y a pas de niveaux. |
| `goToLevel(args: object)` | objet | Même chose que de choisir un niveau du fil d’Ariane. Peut revenir refusé inconnu. |
| `openTab(args: object)` | objet | Onglet d’émit à partir d’un clic d’onglet. L’application passe l’onglet sélectionné en arrière. Peut retourner refusé inconnu. |
| `toggleSection(args: object)` | objet | Ouvrir ou fermer une section à partir de son en-tête. Peut retourner refusé inconnu. |
| `itemToggle(args: object)` | objet | Élargir ou effondrer un objet. Peut retourner refusé inconnu. |
| `itemAdd(args: object)` | objet | Même chose que Ajouter un élément. Peut retourner refusé inconnu ou plein. |
| `itemMove(args: object)` | objet | Demander un déménagement à un poste ou par un certain nombre d’étapes. Peut retourner refusé inconnu ou inchangé. |
| `itemDuplicate(args: object)` | objet | Même que le duplicate de . Peut retourner refusé inconnu ou plein. |
| `itemDelete(args: object)` | objet | Même que Supprimer de .. Peut retourner refusé inconnu ou moins. |
| `focusItem(args: object)` | objet | Focus sur le contrôle de divulgation de l’article après le rendu. Retours refusés inconnu sans chemin. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `change` | `{ path: string, value: string, typed: boolean }` | Le champ a maintenant cette valeur : {path, value, dactylographié}. |
| `sf-mail-inspector-attach` | `{ path: string, files: array }` | Demande de stockage des fichiers pour le champ : {path, files}. |
| `sf-mail-inspector-detach` | `{ path: string }` | Demande de suppression de l’image du champ : {path}. |
| `sf-mail-inspector-toggle` | `{ key: any, open: boolean }` | Section ouverte ou fermée : {clé, ouverte}. |
| `sf-mail-inspector-level` | `{ index: number }` | Demande de navigation vers un niveau du fil d’Ariane : {index}. |
| `sf-mail-inspector-tab` | `{ id: any }` | Onglet sélectionné : {id}. |
| `sf-mail-inspector-notice-action` | objet vide | Le bouton de notification a été appuyé. |
| `sf-mail-inspector-duplicate` | objet vide | Demander une copie de l’objet en cours d’édition. |
| `sf-mail-inspector-delete` | objet vide | Demander la suppression de l’objet en cours d’édition. |
| `sf-mail-inspector-replace` | objet vide | Demander une variante différente pour l’objet en cours d’édition. |
| `sf-mail-inspector-item-toggle` | `{ path: string, index: number, open: boolean }` | Expand ou effondrement de cet élément : {chemin, index, ouvert}. |
| `sf-mail-inspector-item-add` | `{ path: string }` | Ajouter un élément à cette liste : {path}. |
| `sf-mail-inspector-item-move` | `{ path: string, from: number, to: number }` | Déplacer un élément dans la liste : {chemin, de, à}. |
| `sf-mail-inspector-item-duplicate` | `{ path: string, index: number }` | Demander une copie de l’élément : {chemin, index}. |
| `sf-mail-inspector-item-delete` | `{ path: string, index: number }` | Demander la suppression de l’élément : {path, index}. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-mail-inspector>`, contrat `smart.mail-inspector`, version `1.1.5` |
| Distribution | paquet `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Prototype susceptible d’évoluer dans les prochaines versions. Son fonctionnement exige une application connectée via le port. |
| Accessibilité | Utilise le rôle `form`. Le composant fournit son propre nom. Contrôles clavier: `Tab`, `Esc`, `Enter`, `Espace`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Shift+F10`. |
| Source | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector` |
| Convention de nommage des classes | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector/rule.js#name=cl-mail-inspector` |
