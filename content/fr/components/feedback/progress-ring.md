---
title: "Anneau de progression"
description: "Affichez la progression dans un anneau à la taille d’un contrôle, au moyen de classes CSS uniquement."
profile: reference
---

# Anneau de progression

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

L’anneau indique une valeur de 0 à 100 dans l’espace d’un contrôle, par exemple dans une barre d’outils, une ligne de liste ou autour d’un avatar. Le composant fonctionne uniquement en CSS : une variable sur le bloc règle la valeur. Pour faire évoluer l’anneau avec une opération, utilisez [Composante intelligente de le contour de progrès](/fr/smart/feedback/progress-ring/) : il génère le même balisage et gère la valeur, le rôle et le nom. Pour une tâche longue dans le corps de page, utilisez [barre de progression](/fr/components/feedback/progress-bar/).

## Exemple

:::example {id="components/progress-ring/basic" label="Anneau avec un pourcentage"}
:::

## Balisage

```html
<div class="sf-progress-ring sf-progress-ring--size-2" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-label="Chargement des fichiers"
        aria-valuemin="0" aria-valuemax="100" aria-valuenow="62"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62 & nbsp; %</span>
</div>
```

- `sf-progress-ring` définit le framework ring. Réglez `--sf-progress-ring--value` sur un nombre de 0 à 100.
- `sf-progress-ring-indicator` dessine la piste et remplit. Donnez-lui le rôle, la valeur et le nom accessible pour les lecteurs d'écran.
- `sf-progress-ring-content` détient un pourcentage ou une image dans le centre. Masquer le pourcentage des lecteurs d'écran parce que l'anneau annonce déjà sa valeur. Mettre un espace non déroulant avant le signe de pourcentage, comme dans.
- Appliquez `sf-progress-ring-content--long` à une valeur de quatre caractères, comme « 100 % », pour réduire le texte d’un cran.
- Lorsque la valeur change, mettez à jour la variable et `aria-valuenow` sur la page.

## Variantes

### Taille

`sf-progress-ring--size-1/4` … `sf-progress-ring--size-3` • [référence des classes](#classes)

Les étapes de taille suivent l'échelle de l'avatar. À chaque étape, l'anneau occupe le même cadre que l'avatar correspondant et s'aligne avec un bouton d'avatar ou d'icône dans une rangée. Le centre affiche le pourcentage à la taille `2` et plus grande. À des tailles plus petites, il reste vide et le nom accessible de l'anneau transmet la valeur.

:::example {id="components/progress-ring/sizes" label="Six étapes"}
:::

### État

`sf-progress-ring--neutral`, `--info`, `--success`, `--warning`, `--error` • [référence des classes](#classes)

La couleur de remplissage provient de la palette commune des états. Sans état, le composant utilise la couleur principale du thème. Définissez les seuils dans la page, par exemple « avertissement à partir de 80 % ». L’anneau ne déduit pas l’état de la valeur.

:::example {id="components/progress-ring/status" label="Couleur par défaut et cinq états"}
:::

## États

### Valeur inconnue

`sf-progress-ring--indeterminate` • [référence des classes](#classes)

Alors que la fraction complète est inconnue, un arc spinner se déplace autour de la piste. Omettre `aria-valuenow` et le pourcentage au centre. Avec un mouvement réduit activé, l'arc s'arrête et l'anneau montre une piste teintée stationnaire.

:::example {id="components/progress-ring/indeterminate" label="Préparation d’un rapport"}
:::

## Utilisation

### Avatar au centre

Un anneau autour d'un avatar peut indiquer l'utilisation du quota ou l'achèvement du profil sans déplacer l'image. Choisissez un avatar une taille plus petite que l'anneau (`sf-avatar--size-1` à l'intérieur d'un anneau `2`) pour remplir le centre avec un espace de 2 px à la ligne. Pour une quantité limitée comme le stockage utilisé, définissez le rôle à `meter`. Utilisez `progressbar` pour le progrès des tâches.

:::example {id="components/progress-ring/avatar" label="Avatar et utilisation de stockage"}
:::

## Accessibilité

- Donnez à `sf-progress-ring-indicator` le rôle de `progressbar` pour le progrès des tâches ou `meter` pour une quantité limitée. Définissez `aria-valuemin="0"`, `aria-valuemax="100"` et le `aria-valuenow` actuel. Omettre `aria-valuenow` alors que la valeur est inconnue.
- Nommez l’indicateur avec `aria-label` (« Envoi de fichiers », par exemple) ou référencez un libellé visible avec `aria-labelledby`. Utilisez `aria-valuetext` pour une valeur destinée à être lue à voix haute, comme « 3 fichiers sur 5 ».
- Masquer le pourcentage dans le centre avec `aria-hidden="true"` afin que les lecteurs d'écran annoncent la valeur une seule fois.
- Annoncez la fin ou les erreurs séparément avec le texte dans une région `role="status"`. Les lecteurs d'écran ne annoncent pas chaque changement de valeur.

## Classes

| Rôle | Classes |
|:---|:---|
| Bloc | `sf-progress-ring` |
| Éléments | `sf-progress-ring-content`, `sf-progress-ring-content--long`, `sf-progress-ring-indicator` |
| Modificateurs | `sf-progress-ring--error`, `sf-progress-ring--indeterminate`, `sf-progress-ring--info`, `sf-progress-ring--neutral`, `sf-progress-ring--success`, `sf-progress-ring--warning` |
| Tailles | `sf-progress-ring--size-1`, `sf-progress-ring--size-1/2`, `sf-progress-ring--size-1/3`, `sf-progress-ring--size-1/4`, `sf-progress-ring--size-2`, `sf-progress-ring--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-progress-ring`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-progress-ring-size` | Dimensions de l'anneau. Lorsqu'il est débranché, l'anneau correspond à la hauteur du contrôle pour sa taille. | `var(--sf-ui-1--control-height)` (varie par taille) |
| `--sf-progress-ring-line-width` | Épaisseur de la ligne. Accepte un zéro sans unité. | `var(--sf-a2)` |
| `--sf-progress-ring-gap` | Lacunes entre la ligne et le contenu central. Accepte un zéro sans unité. | `var(--sf-a2)` |
| `--sf-progress-ring-fill-color` | Remplir la couleur. Lorsqu'il est débranché, un état fournit sa propre couleur. | `var(--sf-primary)` (varie par statut) |
| `--sf-progress-ring-track-color` | Trace sous le remplissage. | `var(--sf-surface-container)` |
| `--sf-progress-ring-color` | Pourcentage au centre. | `var(--sf-on-surface)` |

```css
.sf-progress-ring {
  --sf-progress-ring-size: var(--sf-ui-1--control-height);
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-progress-ring`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-progress-ring--content-size` | Désactiver. Les modificateurs le définissent, par exemple `.sf-progress-ring .sf-progress-ring-content` : `calc(var(--sf-progress-ring--size) - 2 * (var(--sf-progress-ring--line-width) + var(--sf-progress-ring--gap)))` | `width`, `inline-size`, `height`, `block-size`, `font-size`, `line-height`, `max-width`, `max-inline-size` |
| `--sf-progress-ring--fill` | `var(--sf-progress-ring-fill-color, var(--sf-primary))` | `background` |
| `--sf-progress-ring--font-size` | `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-progress-ring--gap` | `var(--sf-progress-ring-gap, var(--sf-a2))` | `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--line-width` | `var(--sf-progress-ring-line-width, var(--sf-progress-ring--step-line-width))` | `mask`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--point-inset` | Unset. Les modificateurs le définissent, par exemple `.sf-progress-ring .sf-progress-ring-content > sf-avatar .sf-online-indicator` : `calc(
      (var(---sf-progress-ring--size) / 2 - var(---sf-progress-ring--line-width) - var(---sf-progress-ring--gap))
      - (var(---sf-progress-ring--size) / 2 - var(---sf-progress-ring--line-largeur) / 2) * sin(45deg)
      - var(--sf-online-indicator--width) / 2
    ) ` | ` bas `, ` en fin de bloc `, ` en fin de ligne
| `--sf-progress-ring--size` | `var(--sf-progress-ring-size, var(--sf-progress-ring--step-size))` | `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--step-line-width` | `var(--sf-a2)` | `--sf-progress-ring--line-width` |
| `--sf-progress-ring--step-size` | `var(--sf-ui-1--control-height)` | `--sf-progress-ring--size` |
| `--sf-progress-ring--track` | `var(--sf-progress-ring-track-color, var(--sf-surface-container))` | `background` |
| `--sf-progress-ring--value` | `var(--sf-progress-ring-value, 0)` | `background` |

## Voir aussi

- [Composante intelligente de le contour de progrès](/fr/smart/feedback/progress-ring/)
- [Barre de progression](/fr/components/feedback/progress-bar/)
- [Indicateur de chargement](/fr/components/feedback/spinner/)
- [Avatars](/fr/components/content/avatars/)
