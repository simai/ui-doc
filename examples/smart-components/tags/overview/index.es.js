// Una etiqueta no se elimina a sí misma: su cruz sólo envía `close`. La página que posee los valores quita la etiqueta y mueve el foco a un vecino, por lo que el teclado no se deja caer en la parte superior de la página.
const initializeTagRemoval = () => {
  const values = document.getElementById('tag-values');
  if (!values || values.dataset.exampleReady === 'true') return;
  values.dataset.exampleReady = 'true';

  values.addEventListener('close', (event) => {
    const tag = event.detail?.component;
    if (!tag || tag.localName !== 'sf-tag' || !values.contains(tag)) return;

    // La etiqueta más cercana que todavía tiene un botón: la siguiente, o la anterior. Una etiqueta estática no puede centrarse.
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
