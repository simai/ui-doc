---
title: "Éditeur de contenu"
description: "Ouvrez les documents de sf-editor-content, l’ancien éditeur du paquet pro, avec l’éditeur de blocs sf-editor du kit editor."
---

# Éditeur de contenu

Le composant `<sf-editor-content>` du paquet `pro` permettait de modifier une page SIMAI sous forme de texte continu. Depuis le 3 novembre 2026, l’[éditeur de pages](/fr/sets/editor/editor/) `<sf-editor>` du [kit editor](/fr/sets/editor/) le remplace. Cet éditeur de blocs permet de modifier aussi bien la mise en page que le texte. Il ouvre directement les documents de l’ancien éditeur (Composition Document avec le profil `structured-content`). Pour migrer, changez simplement de balise.

```html
<sf-editor id="page"></sf-editor>
<script>
  page.document = doc; // Le même document au format structured-content
  page.addEventListener('change', (event) => save(event.detail.document));
</script>
```

Comme auparavant, l’élément laisse à l’application le soin d’enregistrer les données. À chaque modification, il émet un événement `change` contenant le document mis à jour.

Le composant `<sf-editor-content>` reste disponible jusqu’au 1er mars 2027 dans le paquet `pro` pour les projets qui en ont fixé la version (voir [Pro](/fr/pro/)). Ce site ne charge pas ce paquet, d’où l’absence d’exemple interactif sur cette page.

## Voir aussi

- [Éditeur de pages](/fr/sets/editor/editor/) — exemple et référence de `<sf-editor>`.
- [Blocs personnalisés](/fr/sets/editor/blocks/) — ajouter les blocs de l’application hôte au catalogue de l’éditeur.
