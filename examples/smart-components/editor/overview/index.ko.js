// 편집기는 저장하지 않습니다. 페이지가 문서를 제공하고 change 이벤트로 받은
// 새 문서를 보관합니다. 예제에서는 보관 동작을 버전 카운터로 나타냅니다.
const text = (value) => [{type: 'text', value}];

const initializePageEditor = async () => {
  await customElements.whenDefined('sf-editor');
  const editor = document.querySelector('#page-editor-example');
  if (!editor || editor.dataset.exampleReady === 'true') return;
  editor.dataset.exampleReady = 'true';
  editor.document = {
    schema: 'simai.composition.document',
    schema_version: 1,
    id: 'delivery',
    profile: 'ui-layout',
    root: {id: 'root', type: 'layout.page', slots: {default: [
      {id: 's1', type: 'layout.section', props: {width: 'normal'}, slots: {default: [
        {id: 'a1', type: 'layout.area', slots: {default: [
          {id: 'h1', type: 'content.heading', data: {level: 2, content: text('배송 및 결제')}},
          {id: 'p1', type: 'content.paragraph', data: {content: text('2일 이내에 주문을 받으실 수 있습니다.시내에서 무료로 3 000 원.')}},
          {id: 'p2', type: 'content.paragraph', data: {content: text('카드로 지불할 수 있는 사이트 또는.')}},
        ]}},
      ]}},
    ]}},
  };
  editor.addEventListener('change', (event) => {
    console.log('change', event.detail.scope, event.detail.document.root.slots.default.length);
  });
};

initializePageEditor();
