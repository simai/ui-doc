const initialize = async () => {
  await customElements.whenDefined('sf-chat-composer');
  const composer = document.querySelector('#chat-composer-disabled');
  if (!composer) return;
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
};

initialize();
