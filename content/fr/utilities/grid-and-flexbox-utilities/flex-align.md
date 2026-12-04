---
title: "Alignement sur les deux axes en Flexbox"
description: "Ces classes dépréciées continuent de se produire jusqu'en 2027-01-01. Utilisez des classes d'alignement séparées dans le nouveau balisage."
---

# Alignement sur les deux axes en Flexbox

SIMAI Framework retire `start-start` par le biais de `end-end` (C212 (2)). Ils conservent leur comportement de rendu jusqu'en 2027-01-01. Loader enregistre leur première utilisation sur chaque page dans `SF.deprecations`. Utilisez les classes actuelles dans un nouveau balisage.

Précisez deux classes, `content-main-*` pour l'axe principal et `items-cross-*` pour l'axe transversal. Par exemple, remplacer `center-center` par `content-main-center items-cross-center`. Voir [Alignement du contenu sur l’axe principal](/fr/utilities/grid-and-flexbox-utilities/justify-content/).
## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |

Pour les noms de classe précédents dans ce module et leurs remplacements, voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:start-start`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.
