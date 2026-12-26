const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions']);
  const bar = document.querySelector('#bulk-run');

  bar.addEventListener('sf-bulk-actions-action', async (event) => {
    const {id, count} = event.detail;
    // La barra mostra l’avanzamento di un’operazione breve.
    for (let done = 1; done <= count; done += 1) {
      bar.progress({done, total: count});
      await wait(150);
    }
    // I record non riusciti rimangono selezionati. La barra offre «Dettagli» e «Riprova».
    bar.result({id, ok: count - 2, failed: [
      {id: 'p3', text: 'Magazzino', reason: 'Manca la pagina iniziale'},
      {id: 'p5', text: 'Blog', reason: 'Permessi insufficienti per la sezione'},
    ]});
    bar.count = 2;
  });
  bar.addEventListener('sf-bulk-actions-clear', () => {
    bar.count = 12; // l’esempio mantiene le righe selezionate
  });
};

start();
