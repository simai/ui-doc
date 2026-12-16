// Die Seite übergibt dem Editor das Dokument und übernimmt neue Fassungen aus change.
// Dieses Beispiel protokolliert die Anzahl der Abschnitte.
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
          {id: 'h1', type: 'content.heading', data: {level: 2, content: text('Versand und Zahlung')}},
          {id: 'p1', type: 'content.paragraph', data: {content: text('Wir liefern innerhalb von zwei Tagen. Im Stadtgebiet ist die Lieferung ab 30 € kostenlos.')}},
          {id: 'p2', type: 'content.paragraph', data: {content: text('Sie können online mit Karte oder bei der Lieferung bezahlen.')}},
        ]}},
      ]}},
    ]}},
  };
  editor.addEventListener('change', (event) => {
    console.log('change', event.detail.scope, event.detail.document.root.slots.default.length);
  });
};

initializePageEditor();
