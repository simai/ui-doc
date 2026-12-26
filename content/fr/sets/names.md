---
title: "Noms des composants"
description: "Tous les kits utilisent le préfixe sf-. Le nom de chaque composant commence par sa famille. Un registre commun garantit que chaque famille appartient à un seul kit."
---

# Noms des composants

Les composants de tous les kits portent le préfixe `sf-`, comme ceux de SIMAI Framework. Pour éviter les conflits de noms, le préfixe est suivi du nom de la famille. Chaque famille appartient à un seul kit ou au framework lui-même.

## Comment lire un nom

Le nom suit le modèle `sf-<famille>-<partie>-<variante>`. La partie et la variante sont facultatives. Le premier mot après `sf-` désigne la famille.

| Composant | Famille | Appartenance |
|:---|:---|:---|
| `sf-effect` | `effect` | Kit `effects` |
| `sf-chat-composer` | `chat` | Kit `chat` |
| `sf-chat-window` | `chat` | Kit `chat` |
| `sf-view-table` | `view` | Kit `view` |
| `sf-button` | `button` | SIMAI Framework |

La balise permet ainsi d’identifier le kit et de savoir quelle valeur ajouter à l’attribut `data-sf-sets` sur la page.

## Registre commun des noms

- Toutes les familles figurent dans le registre commun de SIMAI Framework. Chacune appartient soit au framework, soit à un kit.
- Un kit peut déclarer plusieurs familles. Dans les versions décrites ici, les familles sont `admin`, `chart`, `chat`, `editor`, `effect` et `view`, à raison d’une par kit.
- Pour ajouter un composant à une famille existante, le kit conserve son entrée dans le registre. Pour créer une famille, il doit d’abord l’y inscrire.
- Lors de la publication, une vérification bloque tout kit qui revendique une famille déjà attribuée à un autre kit ou au framework.

Vous pouvez donc charger plusieurs kits sur une même page sans que deux d’entre eux déclarent le même nom de composant.

## Anciens noms

Lorsqu’un composant change de nom, l’ancien reste utilisable pendant une période annoncée par le kit. Comme pour les composants du framework, un message dans la console indique le nouveau nom (voir [Cycle de vie des modifications](/fr/guide/connection/change-lifecycle/)). Le tableau des changements de novembre 2026 figure dans le guide de [mise à jour](/fr/guide/connection/updating/).
