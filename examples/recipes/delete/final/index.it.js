// Per l’eliminazione definitiva, mostra le conseguenze in un pannello discreto, la frase decisiva su
// una riga separata e un campo dove digitare il nome. Il pulsante rosso è pieno. Se viene premuto
// troppo presto, focalizza il campo e spiega l’errore. La finestra mostra una copia del modulo nello
// slot: registra i gestori su document e leggi la copia visibile.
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
  document.querySelector('#final-result').textContent = `Sito web ${NAME} cancellato.`;
  docara.example.log('deleted', {site: NAME});
});

document.addEventListener('input', (event) => {
  const field = event.target.closest?.('sf-input[name="confirm"]');
  if (field && String(field.value ?? '').trim() === NAME) field.removeAttribute('invalid');
});
