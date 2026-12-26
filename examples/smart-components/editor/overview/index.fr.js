// La page fournit le document et conserve chaque version reçue dans l’événement change. Ici, un compteur représente les versions enregistrées.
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
          {id: 'h1', type: 'content.heading', data: {level: 2, content: text('Livraison et paiement')}},
          {id: 'p1', type: 'content.paragraph', data: {content: text('Votre commande sera livrée sous deux jours. Livraison gratuite en ville à partir de 3 000 €.')}},
          {id: 'p2', type: 'content.paragraph', data: {content: text('Payez par carte sur le site ou à la réception.')}},
        ]}},
      ]}},
    ]}},
  };
  editor.addEventListener('change', (event) => {
    console.log('change', event.detail.scope, event.detail.document.root.slots.default.length);
  });
};

initializePageEditor();
