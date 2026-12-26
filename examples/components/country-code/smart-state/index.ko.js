const saved = [];
const savePhone = (phone) => saved.push(phone);

const initialize = async () => {
  await customElements.whenDefined('sf-input-country');
  const phone = document.querySelector('sf-input-country[name="phone"]');
  const state = document.querySelector('#country-smart-state');
  if (!phone || phone.dataset.exampleReady === 'true') return;
  phone.dataset.exampleReady = 'true';

  // 번호 입력, 국가 선택, setState() 호출 모두 마지막에 change를 보냅니다.
  phone.addEventListener('change', () => {
    const {value, iso2, dialCode} = phone.state;
    savePhone({value, iso2, dialCode});
    state.textContent = `저장됨: ${value} (${iso2}, ${dialCode})`;
  });
  document.querySelector('#country-smart-de').addEventListener('click', () => phone.setState({iso2: 'DE'}));
  document.querySelector('#country-smart-fr').addEventListener('click', () => phone.setState({iso2: 'FR'}));
};

initialize();
