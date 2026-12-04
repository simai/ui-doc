// A tag não se remove sozinha: apenas o botão de fechar envia o comando `close`. A página que possui os valores retira a tag e move o foco para um vizinho, assim evitando que o teclado seja descartado no topo da página.
const initializeTagRemoval = () => {
  const values = document.getElementById('tag-values');
  if (!values || values.dataset.exampleReady === 'true') return;
  values.dataset.exampleReady = 'true';

  values.addEventListener('close', (event) => {
    const tag = event.detail?.component;
    if (!tag || tag.localName !== 'sf-tag' || !values.contains(tag)) return;

    // O rótulo mais próximo que ainda possui um botão: o próximo, caso contrário o anterior. Um rótulo estático não pode receber foco.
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
