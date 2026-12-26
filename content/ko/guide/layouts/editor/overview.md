---
title: "동작 원리와 캔버스"
description: "편집기는 사용자의 편집 의도를 이벤트로 알리고 애플리케이션은 Document에 변경을 적용해 검증하고 저장합니다."
---

# 동작 원리와 캔버스

페이지 편집기가 동작하는 원리와 캔버스, 오버레이의 역할을 살펴봅니다.

## 편집 의도 전달

시각적 편집기는 **별도의 페이지 사본을 보관하거나 페이지 HTML을 직접 수정하지 않습니다**. 페이지는 Document로 기술합니다. 편집기는 선택, 이동, 삽입, 수정할 수 있는 요소를 보여 주고, 사용자가 수행한 작업을 필요한 데이터를 담은 **의도 이벤트**로 전달합니다.

한 번의 편집은 다음 순서로 진행됩니다.

1. 사용자가 캔버스에서 작업합니다.
2. 편집기가 작업 의도를 이벤트로 전달합니다.
3. 애플리케이션이 자신의 Document 사본에 변경을 적용합니다.
4. 애플리케이션이 `SF.Composition.validate()`로 결과를 검증하고 예상 리비전을 지정해 저장합니다.
5. 애플리케이션이 페이지를 다시 렌더링합니다.

Document가 유효하지 않거나 서버가 변경을 거부하면 기존 페이지를 유지하고 사용자에게 이유를 알립니다.

편집기는 캔버스 오버레이 `<sf-editor-overlay>`([레퍼런스](/ko/smart/editor/composition-overlay/)), 끌어서 놓기를 위한 `<sf-sortable>`([레퍼런스](/ko/smart/editor/sortable/)), 텍스트 편집기 `<sf-editor-inline>`([레퍼런스](/ko/smart/editor/inline-editor/)), 고정 패널 `<sf-drawer docked>`([레퍼런스](/ko/smart/overlays/drawer/))로 구성됩니다. 이 컴포넌트의 코드는 편집기 페이지에서만 로드합니다. 일반 페이지에는 추가 JavaScript가 필요하지 않으며 편집기의 열림 여부와 관계없이 게시된 HTML은 같습니다.

콘텐츠 관리 시스템에서 작성자가 섹션 순서를 바꾸거나 라이브러리에서 블록을 추가하고 제목과 문단을 수정할 때 이 편집기를 사용합니다. 수동 편집 없이 Recipe와 설정으로만 페이지를 생성한다면 편집기를 붙일 필요가 없습니다.

## 캔버스와 오버레이

`<sf-editor-overlay for="canvas">`는 렌더링된 문서 위에 호버 및 선택 테두리, 선택한 블록의 작업 도구 모음, 포인터 아래의 블록 경계에 삽입 지점 하나를 표시합니다. 도구 모음의 손잡이를 끌거나 키보드로 블록을 이동할 수 있습니다. Document가 변경되면 블록이 새 위치로 부드럽게 이동합니다. 오버레이는 `data-sf-composition-id`로 노드를 찾으며 캔버스 자체를 수정하지 않습니다.

애플리케이션은 오버레이에 문서, 노드 레이블, 작업 목록을 전달합니다. 오버레이는 선택, 작업 실행, 삽입, 이동을 각각 `sf-editor-overlay-select`, `-apply`, `-insert`, `-move` 이벤트로 알립니다.

키보드 사용자는 오버레이의 구조 트리를 이용합니다. 화살표 키로 노드 사이를 이동하고 Enter로 작업 목록에 들어가며 Escape로 선택을 해제합니다. 오버레이는 캔버스와 같은 스크롤 영역 안에서 캔버스보다 앞에 배치하세요. 그러면 Tab 순서에서 트리가 먼저 나오고 테두리와 도구 모음은 콘텐츠를 따라 스크롤됩니다.

## 예제

예제의 블록 라이브러리는 복사 모드의 `sf-sortable` 목록입니다. 캔버스 위에 `sf-editor-overlay`가 있으며 텍스트를 두 번 클릭하면 인라인 편집기가 열립니다. 변경은 모두 `SF.Composition.validate()`로 먼저 검증합니다. Document가 유효하지 않으면 기존 페이지를 그대로 유지합니다.

:::internal_preview {size="tall" title="페이지 편집기 예제"}
[예제 열기](/ko/demos/guide/page-editor/)
:::

:::code {src="../../../../../examples/guide/page-editor/index.ko.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/page-editor/index.ko.js" lang="javascript" title="index.js"}
:::
