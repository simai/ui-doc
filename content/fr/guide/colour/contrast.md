---
title: "Contraste"
description: "Vérifiez les rapports de contraste pour que le texte reste lisible, les limites des champs repérables et le focus visible."
---

# Contraste

Le contraste permet de lire le texte et de repérer les contrôles. Les tests de contrat du framework vérifient les paires de couleurs en fonction des seuils WCAG mesurables.

## Seuils

| Élément | Seuil | Fondement |
|:---|:---|:---|
| Texte destiné à la lecture | 4,5:1 | WCAG 1.4.3 |
| Bordure d’un contrôle, icône porteuse de sens ou indicateur de focus | 3:1 | WCAG 1.4.11 |
| Bordure de zone ou séparateur | Pas de seuil | Séparation décorative |
| Élément désactivé | Pas de seuil | Il devrait encore être visible. Voir [État désactivé](/fr/guide/colour/colour-roles/#état-désactivé). |

## Contraste des rôles neutres

Ces ratios sont calculés à partir des couleurs primitives sur le fond `--sf-surface-page`:

| Rôle | Clair | Sombre | Objet |
|:---|---:|---:|:---|
| `--sf-on-surface` | 17,2:1 | 14,7:1 | Texte primaire |
| `--sf-on-surface-variant` | 6,5:1 | 5,9:1 | Texte secondaire |
| `--sf-on-surface-muted` | 3,2:1 | 2,9:1 | Contenu désactivé et décoratif seulement |
| `--sf-outline` | 3,1:1 | 4,1:1 | Bordure d’un contrôle |
| `--sf-outline-variant` | 1,3:1 | 1,9:1 | Bordure de zone |
| `--sf-outline-disabled` | 1,9:1 | 2,3:1 | Délimitation des éléments désactivés |

**Les limites de contrôle restent près du seuil.** Une bordure solide à 4,5:1 ou 6:1 semble lourde. Un bord de région à 1,3:1 rend un champ difficile à localiser, particulièrement sur un écran tactile sans retour survol. La bordure de contrôle utilise donc 3,1:1 dans le thème de lumière et 4,1:1 dans le thème obscur.

** Texte secondaire sur un panneau surélevé suit son élévation.** Dans le thème sombre, les surfaces supérieures deviennent plus claires. Une seule valeur de texte secondaire peut tomber en dessous de 4,5:1. Chaque élévation au-dessus de la page a son propre rôle: `--sf-on-surface-card-variant`, `--sf-on-surface-raised-variant`, `--sf-on-surface-popup-variant`, ou `--sf-on-surface-popup-nested-variant`. Les classes de fond comme `bg-surface-popup` appliquent automatiquement le rôle correspondant. Voir [Surfaces et ombres](/fr/guide/colour/elevation/).

** Le texte secondaire sur un conteneur a aussi son propre rôle.** Le `--sf-surface-container` translucide obscurcit son arrière-plan dans le thème de lumière et l'allége dans le thème de lumière. L'utilisation de `--sf-on-surface-variant` sur ce conteneur donne seulement 4:1 sur la page et 3,5:1 sur une région dans le thème de sombre, ou 4,3:1 sur `--sf-surface-3` dans le thème de lumière. Utilisez `--sf-on-surface-container-variant` (`neutral-35` en mode clair et `neutral-85` en mode sombre). Il maintient au moins 4,5:1 sur les conteneurs sur les arrière-plans de la page à `--sf-surface-3` :

| Surface sous le conteneur | Clair | Sombre |
|:---|---:|---:|
| Page ( `--sf-surface-page` ) | 6,4:1 | 8,6:1 |
| Région ( `--sf-surface-area` ) | 6,2:1 | 7,6:1 |
| `--sf-surface-2` (carte en mode sombre) | 5,7:1 | 6,6:1 |
| `--sf-surface-3` (surface relevée en mode sombre) | 5,1:1 | 5,7:1 |

Les composants avec un conteneur derrière leur contenu et l'utilitaire `bg-surface-container` remplacent automatiquement le rôle conteneur pour `--sf-on-surface-variant`. Progress et pistes de curseur ne contiennent pas de texte et conservent le rôle existant. Voir [Surfaces et leur contenu](/fr/guide/colour/colour-roles/#surfaces-et-leur-contenu).

## Vérifier le contraste

Les essais contractuels suivants couvrent ces seuils:

- `control-boundary` calcule le contraste frontalier de contrôle des primitifs.
- `elevation-text` vérifie le contraste textuel à chaque élévation et sur `--sf-surface-container`.
- `muted-role` et `icon-colour-roles` gardent les rôles de faible contraste loin du contenu que les gens ont besoin de lire.

Lors de la personnalisation d'une palette de projet, vérifiez les mêmes paires d'avant-plan et d'arrière-plan avec un contrôle de contraste WCAG. Voir [Contraste dans une palette personnalisée](/fr/guide/colour/palettes/#contraste-dans-une-palette-personnalisée) pour les paires et les seuils requis.

## Voir aussi

- [Bordures](/fr/guide/colour/colour-roles/#bordures) — rôles frontaliers.
- [Trois familles](/fr/guide/colour/transparency/#trois-familles) — étapes d'opacité de la course.
- [Surfaces et ombres](/fr/guide/colour/elevation/) — élévation et texte secondaire.
- [Principes de qualité du framework](/fr/guide/standards/quality-principles/) et [Vérifications du framework](/fr/guide/standards/framework-checks/) — normes et essais.
