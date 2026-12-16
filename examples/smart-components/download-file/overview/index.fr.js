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
      const text = 'Date;Document;Montant (RUB)\n01/11/2026;Facture 1042;440000\n05/11/2026;Paiement;440000\n';
      const file = new Blob([text], {type: 'text/csv;charset=utf-8'});

      // La taille du fichier généré évite une seconde requête.
      act.setAttribute('file-size', `${file.size} o`);
      act.setAttribute('href', URL.createObjectURL(file));
      act.setAttribute('state', 'ready');
    }, 1200);
  });
};

initialize();
