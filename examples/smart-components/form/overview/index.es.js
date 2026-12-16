const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-button');
  const saved = document.querySelector('#form-button-saved');

  // "Guardar" encontró cada campo correcto: el valor es lo que el formulario enviaría.
  form.addEventListener('sf-form-submit', (event) => {
    saved.textContent = `Guardado: ${JSON.stringify(event.detail.value)}`;
  });
  form.addEventListener('sf-form-invalid', (event) => {
    saved.textContent = `Corrija los campos: ${event.detail.fields.join(', ')}.`;
  });
};

start();

// Sólo para este ejemplo: el marco de documentación no puede enviar formularios, y el navegador entonces ni siquiera informa de la presentación. La pulsación de un botón de envío manos el formulario su envío, como el navegador hace en un sitio. Un sitio no necesita esta parte.
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('sf-form [type="submit"]');
  if (!button) return;
  event.preventDefault();
  button.form?.dispatchEvent(new Event('submit', {cancelable: true, bubbles: true}));
}, true);
