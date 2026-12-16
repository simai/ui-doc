// Dois arquivos estão em um endereço: o navegador os baixa. O terceiro é construído pela aplicação quando solicitado: ele define state="preparing", depois o tamanho, o href e state="ready", e o elemento recupera o arquivo uma vez.
const initialize = async () => {
  await customElements.whenDefined('sf-file-download');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const act = document.querySelector('#download-file-act');
  document.addEventListener('sf-file-download-download', (event) => {
    docara.example.log('sf-file-download-download', event.detail);
    if (event.target.closest('sf-file-download') !== act || act.getAttribute('href')) return;
    event.preventDefault();
    act.setAttribute('state', 'preparing');
    setTimeout(() => {
      const text = 'Data;Documento;Valor, R$\n01.11.2026;Fatura 1042;440000\n05.11.2026;Pagamento;440000\n';
      const file = new Blob([text], {type: 'text/csv;charset=utf-8'});
      // A aplicação sabe o tamanho do que construiu: com o tamanho do arquivo definido, o elemento não solicita o endereço para ele.
      act.setAttribute('file-size', `${file.size} B`);
      act.setAttribute('href', URL.createObjectURL(file));
      act.setAttribute('state', 'ready');
    }, 1200);
  });
};

initialize();
