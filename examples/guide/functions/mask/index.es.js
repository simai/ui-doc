const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// SF.Mask.create aplica máscaras al teléfono y al importe. Cada evento input muestra el valor sin formato.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const phoneField = document.getElementById('mask-phone');
  const amountField = document.getElementById('mask-amount');
  const phone = await SF.Mask.create(phoneField, {mask: '+{34} 000 000 000', lazy: false});
  const amount = await SF.Mask.create(amountField, {mask: 'Number', thousandsSeparator: '.', scale: 2, min: 0});
  phoneField.addEventListener('input', () => log('teléfono', {value: phone.value, unmaskedValue: phone.unmaskedValue}));
  amountField.addEventListener('input', () => log('importe', {value: amount.value, typedValue: amount.typedValue}));
  log('SF.Mask.pipe', {phone: await SF.Mask.pipe('612345678', '+{34} 000 000 000')});
};

start();
