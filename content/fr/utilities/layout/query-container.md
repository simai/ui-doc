---
title: "Requêtes de conteneur"
description: "Fait d'un élément un conteneur de requête pour que ses descendants puissent s'adapter à sa largeur."
---

# Requêtes de conteneur

`query-container` fait d'un élément un conteneur de requête. Les préfixes `cq-sm:` par `cq-xl:` sur les descendants répondent à sa largeur indépendamment de la vue. Utilisez-le pour les cartes, les widgets et les panneaux qui peuvent apparaître dans des colonnes larges et étroites.

## Exemple

### Contenants étroits et larges

Les deux conteneurs utilisent le même marquage `grid grid-col-1 cq-sm:grid-col-2`. Dans le conteneur étroit ( `max-w-g4` ), la pile de cartes. Dans le grand conteneur, ils forment deux colonnes. Sur un écran étroit, les deux conteneurs sont étroits.

:::example {id="utilities/layout/query-container" label="query-container : conteneur étroit et conteneur large"}
:::

### Conteneur nommé

Le bloc extérieur est un `query-container/sidebar` large contenant un `query-container` étroit. Le préfixe `cq-sm:` vérifie le conteneur le plus proche, le plus étroit, de sorte que les articles restent empilés. Le préfixe `cq-sm/sidebar:` vérifie le conteneur nommé `sidebar` et organise les articles dans une rangée.

:::example {id="utilities/layout/query-container-named" label="query-container/sidebar et cq-sm/sidebar:"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `query-container` | `container-type: inline-size` | — |
| `query-container/sidebar` | `container-type: inline-size; container-name: sidebar` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Le conteneur et ses préfixes

Placez `query-container` sur l'enveloppe et `cq-*` -classes préfixées sur ses descendants. Voir [Mise en page selon la largeur du conteneur](/fr/utilities/layout/query-layout/) pour les classes et les seuils de largeur supportés.

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 gap-2">
    <article>…</article>
    <article>…</article>
  </div>
</section>
```

### Conteneur nommé

`query-container/sidebar` nomme le conteneur `sidebar`. Le préfixe `cq-sm/sidebar:` et ses variantes `md`, `lg` et `xl` trouver le conteneur le plus proche avec ce nom, sautant tout conteneurs intermédiaires non nommés. Un préfixe sans nom comme `cq-sm:` utilise le conteneur le plus proche, y compris un nommé `sidebar`.

```html
<aside class="query-container/sidebar">
  <div class="query-container">
    <div class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</div>
  </div>
</aside>
```

### Largeur du conteneur ou de la fenêtre

Les préfixes `sm:` par `xxl:` répondent à la largeur de la fenêtre, tandis que `cq-*` répond à la largeur du conteneur. Utilisez des points de rupture de la fenêtre pour la mise en page globale et des requêtes de conteneur pour un bloc qui apparaît dans des colonnes de largeurs différentes.

## Limites

- La largeur du conteneur doit être indépendante de son contenu car `query-container` définit `container-type: inline-size`. Sans largeur explicite, un bloc en ligne, flottant, ou absolument positionné s'effondre. Définissez la largeur du conteneur ou appliquez la classe à un bloc qui s'étire pour s'adapter à son parent.
- Un élément ne peut pas interroger sa propre largeur. Une classe préfixée `cq-*` sur le conteneur lui-même répond à un conteneur extérieur.
- Cette version prend en charge un nom de conteneur, `sidebar`.
- Ces classes n'ont pas de point de rupture ou de variantes d'état.

## Voir aussi

- [Mise en page selon la largeur du conteneur](/fr/utilities/layout/query-layout/)
- [Conteneur](/fr/utilities/layout/container/)
- [Conditions](/fr/guide/utilities/conditions/)
