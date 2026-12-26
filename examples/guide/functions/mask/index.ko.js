const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// 휴대전화 번호와 금액에 마스크를 적용하고 입력할 때마다 값을 기록합니다.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const phoneField = document.getElementById('mask-phone');
  const amountField = document.getElementById('mask-amount');
  const phone = await SF.Mask.create(phoneField, {mask: '{010}-0000-0000', lazy: false});
  const amount = await SF.Mask.create(amountField, {mask: 'Number', thousandsSeparator: ',', scale: 0, min: 0});
  phoneField.addEventListener('input', () => log('전화번호', {value: phone.value, unmaskedValue: phone.unmaskedValue}));
  amountField.addEventListener('input', () => log('금액', {value: amount.value, typedValue: amount.typedValue}));
  log('SF.Mask.pipe', {phone: await SF.Mask.pipe('01012345678', '{010}-0000-0000')});
};

start();
