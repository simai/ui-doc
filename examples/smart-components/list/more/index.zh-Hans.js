document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-list').then(() => {
  SF.language.register('sf-list', 'zh-Hans', {
    "actions-label": "操作：{text}",
    "count-label": {
      "one": "{n} 条未读",
      "other": "{n} 条未读"
    },
    "empty-text": "暂无内容",
    "files-drop-text": "松开以上传到“{target}”",
    "label": "列表",
    "loading-more-text": "正在加载…",
    "loading-text": "正在加载列表",
    "more-text": "显示更多",
    "pick-label": "选择{text}",
    "pinned-text": "已置顶",
    "rename-label": "新名称",
    "rename-text": "重命名",
    "undated-text": "无日期",
    "ungrouped-text": "其他",
    "unread-text": "未读",
    "untitled-text": "未命名"
  });
});

customElements.whenDefined('sf-pagination').then(() => {
  SF.language.register('sf-pagination', 'zh-Hans', {
    "action-apply-text": "应用",
    "action-choose-label": "选择操作",
    "action-for-all-label": "应用于全部",
    "actions-label": "对所选记录执行操作",
    "actions-region-label": "所选项的操作",
    "aria-label": "结果分页",
    "clear-selection-label": "清除选择",
    "counting-label": "正在统计",
    "cursor-next-text": "下一页",
    "first-label": "首页",
    "last-label": "末页",
    "next-label": "下一页",
    "next-text": "下一页",
    "of-pages": "第 {page} 页，共 {count} 页",
    "page-field-label": "页码：",
    "page-label": "页码",
    "page-size-label": "每页条数：",
    "page-size-text": "每页 {size} 条",
    "pages-label": "页数：",
    "previous-label": "上一页",
    "previous-text": "返回",
    "range": "第 {from}–{to} 条，共 {total} 条",
    "range-many": "第 {from}–{to} 条，还有更多",
    "selected-label": "已选：",
    "show-count-label": "数量",
    "show-more-count": "再显示 {count} 条",
    "show-more-text": "显示更多",
    "shown": "已显示 {shown} 条，共 {total} 条",
    "title-page": "第 {page} 页",
    "total-label": "总计："
  });
});

customElements.whenDefined('sf-time').then(() => {
  SF.language.register('sf-time', 'zh-Hans', {
    "date-at": "{date} {time}",
    "just-now": "刚刚",
    "yesterday-at": "{day} {time}",
    "zone-europe-moscow": "莫斯科"
  });
});

// 列表末尾使用 appearance="more" 的 sf-pagination。此页面的宿主响应其请求并提供下一批记录。
const versions = (from, count) => Array.from({length: count}, (_, index) => {
  const number = from - index;
  return {id: `v${number}`, text: `版本 ${number}`, supporting: number % 2 ? '已发布' : '草稿'};
});

const initialize = async () => {
  await Promise.all([customElements.whenDefined('sf-list'), customElements.whenDefined('sf-pagination')]);
  const list = document.querySelector('#list-more');
  const end = document.querySelector('#list-more-end');
  if (!list || !end || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: versions(12, 4)});
  let shown = 1;
  end.addEventListener('sf-pagination-load-more', () => {
    end.setAttribute('show-more-busy', '');
    setTimeout(() => {
      list.appendItems({items: versions(12 - shown * 4, 4)});
      shown += 1;
      end.setAttribute('current', String(shown));
      end.removeAttribute('show-more-busy');
    }, 500);
  });
};

initialize();
