const saved = [];
const savePhone = (phone) => saved.push(phone);

const initialize = async () => {
  await customElements.whenDefined('sf-input-country');
  const phone = document.querySelector('sf-input-country[name="phone"]');
  const state = document.querySelector('#country-smart-state');
  if (!phone || phone.dataset.exampleReady === 'true') return;
  phone.dataset.exampleReady = 'true';

  // 番号の入力、国の選択、setState() の呼び出しはいずれも最後に change を通知します。
  phone.addEventListener('change', () => {
    const {value, iso2, dialCode} = phone.state;
    savePhone({value, iso2, dialCode});
    state.textContent = `保存されました: ${value} (${iso2}, ${dialCode})`;
  });
  document.querySelector('#country-smart-de').addEventListener('click', () => phone.setState({iso2: 'DE'}));
  document.querySelector('#country-smart-fr').addEventListener('click', () => phone.setState({iso2: 'FR'}));
};

initialize();
