const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// 페이지 언어를 전환하고 페이지 탐색기의 레이블 하나를 바꿉니다.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  SF.language.register('sf-pager', 'ko', {label: '페이지 탐색', prev: '이전', next: '다음'});
  SF.language.use('ko');
  SF.language.onChange(() => log('SF.language.onChange', {current: SF.language.current(), known: SF.language.known('sf-pager')}));
  document.getElementById('language-ko').addEventListener('click', () => SF.language.use('ko'));
  document.getElementById('language-en').addEventListener('click', () => SF.language.use('en'));
  document.getElementById('language-word').addEventListener('click', () => SF.language.register('sf-pager', 'ko', {next: '계속 읽기'}));
};

start();
