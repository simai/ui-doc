// 对方的消息显示在起始侧，自己的消息显示在结束侧。
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const theirs = document.querySelector('#chat-message-person');
  const own = document.querySelector('#chat-message-person-own');
  if (!theirs || !own || theirs.dataset.exampleReady === 'true') return;
  theirs.dataset.exampleReady = 'true';
  theirs.lang = 'zh-Hans';
  own.lang = 'zh-Hans';
  SF.language.register('sf-chat-message', theirs.lang, {
    "attachment-deleted": "文件不可用",
    "files-download": "下载",
    "files-preview": "预览",
    "people-actions": "消息操作",
    "people-cancel": "取消",
    "people-close": "关闭",
    "people-conflict": "消息已被修改",
    "people-conflict-deleted": "消息已被删除",
    "people-delete": "删除",
    "people-delete-ask": "删除这条消息？",
    "people-deleted": "消息已删除",
    "people-deleting": "正在删除…",
    "people-edit": "编辑",
    "people-edit-count": "{count} / {max}",
    "people-edit-label": "消息内容",
    "people-edit-refused": "未保存：消息超过 {max} 个字符",
    "people-edit-too-long": "消息超过 {max} 个字符",
    "people-edited": "已编辑",
    "people-failed": "发送失败",
    "people-failed-delete": "删除失败",
    "people-failed-edit": "保存失败",
    "people-keep-theirs": "保留对方的版本",
    "people-replace-mine": "使用我的版本",
    "people-save": "保存",
    "people-saving": "正在保存…",
    "people-sending": "正在发送…",
    "people-you": "您",
    "reactions-add": "添加回应",
    "reactions-choice": "用 {emoji} 回应",
    "reactions-choose": "选择回应",
    "reactions-label": "表情回应",
    "reactions-pill": "{emoji}，{count} 人回应",
    "reactions-pill-mine": "{emoji}，{count} 人回应，包括您",
    "reply-action": "回复",
    "size-b": "{n} B",
    "size-gb": "{n} GB",
    "size-kb": "{n} KB",
    "size-mb": "{n} MB",
    "tools-more": "更多",
    "you": "您"
  });
  theirs.message = {
    id: 41,
    body: '请看一下排期表。',
    authorName: '安娜·斯米尔诺娃',
    files: [{id: 7, name: '排期表.xlsx', size: 20480, state: 'ready', downloadUrl: '/files/7'}],
  };
  theirs.display = {own: false, first: true, last: true, showName: true};
  own.message = {id: 42, body: '好的，我看一下。', authorName: '您', isEdited: true};
  own.display = {own: true, first: true, last: true};
};

initialize();
