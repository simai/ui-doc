---
title: "Famille de polices"
description: "Passe le texte à une pile de police sans-sérif, serif ou monospace."
---

# Famille de polices

`sans`, `serif` et `mono` sélectionner les familles de polices à travers des jetons de thème. Utilisez `mono` pour le code, les identifiants et les numéros comparés chiffre par chiffre. Utilisez `serif` pour une apparence de livre.

## Exemple

L'étiquette ci-dessus montre sa classe.

:::example {id="utilities/typography/font-family" label="sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans, sans,, sans, sans, sans, sans,, sans, sans, sans, sans, sans, sans, sans, sans, sans,,,, sans, sans, sans"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `sans` | `font-family: var(--sf-sans)` | — |
| `serif` | `font-family: var(--sf-serif)` | — |
| `mono` | `font-family: var(--sf-mono)` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et style de thème qui l'utilise. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-sans` | `ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, BlinkMacSystemFont, "Segoe UI",
    Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-sérif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"`
| `--sf-serif` | `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif` |
| `--sf-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Libération Mono",
    "Courier New", monospace`

## Utilisation

Chaque classe lit son propre jeton : `--sf-sans`, `--sf-serif`, ou `--sf-mono`. Chaque jeton liste des polices dans l'ordre. Le navigateur utilise la première police disponible.

```html
<p>Commande de construction : <code class="mono">npm run build</code></p>
<blockquote class="serif italic">Citation dans un livre dactylographié.</blockquote>
```

Pour utiliser une police de marque partout où le jeton est utilisé, surchargez-le dans le thème du projet :

```css
:root {
  --sf-serif: "PT Serif", ui-serif, Georgia, serif;
}
```

## Limites

- Le thème définit la police de page avec `--sf-text--family`. La classe `sans` utilise la pile système, qui peut différer de la police de corps.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Typographie](/fr/guide/size-and-type/typography/)
- [Tous les jetons](/fr/guide/colour/all-tokens/)
