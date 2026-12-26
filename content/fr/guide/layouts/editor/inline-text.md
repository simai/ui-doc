---
title: "Modification de texte sur place"
description: "Modifiez les titres et les paragraphes directement sur la page."
---

# Modification de texte sur place

Les auteurs peuvent modifier les titres et les paragraphes directement sur la page. L’éditeur utilise le même [modèle de texte structuré](/fr/guide/layouts/content-and-data/structured-text/) que le document. Il **renvoie un tableau `content`** que l’application peut écrire directement dans le nœud.

```js
await customElements.whenDefined('sf-editor-inline');
canvas.addEventListener('dblclick', (event) => {
  const element = event.target.closest('[data-sf-composition-id]');
  const node = findNode(element.dataset.sfCompositionId); // modèle de l’application
  SF.Composition.startInlineEdit(element, {content: node.data.content, nodeId: node.id, label: 'Paragraphe'});
});
document.addEventListener('sf-editor-inline-change', (event) => {
  saveProperty(event.detail.id, 'content', event.detail.content);
});
```

Pour charger l’éditeur :

- Insérez `<sf-editor-inline>` dans la page de l’éditeur. À partir de cette balise, Loader charge le code d’édition.
- Attendez que le composant soit disponible avant d’appeler `startInlineEdit`. Un appel prématuré déclenche l’erreur `inline_editor_not_loaded`.

L’éditeur prend en charge les opérations suivantes :

- Appuyez sur Ctrl+B pour mettre le texte en gras, sur Ctrl+I pour l’italique et sur Ctrl+E pour le code. Ctrl+K ajoute un lien après validation de son URL. Sur macOS, utilisez Cmd à la place de Ctrl.
- Chaque [composant en ligne](/fr/guide/layouts/content-and-data/structured-text/#composants-en-ligne) (`badge`, `kbd`, `icon` ou `button`) occupe une seule position du curseur. Les flèches le franchissent d’un seul pas. Retour arrière et Suppr le suppriment en entier, le copier-coller le conserve.
- L’éditeur restitue les entrées inconnues telles quelles.
- Les modifications sur place ont leur propre historique d’annulation.
- Appuyez sur Entrée ou déplacez le focus hors du champ pour enregistrer. Échap annule la modification et restaure le balisage d’origine.
- Lors d’un collage depuis Word ou une page web, l’éditeur conserve uniquement la mise en forme prise en charge et les liens sûrs.

Après l’enregistrement ou l’annulation, la zone de travail affiche de nouveau le HTML produit par l’application.
