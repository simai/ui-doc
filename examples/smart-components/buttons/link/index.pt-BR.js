// Com href, o botão gera uma <a>: o exemplo mantém o frame no lugar e mostra para onde cada link iria; o ftp: permaneceu como um <button>.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('click', (event) => {
    const host = event.target.closest('sf-button');
    if (!host) return;
    const link = event.target.closest('a[href]');
    if (link) {
      event.preventDefault();
      docara.example.log('<a>', link.getAttribute('href'));
    } else {
      docara.example.log('<button>', 'sem link: esquema ftp: não é compatível');
    }
  });
};

initialize();
