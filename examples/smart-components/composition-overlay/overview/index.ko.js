// 캔버스는 이 Document를 SF.Composition.render로 렌더링한 HTML을 담습니다. 오버레이는 그 위에 편집 인터페이스를 그리며 원본 HTML은 변경하지 않습니다.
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
      { id: 'title', type: 'content.heading', data: { level: 3, content: text('회사 소개') } },
      { id: 'about', type: 'content.paragraph', data: { content: text('웹사이트용 도구를 만듭니다.') } },
    ] } },
  };
  const names = { 'layout.section': '섹션', 'content.heading': '제목', 'content.paragraph': '단락' };
  overlay.attach({ canvas: document.querySelector('#overlay-example-canvas') });
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: names[node.type] || node.type }) } });
  overlay.setActions({ actions: [{ id: 'duplicate', label: '복제' }, { id: 'remove', label: '삭제' }] });
  overlay.addEventListener('sf-editor-overlay-select', (event) => { status.textContent = event.detail.node_id ? `선택한 노드 ${event.detail.node_id}.` : '선택 해제됨.'; });
  overlay.addEventListener('sf-editor-overlay-apply', (event) => { status.textContent = `작업 ${event.detail.action} 대상 노드 ${event.detail.ids[0]}. 변경은 앱이 적용합니다.`; });
  overlay.addEventListener('sf-editor-overlay-insert', (event) => { status.textContent = `삽입 위치 ${event.detail.slot}, 위치 ${event.detail.index + 1}.`; });
};

initializeOverlayExample();
