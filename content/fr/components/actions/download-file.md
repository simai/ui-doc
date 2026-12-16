---
title: "Téléchargement de fichier"
description: "Réunissez l’icône de téléchargement, le nom et la taille du fichier sur une seule ligne cliquable."
profile: reference
---

# Téléchargement de fichier

:badge[sf-download-file]{variant=outline scheme=on-surface size=1/2} :badge[1.7.3]{variant=outline scheme=on-surface size=1/2}

Présentez un lien de fichier en une seule action avec une icône de téléchargement, un nom et une taille. Utilisez-le pour les pièces jointes, les rapports et les documents que les lecteurs enregistrent sur leurs appareils.

## Exemple

:::example {id="components/download-file/overview" label="Lien vers un fichier"}
:::

## Balisage

L'exemple niche `sf-download-file__body` à l'intérieur de `a.sf-download-file`, puis `sf-download-file__main` à l'intérieur du corps. La zone principale contient l'icône `sf-download-file__icon` et `sf-download-file__text`. Le texte inclut le nom du fichier `sf-download-file__name` et une ligne `sf-download-file__meta` avec les `sf-download-file__type` et `sf-download-file__size`.

- Le type et la taille de fichier dans `sf-download-file__meta` sont visibles mais cachés des lecteurs d'écran (`aria-hidden="true"`). Pour les lecteurs d'écran, `sf-download-file__said` dans le nom les écrit, comme dans., PDF, 2.4 mégaoctets.
- Lien vers un fichier prêt avec un élément `<a>` et un `href` valide. L'attribut `download` définit le nom du fichier enregistré.
- Si l'application doit préparer le fichier et qu'il n'y a pas encore d'URL, utilisez `<button type="button">`. Le script émet un événement et l'application commence à préparer le fichier (voir JavaScript ci-dessous). Utilisez un lien une fois qu'une URL est disponible.
- Fournissez la taille du fichier à l'avant. Si `sf-download-file__size` est vide, le script envoie une requête `HEAD` à `href` et lit `content-length`. Pour un domaine externe, cela dépend de ses paramètres de CORS.
- Marquez l'icône décorative avec `aria-hidden="true"`.
- La classe `DownloadFile` (voir JavaScript ci-dessous) construit la ligne entière, y compris le texte pour les lecteurs d'écran.

## Variantes

### Taille

Les tailles `1/3`, `1/2`, `1`, `2` et `3` ajustent ensemble l’espacement intérieur, le texte, les intervalles et l’icône. Chaque ligne a la hauteur du bouton correspondant : 28, 32, 40, 48 ou 56 px sur grand écran. La taille par défaut est `1`. Reprenez celle du texte environnant. Utilisez `1/2` pour une liste compacte de pièces jointes, et `1` ou `2` pour une carte de document.

:::example {id="components/download-file/sizes" label="Tailles de la ligne de téléchargement"}
:::

### Largeur

La ligne correspond à son texte jusqu'à la largeur de son conteneur. Ajoutez `sf-download-file--full-width` pour remplir le conteneur. Le nom du fichier s'enveloppe dans les espaces sans tronçonnation. Le type et la taille se déplacent sous le nom lorsque l'espace est épuisé. Sur les téléphones, ils apparaissent toujours sous lui.

:::example {id="components/download-file/width" label="Largeur des lignes"}
:::

Le [Composante intelligente](/fr/smart/actions/download-file/) montre la préparation du fichier avec un contour de progression, une erreur avec un bouton Retry et un fichier prêt à côté du bouton.

## États

Le fond et la bordure changent automatiquement de couleur sur le hover et appuyez sur.

### Désactivé

Sur un bouton, utilisez l'attribut `disabled` natif. Sur un lien, retirez `href` et ajoutez la classe `disabled` et `aria-disabled="true"`. La ligne apparaît gris et ne fait rien lorsqu'il est activé. Définissez cet état dans le balisage afin qu'il fonctionne avant que le script ne se charge. Ne laissez jamais un `href` fonctionnant sur un lien désactivé.

:::example {id="components/download-file/disabled" label="Désactivé"}
:::

### Focus

L'onglet sur la ligne montre un anneau `:focus-visible`. L'exemple utilise la classe `focus-visible`, qui CSS gère de la même manière que `:focus-visible`.

:::example {id="components/download-file/state-focus" label="Ligne de téléchargement avec le focus"}
:::

## Accessibilité

- Le nom du fichier visible fournit le nom accessible. Si plus de détails sont nécessaires, utilisez `aria-label` pour inclure le nom et le format, comme dans.Télécharger rapport, PDF, 2.4 MB.
- Gardez les liens et boutons natifs. Entrez active un lien. Entrez ou Espace active un bouton.
- Un lien sans `href` est en dehors de l'ordre Tab. Ajoutez du texte explicatif à côté de celui-ci si les utilisateurs ont besoin de savoir pourquoi le fichier est indisponible.
- Si la demande prépare le dossier sur demande, annoncez l'avancement et la réalisation dans une région de statut (`role="status"`).
- L'alignement du texte suit la direction de l'écriture.

## JavaScript

Au chargement de la page, le script initialise les éléments `.sf-download-file` présents. Utilisez `SF.DownloadFile.bind(element)` pour les éléments insérés ensuite. `SF.DownloadFile.unbind(element)` détache une seule ligne et `SF.DownloadFile.initAll(root)` initialise toutes les lignes de `root` (par défaut, le document entier). À son activation, la ligne émet un événement `sf-download-file:click` qui remonte dans le DOM et dont le champ `detail` contient les propriétés suivantes.

| Zone | Valeur |
|:---|:---|
| `href` | URL du fichier ou chaîne vide |
| `fileName` | Première valeur disponible de l'attribut `download`, `data-file-name`, ou le texte du nom du fichier |
| `download` | Indique si `download` est présent ou si `data-download="true"` est défini |

Un lien suit toujours son URL après l'événement. Pour un bouton avec une URL dans `href`, le script démarre le téléchargement. Un bouton sans URL émet seulement l'événement, laissant la préparation du fichier à l'application. Une ligne désactivée n'émet aucun événement.

:::example {id="components/download-file/action" label="Bouton qui demande à l'application de préparer un fichier"}
:::

```js
document.addEventListener('sf-download-file:click', (event) => {
  console.log('Fichier demandé', event.detail.fileName);
});
```

Le composant enregistre la classe `DownloadFile`, qui construit la ligne à partir de `fileName`, `fileSize`, `fileType` (type de fichier visible et annoncé, par exemple `PDF`), `href`, `download`, `disabled`, `size`, `icon`, `target` et `fullWidth` (occuper toute la largeur du conteneur). Il crée un lien si une URL est fournie, ou un bouton si le contrôle est désactivé ou si aucune URL n’est disponible. `SF.Loader` devient disponible lorsque `window` émet `sf-loader-init`. Une fois la classe enregistrée, `SF.Loader.ready('DownloadFile', callback)` la transmet à la fonction de rappel.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('DownloadFile', (DownloadFile) => {
  const file = new DownloadFile({
    param: {fileName: 'Rapport_T3.pdf', fileType: 'PDF', fileSize: '2,4 Mo', href: '/files/report-q3.pdf', download: true},
  });
  document.querySelector('#attachments').append(file.render());
}));
```

## Classes

| Catégorie | Classes |
|:---|:---|
| Bloc | `sf-download-file` |
| Éléments | `sf-download-file__body`, `sf-download-file__end`, `sf-download-file__icon`, `sf-download-file__line`, `sf-download-file__live`, `sf-download-file__main`, `sf-download-file__meta`, `sf-download-file__name`, `sf-download-file__reason`, `sf-download-file__ring`, `sf-download-file__said`, `sf-download-file__size`, `sf-download-file__spinner`, `sf-download-file__stack`, `sf-download-file__stack--full-width`, `sf-download-file__status`, `sf-download-file__tab`, `sf-download-file__tab-words`, `sf-download-file__text`, `sf-download-file__tip`, `sf-download-file__type` |
| Modificateurs | `sf-download-file--error`, `sf-download-file--full-width`, `sf-download-file--narrow`, `sf-download-file--offer`, `sf-download-file--preparing`, `sf-download-file--ready`, `sf-download-file--retry-icon` |
| Tailles | `sf-download-file--size-1/2`, `sf-download-file--size-1/3`, `sf-download-file--size-2`, `sf-download-file--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

Le [Composante intelligente](/fr/smart/actions/download-file/) gère ses propres états de préparation et d'erreur, y compris `--preparing`, `--offer`, `--ready`, `--error`, `--retry-icon` et `--narrow` et les pièces `__ring`, `__spinner`, `__stack`, `__status`, `__reason`, `__tip`, `__live` et `__end`. Laissez ces à l'élément.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-download-file`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Propriété contrôlée | Valeur par défaut |
|:---|:---|:---|
| `--sf-file-download-background-color` | Fond de la carte au repos. Le survol et les états enfoncé et désactivé utilisent chacun leur propre fond. | `transparent` |
| `--sf-file-download-border-color` | Bordure de la carte au repos. Le survol et l’état désactivé utilisent chacun leur propre couleur. | `var(--sf-outline-variant)` |
| `--sf-file-download-radius` | Le rayon de la carte. | `var(--sf-radius--ui)` |
| `--sf-file-download-padding` | Espace entre le contenu et la bordure de la carte. Soustraire la bordure de la taille verticale étape et bouton espacement intérieur côté maintient la carte aussi grande qu'un bouton de la même taille. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)) calc(var(--sf-ui-1--space-x) - var(--sf-px))`, varie selon la taille |
| `--sf-file-download-gap` | Écart entre l'icône et le nom et entre le nom et la taille. Correspond au espacement intérieur de l'étiquette sur un bouton de la même taille. | `var(--sf-ui-1--text-space-x)`, varie selon la taille |
| `--sf-file-download-icon-size` | Télécharger la taille de l'icône. Correspond à l'icône d'un bouton de la même taille (sa hauteur de texte). | `var(--sf-text-height-1)`, varie selon la taille |
| `--sf-file-download-icon-color` | Télécharger la couleur de l'icône. L'état désactivé utilise sa propre couleur. | `var(--sf-primary)` |

```css
.sf-download-file {
  --sf-file-download-radius: 0;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-download-file`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-download-file--accent` | `var(--sf-primary)` | `color` |
| `--sf-download-file--background-color` | `var(--sf-file-download-background-color, var(--sf-download-file-background-color, transparent))` | `background-color` |
| `--sf-download-file--border-color` | `var(--sf-file-download-border-color, var(--sf-download-file-border-color, var(--sf-outline-variant)))` | `border-color` |
| `--sf-download-file--border-width` | `var(--sf-px)` | `padding` |
| `--sf-download-file--end-inset` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-bottom`, `margin-block`, `margin-inline-start` |
| `--sf-download-file--error-gap` | `var(--sf-space-1/2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap` |
| `--sf-download-file--error-padding` | `var(--sf-space-1/2)` | `padding` |
| `--sf-download-file--gap` | `var(--sf-ui-1--text-space-x)` | `gap`, `margin-inline-start` |
| `--sf-download-file--icon-size` | `var(--sf-text-height-1)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--step-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-inline-start` |
| `--sf-download-file--note-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-download-file--note-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-download-file--padding-block` | `var(--sf-ui-1--space-y-tightness-default)` | `padding`, `margin-inline-start` |
| `--sf-download-file--padding-inline` | `var(--sf-ui-1--space-x)` | `padding`, `margin-inline-start` |
| `--sf-download-file--text-height` | `var(--sf-text-height-1)` | `line-height`, `--sf-download-file--icon-size` |
| `--sf-download-file--text-size` | `var(--sf-text-size-1)` | `font-size` |

## Voir aussi

- [Aperçu de fichier](/fr/components/content/file-preview/)
- [Composante intelligente pour téléchargement de fichiers](/fr/smart/actions/download-file/)
