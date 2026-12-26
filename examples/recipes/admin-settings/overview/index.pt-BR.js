// Uma página de configurações de administrador: uma seção das configurações do site em um sf-form.
// O formulário traça a linha de origem sob um campo (seu próprio valor ou fechado
// “Restaurar valor compartilhado”), detém “Salvar” enquanto o salvamento corre, diz
// “Salve em HH:MM” e pergunta “Saia sem salvar?” antes que um link saia
// A página mantém apenas a sua própria parte: a questão do perigo
// antes de uma poupança, a resposta do servidor e o item de publicação da barra.
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Um valor perigoso pergunta antes da poupança, com o que ela faz (C159 (1), (4)).
const askDanger = async () => {
  const box = document.createElement('div');
  box.innerHTML = `<sf-modal size="question" heading="Salvar esta alteração de alto impacto?"><div slot="content">
    <sf-confirm appearance="window" status="danger" question="Salvar esta alteração de alto impacto?"
      consequence="Ativar o modo de manutenção exibirá um aviso para os visitantes." accept-text="Salvar" decline-text="Cancelar"></sf-confirm></div></sf-modal>`;
  document.body.append(box);
  const modal = box.firstElementChild;
  // Tomada antes de open(): a janela move seu conteúdo para o final da página.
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

  // “Salvar”: a página assume o save over, o formulário está ocupado até a resposta.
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

  // O item publicado: “Preview” abre “antes → “Publicar” publica.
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
