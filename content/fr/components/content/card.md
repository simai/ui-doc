---
title: "Carte"
description: "Regroupez des blocs de contenu sur une surface à fond plein, avec une bordure fine et des angles arrondis."
profile: reference
---

# Carte

:badge[sf-card]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

Une carte regroupe du contenu, par exemple un titre, un paragraphe, une liste et une action, sur une surface distincte à bordure fine et aux angles arrondis. Utilisez-la pour faire ressortir un ensemble dans la page : un article du catalogue, une offre tarifaire ou un élément de fil d’actualité. Le composant n’utilise aucun script JavaScript propre.

## Exemple

:::example {id="components/card/overview" label="Carte avec titre"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal : `<div class="sf-card">` contenant les blocs de contenu.

- Les blocs forment une seule colonne avec un espace uniforme pris du jeton d'espacement de texte contenu (`--sf-content--space-text`).
- La carte réinitialise les marges d'enfant de sorte que les titres et les paragraphes n’ajoutent pas leur espacement de page habituel.
- Une carte n'a pas de sémantique propre. Si son contenu est un article ou un lien, placez cet élément dans la carte.

Le bloc de contenu `content.card` utilise ce composant (`props.variant` : `default` ou `plain`). Un `content.grid` contenant des cartes les organise en colonnes. Voir [Blocs de contenu](/fr/guide/layouts/content-and-data/content-types/).

## Variantes

### Sans bordure

`sf-card--plain` • [Référence](#classes)

Utilisez `sf-card--plain` pour garder la mise en page de la colonne sans remplissage, bordure ou espacement intérieur. Cela fonctionne pour une grille de carte qui n'a pas besoin de cadres.

:::example {id="components/card/plain" label="Cartes avec et sans bordure"}
:::

### Composition

Utilisez des blocs de contenu ordinaires à l'intérieur de la carte, comme un titre, des paragraphes, une liste et un bouton. Ils forment une colonne avec le vide de texte standard. La carte n'a pas besoin de pièces spéciales. Utilisez `sf-button--full-width` pour un bouton de largeur complète.

:::example {id="components/card/composition" label="Carte d’offre tarifaire"}
:::

### Grille de cartes

Une grille établit des cartes en une colonne sur un téléphone et en deux ou trois colonnes à des tailles plus larges. Marquer une collection de cartes similaires comme une liste `ul`. Liez le titre pour qu'un lecteur d'écran annonce le titre au lieu de la carte entière.

:::example {id="components/card/grid" label="Trois cartes d'articles dans une liste"}
:::

## Accessibilité

Dans le mode couleurs forcées, la bordure utilise `CanvasText`.
## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-card` |
| Éléments | `sf-card-header` |
| Modificateurs | `sf-card--plain` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-card`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Description | Valeur par défaut |
|:---|:---|:---|
| `--sf-card-background-color` | Remplissez la carte. | `var(--sf-surface-card)` |
| `--sf-card-color` | Couleur du texte de la carte. | `var(--sf-on-surface)` |
| `--sf-card-border-color` | Couleur de bordure de carte. | `var(--sf-outline-variant)` |
| `--sf-card-border-width` | Largeur de la carte. | `var(--sf-px)` |
| `--sf-card-radius` | Le rayon de la carte. | `var(--sf-radius--surface)` |
| `--sf-card-padding-block` | Espacement intérieur au-dessus et au-dessous du contenu. | `var(--sf-space-2)` |
| `--sf-card-padding-inline` | Padding à gauche et à droite du contenu. | `min(var(--sf-space-2), 8%)` |
| `--sf-card-gap` | Écart entre les blocs de contenu. | `var(--sf-content--space-text)` |
| `--sf-card-title-size` | Taille de la police du titre de la carte. | `var(--sf-heading-6--size)` |
| `--sf-card-title-weight` | Poids de la police de titre de la carte. | `var(--sf-text--font-weight-6)` |

```css
.sf-card {
  --sf-card-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-card`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-card--radius` | `var(--sf-card-radius, var(--sf-radius--surface))` | `border-radius`, `border-start-start-radius`, `border-start-end-radius` |

## Voir aussi

- Recettes: [Carte d'enregistrement](/fr/recipes/edit/record-card/), [Tableau de bord des carreaux](/fr/recipes/notify/dashboard/), [Formulaire de configuration](/fr/recipes/edit/settings-form/)
