---
title: "Déplacer et insérer des blocs"
description: "Déplacez les nœuds sur la zone de travail et insérez des blocs depuis la bibliothèque à la souris, au toucher ou au clavier."
---

# Déplacer et insérer des blocs

**Pour déplacer un nœud**, faites glisser la poignée de la barre d’outils portant l’icône `drag_indicator`. En l’absence de poignée, faites glisser le libellé du cadre de sélection. Au clavier, sélectionnez le nœud dans l’arborescence, appuyez sur Espace, choisissez la destination avec les flèches, puis validez avec Entrée ou annulez avec Échap. La surcouche émet `sf-editor-overlay-move` avec le nouveau parent, l’emplacement et l’index.

**Pour construire la bibliothèque de blocs**, utilisez `<sf-sortable mode="copy">`. La carte reste dans la bibliothèque. La zone de travail reçoit un événement d’insertion dont `item` contient la carte. L’application décide d’insérer un nœud ou un bloc du projet (modèle de recette). Ajoutez `accepts="blocks"` sur la surcouche pour que ses points d’insertion acceptent les cartes.

L’exemple suivant montre comment l’application gère les déplacements et les insertions :

```js
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const {node_id, parent_id, slot, index} = event.detail;
  applyAndSave({type: 'move', node_id, parent_id, slot, index});
});
overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const {parent_id, slot, index, item} = event.detail; // item correspond à une carte de la bibliothèque
  applyAndSave({type: 'insert', parent_id, slot, index, block: item});
});
overlay.setDropFilter({filter: (place) => place.slot !== 'header'});
```

L’application fournit `applyAndSave`. Utilisez `setDropFilter` pour masquer les destinations qu’elle refuserait, par exemple l’en-tête d’un modèle partagé. L’application valide le document et l’enregistre avec la révision attendue.
