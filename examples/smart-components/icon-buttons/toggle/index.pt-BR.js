// sf-button-icon não inverte o estado pressionado por si só: a página realiza a inversão ao ser clicado, e o botão desenha o novo estado e o atributo aria-pressed. Um botão com label-pressed indica o estado no próprio nome.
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
