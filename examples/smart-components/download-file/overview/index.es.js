// El navegador descarga los dos primeros archivos desde sus enlaces. La aplicación genera el tercero bajo demanda, usa state="preparing" y luego establece el tamaño, href y state="ready". El componente descarga el archivo una sola vez.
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
      const text = 'Fecha;Documento;Importe, RUB\n01.11.2026;Cuenta 1042;440000\n05.11.2026;Pago;440000\n';
      const file = new Blob([text], {type: 'text/csv;charset=utf-8'});
      // La aplicación conoce el tamaño del archivo generado. Si se indica file-size, el componente evita consultarlo en el servidor.
      act.setAttribute('file-size', `${file.size} B`);
      act.setAttribute('href', URL.createObjectURL(file));
      act.setAttribute('state', 'ready');
    }, 1200);
  });
};

initialize();
