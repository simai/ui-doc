const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// SF.notify で三つの状態を通知します。各メッセージは先に sf-notification で通知されます。
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-notification', (event) => log('sf-notification', event.detail));
  document.getElementById('notify-success').addEventListener('click', () => {
    SF.notify({status: 'success', title: '変更を保存しました', text: 'すべての参加者に変更が反映されています。', source: 'example'});
  });
  document.getElementById('notify-error').addEventListener('click', () => {
    SF.notify({status: 'error', title: '送信できませんでした', text: '接続を確認してもう一度お試しください。', source: 'example'});
  });
  document.getElementById('notify-action').addEventListener('click', () => {
    SF.notify({
      status: 'info',
      title: 'レコードをアーカイブしました',
      action: {label: '元に戻す', onSelect: (record) => log('action', {id: record.id, label: '元に戻す'})},
      duration: 0,
      source: 'example',
    });
  });
};

start();
