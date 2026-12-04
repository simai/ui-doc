---
title: "Zone de composition du courriel"
description: "Affichez le courriel tel qu’il sera reçu, changez la largeur de l’aperçu, consultez les avertissements et sélectionnez ses blocs."
---

# Zone de composition du courriel

:badge[sf-mail-canvas]{variant=outline scheme=on-surface size=1/2} :badge[1.1.10]{variant=outline scheme=on-surface size=1/2}

La zone de composition affiche le courriel tel que le verra le destinataire, dans un cadre où les scripts sont désactivés. Un sélecteur règle la largeur et deux avertissements signalent un aperçu périmé ou un message trop volumineux. Au-dessus, `sf-editor-overlay` affiche les contours des blocs, les actions et une arborescence utilisable au clavier. L’application fournit le HTML rendu et ses métadonnées. `<sf-mail-canvas>` affiche le résultat et signale les actions de l’utilisateur sans dépendre du modèle du courriel ni de son moteur de rendu.

**Composant du kit `mail`.** Il est distribué avec [SIMAI Mail](/fr/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) sous licence [Pro](/fr/sets/licence/), séparément de SIMAI Framework. Les versions de chaque composant figurent dans [Courriel](/fr/sets/mail/#version-du-kit).

## Exemple

:::example {id="smart-components/mail-canvas/overview" label="Courriel à différentes largeurs 600"}
:::

Ces exemples sont exécutés dans la boîte à sable de documentation. Son cadre imbriqué ne peut pas accéder au document de courriel, de sorte que les exemples omettent la sélection des blocs et les contours de superposition. Les deux apparaissent automatiquement dans l’application.

## Balisage

Le balisage n’a besoin que de la balise et de ses attributs. Un script fournit des données dans la langue de l’utilisateur via des propriétés.

## Variantes

### Largeur du téléphone

:::example {id="smart-components/mail-canvas/phone" label="Largeur du téléphone"}
:::

### Avis pour un courriel obsolète ou grand

:::example {id="smart-components/mail-canvas/notes" label="Avis pour un courriel obsolète ou grand"}
:::

## Comportement

### Données

```js
canvas.setAttribute('mark-attribute', 'data-ui-mail-block');
canvas.setAttribute('box-attribute', 'data-ui-mail-box');
canvas.setAttribute('paper', '.email');
canvas.widths = [
  {value: '600', label: 'Ordinateur 600', icon: 'desktop_windows', frame: 680},
  {value: '375', label: 'Téléphone 375', icon: 'smartphone'},
  {value: '320', label: 'Étroit 320', icon: 'phone_iphone'},
];
canvas.setAttribute('width', '600');
canvas.items = [
  {id: 'b1', label: 'En-tête · Logo'},
  {id: 'b2', label: 'Titre'},
];
canvas.actions = [{id: 'up', label: 'Monter'}, {id: 'remove', label: 'Supprimer'}];
canvas.setAttribute('selected', 'b2');
canvas.html = renderedLetter;
```

| Réglage | Signification |
|:---|:---|
| `html` | E-mail HTML en tant que chaîne. Définissez la propriété. L’attribut est lu jusqu’à ce que la propriété soit attribuée. |
| `mark-attribute` | Attribut marquant un bloc dans le courriel. Par défaut à `data-block`. Sa valeur est l’élément , `id`. |
| `box-attribute` | Attribut marquant la boîte à l’intérieur d’un bloc que le recouvrement contourne. Si vide, le recouvrement dessine le bloc lui-même. |
| `paper` | Sélecteur pour le papier de courrier électronique à l’intérieur du cadre. Le papier jette une ombre lorsque le cadre est plus large que le courriel. |
| `widths`, `width` | Largeurs disponibles `{value, label, icon, frame, icon-only, aria-label}` et largeur du courant. Définissez `frame` si la largeur du cadre diffère de `value`. |
| `selected` | Bloc sélectionné. Une valeur vide efface la sélection. |
| `stale` | Affichez l’avis de prévisualisation obsolète et conservez l’aperçu existant. |
| `weight` | Avertissement de taille : `{bytes, max}` en kilooctets. Une valeur vide masque l’avis. |
| `items` | Articles de messagerie exposés à la superposition: `{id, label, kind, parent, editable, rect}`. |
| `actions` | Barre d’outils de blocs sélectionnée : jusqu’à 16 actions en forme de `{id, label, icon, shortcut, disabled, tone}`. Voir la documentation `sf-editor-overlay`. |
| `accepts` | Groupes `sf-sortable` séparés par l’espace dont les éléments peuvent être supprimés sur le courriel. |
| `overlay-target` | Le `id` d’une superposition de l’hôte a placé ailleurs sur la page. |

L’hôte fournit `widths` et leurs étiquettes et décide si un bouton de téléphone utilise seulement une icône (`icon-only`). L’étiquette de cadre, les avis et les noms de superposition proviennent des ressources de composant `lang/` dans la langue de la page.

### Traiter le courriel comme un contenu non fiable

Le cadre n’a que `sandbox="allow-same-origin"`. Les scripts de messagerie ne peuvent pas exécuter ou atteindre la page. La page peut lire le courriel pour le mesurer et le marquer. Une sonde teste ce comportement. Une marque ne compte comme un bloc que lorsque son `id` est dans `items`, de sorte que le courriel ne peut pas fournir une sélection arbitraire à l’hôte.

L’hôte fournit les styles du courriel via `html`, y compris l’arrière-plan et l’espacement de chaque bloc. Le composant ajoute une feuille de style au document du cadre pour le pointeur des blocs et l’ombre de la feuille. Les contours du calque d’édition signalent le survol et la sélection sans modifier les couleurs du courriel. La sélection ne recharge pas le message.

### Mises à jour par blocs

Nouveau `html` met à jour le document frame en place. Le composant trouve des blocs par `mark-attribute`, les déplace au besoin et laisse les blocs inchangés seuls. Le cadre conserve sa position de défilement sans recharger ou fléchir, et déplace les blocs animer en place. Seul un changement à l’en-tête du document (critères doctype, `<html>` ou `<head>`) nécessite une réécriture complète. Le texte en cours d’édition dans le courriel reste intact.

### Dernier aperçu réussi

Une valeur `html` vide laisse le cadre intact. Après une réécriture complète du document, l’ancien rendu reste visible jusqu’au chargement et le composant porte `data-sf-drawing`. `stale` affiche simplement une note : si le rendu échoue, l’hôte conserve le dernier `html`. La position de défilement est préservée lors du rendu et des changements de largeur. Pour vider la zone de composition, transmettez un document vide sous forme de chaîne.

### Événements

| Événement | Quand | `detail` |
|:---|:---|:---|
| `sf-mail-canvas-select` | Cliquez sur un bloc ou l’espace autour, ou sélectionnez dans l’arborescence de recouvrement. Un `id` vide efface la sélection. | `{ids, id}` |
| `sf-mail-canvas-hover` | Le pointeur déplacé vers un bloc différent. Un `id` vide signifie qu’aucun bloc n’est sous lui. | `{id}` |
| `change` | L’utilisateur a changé de largeur. Le composant a déjà appliqué la nouvelle largeur. | `{value, previous}` |
| `sf-mail-canvas-apply` | Choisissez une action de barre d’outils. | `{action, scope, ids}` |
| `sf-mail-canvas-insert` | Sélectionnez + sur le courriel ou déposez un élément d’un groupe dans `accepts`. | `{parent, slot, index, item, from, mode}` |
| `sf-mail-canvas-move` | Déplacez un noeud avec la poignée de recouvrement. | `{ids, id, parent, position, slot}` |
| `sf-mail-canvas-edit` | Modifier le texte directement sur le courriel. Annuler l’événement restaure le texte précédent. | `{id, value, previous}` |
| `sf-mail-canvas-draw` | Le nouveau courriel a été chargé ou corrigé. Le cadre n’a pas encore été mesuré. | `{}` |

Sur `draw`, l’hôte peut ajuster le document par `canvas.frameDocument` avant que la hauteur du cadre ne soit mesurée. Les événements de superposition continuent à buller.

### Actions

| Action | Rôle | Résultat |
|:---|:---|:---|
| `select {id}` | Sélectionnez comme dans un clic. Omettre `id` pour effacer la sélection. | `applied`; `refused unknown` |
| `set-width {value}` | Changez la largeur comme depuis son bouton. | `applied`; `refused unknown`, `unchanged` |
| `reveal {id}` | Apportez un bloc en vue. Sans `id`, révèlez le bloc sélectionné. | `applied`; `refused unknown`, `unchanged` |
| `refresh` | Remesurez le cadre et mettez à jour le recouvrement, par exemple après un `transform` sur un ancêtre. | `applied` |

Les gentlers exposent le cadre (`canvas.frame`), son document (`canvas.frameDocument`), et la superposition (`canvas.overlay`) pour `setDropFilter`, `setMessages`, `setInsertionTarget` et `edit`.

### Placement en superposition

La superposition intégrée se trouve dans la zone de défilement avant le cadre, de sorte que les contours et la barre d’outils défilent avec le courriel. L’espace au-dessus de la barre d’outils permet de s’asseoir au-dessus même du premier bloc. Un ancêtre avec `contain: layout` n’interfère pas.

Une superposition ailleurs sur la page suit le défilement à travers un script, avec un décalage d’une image. Utilisez `overlay-target` seulement si la superposition doit vivre en dehors du composant.

```html
<main>
  <sf-mail-canvas overlay-target="canvas-overlay"></sf-mail-canvas>
</main>
<section aria-label="Calque d’édition du courriel">
  <sf-editor-overlay id="canvas-overlay" label="Aperçu"></sf-editor-overlay>
</section>
```

Avec `overlay-target`, le composant omet sa superposition intégrée. Il connecte l’hôtes superposition au cadre, fournit ses nœuds, actions et sélections, et transmet ses événements comme événements de toile. Si la page n’a pas de correspondance `id`, le composant enregistre un avertissement et regarde à nouveau sur le prochain rendu.

## Accessibilité

Le sélecteur de largeur vient en premier dans l’ordre des onglets, puis l’arborescence des recouvrements. Les liens de cadre et de courriel sont ignorés. L’arborescence et la barre d’outils utilisent les touches `sf-editor-overlay` (voir sa documentation): flèches, Accueil et Fin, Entrée pour atteindre la barre d’outils ou modifier, et Échapper. Après avoir cliqué sur le courriel, ces touches fonctionnent également à l’intérieur du cadre. La notice de taille est une région d’état. Le cadre et la superposition ont des noms dans la langue de la page.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `html` | chaîne de caractères | vide | — | Un courriel rendu comme une chaîne HTML. Une valeur vide conserve le dernier aperçu réussi. |
| `selected` | chaîne de caractères | vide | — | Bloc sélectionné. Une valeur vide efface la sélection. |
| `width` | chaîne de caractères | vide | — | Largeur du courant par valeur. Une valeur vide ou inconnue utilise la première entrée en largeurs. Le composant la met à jour lorsque l’utilisateur clique sur une largeur. |
| `stale` | oui/non | non | — | Marquez l’aperçu comme obsolète. L’aperçu reste visible. |
| `accepts` | chaîne de caractères | vide | — | Groupes de sf-sortable séparés par l’espace dont les éléments peuvent être supprimés sur le courriel (les superpositions acceptent). |
| `mark-attribute` | chaîne de caractères | `data-block` | — | Attribut qui marque un bloc. Sa valeur est l’identifiant de l’élément. Le nom doit commencer par data-. |
| `box-attribute` | chaîne de caractères | vide | — | Attribut marquant la case à l’intérieur du bloc que le recouvrement contourne. Si vide, utilisez le bloc lui-même. Utilisez un nom d’attribut `data-`. |
| `paper` | chaîne de caractères | vide | — | Sélecteur pour le papier de courrier électronique à l’intérieur du cadre. Le papier jette une ombre lorsque le cadre est plus large que le courriel. Sinon, le cadre jette l’ombre. |
| `overlay-target` | chaîne de caractères | vide | — | L’id d’un sf-editor-overlay l’application place ailleurs sur la page à l’extérieur d’un ancêtre avec contenir (simai/ui-source#58). Si vide, la superposition vit dans le composant propre balisage. |
| `widths` | liste d’objets | `[]` | — | Largeurs proposées au format `sf-segmented` : `{value, label, icon, icon-only, aria-label}`. `value` indique la largeur du courriel. `frame` définit la largeur du cadre en pixels si elle diffère de `value`. Sans choix de largeur, le sélecteur disparaît et le cadre occupe tout l’espace. |
| `weight` | objet | `{}` | — | Taille HTML du courriel, {octets, max} en kilooctets, pour l’avertissement lorsque le courriel approche du seuil de coupure. Si vide, aucune notification n’apparaît. |
| `items` | liste d’objets | `[]` | — | Les éléments de superposition définissant quels nœuds de messagerie sont des blocs : {id, label, kind, parent, éditable, rect}. Une marque sans id correspondant est ignorée. |
| `actions` | liste d’objets | `[]` | — | Jusqu’à 16 actions de barre d’outils pour le bloc sélectionné, chaque `{id, label, icon, shortcut, disabled, tone}`. La superposition les valide. |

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
| `select(id: any)` | objet | Sélectionnez un bloc à partir d’un clic. Omettez l’id pour effacer la sélection. Retourne inconnu si le bloc est absent des éléments. |
| `setWidth(value: string)` | objet | Interrupter la largeur comme à partir d’un bouton. Retourne inconnu si la largeur n’est pas disponible ou inchangé si elle est déjà sélectionnée. |
| `reveal(id: any)` | objet | Apportez un bloc en vue, en par défaut dans le bloc sélectionné lorsque l’id est omis. Retourne refusé inconnu ou inchangé si déjà visible. |
| `refresh()` | objet | Remesurez le cadre et mettez à jour le recouvrement après un changement non signalé, comme une transformation sur un ancêtre. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-mail-canvas-select` | `{ ids: array, id: any }` | Bloc sélectionné : {ids, id}. Un id vide ne signifie pas de sélection. |
| `sf-mail-canvas-hover` | `{ id: any }` | Pointeur sur un bloc : {id}. Un id vide signifie qu’aucun bloc n’est sous le pointeur. |
| `change` | `{ value: string, previous: string }` | La largeur a changé : {valeur, précédente}. |
| `sf-mail-canvas-apply` | `{ action: string, scope: any, ids: array }` | Action de barre d’outils choisie pour le bloc : {action, scope, ids}. |
| `sf-mail-canvas-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy" }` | Bloc demandé à une position: {parent, emplacement, index, élément, à partir, mode}. |
| `sf-mail-canvas-move` | `{ ids: array, id: any, parent: any, position: number, slot: string }` | Déplacez le bloc vers une position : {ids, id, parent, position, fente}. |
| `sf-mail-canvas-edit` | `{ id: any, value: string, previous: string }` | Le texte du nœud a changé : {id, valeur, précédente}. Annuler pour restaurer le texte précédent. |
| `sf-mail-canvas-draw` | objet vide | Le cadre contient un nouveau courriel qui n’a pas encore été mesuré. |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-mail-canvas>`, contrat `smart.mail-canvas`, version `1.1.10` |
| Distribution | paquet `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Prototype susceptible d’évoluer dans les prochaines versions. Son fonctionnement exige une application connectée via le port. |
| Accessibilité | Annoncé comme une région de page. Le composant fournit son propre nom. Contrôles clavier: `Tab`, `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Esc`. |
| Source | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas` |
| Convention de nommage des classes | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas/rule.js#name=cl-mail-canvas` |
