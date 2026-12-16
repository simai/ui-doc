// コンテナーはページに最初のロード時に存在し、ライブ領域として機能します。トーストをこのコンテナーに配置することで、スクリーンリーダーがその内容を読み上げます。したがって、トースト自体には役割（role）を設定する必要はありません。コンテナーは角、順序、間隔を決定します。各トーストは、閉じられた場合またはタイムアウトが発生した場合に自身を削除します。
const initializeToastContainer = () => {
  const trigger = document.getElementById('toast-container-trigger');
  const container = document.getElementById('toast-container-demo');
  if (!trigger || !container || trigger.dataset.exampleReady === 'true') return;
  trigger.dataset.exampleReady = 'true';

  trigger.addEventListener('click', () => {
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('heading', 'ドラフトが保存されました');
    toast.setAttribute('duration', '5000');
    toast.setAttribute('close-label', 'メッセージを閉じます');
    container.append(toast);
  });
};

initializeToastContainer();
