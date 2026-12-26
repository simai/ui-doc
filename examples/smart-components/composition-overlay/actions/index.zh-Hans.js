// 应用负责更新区块列表、重绘画布，并将新文档传回覆盖层。
const initializeOverlayActions = async () => {
  await customElements.whenDefined('sf-editor-overlay');
  document.documentElement.lang = 'zh-Hans';
  SF.language.register('sf-editor-overlay', 'zh-Hans', {
    "cancelled": "已取消移动。",
    "dropped": "已移动“{label}”。{place}。",
    "editing": "正在编辑“{label}”。按 Enter 保存，按 Escape 取消。",
    "insert": "插入",
    "insert-after": "在“{label}”后插入",
    "insert-at": "插入到“{slot}”的第 {index} 个位置",
    "more": "更多",
    "picked": "正在移动“{label}”。用方向键选择位置，按 Enter 放下，按 Escape 取消。",
    "position": "第 {index} 项，共 {total} 项",
    "selected": "已选择“{label}”",
    "toolbar": "操作",
    "tree": "页面结构"
  });
  const overlay = document.querySelector('#overlay-actions');
  const canvas = document.querySelector('#overlay-actions-canvas');
  if (!overlay || overlay.dataset.exampleReady === 'true') return;
  overlay.dataset.exampleReady = 'true';
  let counter = 3;
  let blocks = [
    {id: 'b1', type: 'content.heading', text: '周日前全场八折'},
    {id: 'b2', type: 'content.paragraph', text: '所有厨房用品降价两成。'},
    {id: 'b3', type: 'content.paragraph', text: '订单满 ¥300 免运费。'},
  ];
  const names = {'content.heading': '标题', 'content.paragraph': '段落'};
  const text = (value) => [{type: 'text', value}];
  const model = () => ({
    schema: 'simai.composition.document', schema_version: 1, id: 'overlay-actions', profile: 'ui-layout',
    root: {id: 'page', type: 'layout.section', slots: {default: blocks.map((block) => ({
      id: block.id, type: block.type, data: block.type === 'content.heading' ? {level: 3, content: text(block.text)} : {content: text(block.text)},
    }))}},
  });
  const draw = () => {
    canvas.innerHTML = `<section data-sf-composition-id="page" class="flex flex-col gap-2">${blocks.map((block) => block.type === 'content.heading'
      ? `<h3 class="m-0" data-sf-composition-id="${block.id}">${block.text}</h3>`
      : `<p class="m-0" data-sf-composition-id="${block.id}">${block.text}</p>`).join('')}</section>`;
    overlay.setDocument({document: model(), options: {describe: (node) => ({label: names[node.type] || '邮件'})}});
  };
  const actionsFor = (id) => {
    const index = blocks.findIndex((block) => block.id === id);
    return [
      {id: 'move-up', label: '上移', icon: 'arrow_upward', shortcut: '⌥↑', disabled: index <= 0},
      {id: 'move-down', label: '下移', icon: 'arrow_downward', shortcut: '⌥↓', disabled: index < 0 || index === blocks.length - 1},
      {id: 'duplicate', label: '创建副本', icon: 'content_copy', shortcut: '⌘D'},
      {id: 'remove', label: '删除', icon: 'delete', shortcut: '⌫', tone: 'danger', disabled: blocks.length <= 1},
    ];
  };
  overlay.attach({canvas});
  draw();
  overlay.setActions({actions: actionsFor(null)});
  overlay.addEventListener('sf-editor-overlay-select', (event) => {
    overlay.setActions({actions: actionsFor(event.detail.node_id)});
  });
  overlay.addEventListener('sf-editor-overlay-apply', (event) => {
    const id = event.detail.ids[0];
    const index = blocks.findIndex((block) => block.id === id);
    if (index < 0) return;
    let selected = id;
    if (event.detail.action === 'move-up' && index > 0) blocks.splice(index - 1, 0, blocks.splice(index, 1)[0]);
    if (event.detail.action === 'move-down' && index < blocks.length - 1) blocks.splice(index + 1, 0, blocks.splice(index, 1)[0]);
    if (event.detail.action === 'duplicate') {
      counter += 1;
      selected = `b${counter}`;
      blocks.splice(index + 1, 0, {...blocks[index], id: selected});
    }
    if (event.detail.action === 'remove' && blocks.length > 1) {
      blocks.splice(index, 1);
      selected = blocks[Math.min(index, blocks.length - 1)].id;
    }
    draw();
    overlay.select({id: selected, options: {emit: false}});
    overlay.setActions({actions: actionsFor(selected)});
  });
};

initializeOverlayActions();
