// Die Seite setzt den neuen Zustand pressed. Die Komponente aktualisiert Darstellung und zugänglichen Namen.
const initialize = async () => {
  await customElements.whenDefined('sf-button-icon');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  for (const button of document.querySelectorAll('sf-button-icon[pressed]')) {
    button.onClick(() => {
      button.pressed = !button.pressed;
      const name = button.pressed && button.hasAttribute('label-pressed') ? button.getAttribute('label-pressed') : button.getAttribute('aria-label');
      docara.example.log('click', `${name} → pressed: ${button.pressed}`);
    });
  }
};

initialize();
