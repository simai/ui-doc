// —   —  يظهر ما الصحافة وضعت على الحافظة: كامل value، وليس الجزء الحقل لديه مساحة ل.
document.addEventListener('sf-button-copy-copied', (event) => {
  const code = document.createElement('code');
  code.textContent = event.detail.text;
  document.querySelector('[data-buffer]').replaceChildren(code);
});
