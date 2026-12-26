// O editor não guarda nada: a página dá-lhe um Documento e guarda todos os
// novo o evento mudança traz. Aqui "manter" é um contador de versões.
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
          {id: 'h1', type: 'content.heading', data: {level: 2, content: text('Entrega e pagamento')}},
          {id: 'p1', type: 'content.paragraph', data: {content: text('Entregamos em até dois dias. Na cidade, o frete é grátis a partir de R$ 3.000.')}},
          {id: 'p2', type: 'content.paragraph', data: {content: text('Pague com cartão no site ou na entrega.')}},
        ]}},
      ]}},
    ]}},
  };
  editor.addEventListener('change', (event) => {
    console.log('change', event.detail.scope, event.detail.document.root.slots.default.length);
  });
};

initializePageEditor();
