---
title: "Coloration syntaxique"
description: "Colorez la syntaxe d’un bloc de code et ajoutez une barre d’outils avec le nom du langage et un bouton de copie."
profile: reference
---

# Coloration syntaxique

:badge[sf-highlight]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

Syntaxe en surlignant les couleurs des jetons dans les blocs `pre code` et ajoute une surface avec une barre d'outils montrant la langue et un bouton de copie. Utilisez-le pour des exemples de code dans la documentation et les interfaces de développeur. Utilisez un élément `code` simple pour un identifiant en ligne court.

## Exemple

:::example {id="components/highlight/overview" label="Bloc de code avec coloration syntaxique"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal : `<pre><code data-lang="html">` contenant le code. Le script construit automatiquement le wrapper, la barre d'outils et la région de défilement `sf-highlight sf-code-surface`.

- Indiquez le langage avec `data-lang` ou avec une classe `language-*` sur `code`. Sont notamment pris en charge `xml` (également `html`), `css`, `scss`, `javascript` (`js`), `typescript` (`ts`), `json`, `bash` (`sh`, `shell`), `php`, `python`, `sql`, `yaml` (`yml`), `markdown` (`md`), `blade`, `dotenv` (`env`), `1c` et `plaintext` (`text`).
- Le script supprime les espaces et les lignes vides depuis le début et la fin du code.
- Code d'évacuation à l'intérieur de `code`, par exemple `&lt;` pour `<`.
- Les lignes longues défilent horizontalement jusqu'à ce que l'utilisateur active le enveloppement dans la barre d'outils. Le code tourne toujours de gauche à droite, y compris sur les pages de droite à gauche.

## Variantes

### Barre d'outils

Définissez `data-chrome` sur `code` ou sur son conteneur pour choisir la barre d’outils. La valeur par défaut `auto` affiche le langage et le bouton de copie. Utilisez `none` pour n’afficher que le code d’un court extrait, ou `static` pour omettre la barre et le conteneur de défilement lorsque la page fournit les siens. Le Framework ne rend pas un bloc `static` défilable et ne lui donne pas le focus. Pour que les longues lignes restent accessibles au clavier, ajoutez `tabindex="0"` et activez le défilement comme dans l’exemple.

:::example {id="components/highlight/chrome" label="Bloc de code avec et sans barre d'outils"}
:::

### Nom du fichier

Définissez `data-title` sur `code`, `pre`, ou l'enveloppe pour remplacer l'étiquette de langue de la barre d'outils par un nom de fichier. L'en évidence suit toujours `data-lang`. Dans un bloc terminal (`sf-highlight--terminal`), le nom du fichier remplace l'étiquette de terminal et l'icône reste visible.

:::example {id="components/highlight/title" label="Nom du fichier dans la barre d'outils"}
:::

### Retour à la ligne pour les lignes longues

À côté du bouton copie, la barre d'outils fournit un bouton d'enveloppe qui passe entre le défilement horizontal (par défaut) et le enveloppement. La page n'a pas besoin de contrôle supplémentaire.

Définissez `data-wrap="true"` sur l'enveloppeur de bloc pour permettre l'emballage initial. Utilisez `data-wrap-control="none"` pour cacher le bouton où l'emballage est inapproprié. Le bouton expose son état à travers `aria-pressed`. Surpasser son étiquette avec `data-wrap-label`.

:::example {id="components/highlight/wrap" label="Retour à la ligne pour les lignes longues"}
:::

### Numéros de lignes

Définissez `data-lines` sur `code` pour afficher chaque ligne avec son numéro dans une colonne séparée. Utilisez `data-lines="false"` pour désactiver la numérotation. Les nombres commencent à une. Utilisez `data-start` pour spécifier la ligne de départ réelle d'un extrait. Le choix ou la copie du code exclut les numéros de ligne.

:::example {id="components/highlight/line-numbers" label="Numéros de lignes"}
:::

### Langue

Les langues supportées utilisent leur propre grammaire de mise en valeur. Si la langue est manquante ou non supportée, le bloc montre le texte en clair et la barre d'outils montre le nom de `data-lang`. L'attribut enveloppeur `data-highlight-state` accepte `ready` et `unsupported`.

:::example {id="components/highlight/fallback" label="Langages pris en charge ou non"}
:::

## Accessibilité

- Le bouton copie le nom accessible est.Copier le code. Une région d'état visuellement caché annonce le résultat. Surpassez le libellé avec `data-copy-label` et `data-copy-success` sur `code` ou l'enveloppe.
- La région de défilement prend le clavier focus afin que les utilisateurs peuvent lire une longue ligne en utilisant les touches fléchées.
- Les numéros de lignes sont cachés de la technologie d'assistance, donc les lecteurs d'écran annoncent seulement le code.
- Gardez le code lisible sans mettre en évidence. La couleur ne peut pas transmettre le sens.
- En mode de contraste élevé, la surface a une bordure dans la couleur du texte du système.

## JavaScript

Le script met en évidence les blocs `pre code` sur la charge de page et lorsque de nouveaux blocs sont insérés. L'objet `SF.Highlight` expose deux fonctions.

- `SF.Highlight.highlight(code)` met en évidence un élément `code` sauf si déjà souligné. Il retourne une promesse avec `true`.
- `SF.Highlight.refresh(target, source)` souligne à nouveau tous les blocs à l'intérieur de `target`. Si fourni, la chaîne `source` remplace le texte de code. Retourne une promesse avec la liste des blocs.

```js
const block = document.querySelector('#snippet');
await SF.Highlight.refresh(block, 'const total = price * count;');
```

Le composant n'émet aucun événement. Il expose son moteur de mise en valeur comme `window.hljs` et l'enregistre sous `hljs`. `SF.Loader.ready('hljs', callback)` invoque la fonction une fois l'enregistrement terminé. `SF.Loader` est disponible sur `sf-loader-init` événement sur `window`.

## Classes

**`sf-highlight`**

| Élément | Classes |
|:---|:---|
| Bloc | `sf-highlight` |
| Éléments | `sf-highlight__head`, `sf-highlight__language`, `sf-highlight__language-text`, `sf-highlight__status`, `sf-highlight__wrap`, `sf-highlight__wrap-toggle` |
| Modificateurs | `sf-highlight--terminal`, `sf-highlight--wrap` |

**`sf-code-surface`**

| Élément | Classes |
|:---|:---|
| Bloc | `sf-code-surface` |
| Éléments | `sf-code-surface__scroll` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-code-surface`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Description | Valeur par défaut |
|:---|:---|:---|
| `--sf-highlight-radius` | Rayon de coin de bloc de code. Un hôte, tel qu'un message de chat contenant du code, peut le définir pour correspondre à son propre rayon. | `var(--sf-radius--surface)` |
| `--sf-highlight-background-color` | Remplir le fond derrière la barre d'outils et le code. | `var(--sf-surface-container)` |
| `--sf-highlight-color` | Couleur par défaut du texte pour le code sans couleur spécifique aux jetons. | `var(--sf-on-surface)` |
| `--sf-highlight-border-color` | Couleur de la bordure du bloc et de la ligne sous sa barre d'outils. | `var(--sf-outline-variant)` |
| `--sf-highlight-border-width` | Largeur de la bordure du bloc et de la ligne sous sa barre d'outils. | `var(--sf-px)` |

```css
.sf-code-surface {
  --sf-highlight-radius: 0;
}
```

## Voir aussi

- [Copie dans le presse-papiers](/fr/components/actions/clipboard/)
- [Document](/fr/components/content/doc/)
- Recettes: [Copie dans le presse-papiers](/fr/recipes/notify/copy/)
