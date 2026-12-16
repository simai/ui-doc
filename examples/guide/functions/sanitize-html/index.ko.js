const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// 외부 HTML에서 허용된 요소만 추려 프래그먼트를 만듭니다.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const output = document.getElementById('sanitize-output');
  document.getElementById('sanitize-run').addEventListener('click', () => {
    const html = document.getElementById('sanitize-source').value;
    output.replaceChildren(SF.sanitizeHtml(html));
    log('SF.sanitizeHtml', {html: output.innerHTML});
    log('SF.safeHref', {'ftp://example.com/archive': SF.safeHref('ftp://example.com/archive'), 'https://simai.io/': SF.safeHref('https://simai.io/')});
  });
};

start();
