const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// 用 SF.Loader.ensure 加载标记中没有的元素，并试查一个没有加载规则的标签。
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.getElementById('loader-ensure').addEventListener('click', async () => {
    const answer = await SF.Loader.ensure(['input-quantity', 'project-unknown'], {timeout: 2000});
    log('SF.Loader.ensure', answer);
    const slot = document.getElementById('loader-slot');
    if (answer.ready.includes('sf-input-quantity') && !slot.children.length) {
      slot.append(SF.create('input-quantity', {label: '数量', value: 1, min: 1, max: 10}));
    }
  });
};

start();
