// O que não pode ser trazido de volta é perguntado em uma janela: as consequências sobre um
// placa silenciosa, a frase que decide em sua própria linha, o nome digitado para
// A resposta vermelha é sempre preenchida; pressionada muito cedo, coloca a
// O cursor para o campo e diz por quê. A janela mostra uma cópia de seu slot
// para que os ouvintes se sentem no documento e leiam a cópia mostrada.
const NAME = 'shop-example';

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.matches('[data-final-form]')) return;
  event.preventDefault();
  const field = form.querySelector('sf-input[name="confirm"]');
  if (String(field.value ?? '').trim() !== NAME) {
    field.setAttribute('invalid', '');
    field.focus();
    docara.example.log('invalid', {typed: String(field.value ?? '')});
    return;
  }
  document.querySelector('sf-modal[modal-id="final-modal"]').close();
  document.querySelector('#final-result').textContent = `Site ${NAME} deletado.`;
  docara.example.log('deleted', {site: NAME});
});

document.addEventListener('input', (event) => {
  const field = event.target.closest?.('sf-input[name="confirm"]');
  if (field && String(field.value ?? '').trim() === NAME) field.removeAttribute('invalid');
});
