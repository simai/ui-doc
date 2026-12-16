---
title: "Lien de référence"
description: "Affichez un lien accompagné d’un chemin, d’une source ou d’une courte explication."
profile: reference
---

# Lien de référence

:badge[sf-reference-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.3]{variant=outline scheme=on-surface size=1/2}

Un lien de référence combine un lien avec une brève explication, comme un chemin, une source ou un ID d'enregistrement. La carte entière est cliquant. Utilisez un [lien](/fr/components/navigation/link/) régulier pour le texte en ligne sans explication.

## Exemple

:::example {id="components/reference-link/overview" label="Lien de référence avec un chemin"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal : à l'intérieur de `sf-reference-link`, placez `sf-reference-link__main` contenant une icône `sf-reference-link__icon` et un lien `sf-reference-link__link`, suivi du chemin ou du numéro d'enregistrement dans `sf-reference-link__meta`. La partie ancienne nomme également `sf-reference-link-left` et `sf-reference-link-text`.

- Utilisez un `<a href>` natif. Sa cible de clic s'étend sur toute la carte.
- L'icône et l'explication sont facultatives. Marquez une icône décorative avec `aria-hidden="true"`.
- Le composant n'a pas de JavaScript propre.

## Variantes

### Taille

`sf-reference-link--size-1/2` • [Référence](#classes)

Sans classe de taille, la carte occupe la largeur d’une colonne. Le chemin ou le numéro d’enregistrement figure sous le nom sur une seule ligne, dans une couleur discrète et à la taille 1/2. Les noms longs passent sur deux lignes puis sont tronqués par des points de suspension. Utilisez `sf-reference-link--size-1/2`, `--size-1` ou `--size-2` pour placer le lien et son explication sur une ligne, avec les mêmes espacements et la même typographie que les champs de cette taille.

:::example {id="components/reference-link/sizes" label="Tailles des liens de référence"}
:::

### Adapter le lien à la hauteur de ligne

`sf-reference-link--line-1/2` • [Référence](#classes)

Utilisez `sf-reference-link--line-1/2`, `--line-1`, ou `--line-2` pour supprimer le espacement intérieur et garder le lien sur une ligne à la hauteur de ligne de texte correspondante, par exemple dans le texte ou une liste.

:::example {id="components/reference-link/line" label="Adapter le lien à la hauteur de ligne"}
:::

### Sans bordure

`sf-reference-link--plain` • [Référence](#classes)

`sf-reference-link--plain` supprime la bordure, l'arrière-plan et le espacement intérieur et s'adapte au lien vers son texte. Utilisez-la dans un champ d'enregistrement ou une cellule de table qui a déjà un cadre. Une deuxième bordure pourrait ressembler à un contrôle séparé. Omettre l'icône de flèche dans ce contexte.

:::example {id="components/reference-link/plain" label="Liens avec et sans bordure"}
:::

### Dans le texte courant

`sf-reference-link--inline` • [Référence](#classes)

Appliquez `sf-reference-link--inline` à la racine `<span>` pour intégrer le lien dans une phrase. Il suit le flux du texte et ses retours à la ligne, conserve la même taille et n’a ni bordure ni espacement intérieur. Placez ensemble l’icône et le premier mot du nom dans `sf-reference-link__start`, sans espace entre eux : l’icône ne restera jamais seule en fin de ligne. Le nom intégré `sf-reference-link__label` est toujours souligné et le numéro `sf-reference-link__number` utilise une couleur discrète sans retour à la ligne. Dans une carte ou une ligne, le soulignement apparaît seulement au survol ou au focus clavier. Un lien intégré n’utilise la couleur des liens visités qu’à l’intérieur de `data-sf-visited="on"`.

:::example {id="components/reference-link/inline" label="Lien de référence en ligne"}
:::

## États

La carte manipule les états de glissement et pressés en changeant son fond et les couleurs de bordure.

### Supprimé ou accès refusé

`sf-reference-link--gone` • [Référence](#classes)

Si l’enregistrement a été supprimé ou que l’utilisateur n’y a pas accès, omettez le lien. Appliquez `sf-reference-link--gone` à la racine, utilisez `link_off` pour l’icône et indiquez le motif dans `sf-reference-link__reason` après le nom, par exemple « Supprimé » ou « Accès refusé ». Employez une couleur discrète pour le texte et l’icône.

:::example {id="components/reference-link/gone" label="Enregistrements supprimés et inaccessibles"}
:::

### Désactivé

Utilisez `disabled` ou `aria-disabled="true"` pour simuler la carte. Remplacez `<a>` par un élément non interactif sans `href`. La classe à elle seule n'empêche pas la navigation.

:::example {id="components/reference-link/state-disabled" label="Désactivé"}
:::

### Focus

Lorsque l'onglet utilisateur est sur le lien, l'anneau de mise en place entoure toute la carte. L'exemple applique `focus-visible` au lien, que le CSS gère comme `:focus-visible`.

:::example {id="components/reference-link/state-focus" label="Lien de référence avec le focus"}
:::

## Accessibilité

- Écrire un texte de lien qui décrit la destination. Un chemin dans l'explication ne peut pas remplacer un nom accessible.
- Pour un lien de nouveau tabulation, ajouter `rel="noopener"`, placer `<i class="sf-reference-link__tab sf-icon" aria-hidden="true">arrow_outward</i>` après le texte et ajouter le texte `sf-reference-link__tab-words` visuellement caché. (ouvre dans un nouvel onglet). Le composant Smart ajoute automatiquement.
- Omettre `href` d'un lien désactivé afin qu'il ne soit pas mis au point.
- En mode haute contraste, l'anneau de mise en valeur utilise la couleur de mise en évidence du système.

## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-reference-link` |
| Éléments | `sf-reference-link-left`, `sf-reference-link-text`, `sf-reference-link__copy`, `sf-reference-link__icon`, `sf-reference-link__label`, `sf-reference-link__link`, `sf-reference-link__main`, `sf-reference-link__meta`, `sf-reference-link__number`, `sf-reference-link__reason`, `sf-reference-link__start`, `sf-reference-link__tab`, `sf-reference-link__tab-words` |
| Modificateurs | `sf-reference-link--copy`, `sf-reference-link--gone`, `sf-reference-link--inline`, `sf-reference-link--line-1`, `sf-reference-link--line-1/2`, `sf-reference-link--line-2`, `sf-reference-link--plain` |
| Tailles | `sf-reference-link--size-1`, `sf-reference-link--size-1/2`, `sf-reference-link--size-2` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-reference-link`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Description | Valeur par défaut |
|:---|:---|:---|
| `--sf-reference-link-background-color` | Fond de la carte au repos. Le survol et les états enfoncé et désactivé ont chacun leur propre fond. | `transparent` |
| `--sf-reference-link-border-color` | Bordure de la carte au repos. Le survol et l’état désactivé ont chacun leur propre bordure. | `var(--sf-outline-variant)` |
| `--sf-reference-link-radius` | Le rayon de la carte. | `var(--sf-radius--ui)` |
| `--sf-reference-link-link-color` | Couleur du lien. | `var(--sf-link)` |
| `--sf-reference-link-padding-inline` | Padding au début et à la fin de la carte. Omis pour `plain`. | `var(--sf-space-1)`, selon la taille, le mode de ligne et l'apparence |
| `--sf-reference-link-padding-block` | Padding au-dessus et au-dessous du contenu de la carte. Omis pour `plain`. | `var(--sf-space-1)`, selon la taille, le mode de ligne et l'apparence |
| `--sf-reference-link-gap` | Écart entre le lien et le texte suivant. | `var(--sf-space-1)`, selon la taille et le mode de ligne |

```css
.sf-reference-link {
  --sf-reference-link-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-reference-link`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-reference-link--accent` | `var(--sf-primary)` | `color` |
| `--sf-reference-link--background-color` | `var(--sf-reference-link-background-color, transparent)` | `background-color` |
| `--sf-reference-link--border-color` | `var(--sf-reference-link-border-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-reference-link--font-size` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-reference-link.sf-reference-link--size-1/2` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-reference-link--gap` | `var(--sf-space-1)` | `gap`, `padding-inline-end` |
| `--sf-reference-link--line-height` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-reference-link.sf-reference-link--size-1/2` : `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size`, `width`, `inline-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-inline-start` |
| `--sf-reference-link--link` | `var(--sf-link)` | `color` |
| `--sf-reference-link--main-gap` | Sans valeur par défaut. Définie par des modificateurs, par exemple `.sf-reference-link.sf-reference-link--line-1/2` : `var(--sf-space-1/4)` | `gap`, `padding-inline-start` |
| `--sf-reference-link--padding-block` | `calc((var(--sf-ui-3--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-px))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-reference-link--padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-end`, `inset-inline-end` |

## Voir aussi

- [Lien](/fr/components/navigation/link/)
- [Composante intelligent pour lien de référence](/fr/smart/content/reference-link/)
