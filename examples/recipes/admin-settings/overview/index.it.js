// Una sezione di impostazioni del sito corrisponde a un solo sf-form. Sotto ogni campo il modulo
// indica se il valore è locale o bloccato a monte e offre il ripristino del valore condiviso. Durante
// il salvataggio gestisce il pulsante «Salva», mostra l’ora del salvataggio e con guard chiede
// conferma prima di abbandonare le modifiche. La pagina gestisce la conferma per i valori rischiosi,
// la risposta del server e l’avviso di pubblicazione.
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Prima di salvare un valore rischioso, descrivine l’effetto e chiedi conferma (C159, punti 1 e 4).
const askDanger = async () => {
  const box = document.createElement('div');
  box.innerHTML = `<sf-modal size="question" heading="Salvare questa modifica con effetti sul sito?"><div slot="content">
    <sf-confirm appearance="window" status="danger" question="Salvare questa modifica con effetti sul sito?"
      consequence="Attivando la manutenzione i visitatori vedranno un avviso." accept-text="Salva" decline-text="Annulla"></sf-confirm></div></sf-modal>`;
  document.body.append(box);
  const modal = box.firstElementChild;
  // Recupera il contenuto prima di open(): la finestra lo sposta in fondo alla pagina.
  const confirm = modal.querySelector('sf-confirm');
  await window.SF.whenDefined(['modal', 'confirm']);
  modal.open();
  const accepted = await new Promise((resolve) => {
    confirm.addEventListener('sf-confirm-answer', (event) => resolve(Boolean(event.detail?.accepted)), {once: true});
    modal.addEventListener('sf-modal-close', () => resolve(false), {once: true});
  });
  modal.close();
  setTimeout(() => box.remove(), 400);
  return accepted;
};

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form', 'alert-bar', 'modal', 'confirm-change']);
  const form = document.querySelector('#admin-settings-form');
  const bar = document.querySelector('#admin-settings-bar');
  const publish = document.querySelector('#admin-settings-publish');
  const change = document.querySelector('#admin-settings-change');

  // La pagina gestisce il comando «Salva». Il modulo resta occupato fino alla risposta.
  form.addEventListener('sf-form-submit', async (event) => {
    event.preventDefault();
    const value = event.detail.value;
    if (value.maint === true && !(await askDanger())) return;
    form.busy = true;
    await sleep(700);
    form.saved();
    docara.example.log('saved', {value, inherited: event.detail.inherited});
  });
  form.addEventListener('sf-form-reset-field', (event) => docara.example.log('reset-field', event.detail));
  form.addEventListener('sf-form-leave', (event) => docara.example.log('leave', event.detail));

  // Nell’avviso di pubblicazione, «Anteprima» mostra il confronto prima/dopo e «Pubblica» applica le
  // modifiche.
  const done = () => { bar.items = []; docara.example.log('published', {}); };
  bar.addEventListener('sf-alert-bar-navigate', (event) => {
    if (event.detail?.id !== 'publish') return;
    event.preventDefault();
    publish.open();
  });
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => {
    if (event.detail?.id === 'publish') done();
  });
  change.addEventListener('sf-confirm-change-answer', async (event) => {
    if (!event.detail?.accepted) { publish.close(); return; }
    await sleep(500);
    change.setAttribute('state', 'accepted');
    publish.close();
    done();
  });
};

start();
