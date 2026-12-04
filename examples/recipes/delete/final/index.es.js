// Para una operación irreversible, el diálogo muestra las consecuencias
// en un aviso discreto y la advertencia principal en una línea aparte.
// El usuario escribe el nombre para confirmar. El botón rojo siempre está relleno.
// Si se pulsa antes de tiempo, enfoca el campo y explica qué falta. El diálogo
// muestra una copia del formulario. Registra los eventos en document para leer esa copia.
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
  document.querySelector('#final-result').textContent = `Sitio ${NAME} eliminado.`;
  docara.example.log('deleted', {site: NAME});
});

document.addEventListener('input', (event) => {
  const field = event.target.closest?.('sf-input[name="confirm"]');
  if (field && String(field.value ?? '').trim() === NAME) field.removeAttribute('invalid');
});
