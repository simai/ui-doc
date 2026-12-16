const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// Crea il selettore da SF.icons.choices: ogni opzione è di tipo icon.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const dropdown = document.getElementById('icons-choice');
  dropdown.append(...SF.icons.choices.map((name) => SF.create('list-item', {value: name, kind: 'icon', icon: name, text: name})));
  dropdown.addEventListener('change', (event) => log('change', {value: event.detail?.value ?? dropdown.value}));
  log('SF.icons.choices', {length: SF.icons.choices.length, frozen: Object.isFrozen(SF.icons.choices)});
};

start();
