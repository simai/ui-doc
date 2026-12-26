---
title: "Bordures, rayons et élévation"
description: "Choisissez une bordure selon sa fonction, associez le rayon des angles à l’espacement intérieur et adaptez l’ombre de chaque surface à son niveau d’élévation."
---

# Bordures, rayons et élévation

Les bordures et les rayons d'angle définissent la forme d'un élément. L'élévation montre où il se trouve par rapport à la page. Ce guide explique les échelles et les rôles à utiliser pour chacun.

## Bordures

Une bordure peut identifier un contrôle ou marquer le bord d'une région. Son rôle détermine sa couleur. Sa largeur affecte également l'espace disponible à l'intérieur d'un contrôle.

### Les deux fonctions d’une bordure

Certaines lignes aident les personnes **trouver un contrôle**. D'autres **définir une région** ou diviser son contenu. Choisissez le rôle qui correspond au but :

| Ce que vous dessinez | Rôle |
|:---|:---|
| Limitée d'un champ, bouton délimité, case à cocher, bouton radio ou interrupteur | `--sf-outline` |
| Une ligne solide qui aide quelqu'un à localiser un objet, comme un pouce de la barre de défilement ou le contour d'une étiquette, d'un badge ou d'une alerte | `--sf-outline` |
| Bord d'un panneau, d'une carte ou d'une table | `--sf-outline-variant` |
| Diviseur entre lignes de table ou liste d'éléments | `--sf-outline-variant` |
| Bordure d'un contrôle désactivée | `--sf-outline-disabled` |
| Erreur, succès ou état d'avertissement | `--sf-error-outline` ou le rôle correspondant au statut |

La bordure d’un contrôle conserve un contraste de 3:1 avec son fond (critère 1.4.11 des WCAG). La séparation entre deux zones peut être plus discrète, et la bordure d’un contrôle désactivé est volontairement atténuée. Sa couleur change au survol, à l’appui et au focus. Pour les valeurs, le contraste et les thèmes, consultez [Bordures](/fr/guide/colour/colour-roles/#bordures) et [Contraste](/fr/guide/colour/contrast/).

Les utilitaires utilisent les mêmes rôles de couleur :

```html
<div class="border border-outline-variant radius-surface">…</div>
<input class="border border-outline radius-ui">
<ul class="divide-y-1 divide-outline-variant">…</ul>
```

Par défaut, la classe `border` de Core trace une bordure de zone d’un pixel à l’aide de `--sf-outline-variant`. Les séparations entre zones sont plus fréquentes que les contrôles munis de leur propre bordure. Pour une couleur d’état, utilisez `border-error` ou une autre classe d’état. Réglez séparément la couleur et l’épaisseur : `divide-y-1` pour un séparateur horizontal et `divide-x-1` pour un séparateur vertical. Voir [Largeur de la bordure](/fr/utilities/border/border-width/), [Couleur de la bordure](/fr/utilities/border/border-color/) et [Diviseurs](/fr/utilities/divider/).

### Largeur

Pour une ligne de cheveux, utilisez `--sf-px`, exactement un pixel. Voir [Valeurs particulières](/fr/guide/size-and-type/scales/#valeurs-particulières).

- Utiliser des largeurs de bordure basées sur des pixels. Une bordure définie dans `rem` s'épaissit lorsque la taille de la police racine augmente, tandis qu'une bordure basée sur des pixels adjacents reste la même largeur.

Utilisez `border-0`, `border-1`, et les autres utilitaires de largeur pour définir une épaisseur explicite.

La bordure d'un contrôle s'intègre à l'intérieur de sa [Hauteur hors tout](/fr/guide/size-and-type/size-ladder/#calculer-la-hauteur-d-un-contrôle). Permettez-le dans la [espacement intérieur vertical](/fr/guide/size-and-type/spacing/#contrôles-et-axes-d-alignement-communs).

### Voir aussi

- [Bordures](/fr/guide/colour/colour-roles/#bordures) et [Contraste](/fr/guide/colour/contrast/) — couleur des bordures et contraste entre les thèmes.
- [Valeurs particulières](/fr/guide/size-and-type/scales/#valeurs-particulières) — la valeur `--sf-px`.
- [Contrôles et axes d’alignement communs](/fr/guide/size-and-type/spacing/#contrôles-et-axes-d-alignement-communs) — espacement intérieur vertical et bordures.

## Rayons des angles

Les angles utilisent une échelle de rayon réactif et deux rôles, l'un pour les contrôles et l'autre pour les surfaces. Le fait d'associer le rayon d'un bloc à son espacement intérieur rend visible le nid d'un bloc à l'intérieur d'un autre.

### Échelle des rayons

L'échelle `--sf-radius-*` a ces valeurs mobiles et bureautiques :

| Étape | Mobile | Bureau |
|:---|---:|---:|
| `0` | 0 | 0 |
| `1/3` | 2 px | 2 px |
| `1/2` | 4 px | 4 px |
| `1` | 8 px | 8 px |
| `2` | 12 px | 16 px |
| `3` | 16 px | 24 px |
| `4` | 24 px | 32 px |

Les cercles et les pilules utilisent deux jetons avec la même valeur, 1000 px:

- `--sf-radius-circle` est la valeur d'échelle utilisée par la plupart des composants.
- `--sf-radius-rounded` fournit la valeur de l'utilitaire `radius-rounded`.

Surpasser les deux lors de la modification de la forme de la pilule tout au long d'une interface.

### Deux rôles

Choisissez un rôle dans le code d'application :

- `--sf-radius--ui` s'applique aux petites commandes telles que les champs, boutons, cases à cocher et infobulles. Il s'agit par défaut de l'étape `1/2`, ou 4 px.
- `--sf-radius--surface` s'applique aux blocs plus grands tels que cartes, panneaux, boîtes de dialogue, menus, menus déroulants, calendriers et alertes. Il s'agit par défaut de l'étape `1`, ou 8 px.

Échapper la barre oblique dans un nom de variable CSS fractionnel : `var(--sf-radius-1\/2)`. Omettre le backslash invalide la déclaration.

Par défaut, le rayon d’une surface est deux fois celui d’un contrôle. Le rayon intérieur plus petit rend l’imbrication perceptible. Les menus et listes déroulantes sont des surfaces, même lorsqu’ils flottent. Une infobulle est assimilée à un libellé.

Utilisez `radius-ui` ou `radius-surface` pour appliquer un rôle et `radius-N` pour une étape particulière. Voir [Noms d'utilité](/fr/guide/utilities/naming/).

**Un rôle qui renvoie à un niveau de l’échelle reste adaptatif.** Sur grand écran, la requête média met à jour les valeurs des niveaux sur `:root`, où le rôle lit la valeur en vigueur. Par exemple, `--sf-radius--surface: var(--sf-radius-2)` donne aux surfaces un rayon de 12 px sur écran étroit et de 16 px sur écran large. Une valeur littérale telle que `8px` reste fixe.

**Les éléments circulaires gardent leur forme.** Les badges, les boutons flottants, les pistes et curseurs des interrupteurs ainsi que les boutons radio utilisent `--sf-radius-circle`. Modifier `--sf-radius--ui` ne change pas leur forme.

**Certaines parties renvoient directement à une étape d'échelle.** Le changement d'un rôle n'affecte pas ces parties :

- L'apparence carrée de `sf-featured-icon` utilise l'étape `1/2`, `1`, ou `2` selon la taille des icônes.
- Les boutons `sf-quantity` utilisent l'étape `1/2`.
- Le framework d'indicateur de glissement `sf-slider-dots--framed` utilise l'étape `3`.
- Les montres `sf-input-color` (`sf-color-chip` et `sf-color-preset`) utilisent l'étape `1`.
- Les boutons d'action de l'étiquette, du panneau et du texte dans `sf-editor-overlay` et le panneau `sf-editor-inline` utilisent l'étape `1`. Les contours de l'overlay et de la sélection ont des coins carrés.

Le dépassement d'une étape d'échelle sur `:root` affecte chaque composant qui lit l'étape, y compris les utilitaires `radius-N`.

### Imbrication des blocs : accorder l’espacement intérieur au rayon

Choisissez l’espacement intérieur et le rayon d'un bloc **à partir de la même étape** : pairez `p-3` avec `radius-3`. Déplacez une étape vers le bas pour chaque bloc niché.

| Niveau | Catégories | Espacement intérieur (mobile / bureau) | Rayon (mobile / bureau) |
|:---|:---|---:|---:|
| La plus extérieure | `p-4 radius-4` | 24 / 32 | 24 / 32 |
| | `p-3 radius-3` | 16 / 24 | 16 / 24 |
| | `p-2 radius-2` | 16 / 20 | 12 / 16 |
| La plus profonde | `p-1 radius-1` | 12 / 16 | 8 / 8 |

À chaque niveau, le rayon reste inférieur ou égal à l’espacement intérieur. Le contenu épouse ainsi l’angle sans laisser de vide. La combinaison `p-N radius-N` règle les deux valeurs à la fois.

Stop à `radius-1`, le rayon de surface par défaut. Les rayons plus petits appartiennent aux commandes.

Cet exemple contient quatre niveaux imbriqués et un bouton à l'intérieur du bloc le plus intérieur :

:::example {id="guide/fundamentals/nesting" label="Blocs nichés"}
:::

Choisissez l'étape de départ en fonction de la profondeur de la mise en page. Une seule carte peut utiliser `p-2 radius-2`. Démarrez plus haut si elle contient une autre carte afin que la carte intérieure puisse utiliser une plus petite étape.

- **Les contrôles gardent leur propre rayon à chaque profondeur.** Les champs, boutons et cases à cocher utilisent `--sf-radius--ui`. Leurs dimensions proviennent du [échelle de taille de contrôle](/fr/guide/size-and-type/size-ladder/). Dans l'exemple, le bouton maintient son rayon habituel même à l'intérieur du bloc le plus intérieur.

### Voir aussi

- [Espacement intérieur des blocs](/fr/guide/size-and-type/spacing/#espacement-intérieur-des-blocs) — espacement dans un bloc.
- [Échelle des tailles](/fr/guide/size-and-type/size-ladder/) — dimensions pour les contrôles.
- [Noms d'utilité](/fr/guide/utilities/naming/) — syntaxe pour les utilitaires `radius-*`.

## Élévation

L'élévation montre qu'un élément, comme un menu, une boîte de dialogue ou un tiroir, flotte au-dessus de la page. Choisissez le niveau selon l'endroit où l'élément apparaît.

Utilisez la surface et l'ombre pour ce niveau ensemble. Pour une explication du couplement, le comportement du thème sombre et le placement des composants, voir [Surfaces et ombres](/fr/guide/colour/elevation/).

| Niveau | Ombre | Où l'utiliser |
|:---|:---|:---|
| Sur la page | `--sf-shadow-flat` | Une carte d'entrée ou une région avec une bordure et sans ombre |
| Élevé | `--sf-shadow-raised` | Un lien de carte plané, un en-tête pendant le défilement, une poignée ou une puce |
| Surcharge | `--sf-shadow-overlay` | Menu, menu contextuel, menu déroulant, calendrier, infobulles ou notification |
| Modalités | `--sf-shadow-modal` | Dialogue ou tiroir au-dessus d'un fond de fond |

```html
<div class="bg-surface-popup shadow-overlay radius-surface">Menu contextuel</div>
```

Une carte bordée dans le flux de la page n'a besoin que de la surface et de la bordure de la région.

### Erreurs courantes

- Utiliser le rôle de bordure de zone pour une bordure de contrôle. Il tombe en dessous du seuil de contraste de 3:1.
- Appliquer le rôle de bordure de contrôle aux diviseurs de table internes. Une grille de boîtes tout aussi proéminentes obscurcie la hiérarchie visuelle.
- En utilisant une valeur brute de palette pour la bordure. Le rôle s'adapte aux deux thèmes.
- Ajout d'une élévation avec une ombre seule ou une ombre manuscrite. L'élévation peut disparaître en mode sombre. Paire l'une des quatre ombres d'élévation avec sa surface correspondante.
- Paramétrer manuellement la couleur du texte muet sur un panneau surélevé. Sa classe d'arrière-plan de surface fournit déjà la valeur appropriée.

### Voir aussi

- [Surfaces et ombres](/fr/guide/colour/elevation/) — les quatre niveaux, leurs surfaces et leurs ombres, et les utilitaires `shadow-*` et `bg-surface-*`.
- [Les deux fonctions d’une bordure](#les-deux-fonctions-d-une-bordure) — bords de région.
