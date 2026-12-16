---
title: "Contenu"
description: "Affiche ou supprime ::fore and ::after pseudo-éléments en définissant leur contenu à une chaîne vide ou aucune."
---

# Contenu

Ces classes définissent `content` sur `::before` et `::after`. Utilisez `*-none` pour supprimer le pseudo-élément décoratif d'un composant, ou `*-empty` pour montrer un dessiné avec juste un fond, une bordure ou des dimensions.

## Exemple

Les styles `demo-badge` et `demo-dot` dessinent un pseudo-élément `::before`. `before-none` supprime le nouveau badge. `before-empty` montre le point. Sans `content`, le pseudo-élément n'apparaît pas.

:::example {id="utilities/typography/content" label="before-none et before-empty"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `before-none` (`.before-none::before`) | `content: none` | — |
| `after-none` (`.after-none::after`) | `content: none` | — |
| `before-empty` (`.before-empty::before`) | `content: ''` | — |
| `after-empty` (`.after-empty::after`) | `content: ''` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

Un pseudo-élément n'apparaît qu'avec `content`. Une chaîne vide ( `''` ) en crée un sans texte. Vos styles déterminent son apparence :

```css
.status::before {
  display: inline-block;
  inline-size: 0.5rem;
  block-size: 0.5rem;
  border-radius: 50%;
  background-color: var(--sf-success);
}
```

```html
<span class="status before-empty">En ligne</span>
```

`before-none` et `after-none` suppriment un pseudo-élément ajouté par un composant ou un style de projet sans changer le style original.

## Limites

- Ces classes ne définissent que `content`. Utilisez vos propres styles pour la taille, la couleur et la position.
- Les lecteurs d'écran peuvent annoncer du texte dans `content`. Gardez le texte significatif dans le balisage et réservez des pseudo-éléments pour la décoration.
- Un style non calqué qui définit `content` surpasse ces classes dans le calque des utilitaires.

## Voir aussi

- [Calques de cascade](/fr/guide/colour/cascade-layers/)
