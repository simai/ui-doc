const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['tag-group', 'tag']);
  const group = document.querySelector('#tag-group-cities');
  const left = document.querySelector('#tag-group-cities-left');

  // × と Delete は削除要求を送るだけです。実際にタグを取り除くのはページ側です。
  group.addEventListener('sf-tag-close', (event) => {
    event.target.remove();
    // only そのグループのタグ：«+N» のコピーはそのポップアップに属します。
    const count = group.querySelectorAll(':scope > sf-tag').length;
    left.textContent = count ? `選択された都市数: ${count}.` : '選択された都市は存在しません。';
  });
};

start();
