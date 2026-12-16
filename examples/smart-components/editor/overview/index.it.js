// La pagina fornisce il documento e conserva ogni versione ricevuta nell’evento change. In questo esempio un contatore indica le versioni salvate.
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
          {id: 'h1', type: 'content.heading', data: {level: 2, content: text('Consegna e pagamento')}},
          {id: 'p1', type: 'content.paragraph', data: {content: text('Consegneremo il tuo ordine entro due giorni. La consegna in città è gratuita a partire da 3 000 €.')}},
          {id: 'p2', type: 'content.paragraph', data: {content: text('Paga con carta sul sito o alla consegna.')}},
        ]}},
      ]}},
    ]}},
  };
  editor.addEventListener('change', (event) => {
    console.log('change', event.detail.scope, event.detail.document.root.slots.default.length);
  });
};

initializePageEditor();
