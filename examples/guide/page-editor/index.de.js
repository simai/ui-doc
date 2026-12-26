// Ein einfacher Seiteneditor: Der Host verwaltet das Dokument. Die Framework-Komponenten
// melden die gewünschte Aktion. Vor dem Neuzeichnen prüft der Host jede Änderung.
const status = document.querySelector('#editor-status');
const canvas = document.querySelector('#editor-canvas');
const overlay = document.querySelector('#editor-overlay');
const output = document.querySelector('#editor-document');
const text = (value) => [{ type: 'text', value }];
let created = 0;
let model = {
  schema: 'simai.composition.document',
  schema_version: 1,
  id: 'editor-demo',
  profile: 'ui-layout',
  root: { id: 'page', type: 'layout.section', slots: { default: [
    { id: 'title', type: 'content.heading', data: { level: 2, content: text('Frühlingsangebote') } },
    { id: 'intro', type: 'content.paragraph', data: { content: text('Doppelklicken Sie auf den Text, um ihn zu bearbeiten.') } },
    { id: 'terms', type: 'content.paragraph', data: { content: text('Ziehen Sie einen Block an seiner Rahmenbeschriftung oder wählen Sie ihn im Strukturbaum aus und drücken Sie die Leertaste.') } },
  ] } },
};
const names = { 'layout.section': 'Abschnitt', 'content.heading': 'Überschrift', 'content.paragraph': 'Absatz' };
const find = (node, id) => (node.id === id ? node : Object.values(node.slots || {}).flat().map((child) => find(child, id)).find(Boolean));
const detach = (node, target) => {
  for (const children of Object.values(node.slots || {})) {
    const index = children.indexOf(target);
    if (index >= 0) children.splice(index, 1);
    children.forEach((child) => detach(child, target));
  }
};
const newNode = (type) => {
  created += 1;
  return type === 'content.heading'
    ? { id: `heading-${created}`, type, data: { level: 2, content: text('Neue Überschrift') } }
    : { id: `paragraph-${created}`, type: 'content.paragraph', data: { content: text('Neuer Absatz') } };
};

async function draw() {
  const result = await SF.Composition.render(model);
  canvas.innerHTML = result.html;
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: `${names[node.type] || node.type} · ${node.id}` }) } });
  output.textContent = JSON.stringify(model, null, 2);
}

// Der Host ändert eine Kopie und übernimmt sie nur, wenn das Dokument weiterhin gültig ist.
async function change(message, apply) {
  const next = structuredClone(model);
  apply(next);
  if (!SF.Composition.validate(next).valid) {
    status.textContent = 'Änderung verworfen. Das Document ist ungültig.';
    return;
  }
  model = next;
  await draw();
  status.textContent = message;
}

overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const { parent_id: parent, slot, index, item } = event.detail;
  change('Block hinzugefügt.', (next) => find(next.root, parent).slots[slot].splice(index, 0, newNode(item || 'content.paragraph')));
});
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const { node_id: id, parent_id: parent, slot, index } = event.detail;
  change('Block verschoben.', (next) => {
    const node = find(next.root, id);
    detach(next.root, node);
    find(next.root, parent).slots[slot].splice(index, 0, node);
  });
});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  const [id] = event.detail.ids;
  if (id === model.root.id) {
    status.textContent = 'Der oberste Abschnitt lässt sich nicht entfernen.';
    return;
  }
  change('Block entfernt.', (next) => detach(next.root, find(next.root, id)));
});
canvas.addEventListener('click', (event) => { if (event.target.closest('a')) event.preventDefault(); });
canvas.addEventListener('dblclick', (event) => {
  const element = event.target.closest('[data-sf-composition-id]');
  const node = element && find(model.root, element.getAttribute('data-sf-composition-id'));
  if (!node?.data?.content || element.hasAttribute('data-sf-inline-editing')) return;
  event.preventDefault();
  SF.Composition.startInlineEdit(element, { content: node.data.content, nodeId: node.id, label: names[node.type] });
});
canvas.addEventListener('sf-editor-inline-change', (event) => {
  const { id, content } = event.detail;
  change('Text gespeichert.', (next) => { find(next.root, id).data.content = content; });
});

(async () => {
  // Die Editoroberflächen sind Smart-Komponenten. Der Loader lädt sie,
  // sobald er ihre Tags auf dieser Seite findet.
  await Promise.all(['sf-sortable', 'sf-editor-overlay', 'sf-editor-inline'].map((tag) => customElements.whenDefined(tag)));
  overlay.attach({ canvas });
  overlay.setActions({ actions: [{ id: 'remove', label: 'Entfernen' }] });
  overlay.setDropFilter({ filter: (place) => place.parent_id === 'page' });
  await draw();
  status.textContent = 'Der Editor ist bereit. Wählen Sie einen Block aus, ziehen Sie ihn aus der Bibliothek oder bearbeiten Sie Text per Doppelklick.';
})().catch((error) => { status.textContent = `Editor konnte nicht geladen werden: ${error.message}`; });
