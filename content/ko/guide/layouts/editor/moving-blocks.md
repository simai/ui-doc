---
title: "블록 이동과 삽입"
description: "마우스, 터치 또는 키보드로 캔버스의 노드를 이동하고 라이브러리의 블록을 삽입합니다."
---

# 블록 이동과 삽입

**이동.** 도구 모음의 `drag_indicator` 아이콘이 있는 손잡이를 잡고 노드를 끕니다. 손잡이가 없으면 선택 테두리의 레이블을 사용합니다. 키보드로는 구조 트리에서 스페이스바로 집고, 화살표로 위치를 정한 뒤 Enter로 놓거나 Escape로 취소합니다. 오버레이는 새 부모, 슬롯, 위치를 담은 `sf-editor-overlay-move` 이벤트를 보냅니다.

**블록 라이브러리**는 `<sf-sortable mode="copy">`로 구성합니다. 원본 카드는 라이브러리에 남고 캔버스가 받는 삽입 이벤트의 `item` 필드에는 해당 카드가 들어 있습니다. 카드에 따라 노드를 삽입할지 프로젝트의 블록(Recipe 템플릿)을 삽입할지는 애플리케이션이 결정합니다. `accepts="blocks"`를 지정한 오버레이는 이러한 카드를 삽입 지점에서 받습니다.

다음은 애플리케이션이 이동과 삽입 요청을 처리하는 예입니다.

```js
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const {node_id, parent_id, slot, index} = event.detail;
  applyAndSave({type: 'move', node_id, parent_id, slot, index});
});
overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const {parent_id, slot, index, item} = event.detail; // item은 라이브러리의 카드입니다.
  applyAndSave({type: 'insert', parent_id, slot, index, block: item});
});
overlay.setDropFilter({filter: (place) => place.slot !== 'header'});
```

`applyAndSave`는 애플리케이션의 함수입니다. `setDropFilter`로 공통 템플릿의 머리글처럼 애플리케이션이 허용하지 않을 삽입 위치를 미리 숨길 수 있습니다. 최종적으로 변경을 적용할지는 Document 검증과 예상 리비전을 사용한 저장 결과로 결정합니다.
