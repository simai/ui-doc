// 編集者は何も記録しません。ページは、新しいドキュメントが作成されるたびに、その変更を記録します。「記録する」という行為は、バージョンを数えることを意味します。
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
          {id: 'h1', type: 'content.heading', data: {level: 2, content: text('配達と支払い')}},
          {id: 'p1', type: 'content.paragraph', data: {content: text('2日間で注文を受け取ります 市内無料 3 000 円.')}},
          {id: 'p2', type: 'content.paragraph', data: {content: text('カードで支払うか、サイトで支払うか。.')}},
        ]}},
      ]}},
    ]}},
  };
  editor.addEventListener('change', (event) => {
    console.log('change', event.detail.scope, event.detail.document.root.slots.default.length);
  });
};

initializePageEditor();
