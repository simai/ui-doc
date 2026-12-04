(async () => {
  await Promise.all(['sf-tabs', 'sf-input', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const tabs = $('#record-tabs');
  const save = $('#save');
  const dirty = $('#dirty');
  const fields = ['#f-title', '#f-slug', '#f-seo-title', '#f-seo-desc', '#f-group'];
  const tabItems = [{id: 'main', label: 'Allgemein'}, {id: 'seo', label: 'Suche'}, {id: 'access', label: 'Zugriff'}];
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
    // Den Fokus auf den gerenderten Container .sf-alert setzen.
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
        fieldError('#f-slug', 'Verwenden Sie nur lateinische Buchstaben, Ziffern und Bindestriche.');
        fieldError('#f-seo-title', '84 Zeichen. Kürzen Sie den Titel auf höchstens 70 Zeichen.');
        fieldError('#f-seo-desc', 'Geben Sie eine Beschreibung für die Suche ein.');
        tabs.items = [{id: 'main', label: 'Allgemein', errors: 1}, {id: 'seo', label: 'Suche', errors: 2}, {id: 'access', label: 'Zugriff'}];
        summary('error', 'Nicht gespeichert: 3 Fehler', 'Fehler auf den Registerkarten „Allgemein“ und „Suche“.', [['Zum ersten Fehler', 'first']]);
        return;
      }
      if (mode === 'conflict') {
        summary('warning', 'Anna Kotowa hat den Datensatz um 14:32 Uhr geändert.', 'Ihre ungespeicherten Änderungen bleiben im Formular.', [['Andere Version ansehen', 'theirs'], ['Meine Version speichern', 'mine']]);
        return;
      }
      if (mode === 'offline') {
        dirty.hidden = false;
        SF.notify({status: 'error', title: 'Nicht gespeichert: keine Verbindung', text: 'Ihre Änderungen bleiben im Formular.', duration: 0, action: {label: 'Erneut versuchen', onSelect: () => send()}});
        return;
      }
      dirty.hidden = true;
      SF.notify({status: 'success', title: 'Gespeichert', action: {label: 'Rückgängig', onSelect: () => {}}});
    }, 1200);
  }

  save.addEventListener('click', () => send());
  $('#cancel').addEventListener('click', () => { clear(); dirty.hidden = true; });
  tabs.addEventListener('input', () => { dirty.hidden = false; });
  $('#answer').addEventListener('sf-button-group-change', (event) => { answer = event.detail?.value ?? answer; clear(); });
})();
