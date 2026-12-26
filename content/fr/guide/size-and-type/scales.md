---
title: "Échelles et unité de base"
description: "Choisissez une dimension dans les échelles communes, convertissez un niveau en pixels et déchiffrez les noms des valeurs adaptatives."
---

# Échelles et unité de base

Les dimensions du cadre proviennent d'échelles partagées. Cette page présente l'unité de base, l'échelle primitive et les noms d'étape utilisés sur les échelles réactives.

## Choisissez des valeurs parmi les échelles

Une échelle est un ensemble partagé de valeurs autorisées. Les échelles donnent à l'interface un rythme cohérent et permettent à un projet d'ajuster les dimensions en changeant une variable.

### Pourquoi utiliser des échelles ?

Un petit ensemble de dimensions ordonnées facilite la lecture de l'interface. Les échelles fournissent :

- **Rhythm.** L'espacement, les hauteurs et les tailles des polices suivent la même grille.
- **Modifications centralisées.** Changer une variable là où de nombreuses déclarations CSS dépendent de la même dimension.
- **Comportement responsable.** Un rôle change la valeur entre les modes mobile et bureau sans nécessiter une requête médiatique dans chaque composant. Voir [Dimensionnement adaptatif](/fr/guide/size-and-type/adaptive-sizing/).

### Trois niveaux de valeurs

| Niveau | Signification | Exemples | Quand l'utiliser |
|:---|:---|:---|:---|
| Primitifs | Étapes fixes sur l'échelle de base en `rem`, plus des valeurs spéciales | `--sf-b6`, `--sf-c2`, `--sf-px` | Une dimension exacte du système ou une base pour un jeton de projet |
| Échelles de réaction | Étapes nommées avec des valeurs mobiles et de bureau | `--sf-space-1`, `--sf-text--size-3`, `--sf-radius-2` | Interface et espacement de texte et dimensionnement |
| Rôles | Valeurs nommées pour leur objet | `--sf-content--space-block`, `--sf-heading-2--size`, `--sf-radius--surface`, `--sf-ui-1--control-height`, `--sf-focus--width` | La plupart des applications CSS |

Un rôle renvoie à une étape d'échelle, qui renvoie à une échelle primitive. Changer l'échelle change aussi les rôles qui en dépendent.

### Ordre de préférence

Lorsque vous choisissez une valeur dans le projet CSS, utilisez cette commande :

1. Un symbole d'utilité ou de rôle qui sert déjà le but.
2. Une étape réactive à l'échelle.
3. Un primitif de `--sf-a0` à `--sf-i9` pour une taille exacte.
4. Un jeton de projet qui renvoie à un jeton de cadre.

Règles :

- Éviter les dimensions numériques arbitraires dans l'application CSS.
- Les équivalents pixel dans les tables de référence vous aident à lire l'échelle. Utilisez les jetons dans vos styles.
- Gardez les mesures du navigateur en pixels. Les coordonnées popup, les positions de glissement et les largeurs des barres de défilement mesurées décrivent la géométrie réelle.

### Types de valeur

Chaque valeur a un type. Voir [Valeurs](/fr/guide/utilities/values/) pour savoir comment écrire des valeurs dans les classes d'utilité.

| Type | Exemples | Source |
|:---|:---|:---|
| Dimensions | `0`, `px`, `a4`, `c2` | [Échelle primitive](#unité-de-base-et-échelle-primitive) |
| Niveaux proportionnels | `1/4`, `1/3`, `1/2`, `1` par `12` | [Échelles de réaction](#niveaux-proportionnels) |
| Pourcentages et fractions | `25`, `50`, `full` | Proportions de largeur ou de hauteur |
| Couleurs | `primary`, `surface-container` | [Rôles de couleur](/fr/guide/colour/colour-roles/) |
| Direction et alignement | `inline-start`, `start`, `center` | [Fentes logiques](/fr/guide/size-and-type/directions/) |

### Voir aussi

- [Unité de base et échelle primitive](#unité-de-base-et-échelle-primitive) — étapes primitives.
- [Dimensionnement adaptatif](/fr/guide/size-and-type/adaptive-sizing/) — tailles mobiles et de bureau.
- [Valeurs](/fr/guide/utilities/values/) — valeurs d'écriture dans les classes.

## Unité de base et échelle primitive

L'échelle primitive est une séquence fixe de valeurs en `rem` sous-jacente aux autres échelles. Utilisez-la pour sélectionner des dimensions précises du système ou convertir une mesure de conception à l'étape correspondante.

### Pourquoi rem ?

Les tailles de framework utilisent `rem`, qui est relative à la taille de police racine du navigateur. Le framework préserve cette taille de racine sur mobile et bureau. Si quelqu'un augmente la taille de police du navigateur, le texte, les boutons, l’espacement et les coins croissent ensemble.

Les tables de cette section supposent `1rem = 16px`. Avec une taille de police différente, les équivalents pixel changent, mais l'échelle reste la même.

Définissez la taille de la police du corps de texte de la page sur `body` ou le contenant extérieur de l'application. Laissez `html` à la taille de police racine du navigateur.

### Lettres et chiffres

Un nom primitif combine une lettre et un chiffre, tels que `a4`, `b6`, ou `d2`. La lettre sélectionne un groupe avec une valeur de départ et un accroissement spécifiques. Le chiffre sélectionne une étape au sein de ce groupe. Il y a neuf groupes de dix étapes chacun.

| Groupe | Début | Augmentation | Dernière étape |
|:---|---:|---:|---:|
| A | 0 px | 1 px | a9 = 9 px |
| B | 10 px | 1 px | b9 = 19 px |
| C | 20 px | 2 px | c9 = 38 px |
| D | 40 px | 4 px | d9 = 76 px |
| E | 80 px | 8 px | e9 = 152 px |
| F | 160 px | 16 px | f9 = 304 px |
| G | 320 px | 32 px | g9 = 608 px |
| H | 640 px | 64 px | h9 = 1216 px |
| I | 1280 px | 128 px | i9 = 2432 px |

À partir de B, chaque groupe successif double à la fois la valeur de départ et l'incrément. Le groupe A couvre de 0 à 9 pixels en un seul pixel.

Cela maintient la précision relative de l'échelle cohérente. Les petites tailles nécessitent des incréments à un seul pixel, tandis que les tailles plus grandes peuvent être des dizaines de pixels séparés. Une différence d'un ou deux pixels à une grande taille ne justifie pas une étape distincte.

Tous les 90 primitifs sont listés ci-dessous. Les équivalents pixels supposent `1rem = 16px`.

| Jeton | rem | px | Jeton | rem | px | Jeton | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-a0` | 0 | 0 | `--sf-b0` | 0.625 | 10 | `--sf-c0` | 1.25 | 20 |
| `--sf-a1` | 0.0625 | 1 | `--sf-b1` | 0.6875 | 11 | `--sf-c1` | 1.375 | 22 |
| `--sf-a2` | 0.125 | 2 | `--sf-b2` | 0.75 | 12 | `--sf-c2` | 1.5 | 24 |
| `--sf-a3` | 0.1875 | 3 | `--sf-b3` | 0.8125 | 13 | `--sf-c3` | 1.625 | 26 |
| `--sf-a4` | 0.25 | 4 | `--sf-b4` | 0.875 | 14 | `--sf-c4` | 1.75 | 28 |
| `--sf-a5` | 0.3125 | 5 | `--sf-b5` | 0.9375 | 15 | `--sf-c5` | 1.875 | 30 |
| `--sf-a6` | 0.375 | 6 | `--sf-b6` | 1 | 16 | `--sf-c6` | 2 | 32 |
| `--sf-a7` | 0.4375 | 7 | `--sf-b7` | 1.0625 | 17 | `--sf-c7` | 2.125 | 34 |
| `--sf-a8` | 0.5 | 8 | `--sf-b8` | 1.125 | 18 | `--sf-c8` | 2.25 | 36 |
| `--sf-a9` | 0.5625 | 9 | `--sf-b9` | 1.1875 | 19 | `--sf-c9` | 2.375 | 38 |

| Jeton | rem | px | Jeton | rem | px | Jeton | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-d0` | 2.5 | 40 | `--sf-e0` | 5 | 80 | `--sf-f0` | 10 | 160 |
| `--sf-d1` | 2.75 | 44 | `--sf-e1` | 5.5 | 88 | `--sf-f1` | 11 | 176 |
| `--sf-d2` | 3 | 48 | `--sf-e2` | 6 | 96 | `--sf-f2` | 12 | 192 |
| `--sf-d3` | 3.25 | 52 | `--sf-e3` | 6.5 | 104 | `--sf-f3` | 13 | 208 |
| `--sf-d4` | 3.5 | 56 | `--sf-e4` | 7 | 112 | `--sf-f4` | 14 | 224 |
| `--sf-d5` | 3.75 | 60 | `--sf-e5` | 7.5 | 120 | `--sf-f5` | 15 | 240 |
| `--sf-d6` | 4 | 64 | `--sf-e6` | 8 | 128 | `--sf-f6` | 16 | 256 |
| `--sf-d7` | 4.25 | 68 | `--sf-e7` | 8.5 | 136 | `--sf-f7` | 17 | 272 |
| `--sf-d8` | 4.5 | 72 | `--sf-e8` | 9 | 144 | `--sf-f8` | 18 | 288 |
| `--sf-d9` | 4.75 | 76 | `--sf-e9` | 9.5 | 152 | `--sf-f9` | 19 | 304 |

| Jeton | rem | px | Jeton | rem | px | Jeton | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-g0` | 20 | 320 | `--sf-h0` | 40 | 640 | `--sf-i0` | 80 | 1280 |
| `--sf-g1` | 22 | 352 | `--sf-h1` | 44 | 704 | `--sf-i1` | 88 | 1408 |
| `--sf-g2` | 24 | 384 | `--sf-h2` | 48 | 768 | `--sf-i2` | 96 | 1536 |
| `--sf-g3` | 26 | 416 | `--sf-h3` | 52 | 832 | `--sf-i3` | 104 | 1664 |
| `--sf-g4` | 28 | 448 | `--sf-h4` | 56 | 896 | `--sf-i4` | 112 | 1792 |
| `--sf-g5` | 30 | 480 | `--sf-h5` | 60 | 960 | `--sf-i5` | 120 | 1920 |
| `--sf-g6` | 32 | 512 | `--sf-h6` | 64 | 1024 | `--sf-i6` | 128 | 2048 |
| `--sf-g7` | 34 | 544 | `--sf-h7` | 68 | 1088 | `--sf-i7` | 136 | 2176 |
| `--sf-g8` | 36 | 576 | `--sf-h8` | 72 | 1152 | `--sf-i8` | 144 | 2304 |
| `--sf-g9` | 38 | 608 | `--sf-h9` | 76 | 1216 | `--sf-i9` | 152 | 2432 |

Utilisez les primitifs dans le CSS de votre projet comme suit :

```css
.project-card {
    inline-size: var(--sf-f0); /* 160 px */
    padding: var(--sf-c2);     /* 24 px */
    gap: var(--sf-b2);         /* 12 px */
}
```

Lorsqu'une valeur a un but récurrent dans l'interface, donnez-lui un rôle descriptif de projet et référencez le primitif à partir de cette variable.

### Passer des niveaux aux pixels

Pour convertir une étape en pixels, ajoutez la valeur de départ du groupe à son incrément multiplié par le chiffre :

```text
pixels = group start + step × digit

c8 = 20 + 2 × 8 = 36 px
d6 = 40 + 4 × 6 = 64 px
f2 = 160 + 16 × 2 = 192 px
```

Pour convertir les pixels en une étape :

1. Trouvez le groupe avec la plus grande valeur de départ qui ne dépasse pas votre mesure.
2. Soustraire la valeur de départ.
3. Divisez le reste par l'augmentation du groupe pour obtenir le chiffre.

```text
48 px → group D (40): 48 − 40 = 8, 8 ÷ 4 = 2 → d2
16 px → group B (10): 16 − 10 = 6, 6 ÷ 1 = 6 → b6
```

Si le résultat n'est pas un nombre entier, utilisez l'étape la plus proche. Introduire une nouvelle exception coûte généralement plus d'une différence de deux pixels.

**Calcul mental.** À partir de B, les valeurs de départ du groupe sont 10, 20, 40, 80, 160, 320, 640 et 1280. Les augmentations correspondantes sont 1, 2, 4, 8, 16, 32, 64 et 128. La lettre sélectionne les deux nombres.

### Valeurs particulières

- `--sf-0` est zéro.
- `--sf-auto` est `auto`.
- `--sf-px` est exactement un pixel CSS. Utilisez-le pour les bordures de la ligne de cheveux, les diviseurs, les contours, et les anneaux de focus. Le primitif `--sf-a1` est dans `rem` et grandit avec la taille de la police.

### Dimensions de la structure

Ces trois régions de taille de valeurs sur une page avec des panneaux. La page limite les dimensions qui en résultent à l'espace disponible.

| Variable | Valeur | Objet |
|:---|:---|:---|
| `--sf-layout-reading-width` | `var(--sf-h2)`, 48rem | Colonne de lecture pour une conversation ou un article entre panneaux |
| `--sf-layout-floating-panel-width` | `g2 + b6`, 25rem | Largeur d'un panneau flottant sur un coin de page, comme une fenêtre de chat ou un panneau d'aide |
| `--sf-layout-floating-panel-height` | `h0 + d0`, 42,5rem | Hauteur du panneau flottant |

La largeur de lecture est une seule étape. Les dimensions du panneau flottant ajoutent deux étapes. Lorsqu'un ensemble de composants a besoin d'un panneau flottant, utilisez ces dimensions plutôt que d'arrondir à l'étape la plus proche.

```css
.conversation {
  inline-size: 100%;
  max-inline-size: var(--sf-layout-reading-width);
  margin-inline: auto;
}

.chat-window {
  position: fixed;
  inset-block-end: var(--sf-space-2);
  inset-inline-end: var(--sf-space-2);
  inline-size: min(var(--sf-layout-floating-panel-width), 100vi - 2 * var(--sf-space-2));
  block-size: min(var(--sf-layout-floating-panel-height), 100vb - 2 * var(--sf-space-2));
}
```

Un panneau épinglé à côté d'une colonne de lecture a généralement besoin de son propre point d'arrêt pour l'épinglage. Voir [tiroir épinglé](/fr/smart/overlays/drawer/#panneau-ancré).

### Multiples de quatre

La hauteur finale d'un bouton visible, champ, ligne de liste ou ligne de texte est un multiple de `0.25rem`, équivalent à 4 px lorsque `1rem = 16px`. Les parties individuelles peuvent avoir des valeurs intermédiaires. Toutes les hauteurs de contrôle et les hauteurs de lignes de texte de corps suivent cette règle. Les hauteurs de lignes de tête comprennent des exceptions à 18 et 26 px. Voir [Échelle des tailles](/fr/guide/size-and-type/size-ladder/) et [Typographie](/fr/guide/size-and-type/typography/).

### Voir aussi

- [Niveaux proportionnels](#niveaux-proportionnels) — noms de pas dans les échelles réactives.
- [Largeur](/fr/guide/size-and-type/borders-and-radii/#largeur) — bordures de la ligne de cheveux utilisant `--sf-px`.
- [Toutes les variables](/fr/guide/colour/all-tokens/) — rôles et étapes réactives construits sur les primitifs.

## Niveaux proportionnels

Les échelles responsives partagent un schéma de nom, donc le nom vous indique la taille relative d'une étape sans table de recherche.

Sur la plupart des échelles de framework réactives, `1` est l'étape normale, les fractions sont plus petites et les nombres entiers plus élevés sont plus grands.

```text
… 1/4  1/3  1/2  [1]  2  3  4 …
          smaller    default    larger
```

Lisez `1/2` comme plus petit que la normale et `3` comme plus grand.Les tailles des composants utilisent ces étapes pour les distinguer de [préfixes du point d'arrêt de la vue](/fr/guide/utilities/conditions/#seuils-de-largeur-de-la-fenêtre) comme `sm` et `lg`.

Un même niveau garde la **même fonction relative** dans chaque famille, mais sa valeur en pixels varie. Ainsi, `--sf-space-1` (12/16 px), `--sf-text--size-1` (14/16 px) et `--sf-radius-1` (8 px) correspondent chacun à la valeur normale de leur famille. Certaines échelles sont liées explicitement : la hauteur d’un contrôle de taille `1` découle de la hauteur de ligne du texte de taille `1` ([Échelle des tailles](/fr/guide/size-and-type/size-ladder/)) ; un bloc de niveau `3` associe le rayon des angles au même niveau d’espacement intérieur, `3` ([Rayons des angles](/fr/guide/size-and-type/borders-and-radii/#rayons-des-angles)).

### Voir aussi

- [Dimensionnement adaptatif](/fr/guide/size-and-type/adaptive-sizing/) — valeurs mobiles et bureau pour chaque étape.
- [Échelle des tailles](/fr/guide/size-and-type/size-ladder/) — tailles partagées entre les composants.
- [Seuils de largeur de la fenêtre](/fr/guide/utilities/conditions/#seuils-de-largeur-de-la-fenêtre) — préfixes de largeur de la vue.
