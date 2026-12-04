---
title: "Liste déroulante"
description: "Sélectionnez une ou plusieurs valeurs dans une liste d’options qui se déplie à la demande."
profile: reference
---

# Liste déroulante

:badge[sf-dropdown]{variant=outline scheme=on-surface size=1/2} :badge[1.18.4]{variant=outline scheme=on-surface size=1/2}

Une liste déroulante occupe peu de place : ses options restent masquées jusqu’au choix d’une valeur. Chaque option possède un libellé visible et une valeur distincte que le programme peut exploiter. Pour un petit nombre d’options qui tiennent à l’écran, utilisez [boutons radio](/fr/components/forms/radio/) ou [cases à cocher](/fr/components/forms/checkbox/).

## Exemple

:::example {id="components/dropdown/overview" label="Choisissez une ville"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. La racine `sf-dropdown` contient un `sf-dropdown-label`, un `sf-dropdown-field` et un `sf-list`.

- Donnez à `sf-dropdown` une taille (`sf-dropdown--size-{size}`), une variante de champ (`sf-dropdown--outlined` ou `sf-dropdown--filled`), un affichage de sélection (`sf-dropdown--text` ou `sf-dropdown--tag`) et `flex flex-col`. L'attribut `value` définit la sélection initiale comme des valeurs de machine séparées par des virgules.
- Mettez le texte de l'étiquette dans `sf-dropdown-text` à l'intérieur de `sf-dropdown-label`.
- Appliquez `cursor-pointer items-cross-center transition flex relative` sur `sf-dropdown-field`. Incluez un `input` de type `hidden` avec `sf-dropdown-hidden-input` et un `name` pour soumettre la sélection, un texte `input` avec un `placeholder` et un commutateur `sf-icon-button … absolute` avec un icône `keyboard_arrow_down`.
- Nest `sf-list-container-wrap`, `sf-list-container` et `sf-list-item` à l'intérieur de `sf-list` dans cet ordre. Chaque option a une valeur de machine en `data-value` et une étiquette à l'intérieur de `sf-list-item-container`.
- Le script connecte le bouton à la liste, définit les rôles et les états, affiche la sélection dans le champ et expédie automatiquement les événements.

## Variantes

### Apparence du champ

`sf-dropdown--outlined`, `sf-dropdown--filled` • [référence](#classes)

Utilisez `sf-dropdown--outlined` pour un champ avec bordure ou `sf-dropdown--filled` pour un fond teinté. Le champ utilise le rayon des contrôles (`--sf-radius--ui`), le panneau le grand rayon des surfaces (`--sf-radius--surface`). Un champ à fond teinté prend l’aspect de la variante à bordure à l’ouverture ou lorsqu’il reçoit le focus. Choisissez le même style que pour les autres champs du formulaire.

:::example {id="components/dropdown/variants" label="Champs avec bordure et champs à fond plein"}
:::

### Afficher la sélection

`sf-dropdown--text`, `sf-dropdown--tag` • [référence](#classes)

`sf-dropdown--text` affiche les étiquettes sélectionnées comme texte. `sf-dropdown--tag` affiche des étiquettes séparées. L'attribut `multiple` permet une sélection multiple et est activé par défaut pour `sf-dropdown--tag`. Le champ caché soumet les valeurs comme une chaîne séparée par des virgules.

Enlevez une balise avec son bouton de fermeture ou en sélectionnant à nouveau son option. Les étiquettes longues tronquent avec une ellipse. Les balises enveloppent sans couvrir le bouton de bascule.

:::example {id="components/dropdown/tags" label="Libellés textuels et étiquettes"}
:::

### Taille

`sf-dropdown--size-1/2`, `sf-dropdown--size-1`, `sf-dropdown--size-2` • [référence](#classes)

Les trois tailles correspondent aux champs de formulaire: `sf-dropdown--size-1/2`, `sf-dropdown--size-1` et `sf-dropdown--size-2`. La taille change la hauteur, le espacement intérieur, le texte, les options de liste et commutation ensemble. Donnez les éléments de liste la classe `sf-list-item--size-…` correspondante. La version traite `1/3` et `3` comme `1/2` et `2` et enregistre un avertissement de console.

:::example {id="components/dropdown/sizes" label="Tailles 1/2, 1 et 2"}
:::

### Largeur

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [référence](#classes)

Choisissez la largeur du champ selon le contenu attendu. Sur l’échelle en caractères, `short` correspond à 20 caractères (date, numéro, code), `medium` à 28 (nom, téléphone) et `long` à 44 (chemin, e-mail, adresse). Appliquez la classe à `.sf-dropdown` : le champ adopte la plus petite des deux largeurs, celle indiquée ou celle de son conteneur. Avec un corps de 16 px, ces largeurs sont de 160, 224 et 352 px. En mode compact et sur téléphone, elles sont de 140, 196 et 308 px. Sans classe de largeur, le champ remplit son conteneur. Le composant Smart `sf-dropdown` génère la même classe avec `width="short | medium | long"` pour obtenir la bonne largeur dès le premier affichage.

:::example {id="components/dropdown/width" label="Largeur de la liste déroulante"}
:::

### Densité

À densité compacte (`data-sf-density="compact"` sur une région ou `<html>`), le champ, les lignes de liste et le texte rétrécissent par une taille. Un champ taille 1 devient 32 px de haut au lieu de 40 px.

:::example {id="components/dropdown/density" label="Densité régulière et compacte"}
:::

### Options de liste

Une option peut contenir du texte (`sf-list-item--text`), une icône (`sf-list-item--icon`), une case à cocher (`sf-list-item--checkbox`), un avatar (`sf-list-item--avatar`), ou une montre couleur (`sf-list-item--color`). Traiter les graphiques nichés comme décoratifs. L'ensemble de l'option reçoit la focus et la sélection. Le déroulant fournit le rôle d'option, l'interaction du clavier et `aria-selected`.

:::example {id="components/dropdown/options" label="Types d'options"}
:::

### Drapeaux dans les options

Placez un [drapeau](/fr/components/content/flag/) dans la position d'icône de `sf-list-item--icon`. Utilisez `sf-flag sf-flag--rect` avec un code de pays dans `data-country` et `aria-hidden="true"`. Le drapeau sélectionné apparaît également dans le champ. Écrivez le nom de langue dans cette langue et définissez `lang` sur l'option. Les drapeaux identifient les pays, spécifiez donc la variante régionale dans l'étiquette lorsque nécessaire, comme.English (UK).

:::example {id="components/dropdown/language" label="Sélection de la langue"}
:::

Pour un sélecteur de langue de site prêt à être fait, utilisez le composant Smart [Sélecteur de langue](/fr/smart/navigation/language/) (`sf-language`). Il affiche les langues dans leurs noms natifs, des liens vers l'URL pour chaque langue et change la langue de page. Il n'utilise aucun drapeau.

### Recherche

L’en-tête sans bordure `sf-list-search` aligne son icône et le texte de recherche sur les icônes et les libellés des lignes. Un séparateur occupe toute la largeur sous l’en-tête. L’en-tête reste fixe pendant le défilement des lignes. La recherche filtre sur les libellés visibles et conserve les valeurs destinées au programme. Ajoutez-la à partir de dix entrées ; elle est superflue sur une courte liste. La même règle s’applique à `<sf-dropdown>`.

```html
<div class="sf-list sf-list--size-1 flex flex-col">
  <label class="sf-list-search">
    <i class="sf-icon sf-list-search-icon" aria-hidden="true">recherche</i>
    <input class="sf-list-search-input" type="text" aria-label="Recherche dans la liste" placeholder="Recherche">
  </label>
  <div class="sf-list-container-wrap">…</div>
</div>
```

:::example {id="components/dropdown/search" label="Liste consultable"}
:::

### Groupes

Commencez un groupe avec `sf-list-heading` contenant du texte dans `sf-list-heading-container`. Les éléments en dessous sont lus ensemble sans répéter le nom de groupe pour chaque option. Le titre ne peut pas être sélectionné ou concentré.

:::example {id="components/dropdown/groups" label="Options regroupées"}
:::

### Déclencheur personnalisé

Utilisez un autre contrôle pour ouvrir la liste, comme un bouton icône dans un titre de groupe ou un bouton plus dans une barre d'outils. Mettez-le dans `sf-dropdown-trigger` à la place de `sf-dropdown-field`. Le composant gère l'activation et laisse l'apparence au déclencheur. `sf-list--free-width` permet à la liste d'avoir une largeur indépendante du déclencheur.

L'exemple utilise également une grille. `sf-list-container--grid` présente six éléments par ligne par défaut. Définissez le nombre de colonnes avec `--sf-list-container--columns` et la hauteur de grille défileable avec `--sf-dropdown--grid-height`. Chaque élément de grille affiche une image et conserve son étiquette comme nom de recherche et la pointe d'outils `title`.

:::example {id="components/dropdown/trigger" label="Déclencheur personnalisé"}
:::

### Position de la liste

La liste ouverte utilise la couche supérieure native de l’API Popover : ni les conteneurs qui rognent leur contenu ni les boîtes de dialogue modales ne la masquent. Elle s’ouvre sous le champ, passe au-dessus si l’espace manque, se décale vers l’intérieur près des bords de la fenêtre et limite sa hauteur à l’espace libre. Définissez `portal="false"` pour la conserver dans le flux de la page.

:::example {id="components/dropdown/portal" label="Position de la liste"}
:::

## États

### Sélectionné, désactivé et requis

Le script attribue `selected` et `aria-selected="true"` aux options selon l’attribut `value` ou le choix de l’utilisateur. Pour désactiver toute la liste déroulante, appliquez `disabled` à la racine (attribut ou classe). Pour une seule option, utilisez la classe `disabled`. Définissez `required` pour rendre le champ obligatoire et donnez à l’astérisque du libellé la classe `sf-dropdown-required`. La réinitialisation du formulaire rétablit la sélection initiale.

:::example {id="components/dropdown/states" label="Champ requis"}
:::

### Erreur

Appliquez `error` sur la racine pour le même style d'erreur qu'un [champ texte](/fr/components/forms/inputs/). La bordure et l'étiquette prennent la couleur d'erreur. Placez un `sf-dropdown-message` sous le champ, une taille de texte plus petite, sans icône. Liez le message avec `aria-describedby` et mettez `aria-invalid="true"` sur le champ. L'erreur reste visible sur le hover, sur le focus et pendant l'ouverture.

:::example {id="components/dropdown/error" label="Erreur de sélection"}
:::

## Accessibilité

- Le `sf-dropdown-label` visible nomme le champ. Le script connecte le bouton et y liste. Utilisez `placeholder` uniquement comme une indication.
- La commutation reçoit `aria-haspopup="listbox"`, `aria-expanded` et `aria-controls`. La liste reçoit `role="listbox"` et `aria-multiselectable`. Options reçoivent `role="option"`, `aria-selected` et `aria-disabled`.
- L'onglet concentre la commutation. En bas, vers le haut, Entrée, ou Espace ouvre la liste. Dans la liste, les touches flèches se déplacent entre les options, Accueil et Fin se déplacent vers le premier et dernier et Entrée et Espace sélectionner. Escape ferme la liste. L'onglet ferme et continue à travers la page.
- Masquer les icônes, les drapeaux et les cases à l'intérieur des options avec `aria-hidden="true"`.

## JavaScript

Le script charge automatiquement pour chaque `.sf-dropdown`, y compris les instances ajoutées ultérieurement. Il saute les racines rendues par le composant Smart `<sf-dropdown>`.

Lors d’une sélection, la racine émet un événement `change` qui remonte dans le DOM. Son `detail` contient `value` et `label` pour l’option choisie, l’ensemble des `values` sélectionnés, ainsi que `item`, `root` et `multiple`. Retirer une étiquette avec sa croix émet le même événement avec `value` et `label` vides, et `item: null`.

:::example {id="components/dropdown/change" label="Ville et délai de livraison" preview=sandbox log="change" log_open=true}
:::

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-dropdown` |
| Éléments | `sf-dropdown-field`, `sf-dropdown-field-visual`, `sf-dropdown-label`, `sf-dropdown-message`, `sf-dropdown-option-dot`, `sf-dropdown-option-ink--error`, `sf-dropdown-placeholder`, `sf-dropdown-required`, `sf-dropdown-tag-container`, `sf-dropdown-text`, `sf-dropdown-trigger`, `sf-dropdown-value` |
| Modificateurs | `sf-dropdown--band`, `sf-dropdown--filled`, `sf-dropdown--outlined`, `sf-dropdown--tag`, `sf-dropdown--text` |
| Tailles | `sf-dropdown--size-1`, `sf-dropdown--size-1/2`, `sf-dropdown--size-1/3`, `sf-dropdown--size-2`, `sf-dropdown--size-3` |

Les listes de classes et de variables proviennent de la feuille de style distribuée avec le framework et sont mises à jour à chaque version.

## Variables

Les différentes parties du composant lisent ces variables internes, que les modificateurs définissent. Le tableau indique leur effet sur l’apparence. Leurs noms et leur fonctionnement peuvent changer. Pour personnaliser le projet, utilisez les jetons partagés. Pour modifier plus en profondeur un composant Smart, adaptez son gabarit (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-dropdown`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-dropdown--band-edge` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--band` définit `var(--sf-dropdown-band-edge, calc(var(--sf-px) * 0))`. | `--sf-dropdown--band-inset`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-dropdown--band-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--band` définit `var(--sf-dropdown-band-end, calc(var(--sf-px) * 0))`. | `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-inset` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--band` définit `calc(var(--sf-space-1/4) + var(--sf-space-1/2) + var(--sf-dropdown--band-edge))`. | `--sf-dropdown-field--padding-inline-start`, `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--band` définit `var(--sf-dropdown-band-radius, calc(var(--sf-px) * 0))`. | `--sf-dropdown-field--border-start-start-radius`, `--sf-dropdown-field--border-start-end-radius` |
| `--sf-dropdown--band-row` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--band` définit `var(--sf-ui-1--control-height)`. | `min-height`, `min-block-size` |
| `--sf-dropdown--inset` | `var(--sf-space-1)` | `--sf-field-action--inset`, `--sf-dropdown--value-inset`, `--sf-dropdown-field--padding-inline-end`, `--sf-dropdown-field--padding-inline-start`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--line-radius` | `min(var(--sf-dropdown-radius, var(--sf-dropdown--radius, var(--sf-radius--ui))), var(--sf-ui-1--control-height) / 2)` | `--sf-dropdown--value-inset`, `--sf-dropdown--tag-radius`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--search-padding` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown .sf-list > .sf-list-search` définit `calc(var(--sf-dropdown--inset, var(--sf-space-1)) - var(--sf-space-1/4) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius, var(--sf-radius-1/2)) - var(--sf-radius-1/2)) / 2)`. | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-dropdown--tag-picture` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container .sf-tag.sf-tag--inline.sf-tag--inline > .sf-avatar` définit `max(var(--sf-b6), calc(var(--sf-dropdown-tag-line--box) - 2 * var(--sf-space-1/4)))`. | `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height` |
| `--sf-dropdown--tag-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown .sf-dropdown-tag-container` définit `var(--sf-tag-radius, max(var(--sf-radius-1/2), var(--sf-dropdown--line-radius) - var(--sf-space-1/4)))`. | `--sf-tag--border-top-left-radius`, `--sf-tag--border-top-right-radius`, `--sf-tag--border-bottom-left-radius`, `--sf-tag--border-bottom-right-radius` |
| `--sf-dropdown--value-inset` | `calc(var(--sf-dropdown--inset) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-dropdown-field--padding-inline-start` |
| `--sf-dropdown-field--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field` définit `var(--sf-dropdown-background-color, var(--sf-transparent))`. | `background-color` |
| `--sf-dropdown-field--border` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown .sf-dropdown-field` définit `var(--sf-px) solid`. | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field` définit `var(--sf-dropdown-border-color, var(--sf-outline))`. | `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-end-end-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field` définit `0`. | `border-end-end-radius` |
| `--sf-dropdown-field--border-end-start-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field` définit `0`. | `border-end-start-radius` |
| `--sf-dropdown-field--border-start-end-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field` définit `var(--sf-dropdown--band-radius)`. | `border-start-end-radius` |
| `--sf-dropdown-field--border-start-start-radius` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field` définit `var(--sf-dropdown--band-radius)`. | `border-start-start-radius` |
| `--sf-dropdown-field--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field` définit `var(--sf-space-1/4)`. | `gap` |
| `--sf-dropdown-field--line-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--filled.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field` définit `var(--sf-dropdown-border-color, var(--sf-outline))`. | `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--padding-bottom` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field` définit `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))`. | `padding-bottom` |
| `--sf-dropdown-field--padding-inline-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field` définit `var(--sf-ui-1/2--space-x)`. | `padding-inline-end`, `inset-inline-end` |
| `--sf-dropdown-field--padding-inline-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field` définit `var(--sf-ui-1/2--space-x)`. | `padding-inline-start` |
| `--sf-dropdown-field--padding-top` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field` définit `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))`. | `padding-top` |
| `--sf-dropdown-input--color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text input` définit `var(--sf-on-surface)`. | `color` |
| `--sf-dropdown-input--font-family` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input` définit `var(--sf-text--family)`. | `font-family` |
| `--sf-dropdown-input--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input` définit `var(--sf-text-size-1)`. | `font-size`, `--sf-dropdown-placeholder--font-size` |
| `--sf-dropdown-input--font-weight` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input` définit `var(--sf-font-weight-regular)`. | `font-weight` |
| `--sf-dropdown-input--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input` définit `var(--sf-text-height-1)`. | `line-height`, `--sf-dropdown-placeholder--line-height` |
| `--sf-dropdown-input--padding-inline-end` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input` définit `var(--sf-text-size-4)`. | `padding-inline-end` |
| `--sf-dropdown-input--padding-inline-start` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input` définit `var(--sf-ui-1--text-space-x)`. | `padding-inline-start` |
| `--sf-dropdown-label--background-color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown .sf-dropdown-label` définit `transparent`. | `background-color` |
| `--sf-dropdown-label--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown .sf-dropdown-label` définit `var(--sf-space-1/4)`. | `gap` |
| `--sf-dropdown-message--color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.error .sf-dropdown-message` définit `var(--sf-error)`. | `color` |
| `--sf-dropdown-message--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message` définit `var(--sf-text-size-1/3)`. | `font-size` |
| `--sf-dropdown-message--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message` définit `var(--sf-text-height-1/3)`. | `line-height` |
| `--sf-dropdown-placeholder--color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown .sf-dropdown-field input::-webkit-input-placeholder` définit `var(--sf-on-surface-variant)`. | `color` |
| `--sf-dropdown-placeholder--font-family` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder` définit `var(--sf-text--family)`. | `font-family` |
| `--sf-dropdown-placeholder--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder` définit `var(--sf-text-size-1)`. | `font-size` |
| `--sf-dropdown-placeholder--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder` définit `var(--sf-text-height-1)`. | `line-height` |
| `--sf-dropdown-required--color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown .sf-dropdown-required` définit `var(--sf-on-surface)`. | `color` |
| `--sf-dropdown-required--font-family` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown .sf-dropdown-required` définit `var(--sf-text--family)`. | `font-family` |
| `--sf-dropdown-required--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required` définit `var(--sf-text-size-1/2)`. | `font-size` |
| `--sf-dropdown-required--font-weight` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown .sf-dropdown-required` définit `var(--sf-font-weight-regular)`. | `font-weight` |
| `--sf-dropdown-required--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required` définit `var(--sf-text-height-1/2)`. | `line-height` |
| `--sf-dropdown-tag-container--gap` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container` définit `var(--sf-gap--tags)`. | `gap` |
| `--sf-dropdown-tag-line--box` | `var(--sf-dropdown-tag-line--height)` | `--sf-tag--line`, `--sf-dropdown--tag-picture`, `height`, `block-size`, `width`, `inline-size`, `margin-top`, `margin-bottom`, `margin-block`, `max-height`, `max-block-size`, `--sf-flag--size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-dropdown-tag-line--height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1/2` définit `var(--sf-text-height-1/2)`. | `--sf-dropdown-tag-line--box` |
| `--sf-dropdown-text--color` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown .sf-dropdown-text` définit `var(--sf-on-surface)`. | `color` |
| `--sf-dropdown-text--font-family` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown .sf-dropdown-text` définit `var(--sf-text--family)`. | `font-family` |
| `--sf-dropdown-text--font-size` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text` définit `var(--sf-text-size-1/2)`. | `font-size` |
| `--sf-dropdown-text--font-weight` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown .sf-dropdown-text` définit `var(--sf-font-weight-regular)`. | `font-weight` |
| `--sf-dropdown-text--line-height` | Aucune valeur par défaut. Exemple de modificateur : `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text` définit `var(--sf-text-height-1/2)`. | `line-height` |

## Voir aussi

- [Menu contextuel](/fr/components/navigation/context-menu/)
- [Composante déroulante intelligente](/fr/smart/navigation/dropdown/)
- [Composante intelligente du sélecteur de langue](/fr/smart/navigation/language/)
