document.querySelectorAll('[data-download-file-demo]').forEach((demo) => {
  const result = demo.querySelector('[data-download-file-result]');
  demo.addEventListener('sf-download-file:click', (event) => {
    result.textContent = `애플리케이션이 파일을 준비 중입니다 ‘${event.detail.fileName}’.`;
  });
});
