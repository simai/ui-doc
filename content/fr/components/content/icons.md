---
title: "Icônes"
description: "Affichez un glyphe Material Symbols avec une taille, une graisse et une couleur issues des échelles du Framework."
profile: reference
---

# Icônes

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.2]{variant=outline scheme=on-surface size=1/2}

Une icône aide les utilisateurs à reconnaître une action ou une section, comme une poubelle pour Supprimer ou un équipement pour Paramètres. Placez-la à côté d'une étiquette ou dans un bouton avec un symbole familier. Utilisez un [icône en vedette](/fr/components/content/featured-icon/) pour ajouter un fond coloré.

## Exemple

:::example {id="components/icons/overview" label="Signification de l'icône"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal : `<i class="sf-icon" aria-hidden="true">favorite</i>` est un élément avec la classe `sf-icon` contenant un nom de symbole.

- Utilisez un nom du catalogue des symboles matériels, écrit en lettres latines avec `_`, tel que `arrow_upward` ou `check_circle`.
- Sans classe de taille, l'icône utilise la taille `3`. Les boutons intérieurs, les champs et les autres composants, le composant définit la taille de l'icône.
- L'icône hérite de sa couleur de texte (`currentColor`). Appliquer une utilitaire de couleur à l'icône ou à son parent pour la modifier.
- Le chargeur d'icônes Framework ajoute `sf-icon-loaded` lorsque la police est prête. Jusqu'à ce que l'icône reste cachée pour empêcher son nom de clignoter à l'écran. Omettre cette classe de balisage manuscrit.

## Variantes

### Famille

`sf-icon--rounded`, `sf-icon--sharp` • [Référence](#classes)

La famille par défaut est définie. Utilisez `sf-icon--rounded` pour arrondi, avec des bouts de course arrondis, ou `sf-icon--sharp` pour Sharp, avec des coins tranchants. Gardez la même famille tout au long d'une interface.

:::example {id="components/icons/families" label="Familles d'icônes"}
:::

### Graisse

`sf-icon--weight-thin` • [Référence](#classes)

Utilisez `sf-icon--weight-thin`, `-extra-light`, `-light`, `-regular` (par défaut), `-medium`, `-semi-bold`, ou `-bold` pour fixer le poids de la course. Choisissez un poids proche de celui du texte adjacent.

:::example {id="components/icons/weights" label="Graisse des icônes"}
:::

### Remplissage

`sf-icon--filled` • [Référence](#classes)

Utilisez `sf-icon--filled` pour un symbole rempli. Une icône remplie peut indiquer un état sélectionné à côté d'un contour non sélectionné, tel qu'un favori enregistré.

:::example {id="components/icons/fill" label="Icônes en contour et icônes pleines"}
:::

### Taille

Sans classe de taille, une icône a la taille de celle d’un bouton de taille 1 : 24 px, ou 20 px sur téléphone. Les classes `sf-icon--size-1/4` à `sf-icon--size-7` utilisent l’ancienne échelle. Les tailles `1` à `4` correspondent aux tailles de bouton 1/3, 1/2, 1 et 2 (16, 20, 24 et 28 px sur ordinateur). Les autres tailles descendent d’un niveau sur téléphone. Cette numérotation reste la valeur par défaut jusqu’au 1ᵉʳ janvier 2027.

:::example {id="components/icons/sizes" label="Anciennes tailles d’icônes"}
:::

Les nouvelles tailles d’icône suivent l’échelle des contrôles. Définissez `data-sf-icon-scale="ladder"` sur une zone ou sur `<html>`. Les classes `sf-icon--size-1/3`, `1/2`, `1`, `2` et `3` correspondent à 16, 20, 24, 28 et 36 px. Sur téléphone et dans les zones compactes, chaque taille descend d’un niveau (12, 16, 20, 24 et 28 px) et reste distincte des autres. La taille optique suit celle de l’icône.

:::example {id="components/icons/ladder" label="Échelle de taille"}
:::

Une icône en ligne est située au centre de la ligne sans augmenter sa hauteur. L'écart entre une icône et son étiquette est de 12 px (`gap-1/2`), ou 8 px sur les téléphones et dans les régions compactes. À l'intérieur du texte en cours d'exécution, l'écart entre une icône et un mot est de 4 px.

### Couleur

Utilitaires de couleur: `color-on-surface` pour le texte primaire, `color-on-surface-variant` pour le texte secondaire, `color-primary` pour l'accent et `color-success`, `color-warning` et `color-error` pour les statuts.

:::example {id="components/icons/color" label="Couleurs des icônes"}
:::

### Rotation

`sf-icon--rotate-315` • [Référence](#classes)

`sf-icon--rotate-45` par `sf-icon--rotate-315` tourne le symbole autour de son centre en incréments de 45°, de sorte qu'une flèche peut pointer dans n'importe quelle direction.

:::example {id="components/icons/rotation" label="Rotation des icônes"}
:::

## Accessibilité

- Masquer une icône à côté du texte avec `aria-hidden="true"`.
- Donnez une icône significative sans étiquette `role="img"` et un `aria-label` court. Masquer une icône dans un bouton et donner le nom accessible au bouton.
- Communiquez l'état avec le texte adjacent ou un nom accessible ainsi que la couleur des icônes.
- Sur les pages droite à gauche, le Framework reflète des symboles directionnels tels que flèches, chevrons, Send et Annuler. Surpassez ce comportement avec `data-mirror="off"`, `"on"`, ou `"auto"` sur l'icône.
- Dans les thèmes sombres, les icônes utilisent des traits légèrement plus minces (axe GRAD −25) pour compenser les traits légers qui apparaissent plus lourds sur un fond sombre.

## JavaScript

Loader repère les icônes sur la page et demande au service d’icônes une police contenant uniquement les symboles nécessaires. Chaque requête renvoie une police qui couvre toutes les icônes repérées jusque-là. L’arrivée d’une nouvelle icône, par exemple celle d’un nœud d’arborescence ou d’une entrée de menu fournie par le serveur, nécessite une autre requête. Déclarez les icônes prévues à l’avance pour les inclure dès la première requête.

```html
<script>
  fenêtre.SF_BOOT_CONFIG = {
    icônes: {preload: ['article', 'library_books', {icon: 'star', filled: true} ]},
  };
</script>
```

Chaque entrée est un nom d'icône ou un objet `{icon, weight, filled, grade, opticalSize, type}`. Les composants qui découvrent des icônes à l'exécution passent les mêmes types d'entrées à `SF.Loader.preloadIcons([...])`.

Pendant que la police est chargée, la racine de page a `data-sf-icons="subset-pending"` et les icônes restent cachées. Le Loader gère à la fois cet attribut et `sf-icon-loaded`. Ne les configurez pas manuellement.

### Sans le service d'icônes

Le service d'icône accélère le chargement. Pour utiliser une configuration alternative, définissez l'une des options suivantes avant `core.js` afin que le Loader la lise au démarrage.

```html
<script>
  window.sfPath = '/fw/';
  flowen.SF_BOOT_CONFIG = {icons: {enabled: false} };
</script>
```

- `icons.enabled = false` désactive la génération d’un sous-ensemble de symboles : il n’y a plus ni requête ni attente pour `subset-pending`. La feuille de style des icônes charge la police Material Symbols complète fournie dans `<sfPath>/component/icons/fonts/`. Cette configuration fonctionne hors ligne ; la police complète pèse environ 409 Ko. L’icône reçoit `sf-icon-loaded` et ne s’affiche qu’après chargement de la police. Le texte d’une ligature comme `error` ou `upload_file` n’apparaît donc pas brièvement à l’écran. Le même marquage s’applique aux icônes ajoutées par la suite et à `<sf-icon>`.
- `icons.subsetHost = 'https://icons.example.com'` utilise le même mécanisme avec votre propre service de subset.
- `icons.fallbackFonts = {outlined, rounded, sharp}` (ou `icons.fallbackFontUrl` pour une police unique) définit l'emplacement des polices entières stockées en dehors de `<sfPath>/component/icons/fonts/`.
- `icons.staticSubset = {icons: [...], weights, fill, grade, optical_size, type}` fournit une liste d'icônes de compilation. Le Loader fait une demande pour exactement ces icônes sans numériser la page. Cette option nécessite toujours l'accès au service.

La distribution contient les polices référencées par les chemins locaux : `component/icons/fonts/MaterialSymbols-Outlined.woff2` et deux fichiers OTF pour `rounded` et `sharp`.

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-icon` |
| Éléments | `sf-icon-bold`, `sf-icon-extra-light`, `sf-icon-filled`, `sf-icon-light`, `sf-icon-loaded`, `sf-icon-medium`, `sf-icon-regular`, `sf-icon-rounded`, `sf-icon-semi-bold`, `sf-icon-shape`, `sf-icon-solid`, `sf-icon-thin` |
| Modificateurs | `sf-icon--filled`, `sf-icon--rotate-135`, `sf-icon--rotate-180`, `sf-icon--rotate-225`, `sf-icon--rotate-270`, `sf-icon--rotate-315`, `sf-icon--rotate-90`, `sf-icon--rounded`, `sf-icon--sharp`, `sf-icon--weight-bold`, `sf-icon--weight-extra-light`, `sf-icon--weight-light`, `sf-icon--weight-medium`, `sf-icon--weight-regular`, `sf-icon--weight-semi-bold`, `sf-icon--weight-thin` |
| Tailles | `sf-icon--size-1`, `sf-icon--size-1/2`, `sf-icon--size-1/3`, `sf-icon--size-1/4`, `sf-icon--size-2`, `sf-icon--size-3`, `sf-icon--size-4`, `sf-icon--size-5`, `sf-icon--size-6`, `sf-icon--size-7` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-icon`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Description | Valeur par défaut |
|:---|:---|:---|
| `--sf-icon-color` | Couleur du symbole sauf si le composant environnant fournit le sien. Boutons, champs et menus définissent les couleurs pour leurs icônes. Sinon, `currentColor` s'applique. | `currentColor` |
| `--sf-icon-glyph-size` | Taille, largeur et hauteur de la police du symbole. | `var(--sf-icon-size-3)`, selon la taille |
| `--sf-icon-weight` | Axe de graisse de la police (wght), de 100 à 700. | `var(--sf-weight--regular)`, selon le poids |
| `--sf-icon-fill` | Axe de remplissage de la police (FILL) : 0 pour le contour, 1 pour le solide. | `0`, selon le remplissage |
| `--sf-icon-line-height` | Bloc en ligne pour le symbole. | `1` |

```css
.sf-icon {
  --sf-icon-color: currentColor;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-icon`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-icon--fill` | `0` | `font-variation-settings` |
| `--sf-icon--font-family` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:root[data-sf-icons=subset-pending] .sf-icon` : `"Material Symbols Outlined Subset"` | `font-family` |
| `--sf-icon--font-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-icon--size-1/4` : `var(--sf-icon-size-1/4)` | `font-size`, `width`, `inline-size` |
| `--sf-icon--grade` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.theme-dark` : `-25` | `font-variation-settings` |
| `--sf-icon--height` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-icon--size-1/4` : `var(--sf-icon-size-1/4)` | `height`, `vertical-align` |
| `--sf-icon--ladder-1` | Sans valeur par défaut. Définie par des modificateurs, par exemple `[data-sf-icon-scale=ladder]` : `var(--sf-c0)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-2` | Sans valeur par défaut. Définie par des modificateurs, par exemple `[data-sf-icon-scale=ladder]` : `var(--sf-c2)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-3` | Sans valeur par défaut. Définie par des modificateurs, par exemple `[data-sf-icon-scale=ladder]` : `var(--sf-c4)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--line-height` | `1` | `line-height` |
| `--sf-icon--optical-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-icon--size-1/4` : `20` | `font-variation-settings` |
| `--sf-icon--text-middle` | Sans valeur par défaut. Définie par des modificateurs, par exemple `:where(:has(> .sf-icon))` : `var(--sf-text--middle)` | `vertical-align` |
| `--sf-icon--weight` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-icon--weight-thin` : `var(--sf-weight--thin)` | `font-weight` |
| `--sf-icon--width` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-icon--size-1/4` : `var(--sf-icon-size-1/4)` | `width` |

## Voir aussi

- [Icône mise en avant](/fr/components/content/featured-icon/)
- [Boutons à icône](/fr/components/actions/icon-buttons/)
- [Composante intelligent pour icônes](/fr/smart/content/icons/)
