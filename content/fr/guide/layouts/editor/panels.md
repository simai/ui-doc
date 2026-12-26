---
title: "Panneaux et champs de propriétés"
description: "Placez la bibliothèque de blocs et les propriétés du nœud sélectionné dans des panneaux ancrés près de la zone de travail."
---

# Panneaux et champs de propriétés

Utilisez des panneaux latéraux amarrés pour la bibliothèque de blocs et pour les champs qui modifient les propriétés du nœud sélectionné.

## Panneaux latéraux

Pour garder la bibliothèque et les propriétés visibles à côté de la zone de travail, mettre `docked` sur `<sf-drawer>`. Le tiroir devient une région de page sans scrim ou piège de mise à l'accent. Un conteneur marqué `data-sf-drawer-dock-host` reçoit un espacement intérieur égal à la largeur des panneaux ouverts.

```html
<div class="editor-page" data-sf-drawer-dock-host>
  <sf-editor-overlay for="canvas" accepts="blocks"></sf-editor-overlay>
  <div id="canvas"></div>
</div>
<sf-drawer id="blocks" docked open placement="inline-start" title="Blocs">
  <sf-sortable group="blocks" mode="copy" label="Bloc de bibliothèque">…</sf-sortable>
</sf-drawer>
<sf-drawer id="properties" docked open placement="inline-end" title="Propriétés">…</sf-drawer>
```

Les panneaux adoucis se comportent comme suit:

- Les panneaux gauche et droite peuvent s'ouvrir en même temps. Le couvercle est calculé séparément pour chaque côté.
- Sur des écrans étroits, le panneau recouvre la page afin que la toile puisse conserver sa largeur.
- Si l'éditeur en ligne ou une opération de glissement a déjà géré Escape, le panneau reste ouvert.
- Utilisez `--sf-drawer-dock-block-start` pour spécifier la hauteur de l'en-tête de l'éditeur au-dessus des panneaux.

Les panneaux adossés conviennent aux espaces de travail où les auteurs se déplacent fréquemment entre la toile et les paramètres. Pour une brève confirmation ou un réglage qui devrait renvoyer l'utilisateur à la page après, utilisez `<sf-modal>` ou un tiroir modal. Voir le [référence du tiroir](/fr/smart/overlays/drawer/).

## Champs de propriété du node

Le panneau de propriétés peut générer ses champs à partir d'un manifeste **editor** (`simai.composition.editor-manifest`) pour le type de noeud. Le manifeste décrit quels champs les auteurs peuvent éditer, où chaque champ écrit (`props`, `data`, ou `presentation`), son type de champ, ses limites, ses options, sa valeur par défaut et ses clés d'étiquette.

Les types de champs pris en charge sont `choice` (sélection d'une liste), `integer`, `text` (une chaîne), et `toggle` (un commutateur). Par exemple, une section offre le préréglage `surface` ou `contrast`, une mise en page de colonnes accepte un compte de colonnes de 1 à 12 et une rubrique accepte un niveau de 1 à 6.

Un manifeste d'éditeur laisse la recette et le document inchangé. Ses conseils d'autorisation sont des noms pour les recherches dans le registre des produits. Le produit prend des décisions d'autorisation et traite les traductions, les brouillons, l'enregistrement et la publication. Pour un formulaire qui fonctionne sans JavaScript, utilisez `renderFieldFallback` pour rendre les champs sur le serveur et `parseFieldSubmission` pour analyser les valeurs soumises.
