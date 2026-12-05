---
title: "Panneau contextuel"
description: "Ouvrez près d’un bouton un panneau compact contenant un filtre, des réglages ou une liste. Le bouton retrouve le focus à la fermeture."
---

# Panneau contextuel

:badge[sf-popover]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

Le panneau flottant présente près du bouton un filtre, des réglages ou une liste d’éléments à ajouter. `Escape` et un clic extérieur le ferment et rendent le focus au bouton. Pour des actions sur un objet, utilisez [Menu contextuel](/fr/smart/navigation/context-menu/) ; pour choisir une valeur de formulaire, [Liste déroulante](/fr/smart/navigation/dropdown/) ; pour une tâche qui demande toute l’attention, [une boîte de dialogue modale](/fr/smart/overlays/modal/).

## Exemple

:::example {id="smart-components/popover/overview" label="Résultat"}
:::

## Balisage

Placez le bouton et la surface dans `<sf-popover>` :

```html
<sf-popover label="Filtrer par statut">
  <sf-button slot="trigger" text="Statut"></sf-button>
  <div slot="content" class="p-2">…</div>
</sf-popover>
```

Placez `slot="trigger"` sur le bouton et `slot="content"` sur la surface. Tous deux restent dans le balisage d’origine, ce qui permet de les produire avec n’importe quel gabarit. Un clic sur le bouton ouvre ou ferme la surface. Les clics sur son contenu sont traités par les éléments concernés.

La surface a un fond, des coins arrondis, une ombre et un défilement si son contenu dépasse la hauteur disponible. Le contenu définit ses marges intérieures. La surface réserve `--sf-focus-room` (4 px) pour que l’anneau de focus des éléments en bordure reste visible, y compris pendant le défilement.

## Variantes

### Choisir une présentation

L’infobulle, l’aide « ? » et le panneau de contenu partagent le même mécanisme de positionnement. Ils apparaissent près du déclencheur, restent dans la fenêtre et se ferment avec `Escape`. Leur déclencheur et leur contenu diffèrent.

| Besoin | Composant | Ouverture |
|:---|:---|:---|
| Texte court pour une icône ou un nombre, par exemple un nom ou un raccourci clavier | [Infobulle](/fr/smart/feedback/tooltip/) | Survol ou focus pendant une demi-seconde ; appui prolongé sur téléphone |
| Explication du libellé d’un champ ou d’un réglage | [Aide « ? »](/fr/smart/feedback/help-mark/) | Clic sur un bouton « ? » placé à côté du libellé, en dehors de celui-ci |
| Filtre, réglages, liste ou formulaire comportant plusieurs champs | Panneau flottant `sf-popover` | Clic sur le bouton ; le focus peut passer dans le panneau puis revient au bouton après fermeture |

Une infobulle ne contient ni lien ni bouton. Placez les éléments interactifs dans l’aide « ? » ou dans un panneau flottant.

:::example {id="smart-components/popover/which" label="Infobulle, aide et panneau"}
:::

### Position

`placement` choisit le bord du bouton : `bottom-end` (par défaut), `bottom-start`, `top-start`, `top-end`, `inline-start` ou `inline-end`. Les positions logiques suivent le sens d’écriture.

:::example {id="smart-components/popover/placement" label="Six positions d’ouverture"}
:::

La surface reste dans le flux près de son bouton. Un ancêtre avec `overflow: hidden` peut la tronquer. Réservez de la place sous le bouton ou choisissez un autre côté.

### Largeur

Sans `width`, la largeur suit le contenu de la ligne la plus longue. Pour une liste aux libellés de longueurs différentes, définissez `width`, par exemple `width="20rem"`.

:::example {id="smart-components/popover/width" label="Largeur"}
:::

## Comportement

### Ouvrir et fermer

L’attribut `open` reflète l’ouverture de la surface. Vous pouvez le lire ou le définir. `show()`, `close()` et `toggle(force)` la pilotent par code ; `returnFocus()` rend le focus au bouton. Les demandes `sf-popover-open` avant ouverture et `sf-popover-close` avec `{reason, unsaved}` avant fermeture sont annulables. La surface ouverte émet `sf-popover-opened`. Après fermeture, `sf-popover-closed` indique `{reason}` : `escape`, `outside`, `close` pour un nouveau clic sur le bouton, ou `api`.

Par défaut, `Escape` et un clic extérieur ferment la surface. `dismissible="false"` désactive les deux comportements. La page appelle alors `close()`, par exemple une fois une étape de l’assistant terminée.

```js
const popover = document.querySelector('sf-popover');

popover.addEventListener('sf-popover-opened', () => {
  popover.querySelector('[slot="content"] input')?.focus();
});
popover.addEventListener('sf-popover-closed', () => {
  applyFilter();
});
```

Dans l’exemple, le champ de recherche reçoit le focus à l’ouverture. La liste est filtrée à la fermeture.

:::example {id="smart-components/popover/focus-field" label="Placer le focus dans un champ à l’ouverture" preview=sandbox log="sf-popover-opened sf-popover-closed" log_open=false}
:::

## Accessibilité

- Donnez un nom accessible à la surface. `label` sur `<sf-popover>` lui est transmis comme `aria-label`. `surface-role` fixe le rôle : `dialog` (par défaut), `menu`, `listbox` ou `group`. Si `role` est placé sur `<sf-popover>`, le composant le transfère à la surface et affiche un avertissement dans la console.
- Donnez un nom accessible au bouton. Le composant définit `aria-expanded` et `aria-haspopup` selon l’état et le rôle de la surface.
- À l’ouverture, le focus reste sur le bouton. Pour un usage au clavier dans la surface, placez-le sur le premier champ. À la fermeture, il revient au bouton.
- `Escape` ferme la surface. Si elle contient un calendrier ou une liste ouverte, la première pression ferme uniquement cet élément. `Escape` revient toujours à la couche ouverte la plus profonde. Avec `dismissible="false"`, prévoyez un bouton de fermeture dans la surface.

## Référence

### Attributs

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `placement` | chaîne de caractères | `bottom-end` | `bottom-start`, `bottom-end`, `top-start`, `top-end`, `inline-start`, `inline-end`, `bottom`, `top`, `start`, `start-start`, `start-end`, `end`, `end-start`, `end-end` | Position par rapport au bouton : top, bottom, start ou end centre la surface sur le côté choisi. Les suffixes -start et -end alignent les bords ; inline-start et inline-end correspondent à start-start et end-start. start et end suivent le sens d’écriture. Près du bord de la fenêtre, le panneau glisse le long du bouton ou bascule de l’autre côté. |
| `label` | chaîne de caractères | vide | — | Nom accessible de la surface. Sans nom, le lecteur d’écran annonce seulement son rôle. |
| `width` | chaîne de caractères | vide | — | Largeur explicite. À défaut, la ligne la plus longue détermine la largeur, ce qui peut élargir une liste de noms. |
| `offset` | chaîne de caractères | vide | — | Distance entre le bouton et la surface. Accepte un jeton (var(--sf-space-1\/3)) ou une longueur CSS. Sans valeur, le panneau touche le bouton ; avec une flèche, il est décalé de la longueur de celle-ci. |
| `arrow` | oui/non | non | — | Affiche une flèche vers le bouton. Désactivé par défaut. Un filtre dessine la même ombre autour de la surface et de la flèche. Avec une flèche, la surface ne défile pas elle-même et le décalage vaut la saillie de la flèche (space 1/2), sauf valeur explicite de offset. |
| `dismissible` | oui/non | oui | — | Échap et un clic extérieur ferment la surface. Désactivez ce comportement pour gérer la fermeture dans l’application avec close(). |
| `surface-role` | chaîne de caractères | `dialog` | `dialog`, `menu`, `listbox`, `group` | Rôle accessible de la surface : dialog, menu, listbox ou group. Définissez-le sur sf-popover ; la surface reçoit role et le déclencheur aria-haspopup. |
| `unsaved` | oui/non | non | — | — |
| `open` | oui/non | non | — | Indique si la surface est affichée. L’état est reflété par un attribut que l’application peut lire ou modifier. |
| `anchor` | objet | `null` | — | Ancre alternative au déclencheur : pastille, titre de colonne, cellule ou autre contrôle. La fermeture lui rend le focus. Un clic sur l’ancre pendant l’ouverture ferme la surface (`reason` `close`). À défaut, la surface se place près de l’hôte et de son déclencheur. Propriété uniquement. |

#### Attributs communs à tous les composants

| Attribut | Type | Par défaut | Valeurs | Rôle |
|:---|:---|:---|:---|:---|
| `template` | chaîne de caractères | `default` | — | Nom du modèle de rendu. `default` désigne le modèle intégré. |
| `root-class` | chaîne de caractères | vide | — | Classes CSS supplémentaires à appliquer à l’élément généré. |
| `root-style` | chaîne de caractères | vide | — | Styles supplémentaires à appliquer à l’élément généré, par exemple `max-width: 20rem`. |

À chaque attribut correspond une propriété du même nom en camelCase sur l’élément : `icon-start` devient `iconStart`. La propriété correspondant à `template` s’appelle `templateName`.

### Méthodes

| Méthode | Valeur renvoyée | Rôle |
|:---|:---|:---|
| `toggle(args?: object\|boolean)` | oui/non | Ouvre ou ferme la surface. Passez un booléen pour imposer un état. |
| `show()` | oui/non | Ouvre la surface. |
| `close(args?: object)` | oui/non | Ferme la surface. |
| `returnFocus()` | vide | Rend le focus au déclencheur. |

### Événements

Les événements sont émis sur l’élément et remontent dans le DOM. Les verbes utilisés dans leurs noms viennent du [vocabulaire commun](/fr/guide/smart-components/names/). Pour les événements communs à l’élément de base, consultez [Modèle du composant](/fr/guide/smart-components/model/#interface-de-base).

| Événement | `detail` | Déclenchement |
|:---|:---|:---|
| `sf-popover-open` | objet vide | Demande annulable avant l’ouverture (`show()`, `toggle()` ou clic sur le déclencheur). `preventDefault()` laisse la surface fermée et l’appel renvoie `refused`. Après ouverture, `sf-popover-opened` est émis. |
| `sf-popover-opened` | objet vide | La surface est ouverte : `open` est passé à `true` via `show()` ou à la suite d’une affectation par la page. |
| `sf-popover-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Demande annulable avant la fermeture (`close()`, `toggle()`, déclencheur, Échap ou clic extérieur). `preventDefault()` maintient la surface ouverte. `detail.reason` indique la raison. Après fermeture, `sf-popover-closed` est émis. |
| `sf-popover-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | La surface est fermée : `open` est passé à `false`. `detail.reason` indique la raison (`api` si la page a affecté la valeur). |

### À propos du composant

| | |
|:---|:---|
| Balise | `<sf-popover>`, contrat `smart.popover`, version `1.12.0` |
| Distribution | version `ui-22467e65a6a9` de SIMAI Framework |
| [Maturité](/fr/guide/smart-components/quality/#maturité-des-composants) | Expérimental. Le composant est documenté et testé dans son propre scénario. Son utilisation dans des produits reste à valider et il peut évoluer au fil des versions. |
| Avant le chargement du code | Aucun emplacement réservé. Consultez [Espace réservé avant le chargement du code](/fr/guide/smart-components/first-paint/#espace-réservé-avant-les-charges-de-code) pour en savoir plus. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/popover` |
| Convention de nommage des classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-popover` |

## Voir aussi

- [Menu contextuel](/fr/smart/navigation/context-menu/) présente les actions sur un objet.
- [Volet latéral](/fr/smart/overlays/drawer/) fournit un panneau latéral pour l’espace de travail.
- Recettes : [« Liste de notifications »](/fr/recipes/notify/notifications/)
