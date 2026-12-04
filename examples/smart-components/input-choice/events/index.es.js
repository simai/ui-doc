// entrada, luego cambiar, una vez por prensa; detalle lleva el nuevo valor, la lista de valores, la opción presionada y si se elige ahora.
const initialize = async () => {
  await customElements.whenDefined('sf-input-choice');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const field = document.querySelector('#choice-events');
  for (const type of ['input', 'change']) {
    field.addEventListener(type, (event) => {
      const {value, values, item, checked} = event.detail ?? {};
      docara.example.log(type, {value, values, item: item?.value, checked});
    });
  }
};

initialize();
