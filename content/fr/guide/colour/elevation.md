---
title: "Surfaces et ombres"
description: "Associez à chaque surface l’ombre de son niveau, de la carte intégrée à la page à la boîte de dialogue modale sur fond assombri."
---

# Surfaces et ombres

Une ombre montre où se trouve un élément par rapport à la page. Elle peut se trouver dans le flux de la page, s'élever légèrement au-dessus de lui, flotter sur le contenu, ou blocer l'interaction jusqu'à ce que soit rejeté. Le cadre paire une surface et une ombre à chacun de ces quatre niveaux. Les composants partagent ces paires entre produits et thèmes. Voir [Surfaces](/fr/guide/colour/surfaces/) pour les fonds et les calques dessinés sur eux.

## Quatre niveaux

| Niveau | Ombre | Surface | Exemples |
|:---|:---|:---|:---|
| Plat | `--sf-shadow-flat` : sans ombre. Utilisez `--sf-outline-variant` pour le bord. | `--sf-surface-page`, `--sf-surface-area`, `--sf-surface-card` | Page, région ou carte au repos |
| Élevé | `--sf-shadow-raised` | `--sf-surface-raised` | Lien de carte, en-tête du site avec le contenu défilant sous lui, pouce curseur, ou segment sélectionné |
| Surcharge | `--sf-shadow-overlay` | `--sf-surface-popup` | Liste déroulante, menu, menu contextuel, popover, tooltip, calendrier ou notification |
| Modal | `--sf-shadow-modal` | `--sf-surface-popup` | Boîte de dialogue ou tiroir au-dessus du voile d’assombrissement |

Les décalages d'ombres et les rayons flous utilisent les étapes sur l'échelle de taille :

| Ombre | Court (clé) | Grand (ambient) |
|:---|:---|:---|
| `--sf-shadow-raised` | `0 1px 2px` | `0 2px 8px` |
| `--sf-shadow-overlay` | `0 2px 4px` | `0 8px 16px` |
| `--sf-shadow-modal` | `0 4px 8px` | `0 16px 32px` |

À des niveaux plus élevés, l'ombre s'étend plus loin et devient plus douce. Les quatre niveaux sont visuellement distincts. Incréments plus fins seraient difficiles à distinguer.

## Deux couleurs d'ombre

Chaque ombre a deux couches, chacune avec sa propre valeur noire de la [Échelle d'opacité](/fr/guide/colour/transparency/) :

| Couleur | Thème clair | Thème sombre | Effet |
|:---|:---|:---|:---|
| `--sf-shadow-key-color` | Noir à 16 % | Noir à 28 % | Un bord court et foncé directement sous l'élément |
| `--sf-shadow-ambient-color` | Noir à 8 % | Aucun | Une ombre large et douce autour de l'élément |

Le thème sombre omet l'ombre ambiante parce qu'elle disparaîtrait contre la page presque noire. Au lieu de cela, les surfaces de carte, levées et superposées deviennent successivement plus claires. Utilisez toujours ** l'ombre et la surface pour le niveau**.

Les ombres sont neutres. Une lueur colorée peut être interprétée comme un focus ou un statut. Utilisez un [indicateur de focus](/fr/utilities/outline/ring/) pour le focus et la couleur de l'élément pour le statut.

## Voile d’assombrissement

Alors qu'un dialogue modal ou un tiroir est ouvert, la page derrière n'est pas disponible. Le fond assombri `--sf-scrim-color` le communique en noir à 64 % d'opacité dans les deux thèmes. Le voile d’assombrissement sépare le modal de la page, de sorte que le dialogue peut utiliser l'ombre standard `--sf-shadow-modal`.

## Emplacement des composants

| Niveau | Composantes |
|:---|:---|
| Plat | Carte au repos, en-tête du site en haut de la page, et barre de menu d'administration inférieure séparée par une ligne |
| Élevé | Lien de carte ou bouton de carte, en-tête du site pendant le défilement, segment sélectionné, barre de pagination, bouton d'insérer dans une liste triable, flèches et points curseurs, pouces curseurs de plage, et icône en vedette |
| Surcharge | Tooltip, popover, menu déroulant, sous-menu, menu contextuel, code de pays, calendrier, notification, table des matières, indicateur d'aide, profiler, recherche, champ searchable, navigation d'alimentation, éditeurs de superposition, et valeur du curseur de plage |
| Modal | Diamètre ( `sf-modal` ), tiroir ( `sf-drawer` ), panneau d'en-tête du site mobile et tiroir de l'éditeur de composition |

## Appliquer l'élévation

Réglez le niveau avec un [utilitaire ombrage](/fr/utilities/shadows/element-shadow/) : `shadow-flat`, `shadow-raised`, `shadow-overlay`, ou `shadow-modal`. Le [drop shadow utilities](/fr/utilities/shadows/drop-shadow/) utilise les mêmes noms de niveau . Un [Utilitaire de fond](/fr/utilities/background/background-color/) comme `bg-surface-card`, `bg-surface-popup`, ou `bg-surface-popup-nested` fournit également la couleur de texte secondaire pour cette surface . Joignez-le avec l'ombre , par exemple `bg-surface-popup shadow-overlay`. L'héritage [Classes `elevation-N`](/fr/utilities/shadows/elevation/) fonctionne jusqu'au 1er janvier 2027 .

Dans le projet CSS, utiliser une surface et une ombre du même niveau:

```css
.project-popup {
  background: var(--sf-surface-popup);
  box-shadow: var(--sf-shadow-overlay);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
}

.project-tile:hover {
  background: var(--sf-surface-raised);
  box-shadow: var(--sf-shadow-raised);
}
```

Règles :

- Utilisez l'un des quatre rôles de l'ombre. Évitez les valeurs personnalisées `rgb()`, `color-mix` ou les décalages dans les composants.
- Une carte dans le flux de page utilise `--sf-outline-variant` pour marquer son bord. Un lien de carte gagne son ombre sur hover.
- Ouvrez les dialogues modaux et les tiroirs au-dessus d'un screm.

## Personnaliser les ombres dans un thème

Surpassez les deux couleurs de l'ombre sur les classes de thème pour changer les ombres sans modifier les composants. Cet exemple adoucit l'ombre clé dans le thème clair :

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-key-color: light-dark(var(--sf-black--alfa-12), var(--sf-black--alfa-28));
  }
}
```

Vous pouvez également remplacer la définition de l'ombre complète d'un niveau. Tous les composants utilisant ce niveau prennent le changement :

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-overlay: 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-key-color);
  }
}
```

## Voir aussi

- [Surfaces](/fr/guide/colour/surfaces/) — cinq emplacements de surface, superpositions, sélection et statut.
- [Surfaces et leur contenu](/fr/guide/colour/colour-roles/#surfaces-et-leur-contenu) — rôles de surface.
- [Contraste des rôles neutres](/fr/guide/colour/contrast/#contraste-des-rôles-neutres) — texte secondaire sur surfaces élevées.
- [Élévation](/fr/guide/size-and-type/borders-and-radii/#élévation) — choisir un niveau pour un élément.
- [Ombre de l'élément](/fr/utilities/shadows/element-shadow/) et [Couleur de fond](/fr/utilities/background/background-color/) — les références des utilitaires. Voir [Élévation](/fr/utilities/shadows/elevation/) pour les classes anciennes.
- [Thèmes propres au projet](/fr/guide/colour/themes/#thèmes-propres-au-projet) — ombres de thème prépondérantes.
