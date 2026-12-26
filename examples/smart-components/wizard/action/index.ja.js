// ステップの処理を実行するのはホストです。ウィザードが sf-wizard-submit を送出すると、ホストは既定動作を取り消してステップを実行中にし、結果を書き込みます。初回は失敗して「再試行」を表示し、二回目は成功します。
const initialize = async () => {
  await customElements.whenDefined('sf-wizard');
  const wizard = document.querySelector('#wizard-import');
  if (!wizard || wizard.dataset.exampleReady === 'true') return;
  wizard.dataset.exampleReady = 'true';
  let attempts = 0;
  wizard.addEventListener('sf-wizard-submit', (event) => {
    docara.example.log('sf-wizard-submit', {step: event.detail.step, action: event.detail.action});
    if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
    event.preventDefault();
    const step = wizard.querySelector('sf-wizard-step[name="run"]');
    step.setAttribute('state', 'running');
    step.setAttribute('message', '連絡先を追加します…');
    attempts += 1;
    setTimeout(() => {
      if (attempts === 1) {
        step.setAttribute('message', 'サーバーが応答しません。もう一度お試しください。');
        step.setAttribute('state', 'error');
      } else {
        step.setAttribute('message', '追加されました 124 連絡先。');
        step.setAttribute('state', 'done');
      }
    }, 1500);
  });
};

initialize();
