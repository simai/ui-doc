---
title: "Couleur du séparateur"
description: "Utilisez un rôle de couleur pour les lignes entre les enfants adjacents dans un conteneur."
---

# Couleur du séparateur

Appliquez `divider-{color}` sur un conteneur pour colorier les lignes dessinées par les classes [largeur du séparateur](/fr/utilities/divider/divider-width/). Utilisez `divider-outline-variant` pour les difenêtres de liste subtile, `divider-outline` pour les lignes plus proéminentes et accent ou rôles de statut lorsque la ligne transmet le sens.

## Exemple

### Rôles

Chaque liste utilise `divider-y-2` et montre sa classe de couleurs ci-dessous.

:::example {id="utilities/divider/divider-color" label="Roles de couleur du difenêtre"}
:::

### Au survol

Avec le préfixe `hover:`, la couleur change lorsque le pointeur passe sur le conteneur. Passez sur la liste pour l'essayer.

:::example {id="utilities/divider/divider-color-hover" label="hover:divider-primary"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `divide-transparent` (`.divide-transparent > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-transparent) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-current` (`.divide-current > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-current) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline` (`.divide-outline > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline-variant` (`.divide-outline-variant > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline-variant) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-primary` (`.divide-primary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-primary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-secondary` (`.divide-secondary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-secondary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-tertiary` (`.divide-tertiary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-tertiary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-error` (`.divide-error > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-error-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-warning` (`.divide-warning > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-warning-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-success` (`.divide-success > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-success-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-info` (`.divide-info > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-info-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |

Pour les noms de classe et leurs remplacements, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : `hover:`. Exemple : `hover:divider-transparent`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-divider--alfa` | `1` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## Utilisation

| Cas d'utilisation | Classe |
| :--- | :--- |
| Difenêtres de menu ou de liste subtile | `divider-outline-variant` |
| Lignes principales | `divider-outline` |
| Accent | `divider-primary`, `divider-secondary`, `divider-tertiary` |
| État | `divider-error`, `divider-warning`, `divider-success` |
| Couleur du texte du conteneur | `divider-current` |
| Ligne invisible | `divider-transparent` |

Joignez une classe de couleur avec une classe de largeur pour dessiner la ligne.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">Boîte de réception</li>
  <li class="p-y-2">Envoyé</li>
</ul>
```

Chaque classe a un alias `divide-`. Par exemple, `divide-primary` est équivalent à `divider-primary`. Utilisez `divider-` dans le balisage.

## Limites

- `hover:` répond au planement sur le conteneur dans son ensemble.
- Cette famille n'a pas de préfixes de largeur de la fenêtre.

## Voir aussi

- [Largeur du séparateur](/fr/utilities/divider/divider-width/)
- [Opacité du séparateur](/fr/utilities/divider/divider-opacity/)
- [Couleur de la bordure](/fr/utilities/border/border-color/)
