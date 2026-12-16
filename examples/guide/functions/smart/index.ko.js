const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// 프로젝트 컴포넌트가 HTML 속성에서 이름을 읽어 템플릿으로 표시합니다.
const NAMES = ['지민', '민준', '서연'];
const start = async () => {
  await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const smart = await window.SF.loadSmartBase();
  const {SfBaseElement, html} = smart;
  class ProjectGreeting extends SfBaseElement {
    static get props() { return {name: {type: String, default: '방문자'}}; }
    template() {
      return html`<p class="m-0 p-3 radius-3 bg-surface-container">${this.getProp('name')}님, 안녕하세요!</p>`;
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
