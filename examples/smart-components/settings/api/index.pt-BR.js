// setValue e setAll escrevem valores sem eventos; show abre o popup para uma configuração específica; reset retorna os valores declarados e envia mudança para cada um que foi alterado. Cada um responde com seu resultado.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const settings = document.querySelector('#settings-api');
  const values = document.querySelector('#settings-api-values');
  const print = () => { values.textContent = JSON.stringify(settings.values).replace(/,"/g, ', "'); };
  settings.addEventListener('sf-settings-changed', print);
  print();
  const calls = {
    setValue: () => ['setValue("theme", "dark")', settings.setValue('theme', 'dark')],
    setAll: () => ['setAll({font: "l", sound: false})', settings.setAll({font: 'l', sound: false})],
    show: async () => ['show("lang")', await settings.show('lang')],
    reset: () => ['reset()', settings.reset()],
    missing: () => ['setValue("zoom", 2)', settings.setValue('zoom', 2)],
  };
  // O sf-button passa os dados *data-* para o botão interno, assim o clique é lido a partir do botão que carrega os dados-call.
  document.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-call]');
    if (!button) return;
    event.stopPropagation();
    const [name, result] = await calls[button.dataset.call]();
    docara.example.log(name, result);
    print();
  });
};

initialize();
