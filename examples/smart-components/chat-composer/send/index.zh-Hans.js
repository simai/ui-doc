// 此示例模拟发送消息和上传附件，发送成功后清空输入框。
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const initialize = async () => {
  await customElements.whenDefined('sf-chat-composer');
  const composer = document.querySelector('#chat-composer-send');
  const sent = document.querySelector('#chat-composer-sent');
  if (!composer || composer.dataset.exampleReady === 'true') return;
  composer.dataset.exampleReady = 'true';
  composer.lang = 'zh-Hans';
  SF.language.register('sf-chat-composer', composer.lang, {
    "attach-label": "添加附件",
    "bad-type-text": "不支持此文件类型",
    "busy-files-text": "收到回复后即可发送带附件的消息",
    "busy-text": "请等待回复，或停止等待",
    "count-text": "{count} / {max}",
    "drop-text": "松开即可添加附件",
    "field-label": "消息",
    "hint-text": "按 Enter 发送，按 Shift+Enter 换行",
    "placeholder-text": "请输入问题",
    "queue-hint-text": "按 Enter 在收到回复后发送，按 Shift+Enter 换行",
    "queue-label": "收到回复后发送",
    "send-label": "发送",
    "size-b-text": "{n} B",
    "size-gb-text": "{n} GB",
    "size-kb-text": "{n} KB",
    "size-mb-text": "{n} MB",
    "stop-label": "停止等待",
    "too-big-text": "文件大小超过 {size}",
    "too-long-text": "消息超过 {max} 个字符",
    "too-many-text": {
      "other": "最多可添加 {max} 个附件"
    }
  });
  let files = [];
  let count = 0;

  const send = async (text, ids) => {
    await pause(400);
    // 先加载消息组件，再显示已发送的消息。
    await window.SF.Loader.ensure(['sf-chat-message']);
    await customElements.whenDefined('sf-chat-message');
    const message = document.createElement('sf-chat-message');
    message.setAttribute('template', 'person');
    count += 1;
    message.message = {id: count, body: text, authorName: '您', files: files.filter((file) => ids.includes(file.id)).map((file) => ({id: file.id, name: file.name, size: file.bytes, state: 'ready'}))};
    message.display = {own: true, first: true, last: true};
    sent.append(message);
    return true;
  };

  composer.addEventListener('sf-chat-composer-submit', async (event) => {
    event.preventDefault();
    if (await send(event.detail.text, event.detail['attachment-ids'])) {
      files = [];
      composer.clear();
    }
  });
  composer.addEventListener('sf-chat-composer-attach', async (event) => {
    const added = event.detail.files.map((file, index) => ({localId: `f${count}-${index}-${file.name}`, name: file.name, bytes: file.size, progress: 0.3, error: ''}));
    files = [...files, ...added];
    composer.files = files;
    await pause(600);
    files = files.map((file) => (added.includes(file) ? {...file, id: `att_${file.localId}`, progress: null} : file));
    composer.files = files;
  });
  composer.addEventListener('sf-chat-composer-detach', (event) => {
    files = files.filter((file) => file.id !== event.detail.id);
    composer.files = files;
  });
};

initialize();

// 文档预览框限制表单提交，因此本例显式转发发送按钮的提交事件。
const composerForSubmit = document.querySelector('#chat-composer-send');
if (composerForSubmit && composerForSubmit.dataset.submitShim !== 'true') {
  composerForSubmit.dataset.submitShim = 'true';
  composerForSubmit.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    composerForSubmit.querySelector('form')?.dispatchEvent(new Event('submit', {cancelable: true}));
  }, true);
}
