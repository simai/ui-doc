const initialize = async () => {
  await customElements.whenDefined('sf-mail-letters');
  const list = document.getElementById('mail-letters-by-title');
  list.lang = 'zh-Hans';
  SF.language.register('sf-mail-letters', list.lang, {
    "actions-label": "邮件操作：{title}",
    "blocks-text": {
      "other": "{n} 个块"
    },
    "copy-text": "创建副本",
    "create-text": "新建邮件",
    "current-text": "当前打开",
    "delete-text": "删除",
    "empty-heading": "暂无邮件",
    "empty-text": "请新建邮件，或从文件打开项目。",
    "nothing-found-heading": "未找到邮件",
    "nothing-found-text": "没有与此标题匹配的邮件。",
    "open-text": "打开",
    "order-changed-text": "最近修改优先",
    "order-label": "排序",
    "order-title-text": "按标题排序",
    "rename-text": "重命名",
    "search-label": "按标题搜索"
  });
  const day = 24 * 60 * 60 * 1000;
  const ago = (span) => new Date(Date.now() - span).toISOString();
  list.letters = [
    {id: 'prj_2', title: '邀请函', at: ago(day), blocks: 4},
    {id: 'prj_3', title: '线上讲座预告', at: ago(9 * day), blocks: 11},
    {id: 'prj_4', title: '夏季促销', at: ago(40 * day), blocks: 1},
  ];
};

initialize();
