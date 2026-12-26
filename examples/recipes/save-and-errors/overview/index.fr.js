(async () => {
  await Promise.all(['sf-tabs', 'sf-input', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const tabs = $('#record-tabs');
  const save = $('#save');
  const dirty = $('#dirty');
  const fields = ['#f-title', '#f-slug', '#f-seo-title', '#f-seo-desc', '#f-group'];
  const tabItems = [{id: 'main', label: 'Général'}, {id: 'seo', label: 'Recherche'}, {id: 'access', label: 'Accès'}];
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
    // Le conteneur de la notification ne dessine pas de bordure supplémentaire. Placez le focus sur son cadre .sf-alert.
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
        fieldError('#f-slug', 'Utilisez uniquement les lettres A à Z, les chiffres et les tirets.');
        fieldError('#f-seo-title', '84 caractères. Raccourcir le titre pour 70.');
        fieldError('#f-seo-desc', 'Saisissez une description de recherche.');
        tabs.items = [{id: 'main', label: 'Général', errors: 1}, {id: 'seo', label: 'Recherche', errors: 2}, {id: 'access', label: 'Accès'}];
        summary('error', 'Non enregistré.: 3 Erreurs', 'Erreurs dans les onglets « Général » et « Recherche ».', [['À la première erreur.', 'first']]);
        return;
      }
      if (mode === 'conflict') {
        summary('warning', 'Anna Kotova a édité ce disque à 14:32', 'Vos changements sont toujours dans la forme et n’ont pas été enregistrés.', [['Montrer sa version', 'theirs'], ['Conserver mes…', 'mine']]);
        return;
      }
      if (mode === 'offline') {
        dirty.hidden = false;
        SF.notify({status: 'error', title: 'Pas de sauvegarde : pas de connexion.', text: 'Les modifications sont restées sous forme..', duration: 0, action: {label: 'Réessayer', onSelect: () => send()}});
        return;
      }
      dirty.hidden = true;
      SF.notify({status: 'success', title: 'Enregistré', action: {label: 'Annuler', onSelect: () => {}}});
    }, 1200);
  }

  save.addEventListener('click', () => send());
  $('#cancel').addEventListener('click', () => { clear(); dirty.hidden = true; });
  tabs.addEventListener('input', () => { dirty.hidden = false; });
  $('#answer').addEventListener('sf-button-group-change', (event) => { answer = event.detail?.value ?? answer; clear(); });
})();
