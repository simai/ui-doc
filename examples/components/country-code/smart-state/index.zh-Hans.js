const saved = [];
const savePhone = (phone) => saved.push(phone);

const initialize = async () => {
  await customElements.whenDefined('sf-input-country');
  const phone = document.querySelector('sf-input-country[name="phone"]');
  const state = document.querySelector('#country-smart-state');
  if (!phone || phone.dataset.exampleReady === 'true') return;
  phone.dataset.exampleReady = 'true';

  // 输入号码、选择国家或地区以及调用 setState() 都会触发 change。
  phone.addEventListener('change', () => {
    const {value, iso2, dialCode} = phone.state;
    savePhone({value, iso2, dialCode});
    state.textContent = `已保存：${value}（${iso2}，${dialCode}）`;
  });
  document.querySelector('#country-smart-de').addEventListener('click', () => phone.setState({iso2: 'DE'}));
  document.querySelector('#country-smart-fr').addEventListener('click', () => phone.setState({iso2: 'FR'}));
};

initialize();
