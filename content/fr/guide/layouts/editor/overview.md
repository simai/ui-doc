---
title: "Fonctionnement de l’éditeur et de la zone de travail"
description: "L’éditeur signale les actions demandées. L’application modifie son document, vérifie sa validité et enregistre le résultat."
---

# Fonctionnement de l’éditeur et de la zone de travail

L'éditeur de page ajoute des contrôles d'édition à une toile qui affiche le document rendu.

## Édition par intentions

L'application possède le Document qui décrit la page. L'éditeur visuel ** ne conserve pas de copie séparée de la page et ne modifie pas son HTML**. Il montre quels nœuds un auteur peut sélectionner, déplacer, insérer ou modifier. Chaque action produit une **intention**, un événement décrivant le changement demandé.

Chaque édition suit la même séquence :

1. L'auteur agit dans la zone de travail.
2. L'éditeur émet un événement intentionnel.
3. La demande applique l'intention à sa copie du document.
4. L'application valide le résultat avec `SF.Composition.validate()` et l'enregistre en utilisant la révision prévue.
5. L'application rend la page à nouveau.

Si le document résultant est invalide ou que le serveur rejette la modification, la page reste comme elle était et l'auteur voit un message expliquant le problème.

L'éditeur combine les [toile recouverte](/fr/smart/editor/composition-overlay/) (`<sf-editor-overlay>`), [élément de glissement et de décrochage](/fr/smart/editor/sortable/) (`<sf-sortable>`), [éditeur de texte en ligne](/fr/smart/editor/inline-editor/) (`<sf-editor-inline>`), et [tiroirs amarrés](/fr/smart/overlays/drawer/) (`<sf-drawer docked>`). Leur code est chargé uniquement sur la page d'éditeur. D'autres pages du site évitent le JavaScript supplémentaire, et le HTML publié est le même que l'éditeur est ouvert ou fermé.

Utilisez l'éditeur lorsqu'un auteur de CMS doit réorganiser les sections, insérer des blocs de bibliothèque ou modifier des titres et des paragraphes. Une page générée entièrement à partir d'une recette et des paramètres peut être construite sans éditeur.

## Toile et espacement intérieur

`<sf-editor-overlay for="canvas">` dessine le plan et les contours de sélection sur le document rendu. Il affiche une barre d'action au-dessus du bloc sélectionné et un point d'insertion unique entre les blocs sous le pointeur. Les auteurs peuvent déplacer un bloc avec la poignée de la barre d'outils ou le clavier. Après les changements du document, les blocs animent dans leurs nouvelles positions. Le espacement intérieur localise les nœuds de toile par `data-sf-composition-id` et laisse la toile elle-même intacte.

L'application fournit la superposition avec les étiquettes Document, noeud et actions disponibles. La superposition rapporte les sélections, actions, insertions et se déplace à travers `sf-editor-overlay-select`, `sf-editor-overlay-apply`, `sf-editor-overlay-insert`, et `sf-editor-overlay-move`.

La superposition fournit un arbre de structure pour la navigation du clavier. Utilisez les touches fléchées pour se déplacer entre les nœuds, Entrer pour atteindre les actions, et Escape pour effacer la sélection. Placez la superposition avant la toile dans la même région défilable. Ceci place l'arbre en premier dans l'ordre d'onglet et permet de contourner et la barre d'outils défiler avec le contenu.

## Exemple

La bibliothèque de blocs dans cet exemple est une liste `sf-sortable` en mode copie. Un `sf-editor-overlay` est situé au-dessus de la zone de travail et le double-cliquer démarre l'éditeur en ligne. L'application vérifie chaque changement avec `SF.Composition.validate()` avant de l'appliquer à la page affichée. Si le Document est invalide, la page précédente reste visible.

:::internal_preview {size="tall" title="Éditeur de page en direct"}
[Ouvrez la démo](/fr/demos/guide/page-editor/)
:::

:::code {src="../../../../../examples/guide/page-editor/index.fr.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/page-editor/index.fr.js" lang="javascript" title="index.js"}
:::
