// La pagina offre due file tramite collegamenti. Per il terzo, imposta state="preparing",
// poi aggiorna le dimensioni, href e state="ready". Il download parte una sola volta.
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
      const text = 'Data;Documento;Importo, RUB\n01/11/2026;Fattura 1042;440000\n05/11/2026;Pagamento;440000\n';
      const file = new Blob([text], {type: 'text/csv;charset=utf-8'});
      // Le dimensioni sono già note: file-size evita una richiesta aggiuntiva.
      act.setAttribute('file-size', `${file.size} B`);
      act.setAttribute('href', URL.createObjectURL(file));
      act.setAttribute('state', 'ready');
    }, 1200);
  });
};

initialize();
