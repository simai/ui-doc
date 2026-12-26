// プロフィール：データは「保存」で保存されます（保存中にデータを保持し、「HH:MM に保存されました」と表示されます）。外観は即時適用（C176）です。パスワードとセッションはそれぞれ独立した操作であり、ログアウトはそれに伴います（C166 (4)）。
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form', 'button']);
  const form = document.querySelector('#profile-form');
  const look = document.querySelector('#profile-look-form');
  const lookState = document.querySelector('#profile-look-state');

  form.addEventListener('sf-form-submit', async (event) => {
    event.preventDefault();
    form.busy = true;
    await sleep(600);
    form.saved();
    docara.example.log('saved', event.detail.value);
  });
  look.addEventListener('sf-form-change', (event) => {
    lookState.textContent = '適用.';
    docara.example.log('look', event.detail);
  });
  document.querySelector('#profile-password').addEventListener('click', () => docara.example.log('password', {}));
  const out = document.querySelector('#profile-sign-out');
  out.addEventListener('click', () => {
    const row = document.querySelector('#profile-sessions-row');
    if (row.querySelector('sf-confirm')) return;
    const ask = document.createElement('sf-confirm');
    ask.setAttribute('appearance', 'inline');
    ask.setAttribute('status', 'danger');
    ask.setAttribute('question', '二つのデバイスで再入る? 再入る?.');
    ask.setAttribute('accept-text', '出る');
    ask.setAttribute('decline-text', 'キャンセル');
    row.append(ask);
    ask.addEventListener('sf-confirm-answer', (answer) => {
      docara.example.log('sign-out', {accepted: Boolean(answer.detail?.accepted)});
      setTimeout(() => ask.remove(), 300);
    });
  });
};

start();
