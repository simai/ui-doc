const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// 電話番号と金額の入力欄に SF.Mask.create を適用し、入力のたびにマスクを外した値を取得します。
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const phoneField = document.getElementById('mask-phone');
  const amountField = document.getElementById('mask-amount');
  const phone = await SF.Mask.create(phoneField, {mask: '000-0000-0000', lazy: false});
  const amount = await SF.Mask.create(amountField, {mask: 'Number', thousandsSeparator: ',', scale: 0, min: 0});
  phoneField.addEventListener('input', () => log('電話番号', {value: phone.value, unmaskedValue: phone.unmaskedValue}));
  amountField.addEventListener('input', () => log('金額', {value: amount.value, typedValue: amount.typedValue}));
  log('SF.Mask.pipe', {phone: await SF.Mask.pipe('09012345678', '000-0000-0000')});
};

start();
