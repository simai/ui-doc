// Editor de páginas mínimo: la aplicación anfitriona gestiona el Document. Los componentes
// del Framework comunican las acciones. Se valida cada cambio antes de actualizar el lienzo.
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
    { id: 'title', type: 'content.heading', data: { level: 2, content: text('Ofertas de primavera') } },
    { id: 'intro', type: 'content.paragraph', data: { content: text('Haz doble clic en el texto para editarlo.') } },
    { id: 'terms', type: 'content.paragraph', data: { content: text('Arrastra un bloque por la etiqueta de su marco o selecciónalo en el árbol y pulsa la barra espaciadora.') } },
  ] } },
};
const names = { 'layout.section': 'Sección', 'content.heading': 'Encabezado', 'content.paragraph': 'Párrafo' };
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
    ? { id: `heading-${created}`, type, data: { level: 2, content: text('Nuevo encabezado') } }
    : { id: `paragraph-${created}`, type: 'content.paragraph', data: { content: text('Nuevo párrafo') } };
};

async function draw() {
  const result = await SF.Composition.render(model);
  canvas.innerHTML = result.html;
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: `${names[node.type] || node.type} · ${node.id}` }) } });
  output.textContent = JSON.stringify(model, null, 2);
}

// La aplicación anfitriona aplica el cambio a una copia y solo lo conserva si el Document sigue siendo válido.
async function change(message, apply) {
  const next = structuredClone(model);
  apply(next);
  if (!SF.Composition.validate(next).valid) {
    status.textContent = 'Cambio rechazado: el Document no ha superado la validación.';
    return;
  }
  model = next;
  await draw();
  status.textContent = message;
}

overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const { parent_id: parent, slot, index, item } = event.detail;
  change('Bloque añadido.', (next) => find(next.root, parent).slots[slot].splice(index, 0, newNode(item || 'content.paragraph')));
});
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const { node_id: id, parent_id: parent, slot, index } = event.detail;
  change('Bloque movido.', (next) => {
    const node = find(next.root, id);
    detach(next.root, node);
    find(next.root, parent).slots[slot].splice(index, 0, node);
  });
});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  const [id] = event.detail.ids;
  if (id === model.root.id) {
    status.textContent = 'No se puede eliminar la sección raíz.';
    return;
  }
  change('Bloque eliminado.', (next) => detach(next.root, find(next.root, id)));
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
  change('Texto guardado.', (next) => { find(next.root, id).data.content = content; });
});

(async () => {
  // Las superficies del editor son componentes Smart. Loader los carga
  // porque sus etiquetas aparecen en esta página.
  await Promise.all(['sf-sortable', 'sf-editor-overlay', 'sf-editor-inline'].map((tag) => customElements.whenDefined(tag)));
  overlay.attach({ canvas });
  overlay.setActions({ actions: [{ id: 'remove', label: 'Eliminar' }] });
  overlay.setDropFilter({ filter: (place) => place.parent_id === 'page' });
  await draw();
  status.textContent = 'El editor está listo. Selecciona un bloque, arrástralo desde la biblioteca o haz doble clic en el texto para editarlo.';
})().catch((error) => { status.textContent = `No se ha podido cargar el editor: ${error.message}`; });
