(async () => {
  await Promise.all(['sf-tabs', 'sf-input', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const tabs = $('#record-tabs');
  const save = $('#save');
  const dirty = $('#dirty');
  const fields = ['#f-title', '#f-slug', '#f-seo-title', '#f-seo-desc', '#f-group'];
  const tabItems = [{id: 'main', label: 'Generale'}, {id: 'seo', label: 'Cerca'}, {id: 'access', label: 'Accesso'}];
  let answer = 'ok';

  const clear = () => {
    $('#summary').replaceChildren();
    fields.forEach((id) => { $(id).removeAttribute('invalid'); $(id).removeAttribute('error-message'); });
    tabs.items = tabItems.map((item) => ({...item}));
  };
  const fieldError = (id, message) => { $(id).setAttribute('invalid', ''); $(id).setAttribute('error-message', message); };
  const summary = (status, heading, text, actions) => {
    const alert = document.createElement('sf-alert');
    alert.setAttribute('status', status);
    alert.setAttribute('heading', heading);
    alert.setAttribute('supporting-text', text);
    alert.setAttribute('action-text', actions[0][0]);
    alert.setAttribute('action', actions[0][1]);
    if (actions[1]) { alert.setAttribute('secondary-action-text', actions[1][0]); alert.setAttribute('secondary-action', actions[1][1]); }
    alert.addEventListener('sf-alert-action', (event) => {
      const action = event.detail?.action;
      if (action === 'first') tabs.goToError();
      if (action === 'mine') { clear(); send('ok'); }
      if (action === 'theirs') clear();
    });
    $('#summary').replaceChildren(alert);
    // Il componente esterno non disegna il contorno di focus. Focalizza l’elemento interno .sf-alert.
    const focusBox = () => {
      const box = alert.querySelector('.sf-alert');
      if (!box) return requestAnimationFrame(focusBox);
      box.tabIndex = -1;
      box.focus();
    };
    focusBox();
  };

  function send(mode = answer) {
    save.setAttribute('loading', '');
    setTimeout(() => {
      save.removeAttribute('loading');
      clear();
      if (mode === 'errors') {
        fieldError('#f-slug', 'Utilizzare le lettere A–Z, numeri e trattini.');
        fieldError('#f-seo-title', '84 caratteri. Abbrevi il titolo a 70.');
        fieldError('#f-seo-desc', 'Inserisci una descrizione di ricerca.');
        tabs.items = [{id: 'main', label: 'Generale', errors: 1}, {id: 'seo', label: 'Cerca', errors: 2}, {id: 'access', label: 'Accesso'}];
        summary('error', 'Non salvato: 3 errori', 'Controllare le schede Generale e di ricerca.', [['Vai al primo errore', 'first']]);
        return;
      }
      if (mode === 'conflict') {
        summary('warning', 'Anna Conti ha modificato questo record alle 14:32', 'Le modifiche sono ancora nella forma e non sono state salvate.', [['Visualizza la sua versione', 'theirs'], ['Salva la mia versione', 'mine']]);
        return;
      }
      if (mode === 'offline') {
        dirty.hidden = false;
        SF.notify({status: 'error', title: 'Non salvato: nessuna connessione', text: 'Le modifiche sono ancora nel modulo.', duration: 0, action: {label: 'Riprova', onSelect: () => send()}});
        return;
      }
      dirty.hidden = true;
      SF.notify({status: 'success', title: 'Salvato', action: {label: 'Annulla', onSelect: () => {}}});
    }, 1200);
  }

  save.addEventListener('click', () => send());
  $('#cancel').addEventListener('click', () => { clear(); dirty.hidden = true; });
  tabs.addEventListener('input', () => { dirty.hidden = false; });
  $('#answer').addEventListener('sf-button-group-change', (event) => { answer = event.detail?.value ?? answer; clear(); });
})();
