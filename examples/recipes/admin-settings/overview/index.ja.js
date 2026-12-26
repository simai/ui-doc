// 管理設定ページ：サイト設定の一部を、sf-フォーム内に表示します。このフォームは、入力欄の下に線を引く、保存中に「保存中」と表示し、「保存」ボタンを押すと、「HH:MMに保存されました」と表示し、「保存せずに戻りますか？」と確認を促します。このページは、保存前の危険性に関する質問、サーバーからの応答、およびバーの公開項目のみを表示します。
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// 危険な価値は、救済を行う前に、その行為について尋ねます。(C159 (1), (4))
const askDanger = async () => {
  const box = document.createElement('div');
  box.innerHTML = `<sf-modal size="question" heading="危険な変化を保つ?"><div slot="content">
    <sf-confirm appearance="window" status="danger" question="危険な変化を保つ?"
      consequence="サービスモードが表示されます:訪問者は「仕事が進む」を見る」." accept-text="保存する" decline-text="キャンセル"></sf-confirm></div></sf-modal>`;
  document.body.append(box);
  const modal = box.firstElementChild;
  // open() 実行されると、ウィンドウの内容をページの末尾に移動します。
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

  // 「保存」: このページは、回答が出るまで、以前の保存を上書きします。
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

  // 公開の通知で「プレビュー」を選ぶと変更前後の差分が開き、「公開」で反映します。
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
