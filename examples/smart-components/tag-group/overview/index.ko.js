const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['tag-group', 'tag']);
  const group = document.querySelector('#tag-group-cities');
  const left = document.querySelector('#tag-group-cities-left');

  // 닫기 버튼과 Delete는 삭제를 요청하며 페이지가 태그를 제거합니다.
  group.addEventListener('sf-tag-close', (event) => {
    event.target.remove();
    // 그룹의 직접 태그만 처리합니다. +N의 복사본은 팝업에 속합니다.
    const count = group.querySelectorAll(':scope > sf-tag').length;
    left.textContent = count ? `선택한 도시 수: ${count}.` : '선택한 도시가 없습니다.';
  });
};

start();
