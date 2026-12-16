---
title: "Groupe de boutons"
description: "Réunissez des boutons liés en un seul contrôle entouré d’un contour commun."
profile: reference
---

# Groupe de boutons

:badge[sf-button-group]{variant=outline scheme=on-surface size=1/2} :badge[1.7.2]{variant=outline scheme=on-surface size=1/2}

Un groupe de boutons réunit dans un contrôle compact plusieurs actions portant sur le même objet. Les bordures voisines se confondent et les angles extérieurs gardent l’arrondi des boutons. Pour sélectionner une valeur parmi plusieurs, utilisez [Composant Smart de commande segmentée](/fr/smart/actions/segmented/) : il peut présenter des boutons ou une piste en creux avec un indicateur de sélection.

## Exemple

:::example {id="components/button-group/overview" label="Groupe de boutons"}
:::

## Balisage

L'exemple utilise un conteneur `<div class="sf-button-group">` avec `sf-button` [boutons](/fr/components/actions/buttons/) comme enfants directs.

- Le groupe ne rejoint que les enfants directs. Il rejoint les boutons à icône `sf-icon-button` de la même manière que les boutons étiquetés.
- Donnez au conteneur un nom accessible avec `aria-label` ou `aria-labelledby`. Le script de composant ajoute le rôle `group` si aucun rôle n'est défini.
- Le script attribue `segment-start`, `segment-middle` et `segment-end` selon l'ordre des boutons et les met à jour lorsque les boutons sont ajoutés ou supprimés. Laissez ces classes au script.
- Utilisez une taille et un schéma de couleur dans tout un groupe. Chaque style partage une fine bordure extérieure gris et une ligne de division unique à chaque joint. Les styles de bouton changent seulement le remplissage, donc même un bouton transparent apparaît décrit à l'intérieur d'un groupe.
- Pour un bouton avec menu, utilisez un [bouton de division](/fr/components/actions/buttons/#bouton-avec-menu).

## Variantes

### Orientation

Les boutons forment une ligne par défaut. Définissez `data-orientation="vertical"` sur le conteneur pour les empiler. Les boutons remplissent la largeur du groupe et partagent une bordure extérieure, qui fonctionne bien dans une barre latérale étroite. Le script reconnaît également `aria-orientation="vertical"` et copie sa valeur à `data-orientation`.

:::example {id="components/button-group/orientation" label="Orientation"}
:::

### Boutons à icône

Grouper les boutons à icône pour créer une barre d'outils de formatage. Les boutons adjacents partagent une seule bordure, avec des coins intérieurs carrés et le rayon extérieur habituel. Vous pouvez mélanger les boutons à icône et les boutons étiquetés de la même taille.

:::example {id="components/button-group/icon-buttons" label="Boutons à icône regroupés"}
:::

### Débordement

Lorsqu'un groupe dépasse sa largeur de conteneur, il passe à une colonne à largeur complète avec le même contour partagé et des difenêtres simples comme un groupe vertical. Il retourne à une rangée quand il y a de la place. Le groupe ne défile jamais horizontalement. Le réglage de `data-orientation` désactive la réorientation automatique.

Pour conserver tous les segments sur une seule ligne, définissez `overflow="more"`. Les boutons qui ne tiennent plus à l’écran passent dans le dernier segment, « Plus » (⋯), de même taille et de même style. Son menu reprend l’icône et le nom de chaque bouton masqué. Sélectionner une entrée active le bouton d’origine. Le déplacement commence par la fin du groupe. `priority` définit la priorité : `priority="1"` est prioritaire et les nombres supérieurs passent plus tôt dans le menu. Les boutons sans cet attribut y passent en premier. Un bouton portant `priority="pin"` reste toujours visible, de même que le bouton principal et les boutons enfoncés. Le script attribue automatiquement `sf-button-group-out` aux boutons masqués.

:::example {id="components/button-group/overflow" label="Empilement et menu Plus dans un conteneur étroit"}
:::

## États

### Bouton enfoncé

Un bouton doté de `aria-pressed="true"` ou de la classe `active` passe au-dessus de ses voisins : sa bordure recouvre les séparateurs du groupe. Réservez `aria-pressed` aux boutons qui activent ou désactivent leur propre réglage indépendamment des autres. Le choix du thème fait exception : le Framework gère `aria-pressed` pour les boutons `sf-theme-button` dotés de `data-theme` et marque le mode sélectionné comme enfoncé. Voir [Thème](/fr/components/tools/theme/).

:::example {id="components/button-group/state-pressed" label="Boutons à bascule regroupés"}
:::

### Focus

Lorsqu'un onglet utilisateur s'affiche sur un bouton, son anneau de mise en valeur apparaît à l'intérieur de ses propres limites et au-dessus des bords partagés. Les segments voisins ne peuvent pas le cliper. Cliquer avec une souris ne montre pas l'anneau. L'exemple utilise la classe `focus-visible`, qui est gérée par CSS de la même manière que `:focus-visible`.

:::example {id="components/button-group/state-focus" label="Bouton avec le focus dans un groupe"}
:::

## Accessibilité

- Un conteneur nommé avec le rôle `group` indique à la technologie d'assistance que les boutons sont liés.
- Chaque bouton reste un stop onglet séparé et conserve son action native. Le groupe n'intercepte pas les pressions.
- Pour une sélection unique, Smart Button Group fournit un `radiogroup` avec un buton d'onglet. Réservez `toolbar` pour une barre d'outils avec une navigation à clé flèche complète.
- Le script ne conserve `aria-orientation` que pour les rôles qui le supportent (`toolbar`, `radiogroup`, `tablist`, `menu`, `listbox` et `tree`). Il supprime l'attribut d'un `group`.
- Les coins extérieurs et les bordures du segment se reflètent dans les schémas de droite à gauche.

## JavaScript

Sur le chargement de page, le script trouve des éléments `.sf-button-group`, définit leur rôle, orientation et les classes segment et montre les changements à leurs enfants. Deux fonctions supportent le balisage inséré plus tard.

- `SF.ButtonGroup.init(target)` initialise tous les groupes de `target` (par défaut `document`) et `target` lui-même s'il s'agit d'un groupe.
- `SF.ButtonGroup.sync(group)` recalcule le rôle, l'orientation et les classes segmentaires pour un groupe une fois.

Le composant n'émet aucun événement. L'objet `SF.ButtonGroup` devient disponible avec le script du composant. Le Loader le charge lorsqu'il trouve `.sf-button-group`. `SF.Loader` est disponible lorsque `window` lance `sf-loader-init`. `SF.Loader.ready('ButtonGroup', callback)` appelle la fonction une fois que le composant est enregistré.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ButtonGroup', () => {
  SF.ButtonGroup.init(document.querySelector('#toolbar-area'));
}));
```

## Classes

| Catégorie | Classes |
|:---|:---|
| Bloc | `sf-button-group` |
| Éléments | `sf-button-group-message`, `sf-button-group-message--size-1/2`, `sf-button-group-message--size-1/3`, `sf-button-group-message--size-2`, `sf-button-group-out` |
| Modificateurs | `sf-button-group--invalid` |

La même feuille de style contient les classes de piste de [Contrôle par segment](/fr/smart/actions/segmented/#pour-les-développeurs). Le composant `sf-segmented` applique automatiquement `sf-button-group--backdrop-color`, `sf-button-group--backdrop-media`, `sf-button-group--folded`, `sf-button-group--full-width`, `sf-button-group--on-surface`, `sf-button-group--plate-raised`, `sf-button-group--primary`, `sf-button-group--radius-default`, `sf-button-group--radius-rounded`, `sf-button-group--radius-square`, `sf-button-group--secondary`, `sf-button-group--segmented`, `sf-button-group--size-1/2`, `sf-button-group--size-1/3`, `sf-button-group--size-2`, `sf-button-group--size-3`, `sf-button-group-count`, `sf-button-group-icon-only`, `sf-button-group-label--hidden`, `sf-button-group-narrow`, `sf-button-group-plate` et `sf-button-group-segment`. Les groupes de boutons n’en ont pas besoin.

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-button-group`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-button-group-background-color` | Fond de la piste segmentée au repos. | `var(--sf-surface-container)`, varie selon le style |
| `--sf-button-group-padding` | Remplissage autour de la piste segmentée et espacement entre les segments. Garde l'indicateur de sélection des coins concentriques. | `var(--sf-a4)`, varie selon le style et la taille |
| `--sf-button-group-radius` | Rayon des coins de la piste. Par défaut, il utilise le même rayon du système que les boutons voisins. Le segment et l’indicateur de sélection reprennent ce rayon moins l’espacement intérieur, avec un minimum de `a2` pour garder les coins concentriques. Si l’attribut `radius` est défini, il a priorité. | `var(--sf-button-radius, var(--sf-radius--ui))`, varie selon le style et la taille |
| `--sf-button-group-color` | Couleur du libellé et de l’icône d’un segment non sélectionné. Le survol et les états enfoncé et désactivé conservent leurs propres couleurs. | `var(--sf-on-surface-container-variant)`, varie selon le style |
| `--sf-button-group-plate-background-color` | Remplir l'indicateur sous le segment sélectionné. L'état désactivé conserve son propre remplissage. | `var(--sf-place--plate, light-dark(var(--sf-surface-raised), var(--sf-surface-container-active)))`, varie selon le style et le schéma |
| `--sf-button-group-plate-color` | Étiquetez, icône et comptez la couleur sur l'indicateur segmenté. | `var(--sf-place--on-plate, var(--sf-on-surface))`, varie selon le style et le schéma |
| `--sf-button-group-count-color` | Compte la couleur dans un segment non sélectionné. Le compte sélectionné utilise la couleur de contenu de l'indicateur. | `currentColor`, varie selon le style |

```css
.sf-button-group {
  --sf-button-group-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-button-group`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-button-group--count-gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button-group.sf-button-group--segmented` définit `var(--sf-ui-1--text-space-x)`. | `margin-inline-start` |
| `--sf-button-group--padding` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-padding, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-ui-1--space-y-tightness-low)))` | `--sf-button-group--plate-inner-radius`, `gap`, `padding`, `--sf-button-group--segment-padding-block`, `--sf-button-group--segment-padding-inline-start`, `--sf-button-group--segment-padding-inline-end` |
| `--sf-button-group--plate-fill` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button-group--segmented.sf-button-group--primary` définit `var(--sf-button-group-plate-background-color, var(--sf-primary))`. | `--sf-button--background-color`, `background-color` |
| `--sf-button-group--plate-inner-radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-button-group.sf-button-group--segmented`: `max(var(--sf-a2), calc(var(--sf-button-group--plate-radius) - var(--sf-button-group--padding)))` | `border-radius` |
| `--sf-button-group--plate-radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-radius, var(--sf-button-radius, var(--sf-radius--ui)))` | `--sf-button-group--radius`, `--sf-button-group--plate-inner-radius` |
| `--sf-button-group--plate-shadow` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button-group--segmented.sf-button-group--primary` définit `none`. | `--sf-button--box-shadow`, `box-shadow` |
| `--sf-button-group--plate-variant` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button-group--segmented.sf-button-group--plate-raised` définit `var(--sf-on-surface-raised-variant)`. | `--sf-on-surface-variant` |
| `--sf-button-group--radius` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group--plate-radius)` | `border-radius` |
| `--sf-button-group--segment-padding-block` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button-group--segmented > .sf-button-group-segment` définit `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-top) - var(--sf-button-group--padding)))`. | `padding-top`, `padding-bottom`, `padding-block`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-button-group--segment-padding-inline-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button-group--segmented > .sf-button-group-segment` définit `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-end) - var(--sf-button-group--padding)))`. | `padding-inline-end` |
| `--sf-button-group--segment-padding-inline-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button-group--segmented > .sf-button-group-segment` définit `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-start) - var(--sf-button-group--padding)))`. | `padding-inline-start` |
| `--sf-button-group--text-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button-group.sf-button-group--segmented` définit `var(--sf-text-height-1)`. | `line-height` |
| `--sf-button-group--text-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-button-group.sf-button-group--segmented` définit `var(--sf-text-size-1)`. | `font-size` |

## Voir aussi

- [Boutons](/fr/components/actions/buttons/)
- [Composant Smart de commande segmentée](/fr/smart/actions/segmented/)
