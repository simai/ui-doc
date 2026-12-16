// 覆盖层报告插入或拖动位置，应用负责更新区块列表和文档。
const initializeOverlayInsertMove = async () => {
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
  const overlay = document.querySelector('#overlay-insert-move');
  const canvas = document.querySelector('#overlay-insert-move-canvas');
  if (!overlay || overlay.dataset.exampleReady === 'true') return;
  overlay.dataset.exampleReady = 'true';
  let counter = 3;
  let blocks = [
    {id: 'p1', text: '你好！我们的第二个仓库已启用。'},
    {id: 'p2', text: '现在 14:00 前下单可于当天送达。'},
    {id: 'p3', text: '感谢你的支持。'},
  ];
  const text = (value) => [{type: 'text', value}];
  const model = () => ({
    schema: 'simai.composition.document', schema_version: 1, id: 'overlay-insert-move', profile: 'ui-layout',
    root: {id: 'page', type: 'layout.section', slots: {default: blocks.map((block) => ({id: block.id, type: 'content.paragraph', data: {content: text(block.text)}}))}},
  });
  const draw = () => {
    canvas.innerHTML = `<section data-sf-composition-id="page" class="flex flex-col gap-2">${blocks.map((block) => `<p class="m-0" data-sf-composition-id="${block.id}">${block.text}</p>`).join('')}</section>`;
    overlay.setDocument({document: model(), options: {describe: (node) => ({label: node.type === 'layout.section' ? '邮件' : '段落'})}});
  };
  overlay.attach({canvas});
  draw();
  overlay.setActions({actions: [{id: 'move', label: '移动', icon: 'drag_indicator'}]});
  overlay.addEventListener('sf-editor-overlay-insert', (event) => {
    counter += 1;
    const id = `p${counter}`;
    blocks.splice(event.detail.index, 0, {id, text: `新段落 ${counter - 3}`});
    draw();
    overlay.select({id, options: {emit: false}});
  });
  overlay.addEventListener('sf-editor-overlay-move', (event) => {
    const from = blocks.findIndex((block) => block.id === event.detail.id);
    if (from < 0) return;
    const [block] = blocks.splice(from, 1);
    blocks.splice(event.detail.position, 0, block);
    draw();
    overlay.select({id: block.id, options: {emit: false}});
  });
};

initializeOverlayInsertMove();
