(async () => {
  await Promise.all(['sf-tabs', 'sf-input', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const tabs = $('#record-tabs');
  const save = $('#save');
  const dirty = $('#dirty');
  const fields = ['#f-title', '#f-slug', '#f-seo-title', '#f-seo-desc', '#f-group'];
  const tabItems = [{id: 'main', label: 'Geral'}, {id: 'seo', label: 'Buscar'}, {id: 'access', label: 'Acesso'}];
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
    // O anfitrião não desenha seu próprio esboço. Concentre o interior .sf-alert Em vez disso.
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
        fieldError('#f-slug', 'Use letras A–Z, números e hífens apenas.');
        fieldError('#f-seo-title', '84 caracteres. Encurtar o título para 70.');
        fieldError('#f-seo-desc', 'Introduza uma descrição de pesquisa.');
        tabs.items = [{id: 'main', label: 'Geral', errors: 1}, {id: 'seo', label: 'Buscar', errors: 2}, {id: 'access', label: 'Acesso'}];
        summary('error', 'Não salvo: 3 erros', 'Verifique as guias Geral e Pesquisa.', [['Ir para o primeiro erro', 'first']]);
        return;
      }
      if (mode === 'conflict') {
        summary('warning', 'Ana Costa editou este recorde às 14:32', 'Suas mudanças ainda estão na forma e não foram salvas.', [['Ver a versão dela', 'theirs'], ['Salvar a minha versão', 'mine']]);
        return;
      }
      if (mode === 'offline') {
        dirty.hidden = false;
        SF.notify({status: 'error', title: 'Não salvo: sem conexão', text: 'Suas mudanças ainda estão na forma.', duration: 0, action: {label: 'Tentar novamente', onSelect: () => send()}});
        return;
      }
      dirty.hidden = true;
      SF.notify({status: 'success', title: 'Salvo', action: {label: 'Desfazer', onSelect: () => {}}});
    }, 1200);
  }

  save.addEventListener('click', () => send());
  $('#cancel').addEventListener('click', () => { clear(); dirty.hidden = true; });
  tabs.addEventListener('input', () => { dirty.hidden = false; });
  $('#answer').addEventListener('sf-button-group-change', (event) => { answer = event.detail?.value ?? answer; clear(); });
})();
