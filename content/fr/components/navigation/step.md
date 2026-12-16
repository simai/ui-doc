---
title: "Étapes"
description: "Afficher les étapes d'un processus linéaire et la position actuelle de l'utilisateur."
profile: reference
---

# Étapes

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Les étapes indiquent la progression d’une commande, d’une publication, d’une configuration ou d’un autre parcours en distinguant les étapes terminées, en cours et à venir. Utilisez-les pour au moins trois étapes dans un ordre fixe. Préférez [onglets](/fr/components/navigation/tabs/) pour des rubriques sans ordre imposé. Pour des instructions numérotées comme « 1. Ouvrez les réglages. 2. Cliquez… », utilisez [Procédure](/fr/components/content/procedure/) : les numéros ressemblent aux repères d’étape sans nécessiter le balisage `sf-steps`.

## Exemple

:::example {id="components/step/overview" label="Étapes de la commande"}
:::

## Balisage

Le [Composant intelligent `sf-steps`](/fr/smart/navigation/steps/) rend les étapes. Le serveur peut générer le même balisage de classe. Dans `sf-steps`, la liste `ol.sf-steps-container` contient des éléments `li.sf-step`. Chaque `sf-step-body` contient un `sf-step-marker` et `sf-step-content` avec un label `sf-step-container`.

- Définissez le style de marqueur (`sf-steps--marker-number` ou `sf-steps--marker-dot`) et la mise en page (`sf-steps--layout-row`, `-column`, ou `-count`) sur la racine `sf-steps`.
- Utilisez un `ol` avec `role="list"` et un `aria-label` qui nomme le processus.
- Chaque étape porte sa classe `sf-step--state-<state>`. Ajoutez `sf-step--passed` aux étapes avant la ligne courante pour colorier leurs connecteurs sortants. Donnez l'étape actuelle `aria-current="step"`.
- Chaque étape dessine son propre connecteur. Les séparateurs séparés ne sont pas nécessaires.
- Marquez le marqueur décoratif avec `aria-hidden="true"` et répétez l'état comme texte `sr-only` à l'intérieur de l'étiquette.

## Variantes

### État de l'étape

`sf-step--state-done`, `-current`, `-ahead`, `-error`, `-skipped`, `-running` • [référence](#classes)

La forme des repères permet de distinguer les états même sans couleur. Une étape terminée présente une coche pleine, l’étape en cours un repère plein entouré d’un anneau séparé, une étape à venir un contour vide, une erreur un point d’exclamation de la couleur d’erreur et une étape ignorée un contour en pointillés. Le composant Smart affiche un indicateur de chargement dans le repère de l’étape en cours d’exécution. Un trait de 2 px dans la couleur principale relie les étapes jusqu’à l’étape courante, puis un trait fin prend le relais.

:::example {id="components/step/stages" label="Étapes terminées, ignorées, en erreur, en cours et à venir"}
:::

### Marqueur

`sf-steps--marker-number`, `sf-steps--marker-dot` • [référence](#classes)

Les étapes sont numérotées par défaut. Utilisez des points pour un affichage simple d'état ou une carte compacte. Ils utilisent les mêmes états remplis, annelés et décrits.

:::example {id="components/step/markers" label="Nombres et points"}
:::

### Mise en page

`sf-steps--layout-row`, `sf-steps--layout-column`, `sf-steps--layout-count` • [référence](#classes)

Disposez trois à six étapes courtes sur une ligne. En colonne, une ligne `sf-step-text` sous le libellé peut indiquer une date, une heure ou une explication d’erreur. Dans un espace étroit, la présentation avec compteur affiche « Étape 2 sur 5 · Livraison » au-dessus d’une barre de progression. Avec `layout="auto"`, le composant Smart choisit la présentation selon la largeur disponible.

:::example {id="components/step/state-current" label="Colonne avec une deuxième ligne"}
:::

Dans la disposition avec compteur, la racine contient `sf-steps-count` au-dessus de la liste d’étapes masquée. Son `sf-steps-count-line` indique la position (« Étape 2 sur 4 · ») et le libellé de l’étape en cours. Un [barre de progression](/fr/components/feedback/progress-bar/) de taille 1/3 apparaît en dessous.

:::example {id="components/step/count" label="Étape 2 de 4"}
:::

### Taille

`sf-steps--size-1/2`, `sf-step--size-1/2` • [référence](#classes)

La taille 1 est la valeur par défaut et utilise un marqueur de 24 px. Utilisez `1/2` pour un panneau étroit ou une interface dense, avec un marqueur de 20 px et un texte plus petit. Les marqueurs correspondent à la hauteur de ligne pour leur taille, donc la taille 1 utilise aussi un marqueur de 20 px à densité compacte et sur les téléphones. Appliquer la classe à la fois la racine et chaque étape.

:::example {id="components/step/sizes" label="Tailles 1/2 et 1"}
:::

## États

### Désactivé

Utilisez `sf-step--disabled` pour diminuer l'étape et ajouter `aria-disabled="true"`.

:::example {id="components/step/state-disabled" label="Étapes désactivées"}
:::

### Retour à une étape

Une étape les utilisateurs peuvent revisiter est un `button.sf-step-body.sf-step-control` natif. Il met en évidence sur hover et reçoit un contour de focus du clavier. Gardez l'étape actuelle comme contenu simple.

:::example {id="components/step/state-focus" label="Étape terminée comme bouton"}
:::

## Accessibilité

- Utilisez une liste `ol` commandée avec une `aria-label` et marquez l'étape actuelle avec `aria-current="step"`.
- Inclure l'état sous `sr-only` dans l'étiquette afin qu'il soit disponible indépendamment de la forme du marqueur.
- Gardez l'écran en tête et les boutons Retour et Suivant le long des étapes.
- Le composant Smart `sf-steps` prend en charge la sélection du clavier et les expéditions `sf-steps-change`.

## Classes

**`sf-steps`**

| Élément | Classes |
|:---|:---|
| Bloc | `sf-steps` |
| Éléments | `sf-steps-container`, `sf-steps-count`, `sf-steps-count-label`, `sf-steps-count-line`, `sf-steps-count-position` |
| Modificateurs | `sf-steps--auto`, `sf-steps--layout-column`, `sf-steps--layout-count`, `sf-steps--layout-row`, `sf-steps--marker-dot`, `sf-steps--marker-number` |
| Tailles | `sf-steps--size-1`, `sf-steps--size-1/2` |

**`sf-step`**

| Élément | Classes |
|:---|:---|
| Bloc | `sf-step` |
| Éléments | `sf-step-body`, `sf-step-container`, `sf-step-content`, `sf-step-control`, `sf-step-marker`, `sf-step-text` |
| Modificateurs | `sf-step--disabled`, `sf-step--passed`, `sf-step--state-ahead`, `sf-step--state-current`, `sf-step--state-done`, `sf-step--state-error`, `sf-step--state-running`, `sf-step--state-skipped` |
| Tailles | `sf-step--size-1`, `sf-step--size-1/2` |

Les listes de classes et de variables proviennent de la feuille de style distribuée avec le framework et sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-steps`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-steps-gap` | Écart entre les étapes d'une ligne. Le connecteur s'arrête bien avant le prochain marqueur, correspondant à l'écart après l'étiquette de la marche. | `var(--sf-space-1\/3)` |
| `--sf-steps-separator-color` | Connecteur entre les étapes après celle actuelle. | `var(--sf-outline-variant)` |
| `--sf-steps-step-color` | Couleur de l'étiquette et du numéro pour les étapes à venir ou sauté. | `var(--sf-on-surface-variant)` |
| `--sf-steps-step-border-color` | Description d'un marqueur vide pour une étape à venir ou sautée. | `var(--sf-outline)` |
| `--sf-steps-step-radius` | Le rayon de la marqueur. | `var(--sf-radius-circle)` |
| `--sf-steps-current-border-color` | Annulaire de marqueur d'étape courant (2 px avec un écart de 2 px). | `var(--sf-steps-completed-icon-color, var(--sf-primary))` |
| `--sf-steps-completed-icon-color` | Couleur de progression pour les marqueurs complets et courants et le connecteur jusqu'à l'étape actuelle. | `var(--sf-primary)` |

```css
.sf-steps {
  --sf-steps-step-radius: 0;
}
```

### Implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-steps`, `.sf-step`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-step--dot` | `var(--sf-a8)` | `width`, `inline-size`, `height`, `block-size`, `--sf-step--marker-reach` |
| `--sf-step--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-step--icon` | `var(--sf-text-height-1/2)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-step--line-height` | `var(--sf-text-height-1)` | `line-height`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--marker` | `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `grid-template-columns`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-start`, `--sf-step--marker-reach` |
| `--sf-step--marker-reach` | Aucune valeur par défaut. Exemple de modificateur : `.sf-steps--marker-number .sf-step` définit `var(--sf-step--marker)`. | `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--progress` | `var(--sf-steps-completed-icon-color, var(--sf-primary))` | `outline`, `border-color`, `background-color`, `color`, `--sf-icon--color` |
| `--sf-step--ring` | `calc(var(--sf-px) * 2)` | `gap`, `outline`, `outline-offset`, `border-width`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-step--marker-reach` |
| `--sf-step--small-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-step--small-size` | `var(--sf-text-size-1/2)` | `font-size` |

## Voir aussi

- [Onglets](/fr/components/navigation/tabs/)
- [Composante intelligente](/fr/smart/navigation/steps/)
