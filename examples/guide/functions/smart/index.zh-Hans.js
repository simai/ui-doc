const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// 使用 SF.smart 定义项目的智能组件，从属性读取设置并通过模板渲染。
const NAMES = ['小雨', '小明', '小芳'];
const start = async () => {
  await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const smart = await window.SF.loadSmartBase();
  const {SfBaseElement, html} = smart;
  class ProjectGreeting extends SfBaseElement {
    static get props() { return {name: {type: String, default: '访客'}}; }
    template() {
      return html`<p class="m-0 p-3 radius-3 bg-surface-container">您好， ${this.getProp('name')}!</p>`;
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
