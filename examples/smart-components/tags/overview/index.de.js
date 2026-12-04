customElements.whenDefined('sf-tag').then(() => {
  SF.language.register('sf-tag', 'de', {
    "remove": "Entfernen",
    "remove-named": "{label} entfernen",
    "more": {
      "one": "{n} weiteres Tag: {names}",
      "other": "{n} weitere Tags: {names}"
    },
    "position": "{label}, {position} von {total}. Drücken Sie Entfernen."
  });
});

// Die Entfernen-Schaltfläche sendet sf-tag-close. Die Seite entfernt das Tag
// und setzt den Tastaturfokus auf ein benachbartes Tag.
const initializeTagRemoval = () => {
  const values = document.getElementById('tag-values');
  if (!values || values.dataset.exampleReady === 'true') return;
  values.dataset.exampleReady = 'true';

  values.addEventListener('sf-tag-close', (event) => {
    const tag = event.target;
    if (!tag || tag.localName !== 'sf-tag' || !values.contains(tag)) return;

    // Die nächste Schaltfläche nach dem Tag, sonst die vorhergehende.
    // Ein statisches Tag kann den Fokus nicht erhalten.
    const tags = [...values.querySelectorAll('sf-tag')];
    const index = tags.indexOf(tag);
    const target = [...tags.slice(index + 1), ...tags.slice(0, index).reverse()]
      .map((item) => item.querySelector('button'))
      .find(Boolean);
    tag.remove();
    target?.focus();
  });
};

initializeTagRemoval();
