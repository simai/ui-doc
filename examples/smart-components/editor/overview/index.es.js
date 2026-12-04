// La página entrega el documento al editor y conserva cada documento recibido en el evento change. Aquí un contador de versiones representa el guardado.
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
          {id: 'h1', type: 'content.heading', data: {level: 2, content: text('Entrega y pago')}},
          {id: 'p1', type: 'content.paragraph', data: {content: text('Entregamos tu pedido en un plazo de dos días. En la ciudad — gratis a partir de 3 000 ₽.')}},
          {id: 'p2', type: 'content.paragraph', data: {content: text('Puedes pagar con tarjeta en el sitio o al recibir el pedido.')}},
        ]}},
      ]}},
    ]}},
  };
  editor.addEventListener('change', (event) => {
    console.log('change', event.detail.scope, event.detail.document.root.slots.default.length);
  });
};

initializePageEditor();
