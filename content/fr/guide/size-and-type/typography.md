---
title: "Typographie"
description: "Choisissez un rôle typographique dans le balisage pour harmoniser le corps du texte, la hauteur de ligne, la famille et la graisse de police."
---

# Typographie

SIMAI Framework définit des rôles typographiques. Indiquez dans le balisage la fonction du texte : le rôle fournit son corps, sa hauteur de ligne et son style. Modifier une variable commune met à jour la typographie dans toute l’interface.

## Choisissez un rôle de texte

Choisissez un rôle selon l'objectif **du texte**, comme un titre, un paragraphe ou une étiquette. Le rôle fournit sa taille de police, sa hauteur de ligne, sa famille et son style à travers les tailles des affichages. Pour modifier une police ou une taille où que le rôle apparaît, mettez à jour ses variables.

Il y a quatre familles de rôles :

| Rôle | Objet | Tailles ou niveaux | Catégorie | Échelle des étapes |
|:---|:---|:---|:---|:---|
| Étiquette | Contrôler les étiquettes, les annotations et le texte de support | petites, moyennes, grandes | `.sf-label-small` par `.sf-label-large` | 1/4, 1/3, 1/2 ([fixe sur les tailles des viseurs](#différences-entre-libellés-et-corps-du-texte)) |
| Corps | Paragraphes | petites, moyennes, grandes | `.sf-body-small` par `.sf-body-large` | 1/2, 1, 2 |
| Rubrique | Titres de documents | 1–6 | `.sf-h-1` par `.sf-h-6` et `h1` – `h6` | 6, 5, 3, 2, 1, 1 ([Échelle des titres](#échelle-des-titres)) |
| Affichage | Texte et numéros courts et proéminents | 1–6 | `.sf-display-1` par `.sf-display-6` | 12, 11, 10, 9, 8, 7 |

Les étiquettes et le texte du corps utilisent des tailles nommées pour les distinguer des niveaux de la tête. Les niveaux de tête fonctionnent dans l'ordre décroissant de proéminence: `h1` est le plus grand et utilise l'étape `6`.

## Échelle des titres

Un en-tête de niveau inférieur ne dépasse jamais la taille d'un en-tête de niveau supérieur. Les deux niveaux supérieurs sont grands, puis les étapes se rapprochent. La taille de police de `h5` et `h6` correspond au texte du corps, avec un poids différent pour distinguer les en-têtes.

| Niveau | Étape | Taille de la police de bureau / hauteur de la ligne | Taille de police mobile / hauteur de ligne |
|:---|:---|---:|---:|
| `h1`, `.sf-h-1` | `6` | 36 / 40 | 24 / 28 |
| `h2`, `.sf-h-2` | `5` | 32 / 36 | 22 / 26 |
| `h3`, `.sf-h-3` | `3` | 24 / 28 | 18 / 24 |
| `h4`, `.sf-h-4` | `2` | 20 / 24 | 16 / 18 |
| `h5`, `.sf-h-5` | `1` | 16 / 18 | 14 / 16 |
| `h6`, `.sf-h-6` | `1` | 16 / 18 | 14 / 16 |

La hauteur de ligne des titres dépend de la famille `title`. Sur mobile, `h3` utilise le niveau 3 pour la taille de police et le niveau 4 pour la hauteur de ligne (voir [Hauteur de ligne](#hauteur-de-ligne)). Les marges ci-dessus et ci-dessous sont indépendantes de l'étape. Elles utilisent `--sf-heading--space-top` et `--sf-heading--space-bottom`. Voir [Texte par défaut](/fr/guide/size-and-type/default-text/).

:::example {id="guide/fundamentals/heading-ladder" label="Niveaux de la rubrique h1–h6"}
:::

Choisissez le niveau HTML selon la structure du document. Utilisez un [Catégorie de taille du titre](/fr/utilities/typography/title-size/) pour changer sa taille visuelle.

Cet exemple utilise trois rôles :

```html
<h2 class="sf-h-2">Rubrique de la section</h2>
<p class="sf-body-medium">Texte d'interface primaire.</p>
<span class="sf-label-small">Étiquette de support</span>
```

Pour un contrôle plus fin, utilisez des classes numériques allant de `.sf-text-1/4` à `.sf-text-12`, ou [Utilitaires `text-N`](/fr/guide/utilities/values/#échelle-d-espacement-de-l-interface). Chacune définit la taille de la police et la hauteur de ligne pour une étape.

## Échelle des corps de texte

L'échelle de texte réactive s'exécute de `1/4` à `12`. Sur le bureau, il dispose de trois gammes :

| Gamme | Étapes | Augmentation | Valeurs du bureau (px) |
|:---|:---|---:|:---|
| Petite | `1/4`–`1/2` | 2 px | 10, 12, 14 |
| Ordinaire | `1`–`6` | 4 px | 16, 20 … 36 |
| Grandes | `7`–`12` | 8 px | 40, 48 … 80 |

Sur mobile, les gammes régulières et grandes utilisent la moitié de l'incrément de bureau. La différence est la plus grande pour les tailles plus grandes: étape `12` est de 48 px sur mobile et 80 px sur le bureau. Les petites étapes sur mobile sont 10, 12 et 12 px.

Consultez le [Tableau des dimensions verticales](/fr/guide/size-and-type/vertical-sizing/) pour connaître la taille de la police et la hauteur de ligne à chaque étape des deux modes.

La plus petite étape de texte prise en charge est `1/4`. Les variables dépréciées `--sf-text--size-1/5`, `1/6`, et `1/7` n'ont pas la hauteur de ligne correspondante ou le rôle de texte. Évitez-les dans le nouveau code. Voir [Noms de variables historiques](/fr/guide/connection/updating/#anciens-noms-de-variables) pour la date de suppression.

Aucun rôle textuel n'utilise 13 px. Il existe sur l'échelle primitive comme `b3`.

## Hauteur de ligne

Le texte utilise deux familles de hauteur de ligne:

- **Le texte corporel** utilise `--sf-text--height-*`, environ 1,5 fois la taille de la police.
- **Les rubriques** utilisent `--sf-title--height-*`, environ 1,2 fois la taille de la police.

Arrondissez le résultat **vers le bas**, au multiple de 4 px inférieur ou, à partir de 80 px, au multiple de 8 px inférieur. Trois hauteurs de ligne de titres font exception : 18 px pour `--sf-title--height-1` sur ordinateur et `--sf-title--height-2` sur téléphone, et 26 px pour `--sf-title--height-5` sur téléphone. Prenons le niveau `6` sur ordinateur : le corps est de 36 px. Pour le texte courant, 36 × 1,5 = 54 donne une hauteur de ligne de 52 px. Pour le titre, 36 × 1,2 = 43,2 donne 40 px. Des lignes plus espacées facilitent le suivi d’un paragraphe ; des lignes resserrées préservent l’unité d’un titre sur deux lignes.

Les titres et le texte d'affichage utilisent la famille `title`. Les étiquettes et le texte du corps utilisent la famille `text`. Une classe numérique `text-N` utilise par défaut la hauteur de ligne du corps. Ajoutez `.heading` pour sélectionner la hauteur de ligne de tête tout en conservant la taille de la police :

```html
<div class="text-6 heading">Grand texte sur deux lignes</div>
```

[Utilitaires de hauteur de ligne](/fr/utilities/typography/line-height/) fournit également des valeurs sans unité : `line-none` (1), `line-tight` (1.25), `line-snug` (1.375), `line-normal` (1.5), `line-relaxed` (1.625) et `line-loose` (2).

## Différences entre libellés et corps du texte

Tailles des polices d'étiquette et de corps se chevauchent. Choisissez entre elles par comportement:

| Comportement | `body` | `label` |
|:---|:---|:---|
| Croît sur des écrans larges | Oui | Non |
| Inclut une marge inférieure au paragraphe | Oui | Non |

Le corps du texte d’un paragraphe augmente avec la largeur de lecture ; le paragraphe ménage aussi un espace avant le suivant. Un libellé reste lié à son contrôle. Ses dimensions (corps/hauteur de ligne) sont identiques dans les deux modes : 10/12 px pour `small`, 12/16 px pour `medium` et 14/20 px pour `large`. À titre de comparaison, `.sf-body-small` vaut 12/16 px sur écran étroit et 14/20 px sur écran large.

- Utiliser un rôle corporel pour le texte qui devrait croître avec le viseur.

## Familles et graisses de police

Réglez le corps, le cap et les polices avec `--sf-text--family`, `--sf-heading--family`, et `--sf-display--family`. Tous les trois par défaut à **Inter Variable** avec la même pile de repli :

```css
--sf-text--family: "Inter Variable", "Inter Fallback", system-ui, -apple-system,
  Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, "Segoe UI", sans-serif;
```

Le framework inclut les fichiers de police. Le navigateur les charge directement à partir de la distribution. Les fichiers sont divisés par script en utilisant `unicode-range`, de sorte que seuls les sous-ensembles nécessaires pour les caractères de la page sont téléchargés.

Avant le chargement d’Inter, le navigateur utilise `Inter Fallback`, une variante locale d’Arial aux métriques ajustées. Arial ordinaire couvre les graisses de 100 à 549, Arial Bold celles de 550 à 1000 : l’emphase reste visible avec la police de secours. Inter utilise `font-display: optional`. Lors de la première visite, la page peut conserver la police de secours si Inter arrive tard, sans décalage de mise en page. Aux visites suivantes, le navigateur peut utiliser immédiatement la version en cache. Le projet n’a pas à réserver de hauteur ni à précharger la police.

Utilisez ces jetons de graisse de police :

| Jeton | Poide | Jeton | Poide |
|:---|---:|:---|---:|
| `--sf-weight--thin` | 100 | `--sf-weight--semi-bold` | 600 |
| `--sf-weight--extra-light` | 200 | `--sf-weight--bold` | 700 |
| `--sf-weight--light` | 300 | `--sf-weight--extra-bold` | 800 |
| `--sf-weight--regular` | 400 | `--sf-weight--black` | 900 |
| `--sf-weight--medium` | 500 | | |

Les utilitaires et les éléments de base disposent aussi de noms courts : `--sf-font-weight-light` (300), `--sf-font-weight-regular` (400), `--sf-font-weight-medium` (500) et `--sf-font-weight-bold` (700). Par défaut, le texte courant utilise 400, les titres 700 et les grands titres de présentation 300. Les composants emploient 400 ou 500 pour les libellés, boutons et champs, et 600 ou 700 pour les éléments sélectionnés. Les grands titres `sf-display-*` utilisent 300. Fournissez les graisses 300, 400, 500, 600 et 700 ou une police à axe de graisse variable. Si une graisse manque, le navigateur la synthétise à partir de la variante disponible la plus proche, ce qui modifie le rendu. Les piles de polices système sont `--sf-mono`, `--sf-sans` et `--sf-serif`. Le code utilise `--sf-mono`.

L'Inter groupé couvre les extensions latin et latin, cyrillique, grec et vietnamien. Pour les scripts arabes, hébreux et asiatiques en dehors de cette couverture, le navigateur sélectionne un système de repli. Fournissez une police de projet si la page a besoin d'un visage spécifique pour ces scripts.

Les champs, boutons, listes et autres composants, y compris les composants intelligents, lisent tous `--sf-text--family`. Changer cette variable met également à jour les contrôles.

Pour remplacer la police de projet, remplacez les variables famille et poids. Les rôles, le comportement réactif et l’espacement restent intacts. Cet exemple charge une police de projet et l'applique aux trois familles :

```css
@font-face {
  font-family: "Project Sans";
  src: url("/assets/fonts/project-sans.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Project Sans", system-ui, sans-serif;
    --sf-heading--family: "Project Sans", system-ui, sans-serif;
    --sf-display--family: "Project Sans", system-ui, sans-serif;
  }
}
```

Les déclarations Inter `@font-face` restent dans `core.css`. Le navigateur ne télécharge un fichier de police que lorsque le texte de la page l'utilise. Si aucune famille ne sélectionne Inter, le navigateur saute ses fichiers.

Pour garder Inter tout en ajoutant un script il ne couvre pas, mettre une police pour ce script immédiatement après Inter dans la pile. Le navigateur sélectionne une police pour chaque caractère. Dans cet exemple, latin et cyrillique utilisent toujours Inter, tandis que l'arabe utilise la deuxième police :

```css
@font-face {
  font-family: "Project Arabic";
  src: url("/assets/fonts/project-arabic.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Inter Variable", "Project Arabic", "Inter Fallback", system-ui, sans-serif;
  }
}
```

Voir [Texte par défaut](/fr/guide/size-and-type/default-text/) pour les variables lues par le texte non classé et les styles par défaut pour les paragraphes, les listes et les titres.

## Longueur de la ligne

L’échelle de largeur de lecture exprime une longueur de ligne approximative en caractères : `--sf-measure-20`, `-28`, `-36`, `-44`, `-52`, `-64`, `-80` et `-96`. La largeur nominale d’un caractère (`--sf-measure--char`) correspond à la moitié du corps du texte. Chaque niveau vaut N fois cette unité. Avec un corps de 16 px, les largeurs sont de 160, 224, 288, 352, 416, 512, 640 et 768 px. Elles suivent la taille du texte en zone compacte, sur téléphone et lorsque la taille de police du navigateur change. Le nombre de caractères par ligne reste donc sensiblement constant.

| Étape | Utilisation |
|:---|:---|
| `--sf-measure-20` | Menu le plus étroit ou valeur courte comme une date, un numéro ou un code |
| `--sf-measure-28` | Valeur de longueur moyenne comme un nom ou un numéro de téléphone |
| `--sf-measure-36` | Menu le plus large |
| `--sf-measure-44` | Liste déroulante, panneau, formulaire, infobulles, texte d'aide, étiquette, panneau de taille `1/2`, ou une longue valeur telle qu'un chemin, un courriel ou une adresse |
| `--sf-measure-52` | Large formulaire pop-up, boîte de dialogue de confirmation, zone de notification ou panneau de taille `1` |
| `--sf-measure-64` | Taille `2` panneau ou chat message de bienvenue |
| `--sf-measure-80` | Dialogue de formulaire ou colonne de lecture |
| `--sf-measure-96` | Grande boîte de dialogue ou colonne de lecture large |

Limiter une colonne de lecture avec `measure-narrow`, `measure`, ou `measure-wide` (52, 80, ou 96 caractères). Voir [Longueur de la ligne](/fr/utilities/typography/text-max-width/). Utilisez [`w-measure-*` ou `max-w-measure-*`](/fr/utilities/sizes/width/) pour n'importe quelle étape. La largeur des champs suit leurs valeurs : `short` est 20 caractères, `medium` est 28, et `long` est 44. Voir [Largeurs des champs textuels](/fr/components/forms/inputs/#largeur).

## Liens

Les liens texte non classés utilisent `--sf-link`. Les états de hover, actifs et visités utilisent `--sf-link-hover`, `--sf-link-active`, et `--sf-link-visited`. Voir [Rôles des couleurs utilitaires](/fr/guide/colour/colour-roles/#rôles-des-couleurs-utilitaires). Le soulignement est décalé par `--sf-a3`. Les liens conservent leur [plan d'action](/fr/guide/size-and-type/focus/) pour la navigation clavier.

## Noms des variables

Les noms de l'échelle de texte de base utilisent un double tiret: `--sf-text--size-*`, `--sf-text--height-*`, et `--sf-title--height-*`. Utilisez ces formulaires dans votre code.

## Voir aussi

- [Rôles des couleurs utilitaires](/fr/guide/colour/colour-roles/#rôles-des-couleurs-utilitaires) — les couleurs de liaison et de focus.
- [Flux de texte](/fr/guide/size-and-type/spacing/#flux-de-texte) — espacement dans le texte en cours d'exécution.
- [Échelle d'interface](/fr/guide/utilities/values/#échelle-d-espacement-de-l-interface) — les utilitaires `text-N`.
- [Texte par défaut](/fr/guide/size-and-type/default-text/) — Styles Core pour le texte non classé.
- [Tableau des dimensions verticales](/fr/guide/size-and-type/vertical-sizing/) — Taille de la police et hauteur de la ligne à chaque étape.
