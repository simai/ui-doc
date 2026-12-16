---
title: "Boutons"
description: "Lancez une action sur la page actuelle, comme enregistrer des changements, soumettre un formulaire ou confirmer une sélection."
profile: reference
---

# Boutons

:badge[sf-button]{value=1.25.0 variant=outline scheme=on-surface size=1/2}

Un bouton exécute une action sur la page actuelle, comme enregistrer des modifications, soumettre un formulaire ou confirmer une sélection. Pour la navigation, utilisez un lien. Pour les actions sans étiquette visible, utilisez un [bouton icône](/fr/components/actions/icon-buttons/).

## Exemple

:::example {id="components/buttons/basic" label="Bouton de base"}
:::

## Balisage

L'exemple montre les deux parties requises.

1. `<button>` natif avec la classe de bloc `sf-button` et les classes pour l'apparence (`sf-button--default`), le schéma de couleur (`sf-button--primary`) et la taille (`sf-button--size-1`).
2. `<span class="sf-button-text-container">` contenant l'étiquette visible.

- Utilisez `type="button"` pour éviter la soumission involontaire du formulaire. Utilisez `type="submit"` pour le formulaire envoi action ou `type="reset"` pour le réinitialiser.
- Placez une icône `<i class="sf-icon" aria-hidden="true">` avant ou après le contenant d'étiquette.
- La classe `sf-button` demande à la Loader de charger le composant.CSS et JavaScript.

### Choix d'un élément

| Tâche | Élément |
|:---|:---|
| Lancer une action sur la page actuelle | `<button>` avec `sf-button` |
| Naviguer vers une page ou une section | Un lien `<a href>`. Pour faire du lien un bouton, utilisez les classes et pièces `sf-button` ([exemple](/fr/guide/components/surfaces-and-accessibility/#accessibilité-des-composants)). |
| Afficher seulement une icône pour l'action | Un [bouton icône](/fr/components/actions/icon-buttons/) avec un nom accessible |
| Commutation d'un réglage | Un bouton de commutation avec `aria-pressed` |

Gardez les liens de navigation comme des liens lorsque vous les coiffez comme des boutons. L'élément correct préserve le clavier attendu, le navigateur et le comportement de la technologie d'assistance.

## Variantes

Choisissez une valeur pour chaque aspect indépendant d'un bouton : apparence, schéma de couleur, taille, icônes, densité, rayon et position du segment.

### Apparence

`sf-button--{style}` définit l’importance visuelle. Réservez `default` à l’action principale, généralement unique sur un écran. Choisissez `tonal` pour une action secondaire importante avec un fond léger. Pour une action secondaire bien visible comme Exporter, Filtres ou Retour, utilisez `outline` avec la palette neutre `on-surface`. Le style discret `ghost` convient à une ligne de tableau, une carte ou un bouton à côté d’un texte. Pour Annuler, utilisez toujours `ghost on-surface`. Réservez `outline primary` à un appel à l’action secondaire visible sans faire défiler la page d’un site. Sur un fond coloré ou une image, utilisez `surface`. Son fond et sa bordure reprennent les degrés de transparence de [échelle neutre](/fr/guide/colour/palettes/) : le même balisage convient aux deux thèmes, quelle que soit la couleur de fond.

:::example {id="components/buttons/variants" label="Styles de bouton"}
:::

### Jeu de couleurs

Choisissez la couleur avec `sf-button--{scheme}`. Utilisez `primary` pour une action à mettre en avant, `on-surface` pour une action neutre et `danger` pour une action irréversible ou dangereuse telle que Supprimer. Le danger reprend le rouge des erreurs. Seul `outline danger` possède une bordure colorée. Les autres variantes avec contour ont une bordure grise. Tous les styles acceptent également `secondary`.

:::example {id="components/buttons/schemes" label="Combinaisons de styles et de palettes"}
:::

Pour un bouton de faible emphase à côté d'un champ ou dans un en-tête de panneau, combinez `sf-button--on-surface sf-button--on-surface-variant`. Son remplissage, bordure et états suivent `on-surface`, tandis que le texte et l'icône utilisent `--sf-on-surface-variant`. La variante `default` conserve sa couleur de premier plan inverse.

La palette secondaire est proche de neutre, donc `tonal secondary` ressemble à aussi gris que `tonal on-surface`. Pour un bouton de couleur douce, utilisez `tonal primary`.

### Bouton avec menu

Le bouton à action scindée associe une action principale à une flèche qui ouvre un menu d’autres façons de l’exécuter. Le conteneur `<span class="sf-button-split">` contient `.sf-button` pour l’action et un `.sf-icon-button` carré de la même taille portant l’icône `expand_more`. Attribuez à la flèche `aria-haspopup="menu"`, `aria-expanded` et `aria-label`. Les deux contrôles sont jointifs, avec des angles intérieurs droits et un séparateur de 1 px. Utilisez `default primary` pour la variante principale ou `outline on-surface` pour une action ordinaire. Associez `sf-button-split--full-width` à un bouton pleine largeur pour remplir la ligne. Le composant Smart équivalent est `<sf-button menu split>`.

:::example {id="components/buttons/split" label="Bouton à action scindée"}
:::

### Taille

Les tailles `1/3`, `1/2`, `1`, `2` et `3` ajustent ensemble la hauteur, l’espacement intérieur, le texte et les icônes. `1` est la taille standard des formulaires et des barres d’outils. Utilisez la même taille que pour les champs de la ligne.

:::example {id="components/buttons/sizes" label="Taille des boutons"}
:::

### Icônes

Placez les icônes avant l'étiquette, après elle ou sur les deux côtés. HTML détermine leur ordre. Échelle d'icônes avec le bouton. Donnez les icônes décoratives `aria-hidden="true"`.

:::example {id="components/buttons/icons" label="Icônes dans les boutons"}
:::

### Hauteur

Surpassez la hauteur pour aligner un bouton avec les contrôles voisines ou lui donner plus d'importance tout en gardant le texte et les icônes à leur taille originale. Ajoutez une classe de hauteur à côté de `sf-button--size-*`. Sans classe de hauteur, le bouton utilise la hauteur standard pour sa taille.

:::example {id="components/buttons/height" label="Hauteur du bouton"}
:::

| Classe | Hauteur avec `sf-button--size-1` | Quand l'utiliser |
|:---|:---|:---|
| `sf-button--height-low` | 32 | Tableaux et barres d'outils denses |
| Pas de classe de hauteur | 40 | La plupart des contextes |
| `sf-button--height-high` | 48 | Une action autonome |
| `sf-button--height-highest` | 56 | La plus grande action autonome |

Chaque hauteur correspond à une marche sur le bouton [échelle de taille](/fr/guide/size-and-type/size-ladder/). Le espacement intérieur latéral augmente avec la hauteur pour maintenir l'espacement bord-icone. Dans une région compacte (`data-sf-density="compact"`), chaque hauteur déplace vers le bas une étape. Les variables `--sf-button-padding-block` et `--sf-button-padding-inline` surpassent la classe de hauteur.

### Rayon

Les boutons utilisent le rayon sémantique des contrôles (`radius-ui`). Utilisez `radius-square` pour des angles droits ou `radius-rounded` pour des extrémités entièrement arrondies. L’ancienne classe `radius-default` applique le même rayon de contrôle `--sf-radius--ui`. Les autres classes `radius-*` restent sans effet. La variable `--sf-button-radius` de la section Variables ne s’applique pas à `sf-icon-button`. Pour obtenir des boutons à icône carrés, appliquez `radius-square` à chaque bouton.

:::example {id="components/buttons/radius" label="Rayon des angles des boutons"}
:::

### Segments

Les classes `segment-start`, `segment-middle` et `segment-end` réunissent les boutons voisins dans un contrôle unique. Les angles intérieurs sont droits et chaque bordure commune forme un seul trait. Ajoutez `role="group"` et un nom accessible au groupe. Chaque segment peut fonctionner comme une bascule indépendante avec `outline`, la palette `on-surface` et `aria-pressed`. Pour un choix exclusif, par exemple la vue, la période ou le thème, utilisez [`sf-segmented`](/fr/smart/actions/segmented/).

:::example {id="components/buttons/segments" label="Boutons segmentés"}
:::

## États

Le bouton répond au hover et appuyez automatiquement. Le balisage contrôle ses autres états. Les classes d'état ne changent que l'apparence. L'application doit les définir avant de lancer une requête, les supprimer ensuite et annoncer le résultat.

### Focus

L'onglet sur un bouton montre un contour `:focus-visible`. Cliquer avec une souris ne le fait pas. L'exemple utilise la classe `focus-visible`, que le composant CSS gère de la même manière que `:focus-visible`.

:::example {id="components/buttons/state-focus" label="Boutons avec le focus"}
:::

### Enfoncé

Un bouton à bascule dont le libellé reste fixe indique son état avec `aria-pressed="true"` ou `"false"`. Si le libellé exprime déjà l’état par son changement (« Ajouter aux favoris » devient « Dans les favoris »), omettez `aria-pressed` et utilisez `sf-button--pressed` pour conserver le même aspect. Cet attribut et cette classe sont réservés aux bascules utilisant `outline` ou `ghost` avec la palette neutre `on-surface` (décision C211). Les boutons à fond plein, teintés ou principaux exécutent des actions. La classe `active` représente un appui momentané ou l’élément courant.

:::example {id="components/buttons/state-active" label="Boutons à bascule"}
:::

### Désactivé

L’attribut natif `disabled` grise tous les styles de boutons, empêche la prise de focus et bloque l’activation. La classe `disabled` désactive seulement les effets de survol, d’appui et de focus, sauf sur `sf-button--surface`, où elle applique aussi l’aspect désactivé. Seul, `aria-disabled="true"` ne change pas l’aspect du bouton et n’empêche pas son activation.

:::example {id="components/buttons/state-disabled" label="Boutons désactivés"}
:::

### Chargement

Combinez `loading sf-button-state-loading` avec `disabled` et `aria-busy="true"` natifs pour éviter une activation répétée. Chaque variante prend son aspect désactivé et montre un format [lanceur](/fr/components/feedback/spinner/) correspondant à son icône.

- Sur un bouton marqué avec une icône, le spinner remplace l'icône principale ou, si absent, celle qui suit.
- Sur un bouton sans icône, le tourne-fils recouvre l'étiquette. L'étiquette reste en place et devient transparente, préservant la largeur du bouton.
- Sur un [bouton icône](/fr/components/actions/icon-buttons/), le spinner remplace l'icône.

Le libellé reste dans le balisage : il fournit le nom accessible du bouton. `aria-busy="true"` indique qu’une opération est en cours. L’indicateur de chargement reprend la couleur du libellé désactivé. Définissez `--sf-loader--color` sur le bouton ou l’un de ses ancêtres pour la remplacer. [lanceur](/fr/components/feedback/spinner/) prend la forme d’un arc. Si l’utilisateur préfère réduire les animations, il devient un anneau complet à 32 % d’opacité.

:::example {id="components/buttons/state-loading" label="Boutons de chargement"}
:::

À chaque taille, l'exemple montre un bouton marqué avec une icône, un bouton texte seulement à côté de son homologue inactif (toutes deux gardent la même largeur) et un bouton icône seulement.

:::example {id="components/buttons/loading-sizes" label="Chargement à chaque taille"}
:::

Le constructeur `Buttons` rend automatiquement le spinner. Dans le balisage personnalisé, placez le spinner dans la position de l'icône. Pour un bouton texte seulement, placez le spinner avant l'étiquette et donnez-lui `sf-button-spinner--overlay`.

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1 loading sf-button-state-loading" disabled aria-busy="true">
  <span class="sf-loader-container sf-loader--infinite sf-button-spinner sf-button-spinner--overlay" data-infinite="true" aria-hidden="true"></span>
  <span class="sf-button-text-container">Enregistrer</span>
</button>
```

Le modificateur `sf-button--loading` dans la liste de classes ne supprime le remplissage que de `sf-button--default` combiné avec `sf-button--primary` ou `sf-button--danger`. Il ne rend pas un spinner. Utilisez `loading sf-button-state-loading` pour l'état de chargement.

## Accessibilité

- Indiquez le résultat de l’action dans le libellé, par exemple « Enregistrer » plutôt que « Oui ».
- Donnez aux boutons non marqués un nom accessible par l'intermédiaire de `aria-label`. Voir [Boutons à icône](/fr/components/actions/icon-buttons/).
- Utilisez `aria-pressed` pour une commutation et un lien `<a>` pour la navigation.
- Utilisez `disabled` natif pour désactiver le bouton. La couleur ou une classe seule est insuffisante.
- Lors du chargement, placez `aria-busy="true"` et conservez l'étiquette. Le spinner ne doit pas être la seule indication d'activité. L'étiquette en dessous de celle-ci reste le nom accessible.
- Après une action asynchrone, signalez le résultat à côté du bouton ou dans une région d'état.
- Le mode de contraste élevé de Windows applique le même remplissage à tous les boutons. Les boutons remplis et tonaux dessinent une bordure de 1 px dans la hauteur du bouton pour les distinguer des boutons décrits.
- L'espacement logique et les bords des segments miroir dans les mises en page droite à gauche (`dir="rtl"`). Utiliser les utilitaires sur le conteneur pour envelopper ou étirer les boutons sur des écrans étroits. Le composant n'a pas de modificateurs de largeur de la fenêtre.

## JavaScript

Le composant enregistre la classe `Buttons`, qui construit un bouton à partir de ses paramètres. `SF.Loader` est disponible lorsque `window` lance `sf-loader-init`. `SF.Loader.ready('Buttons', callback)` passe la classe immédiatement au callback si déjà enregistré, ou une fois l'enregistrement terminé.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Buttons', (Buttons) => {
  const button = new Buttons({
    param: {text: 'Enregistrer', type: 'default', scheme: 'primary', size: '1', icon: 'save'},
    attrs: {type: 'submit'},
  });
  document.querySelector('#actions').append(button.render());
}));
```

| Paramètre dans `param` | Valeur par défaut | Objet |
|:---|:---|:---|
| `text` | Vide | Libellé |
| `type` | `default` | Apparence: `default`, `tonal`, `outline`, `surface`, ou `ghost` |
| `scheme` | `primary` | Jeu de couleurs |
| `size` | `1` | Taille |
| `icon`, `iconPosition` | —, `start` | Icône et position (`start` ou `end`) |
| `iconLeft`, `iconRight` | — | Icones explicites avant et après l'étiquette |
| `height` | `default` | Hauteur: `low`, `default`, `high` ou `highest`. Ajoute `sf-button--height-{value}`. |
| `radius` | — | Ajoute la classe `radius-{value}`. |
| `loading` | `false` | Définit `loading`, `aria-busy="true"` et `disabled` et rend un spinner. |
| `disabled` | `false` | Définit `disabled` natif. |

Le `<button>` reçoit les attributs dans `attrs`. Si `attrs` omet `type`, le bouton obtient `type="button"`.

## Classes

| Catégorie | Classes |
|:---|:---|
| Bloc | `sf-button` |
| Éléments | `sf-button-shortcut`, `sf-button-spinner`, `sf-button-spinner--overlay`, `sf-button-split`, `sf-button-split--full-width`, `sf-button-state-loading`, `sf-button-text-container` |
| Modificateurs | `sf-button--danger`, `sf-button--default`, `sf-button--full-width`, `sf-button--ghost`, `sf-button--height-high`, `sf-button--height-highest`, `sf-button--height-low`, `sf-button--hyphens`, `sf-button--loading`, `sf-button--on-surface`, `sf-button--outline`, `sf-button--plain`, `sf-button--pressed`, `sf-button--primary`, `sf-button--tonal`, `sf-button--truncate` |
| Tailles | `sf-button--size-1`, `sf-button--size-1/2`, `sf-button--size-1/3`, `sf-button--size-2`, `sf-button--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-button`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-button-background-color` | Fond au repos. Le survol et les états enfoncé et désactivé utilisent chacun leur propre fond. | `var(--sf-primary)`, varie selon le style et le schéma |
| `--sf-button-color` | Couleur du libellé au repos. | `var(--sf-on-primary)`, varie selon le style et le schéma |
| `--sf-button-border-color` | Couleur de bordure au repos. La bordure est visible si son épaisseur est supérieure à zéro. | `transparent`, varie selon le style et le schéma |
| `--sf-button-border-width` | Largeur de bordure sur tous les côtés (`var(--sf-px)` pour le style décrit). | `0`, varie selon le style |
| `--sf-button-radius` | Rayon des angles. | `var(--sf-radius--ui)` |
| `--sf-button-padding-inline` | Le couvercle avant et après le contenu sur l'axe en ligne. | `var(--sf-ui-1--space-x)`, varie selon la taille |
| `--sf-button-padding-block` | Espacement intérieur au-dessus et au-dessous du contenu. | `var(--sf-ui-1--space-y-tightness-default)`, varie selon la taille et l'espacement |
| `--sf-button-max-width` | La largeur maximale avant `overflow="truncate"` ajoute une ellipse. L'attribut `max-width` a priorité et la largeur du conteneur reste la limite supérieure. | `100%` |
| `--sf-button-pressed-background-color` | Remplir pour une commutation à son état (`pressed`, `aria-pressed="true"`). Hover, presse et les styles désactivés ont priorité. | `var(--sf-primary-container)` |
| `--sf-button-pressed-color` | Label et couleur d'icône d'une commutation dans son état. | `var(--sf-on-primary-container)` |

```css
.sf-button {
  --sf-button-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-button`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-button--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.sf-button--default.sf-button--primary` définit `var(--sf-button-background-color, var(--sf-primary))`. | `background-color` |
| `--sf-button--border-bottom-left-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.segment-middle` définit `var(--sf-radius-square)`. | `border-end-start-radius` |
| `--sf-button--border-bottom-right-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.segment-start` définit `var(--sf-radius-square)`. | `border-end-end-radius` |
| `--sf-button--border-bottom-width` | `var(--sf-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-button--border-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.sf-button--outline.sf-button--primary` définit `var(--sf-button-border-color, var(--sf-outline))`. | `border-color` |
| `--sf-button--border-inline-end-width` | `var(--sf-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width`, `--sf-button--padding-inline-end` |
| `--sf-button--border-inline-start-width` | `var(--sf-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width`, `--sf-button--padding-inline-start` |
| `--sf-button--border-style` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button--outline` définit `solid`. | `border-style` |
| `--sf-button--border-top-left-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.segment-middle` définit `var(--sf-radius-square)`. | `border-start-start-radius` |
| `--sf-button--border-top-right-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.segment-start` définit `var(--sf-radius-square)`. | `border-start-end-radius` |
| `--sf-button--border-top-width` | `var(--sf-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-button--border-width` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button--outline` définit `var(--sf-px)`. | `border-width` |
| `--sf-button--focus-ink` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.sf-button--default.sf-button--primary` définit `var(--sf-on-primary)`. | `--sf-button--focus-inset` |
| `--sf-button--focus-inset` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button:not(:disabled):not(.disabled).focus-visible` définit `inset 0 0 0 var(--sf-focus--offset) var(--sf-button--focus-ink, transparent)`. | `box-shadow` |
| `--sf-button--join-ink` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.sf-button--default.sf-button--primary` définit `var(--sf-button-color, var(--sf-on-primary))`. | `border-inline-end-color` |
| `--sf-button--on-place-ink` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.sf-button--default:is(.sf-button--on-surface, .sf-button--secondary, .sf-button--surface:where(:not(.sf-button--danger):not(.sf-button--error)))` définit `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)`. | `--sf-button-text-container--color`, `--sf-icon--color`, `--sf-button--join-ink`, `--sf-button--focus-ink` |
| `--sf-button--padding-bottom` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button--size-1` définit `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))`. | `padding-bottom`, `--sf-button--padding-inline-end` |
| `--sf-button--padding-inline-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button--size-1` définit `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))`. | `padding-inline-end`, `min-width`, `min-inline-size` |
| `--sf-button--padding-inline-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button--size-1` définit `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))`. | `padding-inline-start`, `min-width`, `min-inline-size` |
| `--sf-button--padding-top` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button--size-1` définit `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))`. | `padding-top`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end` |
| `--sf-button--radius` | `var(--sf-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-button-text-container--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button .sf-button-text-container` définit `transparent`. | `background-color` |
| `--sf-button-text-container--color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut, .sf-button-spinner)` définit `var(--sf-button-color, var(--sf-on-primary))`. | `color` |
| `--sf-button-text-container--font-family` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container` définit `var(--sf-text--family)`. | `font-family` |
| `--sf-button-text-container--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)` définit `var(--sf-text-size-1)`. | `font-size` |
| `--sf-button-text-container--font-weight` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container` définit `var(--sf-font-weight-medium)`. | `font-weight` |
| `--sf-button-text-container--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)` définit `var(--sf-text-height-1)`. | `line-height` |
| `--sf-button-text-container--padding-inline-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.sf-button--size-1 .sf-button-text-container` définit `var(--sf-ui-1--text-space-x)`. | `padding-inline-end` |
| `--sf-button-text-container--padding-inline-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button.sf-button--size-1 .sf-button-text-container` définit `var(--sf-ui-1--text-space-x)`. | `padding-inline-start` |

## Voir aussi

- [Boutons à icône](/fr/components/actions/icon-buttons/)
- [Groupe de boutons](/fr/components/actions/button-group/)
- [Composante intelligent boutons](/fr/smart/actions/buttons/)
