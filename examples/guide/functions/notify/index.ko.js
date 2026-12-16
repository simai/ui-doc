const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// 각 알림을 표시하기 전에 sf-notification 이벤트가 발생합니다.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-notification', (event) => log('sf-notification', event.detail));
  document.getElementById('notify-success').addEventListener('click', () => {
    SF.notify({status: 'success', title: '변경 사항을 저장했습니다', text: '모든 참여자가 변경 사항을 볼 수 있습니다.', source: 'example'});
  });
  document.getElementById('notify-error').addEventListener('click', () => {
    SF.notify({status: 'error', title: '전송하지 못했습니다', text: '연결 상태를 확인한 뒤 다시 시도하세요.', source: 'example'});
  });
  document.getElementById('notify-action').addEventListener('click', () => {
    SF.notify({
      status: 'info',
      title: '항목을 보관했습니다',
      action: {label: '복원', onSelect: (record) => log('action', {id: record.id, label: '복원'})},
      duration: 0,
      source: 'example',
    });
  });
};

start();
