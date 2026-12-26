// 컨테이너는 초기 로드부터 있는 라이브 영역입니다. 추가된 토스트가 읽히므로 토스트에 별도 역할을 지정하지 않습니다. 컨테이너에서 위치, 순서, 간격을 지정하며 각 메시지는 닫힐 때 제거됩니다.
const initializeToastContainer = () => {
  const trigger = document.getElementById('toast-container-trigger');
  const container = document.getElementById('toast-container-demo');
  if (!trigger || !container || trigger.dataset.exampleReady === 'true') return;
  trigger.dataset.exampleReady = 'true';

  trigger.addEventListener('click', () => {
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('heading', '초안을 저장했습니다');
    toast.setAttribute('duration', '5000');
    toast.setAttribute('close-label', '알림 닫기');
    container.append(toast);
  });
};

initializeToastContainer();
