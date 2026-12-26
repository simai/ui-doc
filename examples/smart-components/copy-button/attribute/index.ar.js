// الزر الذي لا يتم نسخ sf-button-copy من خلال مسار السمة: يحمل data-sf-copy النص ، ويقوم data-sf-copy-target بتعيين العنصر المراد نسخه. ردود الفعل هي نفسها ؛ الزر يقول ما حدث مع sf:copy-success  — text أو method —  أو sf:copy-error  — code — .
if (!document.body.dataset.exampleReady) {
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf:copy-success', (event) => docara.example.log('sf:copy-success', event.detail));
  document.addEventListener('sf:copy-error', (event) => docara.example.log('sf:copy-error', event.detail));
}
