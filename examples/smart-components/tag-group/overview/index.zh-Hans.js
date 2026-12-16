document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-tag').then(() => {
  SF.language.register('sf-tag', 'zh-Hans', {
    "remove": "移除",
    "remove-named": "移除{label}",
    "more": {
      "one": "另有 {n} 项：{names}",
      "other": "另有 {n} 项：{names}"
    },
    "position": "{label}，第 {position} 项，共 {total} 项。按 Delete 移除"
  });
});

customElements.whenDefined('sf-tag-group').then(() => {
  SF.language.register('sf-tag-group', 'zh-Hans', {
    "more": {
      "one": "另有 {n} 项：{names}",
      "other": "另有 {n} 项：{names}"
    },
    "more-panel": {
      "one": "另有 {n} 个标签",
      "other": "另有 {n} 个标签"
    },
    "position": "{label}，第 {position} 项，共 {total} 项。按 Delete 移除",
    "position-plain": "{label}，第 {position} 项，共 {total} 项"
  });
});

const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['tag-group', 'tag']);
  const group = document.querySelector('#tag-group-cities');
  const left = document.querySelector('#tag-group-cities-left');

  // 关闭按钮和 Delete 只发出移除请求，标签由页面移除。
  group.addEventListener('sf-tag-close', (event) => {
    event.target.remove();
    // 只统计组自身的标签；“+N”弹层中的副本不计入。
    const count = group.querySelectorAll(':scope > sf-tag').length;
    left.textContent = count ? `已选城市数：${count}。` : '尚未选择城市。';
  });
};

start();
