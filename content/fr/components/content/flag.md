---
title: "Drapeau"
description: "Affichez le drapeau d’un pays sous la forme d’une image pour un rendu identique sur toutes les plateformes."
profile: reference
---

# Drapeau

:badge[sf-flag]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

Un drapeau identifie un pays dans un champ téléphonique, une liste de pays, un prix ou une adresse. Utilisez une image pour un rendu cohérent sur les plateformes. La police de système rend le drapeau emoji, donc leur apparence varie ou ils peuvent apparaître comme deux lettres, comme sur Windows.

## Exemple

:::example {id="components/flag/overview" label="Drapeaux de pays"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal : un `<span class="sf-flag sf-flag--rect" data-country="ru">` vide.

- Définissez `data-country` sur un code de pays alpha-2 ISO 3166-1 de deux lettres dans les deux cas. Le script insère l'image `<img>`.
- Utilisez `sf-flag--rect` ou `sf-flag--circle` pour sélectionner le rapport d'actif et d'aspect. Le défaut est rectangulaire.
- Utilisez `data-alt` pour donner à l'image une alternative de texte. Sans elle, le drapeau est décoratif (voir Accessibilité).
- Utilisez `data-lazy="false"` pour charger le fichier immédiatement. Par défaut, chargez les drapeaux à mesure qu'ils approchent du fenêtre, de sorte qu'une longue liste de pays ne demande que des images voisines.
- Définissez `data-flag-base` sur l'élément ou un ancêtre pour utiliser un ensemble personnalisé. Correspondez à la disposition du répertoire Framework : `<base>/rect/<code>.svg`, `<base>/circle/<code>.svg` et `<base>/index.json` codes de liste pour chaque forme. Sans l'attribut, le temps d'exécution Framework fournit le chemin.

## Variantes

### Forme

`sf-flag--rect`, `sf-flag--circle` • [Référence](#classes)

Utilisez `sf-flag--rect`, le rectangle de 28 × 20 px proposé par défaut, dans les champs, listes et tableaux. Près d’un avatar, utilisez le cercle `sf-flag--circle` de 24 × 24 px. Les drapeaux circulaires ont leurs propres illustrations : le drapeau du Népal conserve sa forme et celui de Singapour son croissant et ses étoiles. Choisissez la forme par la classe et non par `border-radius`. Si la forme demandée n’est pas disponible pour un code, le script utilise l’autre forme et met la classe à jour.

Chaque forme supporte 247 codes. Pour 37 codes, l'œuvre vient de [icones-drapeau](https://github.com/lipis/flag-icons) sous la licence MIT, adaptée à cette palette de séries. Leurs versions circulaires sont recoupées à partir des rectangles. Voir le composant `flags/index.json` pour attribution.

:::example {id="components/flag/shapes" label="Drapeaux rectangulaires et circulaires"}
:::

### Taille

La variable publique `--sf-flag-size` règle la hauteur ; la largeur dépend des proportions de la forme. Par défaut, le drapeau rectangulaire correspond à une ligne de texte de taille 1/2 (20 px, ou 16 px sur téléphone et en mode compact). Le drapeau circulaire correspond à une ligne de taille 1 (24 ou 20 px). Choisissez une valeur de l’échelle, par exemple `var(--sf-text-height-1)`, et définissez la variable sur l’élément ou dans votre couche de styles. L’ancien nom `--sf-flag--size` est toujours pris en charge.

:::example {id="components/flag/sizes" label="Tailles des drapeaux"}
:::

## États

### Sans image

Jusqu'à ce qu'un fichier se charge ou si aucun code n'est spécifié, l'élément réserve ses dimensions avec un fond neutre pour éviter les changements de mise en page.

:::example {id="components/flag/state-empty" label="Drapeau sans image"}
:::

## Accessibilité

- Sans `data-alt`, l'image a `aria-hidden="true"` et un `alt` vide donc les lecteurs d'écran la sautent. Utilisez ceci lorsque le nom ou le code de pays apparaît à côté de l'image.
- Définissez `data-alt` sur le nom du pays uniquement lorsque l'image transmet des informations par elle-même, par exemple à côté d'un code d'appel téléphonique.
- Les drapeaux identifient les pays. Une langue peut être utilisée dans plusieurs pays et un pays peut avoir plusieurs langues. Afficher le nom du pays à côté d'un drapeau. Dans un sélecteur de langue, afficher chaque langue nom dans cette langue et appliquer `lang` sur son étiquette.
- Les coins arrondis et la fine bordure suivent le thème. La bordure `--sf-outline-variant` maintient les drapeaux blancs visibles sur la page.

:::example {id="components/flag/accessibility" label="Drapeaux avec étiquettes"}
:::

## JavaScript

Le script initialise les drapeaux sur la charge de page et lorsque de nouveaux drapeaux sont insérés. L'objet `SF.Flag` devient disponible avec le script du composant, que le Loader charge lorsqu'il trouve `.sf-flag` sur la page. Le composant n'émet aucun événement.

- `SF.Flag.render(element)` re dessine le drapeau. Appelez `render` après avoir changé de `data-country` ou de forme parce que le script n'observe pas ces changements.
- `SF.Flag.mount(element)` et `SF.Flag.mountAll(root)` initialisent un drapeau ou tous les drapeaux à l'intérieur de `root`, en respectant le chargement paresseux.

`SF.flag` fait référence au même objet.

```js
const flag = document.querySelector('#phone-country');
flag.dataset.country = 'de';
SF.Flag.render(flag);
```

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-flag` |
| Modificateurs | `sf-flag--circle`, `sf-flag--rect` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-flag`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Description | Valeur par défaut |
|:---|:---|:---|
| `--sf-flag-size` | La hauteur du drapeau est la longueur de l'échelle (var(--sf-icon-size-3). La largeur suit le rapport d'aspect. La hauteur par défaut utilise la propre image : 20 pour un rectangle (28×20) et 24 pour un cercle. | `var(--sf-icon-size-2)` |
| `--sf-flag-radius` | Rayon rectangulaire. Un cercle reste entouré lorsque la variable est débranchée. | `var(--sf-radius--ui)` |
| `--sf-flag-outline-color` | Bordure mince qui sépare un drapeau blanc d'une page blanche. | `var(--sf-outline-variant)` |
| `--sf-flag-outline-width` | Largeur de la bordure dessinée à l'intérieur du bord de l'image. | `var(--sf-px)` |
| `--sf-flag-placeholder-color` | Placeholder remplit pendant que l'image du drapeau se charge. | `var(--sf-surface-container)` |

```css
.sf-flag {
  --sf-flag-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-flag`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-flag--default-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-flag--circle` : `var(--sf-text-height-1)` | `--sf-flag--height` |
| `--sf-flag--height` | `var(--sf-flag-size, var(--sf-flag--size, var(--sf-flag--default-size, var(--sf-text-height-1/2))))` | `vertical-align`, `height`, `block-size`, `width`, `inline-size` |
| `--sf-flag--outline-color` | `var(--sf-flag-outline-color, var(--sf-outline-variant))` | `outline` |
| `--sf-flag--outline-width` | `var(--sf-flag-outline-width, var(--sf-px))` | `outline`, `outline-offset` |
| `--sf-flag--radius` | `var(--sf-flag-radius, var(--sf-radius--ui))` | `border-radius` |

## Voir aussi

- [Indicatif téléphonique](/fr/components/forms/country-code/)
