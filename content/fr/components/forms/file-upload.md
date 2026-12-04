---
title: "Envoi de fichiers"
description: "Sélectionnez des fichiers dans la boîte de dialogue du système ou déposez-les dans la zone prévue, puis suivez la progression de leur envoi."
profile: reference
---

# Envoi de fichiers

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

Le contrôle de téléchargement de fichier accepte un ou plusieurs fichiers par le système de sélection ou de glisser et déposer. Il liste les fichiers sélectionnés et affiche leur progression de téléchargement. L'application envoie les fichiers dans sa propre demande.

## Exemple

:::example {id="components/file-upload/overview" label="Zone de téléchargement d'images" preview=sandbox log="sf-file-upload:select sf-file-upload:file-add sf-file-upload:remove sf-file-upload:retry sf-file-upload:file-error sf-file-upload:file-complete sf-file-upload:complete" log_console=true log_open=false}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. À l'intérieur de `sf-file-upload`, placez l'icône `sf-featured-icon` et `sf-file-upload-bottom`. À l'intérieur de `sf-file-upload-bottom`, placez `sf-file-upload-block`, puis `sf-file-upload-block-text` avec le lien `sf-file-upload-link` et le conseil `sf-file-upload-text`. Une liste vide de `sf-file-upload-files` suit la zone.

- Utilisez `<div class="sf-file-upload">` avec une classe de taille pour la zone de décrochage. Le script trouve des zones utilisant `.sf-file-upload`, définit `role="button"` et `tabindex="0"` et ajoute un `<input type="file">` caché. Activer la zone ouvre le sélectionneur de fichiers système.
- La zone passe `accept` et `multiple` (ou `data-accept` et `data-multiple`) au sélectionneur de système. Le script vérifie `accept` pour les fichiers sélectionnés ou abandonnés. Il rejette les types de fichiers non supportés.
- Utilisez les attributs de la zone pour fixer les limites : `data-max-size` et `data-min-size` indiquent les bornes de taille d’un fichier en octets, `data-max-files` limite le nombre de fichiers dans la liste (avec `multiple`) et `data-max-total-size` leur taille cumulée en octets. Si la validation échoue, le script écarte le fichier, affiche le motif sous la zone dans `sf-file-upload-message` (`role="status"`) et émet `sf-file-upload:reject`. Validez aussi les fichiers sur le serveur.
- Le texte de zone devient son nom accessible. Donnez un `aria-label` aux zones sans texte.
- Le script remplit la liste `sf-file-upload-files` avec des éléments `sf-upload-progress` contenant une icône de type de fichier, un nom, une taille ou une ligne d'état et des boutons. Fournissez les éléments en utilisant `SF.FileUpload.setItems` (voir « JavaScript »). Placez la liste immédiatement après la zone ou à l'intérieur. Pour une liste ailleurs sur la page, spécifiez son sélecteur dans `data-target`.

## Variantes

### Taille

`sf-file-upload--size-1/2`, `sf-file-upload--size-1`, `sf-file-upload--size-2` • [Référence des classes](#classes)

Les trois tailles sont `sf-file-upload--size-1/2`, `sf-file-upload--size-1` et `sf-file-upload--size-2`. Lister les éléments hériter de la taille de la zone en utilisant `sf-upload-progress--size-*`. Correspondre aux autres champs dans le formulaire.

:::example {id="components/file-upload/sizes" label="Zone de débarquement et tailles des articles"}
:::

### Contenu de la zone de chute

Si l’ajout de fichiers est l’action principale du formulaire, prévoyez une zone complète avec une icône, un lien suivi de « ou déposez-les ici » et une indication des fichiers acceptés. Dans un formulaire compact, le lien `sf-file-upload-link` suffit. La zone accepte toujours le glisser-déposer.

:::example {id="components/file-upload/composition" label="Zones de chute complètes et compactes"}
:::

### Fichiers uniques ou multiples

Sans `multiple`, le sélectionneur accepte un fichier. En déclassant plusieurs sélectionne le premier et affiche un message sur les autres sous la zone. Avec `multiple`, les nouvelles sélections jointes à la liste et les fichiers déjà listés sont rejetés comme duplicates. Annuler le sélectionneur système laisse la liste intacte.

:::example {id="components/file-upload/selection" label="Sélection unique et multiple"}
:::

## États

L’application règle l’état de chaque élément de la liste avec `state` (voir « JavaScript »). Un attribut natif `disabled` ou une classe règle celui de la zone. Le composant gère le survol automatiquement.

### Sélectionné

`sf-upload-progress--ready` • [Référence des classes](#classes)

Un fichier nouvellement sélectionné montre son nom, sa taille et un bouton de suppression, sans barre de progression. Il reste dans cet état jusqu'à ce que l'application commence à télécharger et définit `process`.

:::example {id="components/file-upload/state-ready" label="Fichier sélectionné"}
:::

### Envoi en cours

`sf-upload-progress--process` • [Référence des classes](#classes)

`sf-upload-progress--process` indique un téléchargement en cours. Une barre de progression apparaît sous le nom, avec un bouton de suppression sur la droite.

:::example {id="components/file-upload/state-process" label="Envoi de fichiers"}
:::

### Téléchargé

`sf-upload-progress--done` • [Référence des classes](#classes)

`sf-upload-progress--done` indique que l’envoi est terminé. Sous le nom figure « 84 Ko · envoyé », accompagné d’une coche dans la couleur de réussite et d’un bouton de suppression. La barre de progression disparaît. Atteindre 100 ne suffit pas à confirmer la réussite : l’application définit `done` après réception de la réponse du serveur.

:::example {id="components/file-upload/state-done" label="Fichier envoyé"}
:::

### Erreur

`sf-upload-progress--error` • [Référence des classes](#classes)

`sf-upload-progress--error` signale un échec de l’envoi. Une icône d’erreur remplace celle du type de fichier. Sous le nom du fichier figurent « Échec de l’envoi » et le motif. Deux boutons permettent de supprimer le fichier ou de réessayer (`sf-upload-progress-repeat`). Indiquez le motif dans `errorMessage` et le libellé du bouton de nouvelle tentative dans `retryText` (« Réessayer » par défaut).

:::example {id="components/file-upload/state-error" label="Échec de l’envoi"}
:::

### Désactivé

L'attribut `disabled` ou classe `disabled` dims la zone et empêche la sélection et glisser et déposer. Le script supprime la zone de l'ordre de mise en valeur et désactive les boutons de liste. L'application conserve les fichiers déjà sélectionnés.

:::example {id="components/file-upload/state-disabled" label="Zone de dépôt désactivée"}
:::

### Focus

Lorsque l'utilisateur presse Tab pour mettre la zone en place, `:focus-visible` lui donne un contour de mise en place. L'exemple applique la classe `focus-visible` à la zone.

:::example {id="components/file-upload/state-focus" label="Zone de dépôt avec le focus"}
:::

## Accessibilité

- La zone est un bouton. Entrez et ouvrez l'espace le sélecteur de système. Utilisez le texte de la zone pour nommer l'action, ou définissez `aria-label` sur une zone sans texte.
- Faites glisser et déposez les suppléments du sélectionneur de fichiers. Toutes les actions restent disponibles via le sélectionneur.
- À défaut de libellé personnalisé, le nom accessible du bouton comprend « Supprimer » et le nom du fichier. Celui de la barre de progression comprend aussi le nom du fichier. Les lecteurs d’écran peuvent ainsi distinguer les fichiers.
- Indiquer les types et la taille des fichiers acceptés dans le conseil de la zone. Décrivez les résultats de validation dans le texte de l'élément de la liste.
- Vous pouvez également annoncer des messages de sélection ou d'erreur dans une région avec `aria-live="polite"`, comme indiqué dans les exemples.

## JavaScript

Le composant dépêche des événements bouillonnants sur la zone pour la sélection des fichiers et les actions.

| Événement | Quand il s'enflamme | `detail` |
| :--- | :--- | :--- |
| `sf-file-upload:select` | Les fichiers ont été sélectionnés ou abandonnés. | `files` contient les éléments de la liste, `source` est `input` ou `drop` et `multiple` indique si une sélection multiple est activée. |
| `sf-file-upload:file-add` | Une fois pour chaque fichier sélectionné. | `item`, `index`, `items`, `source`, `multiple` |
| `sf-file-upload:remove` | L'utilisateur a activé le bouton supprimer. | `item`, `index`, `items` |
| `sf-file-upload:retry` | L'utilisateur a activé le bouton de re-essai. | `item`, `index`, `items` |
| `sf-file-upload:file-error` | Un élément a été changé en `error`. | `item`, `index`, `items` |
| `sf-file-upload:file-complete` | Un élément a été changé en `done`. | `item`, `index`, `items` |
| `sf-file-upload:complete` | Tous les articles sont dans `done`. | `items` |
| `sf-file-upload:reject` | Un fichier a échoué à la validation et a été exclu. | `files` contient des objets `File` rejetés. `rejected` contient un enregistrement par fichier (`file`, `name`, `reason` réglés en `type`, `empty`, `size`, `min-size`, `count`, `total`, ou `duplicate` et `message` contenant le texte sous la zone). L'événement comprend également `accept` et `source`. |

Un élément de liste possède `name`, `fileSize` (taille en texte), `progress` (de 0 à 100), `state` (`ready`, `process`, `done` ou `error`), `errorMessage` (motif de l’erreur sur la seconde ligne), `retryText` (libellé de nouvelle tentative) et `file` (le `File` choisi). Supprimer l’élément le retire de la liste. Réessayer le replace dans l’état `process` avec une progression nulle. C’est l’application qui annule ou relance la requête.

Définissez `state` et `progress` sur chaque élément. Sans eux, le balisage affiche l'élément tel qu'il est téléchargé (`done`, progress 100), tandis que les événements le traitent comme un téléchargement (`process`), de sorte qu'il ne produit jamais `sf-file-upload:file-complete`. Progress outside 0–100 est claqué à cette plage. Les valeurs non numériques sont traitées comme 0.

:::example {id="components/file-upload/actions" label="Suppression"}
:::

Utilisez `SF.FileUpload` pour gérer la liste. Passez la zone ou l'un de ses enfants comme `target`.

| Fonction | Comportement |
| :--- | :--- |
| `SF.FileUpload.getItems(target)` | Retourne les éléments de la liste. |
| `SF.FileUpload.setItems(target, items)` | Remplace les éléments et retrace la liste. |
| `SF.FileUpload.removeItem(target, index)` | Supprime un article et expédie `sf-file-upload:remove`. |
| `SF.FileUpload.clear(target)` | Ça va faire disparaître la liste. |

Le composant n’ajoute pas les fichiers choisis au `FormData` natif du formulaire. Il vide son champ de fichier masqué après la sélection ; une soumission standard ne contient donc aucun fichier. L’application lit chaque `File` dans la propriété `file` de l’élément, soit par `detail` dans les événements `sf-file-upload:select` et `sf-file-upload:file-add`, soit par `SF.FileUpload.getItems(target)`. Elle envoie les fichiers dans sa propre requête et actualise les éléments avec `setItems`.

```js
const upload = document.querySelector('.sf-file-upload');

upload.addEventListener('sf-file-upload:select', async (event) => {
  const items = event.detail.files;
  for (const [index, item] of items.entries()) {
    const response = await fetch('/upload', {method: 'POST', body: item.file});
    items[index] = {...item, progress: 100, state: response.ok ? 'done' : 'error', errorMessage: 'Le serveur n’a pas répondu'};
    SF.FileUpload.setItems(upload, items);
  }
});
```

## Classes

**`sf-file-upload`**

| Rôle | Classes |
| :--- | :--- |
| Bloc | `sf-file-upload` |
| Éléments | `sf-file-upload-block`, `sf-file-upload-block-text`, `sf-file-upload-bottom`, `sf-file-upload-drag`, `sf-file-upload-error`, `sf-file-upload-error--size-1/2`, `sf-file-upload-error--size-2`, `sf-file-upload-files`, `sf-file-upload-item`, `sf-file-upload-label`, `sf-file-upload-label--size-1`, `sf-file-upload-label--size-1/2`, `sf-file-upload-label--size-1/3`, `sf-file-upload-label--size-2`, `sf-file-upload-label--size-3`, `sf-file-upload-link`, `sf-file-upload-message`, `sf-file-upload-status`, `sf-file-upload-text` |
| Tailles | `sf-file-upload--size-1`, `sf-file-upload--size-1/2`, `sf-file-upload--size-1/3`, `sf-file-upload--size-2`, `sf-file-upload--size-3` |

**`sf-upload-progress`**

| Rôle | Classes |
| :--- | :--- |
| Bloc | `sf-upload-progress` |
| Éléments | `sf-upload-progress-content`, `sf-upload-progress-left`, `sf-upload-progress-mark`, `sf-upload-progress-name`, `sf-upload-progress-repeat`, `sf-upload-progress-text`, `sf-upload-progress-top` |
| Modificateurs | `sf-upload-progress--done`, `sf-upload-progress--error`, `sf-upload-progress--process`, `sf-upload-progress--ready` |
| Tailles | `sf-upload-progress--size-1`, `sf-upload-progress--size-1/2`, `sf-upload-progress--size-2` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-file-upload`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
| :--- | :--- | :--- |
| `--sf-file-upload-background-color` | Fond de la zone au repos. Le survol, le focus, le passage d’un fichier glissé et l’état désactivé ont chacun leur propre fond. | `var(--sf-transparent)` |
| `--sf-file-upload-border-color` | Bordure de la zone au repos. | `var(--sf-outline)` |
| `--sf-file-upload-radius` | Rayon des angles de la zone. Une valeur définie pour un angle particulier reste prioritaire. | `var(--sf-radius--surface)` |
| `--sf-file-upload-link-color` | Couleur du texte qui ouvre le sélectionneur de fichiers. | `var(--sf-primary)` |
| `--sf-file-upload-text-color` | Couleur du texte après le lien. | `var(--sf-on-surface-variant)` |
| `--sf-file-upload-dragged-over-background-color` | Remplir la zone pendant que les fichiers sont traînés sur elle. | `var(--sf-primary-state-select)` |
| `--sf-file-upload-dragged-over-border-color` | Zone bordure pendant que les fichiers sont traînés sur elle. | `var(--sf-primary-outline)` |

```css
.sf-file-upload {
  --sf-file-upload-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-file-upload`, `.sf-upload-progress`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
| :--- | :--- | :--- |
| `--sf-file-upload--background-color` | `var(--sf-file-upload-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-file-upload--border-color` | `var(--sf-file-upload-border-color, var(--sf-outline))` | `border-color` |
| `--sf-file-upload--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload--size-1` : `var(--sf-space-1/3)` | `gap` |
| `--sf-file-upload--padding-bottom` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload--size-1` : `var(--sf-space-1)` | `padding-bottom` |
| `--sf-file-upload--padding-inline-end` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload--size-1` : `var(--sf-space-3)` | `padding-inline-end` |
| `--sf-file-upload--padding-inline-start` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload--size-1` : `var(--sf-space-3)` | `padding-inline-start` |
| `--sf-file-upload--padding-top` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload--size-1` : `var(--sf-space-1)` | `padding-top` |
| `--sf-file-upload-block--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-block` : `transparent` | `background-color` |
| `--sf-file-upload-block--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-block` : `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-block-text--color` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-block-text` : `var(--sf-file-upload-text-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-upload-block-text--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-block-text` : `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-block-text--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload--size-1 .sf-file-upload-block-text` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-block-text--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-block-text` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-block-text--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload--size-1 .sf-file-upload-block-text` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-bottom--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-bottom` : `transparent` | `background-color` |
| `--sf-file-upload-bottom--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-bottom` : `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-label--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload-label--size-1/3` : `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-file-upload-label--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload-label--size-1/3` : `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-file-upload-link--color` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-link` : `var(--sf-file-upload-link-color, var(--sf-primary))` | `color` |
| `--sf-file-upload-link--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-link` : `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-link--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload--size-1 .sf-file-upload-link` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-link--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-link` : `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-file-upload-link--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload--size-1 .sf-file-upload-link` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-link--margin-bottom` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-link` : `var(--sf-text--margin)` | `margin-bottom` |
| `--sf-file-upload-message--color` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload-message` : `var(--sf-error)` | `color` |
| `--sf-file-upload-message--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload-message` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-upload-message--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload-message` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-file-upload-text--color` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-text` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-upload-text--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-text` : `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-text--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload--size-1 .sf-file-upload-text` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-text--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload .sf-file-upload-text` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-text--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-file-upload--size-1 .sf-file-upload-text` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress--size-1` : `var(--sf-space-1/2)` | `gap`, `--sf-upload-progress-top--gap` |
| `--sf-upload-progress-content--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress .sf-upload-progress-content` : `transparent` | `background-color` |
| `--sf-upload-progress-content--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress--size-1 .sf-upload-progress-content` : `var(--sf-space-1/4)` | `gap` |
| `--sf-upload-progress-left--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress .sf-upload-progress-left` : `transparent` | `background-color` |
| `--sf-upload-progress-name--color` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress .sf-upload-progress-name` : `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-name--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress .sf-upload-progress-name` : `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-name--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress--size-1 .sf-upload-progress-name` : `var(--sf-text-size-1)` | `font-size` |
| `--sf-upload-progress-name--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress .sf-upload-progress-name` : `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-upload-progress-name--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress--size-1 .sf-upload-progress-name` : `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress-repeat--color` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress--error .sf-upload-progress-repeat` : `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-repeat--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress--error .sf-upload-progress-repeat` : `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-repeat--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-repeat--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress--error .sf-upload-progress-repeat` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-repeat--inset` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress .sf-upload-progress-repeat` : `max(var(--sf-upload-progress-repeat--padding-inline), var(--sf-focus--width))` | `max-width`, `max-inline-size`, `margin-left`, `margin-right`, `margin-inline`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-upload-progress-repeat--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-repeat--padding-block` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat` : `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-upload-progress-repeat--padding-inline` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat` : `var(--sf-ui-1--space-x)` | `--sf-upload-progress-repeat--inset` |
| `--sf-upload-progress-repeat--radius` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress .sf-upload-progress-repeat` : `var(--sf-radius--ui)` | `border-radius` |
| `--sf-upload-progress-text--color` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress--ready .sf-upload-progress-text` : `var(--sf-on-surface-variant)` | `color` |
| `--sf-upload-progress-text--font-family` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress .sf-upload-progress-text` : `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-text--font-size` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text` : `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-text--font-weight` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress .sf-upload-progress-text` : `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-text--line-height` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text` : `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-top--background-color` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress .sf-upload-progress-top` : `transparent` | `background-color` |
| `--sf-upload-progress-top--gap` | désactiver; les modificateurs le définissent, par exemple `.sf-upload-progress.sf-upload-progress--process.sf-upload-progress--size-1/2 .sf-upload-progress-top` : `var(--sf-space-1/3)` | `gap` |

## Voir aussi

- [Barre de progression](/fr/components/feedback/progress-bar/)
- [Télécharger fichier composant Smart](/fr/smart/forms/file-upload/)
