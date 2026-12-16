customElements.whenDefined('sf-drawer').then(() => {
  document.documentElement.lang = 'zh-Hans';
  SF.language.register('sf-drawer', 'zh-Hans', {
    "close-label": "关闭面板",
    "handle-label": "调整面板大小",
    "back-label": "返回"
  });
});

const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer', 'input-textarea']);
  const drawer = document.querySelector('#drawer-example-note');
  // 面板显示自己的内容，因此通过 id 查找字段。
  const note = document.querySelector('#drawer-note-text');
  const warning = document.querySelector('#drawer-note-warning');
  const saved = document.querySelector('#drawer-note-saved');
  let savedText = note.value;

  // 面板仅保存标记，由页面判断内容是否已修改。
  note.addEventListener('input', () => {
    drawer.unsaved = note.value !== savedText;
    if (!drawer.unsaved) warning.textContent = '';
  });

  // 关闭按钮、Escape、遮罩或 close() 发出的关闭请求均先检查此标记。
  drawer.onBeforeClose((event) => {
    if (!event.detail.unsaved) return;
    event.preventDefault();
    warning.textContent = '有未保存的更改。请先保存，或选择“放弃更改”。';
  });

  const finish = () => {
    drawer.unsaved = false;
    warning.textContent = '';
    drawer.close();
  };
  document.querySelector('#drawer-note-save').addEventListener('click', () => {
    savedText = note.value;
    saved.textContent = `备注：“${savedText}”。`;
    finish();
  });
  document.querySelector('#drawer-note-discard').addEventListener('click', () => {
    note.value = savedText;
    finish();
  });
};

start();
