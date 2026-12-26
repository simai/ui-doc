// اللوحة تحمل HTML التي تنتجها SF.Composition.render لهذا المستند. رسم تراكب محرر الكروم أكثر من ذلك وأبدا تغييره.
const initializeOverlayExample = async () => {
  await customElements.whenDefined('sf-editor-overlay');
  const overlay = document.querySelector('#overlay-example');
  const status = document.querySelector('#overlay-example-status');
  if (!overlay || overlay.dataset.exampleReady === 'true') return;
  overlay.dataset.exampleReady = 'true';
  const text = (value) => [{ type: 'text', value }];
  const model = {
    schema: 'simai.composition.document',
    schema_version: 1,
    id: 'overlay-example',
    profile: 'ui-layout',
    root: { id: 'page', type: 'layout.section', slots: { default: [
      { id: 'title', type: 'content.heading', data: { level: 3, content: text('عن الشركة') } },
      { id: 'about', type: 'content.paragraph', data: { content: text('نحن نبني أدوات لمواقع الويب.') } },
    ] } },
  };
  const names = { 'layout.section': 'القسم', 'content.heading': 'العنوان:', 'content.paragraph': 'الفقرة' };
  overlay.attach({ canvas: document.querySelector('#overlay-example-canvas') });
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: names[node.type] || node.type }) } });
  overlay.setActions({ actions: [{ id: 'duplicate', label: 'مكررة' }, { id: 'remove', label: 'حذف' }] });
  overlay.addEventListener('sf-editor-overlay-select', (event) => { status.textContent = event.detail.node_id ? `عقدة مختارة ${event.detail.node_id}.` : 'اكتمل التحديد.'; });
  overlay.addEventListener('sf-editor-overlay-apply', (event) => { status.textContent = `الإجراء ${event.detail.action} لعقدة ${event.detail.ids[0]}. التطبيق يجعل التغيير.`; });
  overlay.addEventListener('sf-editor-overlay-insert', (event) => { status.textContent = `إدراج في «${event.detail.slot}», المنصب ${event.detail.index + 1}.`; });
};

initializeOverlayExample();
