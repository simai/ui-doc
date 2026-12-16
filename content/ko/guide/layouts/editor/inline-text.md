---
title: "본문에서 텍스트 편집하기"
description: "페이지에서 제목과 문단을 직접 편집하고 구조화된 텍스트를 저장합니다."
---

# 본문에서 텍스트 편집하기

페이지에서 제목과 문단을 직접 편집할 수 있습니다. 인라인 편집기는 문서와 같은 [구조화된 텍스트](/ko/guide/layouts/content-and-data/structured-text/) 모델을 사용합니다. **반환값은 노드에 바로 저장할 수 있는 `content` 배열**입니다.

```js
await customElements.whenDefined('sf-editor-inline');
canvas.addEventListener('dblclick', (event) => {
  const element = event.target.closest('[data-sf-composition-id]');
  const node = findNode(element.dataset.sfCompositionId); // 애플리케이션의 모델
  SF.Composition.startInlineEdit(element, {content: node.data.content, nodeId: node.id, label: '문단'});
});
document.addEventListener('sf-editor-inline-change', (event) => {
  saveProperty(event.detail.id, 'content', event.detail.content);
});
```

편집기를 연결할 때는 다음 규칙을 따릅니다.

- 편집기 페이지에 `<sf-editor-inline>`을 놓아야 합니다. Loader는 이 태그를 찾아 편집 코드를 로드합니다.
- 로드되기 전에 `startInlineEdit`를 호출하면 `inline_editor_not_loaded` 오류가 발생합니다.

편집기가 지원하는 기능은 다음과 같습니다.

- Ctrl/Cmd+B, I, E로 각각 굵게, 기울임, 코드 서식을 적용합니다. Ctrl/Cmd+K로 주소를 검증한 링크를 삽입합니다.
- 인라인 컴포넌트(`badge`, `kbd`, `icon`, `button`) 하나는 커서 위치 하나로 취급합니다. 화살표 키로 건너뛰고 Backspace나 Delete로 전체를 삭제합니다. 복사해 붙여 넣어도 컴포넌트를 유지합니다([인라인 컴포넌트](/ko/guide/layouts/content-and-data/structured-text/#인라인-컴포넌트)).
- 편집기가 인식하지 못하는 항목은 변경 없이 반환합니다.
- 편집기 자체의 실행 취소 기록을 제공합니다.
- Enter를 누르거나 포커스가 벗어나면 저장합니다. Escape는 변경을 취소하고 원래 마크업으로 복원합니다.
- Word나 웹페이지에서 붙여 넣을 때는 허용된 서식과 안전한 링크만 유지합니다.

저장하거나 취소한 뒤에는 항상 애플리케이션이 렌더링한 HTML로 캔버스를 복원합니다.
