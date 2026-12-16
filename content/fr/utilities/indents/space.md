---
title: "Espace entre éléments de même niveau"
description: "Ces classes d'espacement dépréciées restent disponibles jusqu'en 2027-01-01. Utilisez les utilitaires de gap dans le nouveau balisage."
---

# Espace entre éléments de même niveau

SIMAI Framework prend sa retraite `space-x-*` et `space-y-*` (C212 (4)). Ils conservent leur comportement existant jusqu'en 2027-01-01. Le Loader enregistre leur première utilisation sur une page dans `SF.deprecations`. Évitez-les dans un nouveau balisage.

Définir `gap-x-N` ou `gap-y-N` sur le conteneur de base ou de grille pour l'espacement de ses enfants. Les classes `space-x-reverse` et `space-y-reverse` prennent leur retraite en même temps. Voir [Espacement entre les éléments](/fr/utilities/grid-and-flexbox-utilities/gap/).

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|

Voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes) pour les noms anciens et leurs remplacements.

[conditions](/fr/guide/utilities/conditions/) supporté sont les préfixes de viewport `sm:`, `md:`, `lg:`, `xl:` et `xxl:`, comme dans `sm:space-x-0`. Cette famille n'a pas de variantes d'état.

Les classes et variables proviennent de la version CSS et sont mises à jour avec elle.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définit les surcharges dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; à partir de lg : var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; à partir de lg : var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; à partir de lg : 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); à partir de lg : var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); à partir de lg : var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); à partir de lg : var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); à partir de lg : var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); à partir de lg : var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); à partir de lg : var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); à partir de lg : var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); à partir de lg : var(--sf-e0)` |

Échappez les barres dans les noms de variables CSS, comme dans `var(--sf-space-1\/4)`.
