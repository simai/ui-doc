// L’applicazione invia il messaggio e svuota il campo dopo la conferma di ricezione. Una breve pausa simula l’invio e il trasferimento dei file.
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const initialize = async () => {
  await customElements.whenDefined('sf-chat-composer');
  const composer = document.querySelector('#chat-composer-send');
  const sent = document.querySelector('#chat-composer-sent');
  if (!composer || composer.dataset.exampleReady === 'true') return;
  composer.dataset.exampleReady = 'true';
  let files = [];
  let count = 0;

  const send = async (text, ids) => {
    await pause(400);
    // Il componente del messaggio non compare nel markup della pagina. Richiedilo al Loader.
    await window.SF.Loader.ensure(['sf-chat-message']);
    await customElements.whenDefined('sf-chat-message');
    const message = document.createElement('sf-chat-message');
    message.setAttribute('template', 'person');
    count += 1;
    message.message = {id: count, body: text, authorName: 'Tu', files: files.filter((file) => ids.includes(file.id)).map((file) => ({id: file.id, name: file.name, size: file.bytes, state: 'ready'}))};
    message.display = {own: true, first: true, last: true};
    sent.append(message);
    return true;
  };

  composer.addEventListener('sf-chat-composer-submit', async (event) => {
    event.preventDefault();
    if (await send(event.detail.text, event.detail['attachment-ids'])) {
      files = [];
      composer.clear();
    }
  });
  composer.addEventListener('sf-chat-composer-attach', async (event) => {
    const added = event.detail.files.map((file, index) => ({localId: `f${count}-${index}-${file.name}`, name: file.name, bytes: file.size, progress: 0.3, error: ''}));
    files = [...files, ...added];
    composer.files = files;
    await pause(600);
    files = files.map((file) => (added.includes(file) ? {...file, id: `att_${file.localId}`, progress: null} : file));
    composer.files = files;
  });
  composer.addEventListener('sf-chat-composer-detach', (event) => {
    files = files.filter((file) => file.id !== event.detail.id);
    composer.files = files;
  });
};

initialize();

// Nel frame della documentazione il browser può bloccare il modulo ancora prima dell’evento submit. Il clic richiede quindi esplicitamente l’invio del modulo. Il tasto Invio funziona anche senza modulo. L’adattamento riguarda solo l’anteprima.
const composerForSubmit = document.querySelector('#chat-composer-send');
if (composerForSubmit && composerForSubmit.dataset.submitShim !== 'true') {
  composerForSubmit.dataset.submitShim = 'true';
  composerForSubmit.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    composerForSubmit.querySelector('form')?.dispatchEvent(new Event('submit', {cancelable: true}));
  }, true);
}
