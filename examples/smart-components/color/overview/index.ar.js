// يمكن رؤية الفرق بين "المختار" و "الموروثة" جنبًا إلى جنب: الأول يحمل value ، والثاني لا يحمل أي شيء ويظهر اللون الذي ينطبق أثناء بقاءه فارغًا.
const initializeColourExample = async () => {
  const status = document.getElementById('colour-status');
  if (!status || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-color');
  for (const colour of document.querySelectorAll('#brand-colour, #accent-colour')) {
    colour.addEventListener('change', (event) => {
      // value فارغة يعني اللون الموروث ينطبق مرة أخرى، وهو ليس هو نفس اللون الذي كتب خارج: فقط الأول يتبع الموضوع.
      const {name, value} = event.detail;
      status.textContent = value ? `${name}: ${value}` : `${name}: موروثة`;
    });
  }
};

initializeColourExample();
