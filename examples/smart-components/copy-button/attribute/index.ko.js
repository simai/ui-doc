// 일반 버튼도 data-sf-copy에 텍스트를 넣거나 data-sf-copy-target으로 대상을 지정해 복사할 수 있습니다. 결과는 sf:copy-success {text, method} 또는 sf:copy-error {code}로 받습니다.
if (!document.body.dataset.exampleReady) {
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf:copy-success', (event) => docara.example.log('sf:copy-success', event.detail));
  document.addEventListener('sf:copy-error', (event) => docara.example.log('sf:copy-error', event.detail));
}
