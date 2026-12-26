const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// SF.language.use wechselt die Seitensprache. register ersetzt eine Beschriftung von sf-pager.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  SF.language.onChange(() => log('SF.language.onChange', {current: SF.language.current(), known: SF.language.known('sf-pager')}));
  document.getElementById('language-de').addEventListener('click', () => SF.language.use('de'));
  document.getElementById('language-en').addEventListener('click', () => SF.language.use('en'));
  document.getElementById('language-word').addEventListener('click', () => SF.language.register('sf-pager', 'de', {next: 'Weiter'}));
};

start();
