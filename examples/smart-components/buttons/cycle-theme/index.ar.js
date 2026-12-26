// theme-cycle يغير سمة الصفحة من خلال SF.Loader. يحتوي هذا المثال على سمة خاصة به (theme_switch — true على الصفحة) ، لذلك تقوم الصحافة بتغيير موضوع المثال وحده وتقول المثال الجديد في change.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('change', (event) => {
    if (event.target.localName !== 'sf-button') return;
    docara.example.log('change', {previous: event.detail.previous, value: event.detail.value});
  });
};

initialize();
