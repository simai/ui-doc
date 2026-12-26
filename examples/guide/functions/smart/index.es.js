const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// Un componente Smart del proyecto toma un atributo y lo muestra mediante una plantilla de SF.smart.
const NAMES = ['Ana', 'Bruno', 'Vera'];
const start = async () => {
  await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const smart = await window.SF.loadSmartBase();
  const {SfBaseElement, html} = smart;
  class ProjectGreeting extends SfBaseElement {
    static get props() { return {name: {type: String, default: 'visitante'}}; }
    template() {
      return html`<p class="m-0 p-3 radius-3 bg-surface-container">¡Hola, ${this.getProp('name')}!</p>`;
    }
  }
  if (!customElements.get('project-greeting')) ProjectGreeting.define('project-greeting');
  const greeting = document.querySelector('project-greeting');
  document.getElementById('smart-rename').addEventListener('click', () => {
    const next = NAMES[(NAMES.indexOf(greeting.getAttribute('name')) + 1) % NAMES.length];
    greeting.setAttribute('name', next);
    log('project-greeting', {name: next});
  });
};

start();
