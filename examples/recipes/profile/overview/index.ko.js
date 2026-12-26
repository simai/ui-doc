// 프로필 데이터는 ‘저장’으로 반영합니다. 저장 중에는 버튼이 대기하고 완료하면 시간이 표시됩니다. 화면 모양은 즉시 반영합니다(C176). 비밀번호와 세션은 각각 독립된 작업이며 로그아웃은 해당 행에서 확인합니다.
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
    lookState.textContent = '사용된.';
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
    ask.setAttribute('question', '다른 기기 두 대에서 로그아웃할까요? 해당 기기에서는 다시 로그인해야 합니다.');
    ask.setAttribute('accept-text', '밖으로 나가');
    ask.setAttribute('decline-text', '취소');
    row.append(ask);
    ask.addEventListener('sf-confirm-answer', (answer) => {
      docara.example.log('sign-out', {accepted: Boolean(answer.detail?.accepted)});
      setTimeout(() => ask.remove(), 300);
    });
  });
};

start();
