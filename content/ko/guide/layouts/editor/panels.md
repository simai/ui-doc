---
title: "패널과 속성 필드"
description: "캔버스를 가리지 않는 패널에 블록 라이브러리와 선택한 노드의 속성을 배치합니다."
---

# 패널과 속성 필드

편집기의 고정 사이드 패널을 배치하고 선택한 노드의 속성을 편집하는 방법을 설명합니다.

## 사이드 패널

블록 라이브러리와 선택한 노드의 속성은 캔버스를 가리지 않는 패널에 두면 편리합니다. `<sf-drawer>`의 `docked` 모드를 사용하면 패널이 페이지의 한 영역이 됩니다. 배경을 어둡게 하거나 포커스를 가두지 않으며, `data-sf-drawer-dock-host` 속성이 있는 컨테이너에는 열린 패널 너비만큼 여백이 생깁니다.

```html
<div class="editor-page" data-sf-drawer-dock-host>
  <sf-editor-overlay for="canvas" accepts="blocks"></sf-editor-overlay>
  <div id="canvas"></div>
</div>
<sf-drawer id="blocks" docked open placement="inline-start" title="블록">
  <sf-sortable group="blocks" mode="copy" label="블록 라이브러리">…</sf-sortable>
</sf-drawer>
<sf-drawer id="properties" docked open placement="inline-end" title="속성">…</sf-drawer>
```

패널의 동작은 다음과 같습니다.

- 왼쪽과 오른쪽 패널을 동시에 열 수 있으며 여백은 양쪽에서 각각 계산합니다.
- 좁은 화면에서는 페이지를 줄이지 않고 패널이 페이지 위에 겹쳐집니다.
- 인라인 편집기나 끌어서 놓기 동작에서 이미 Escape를 처리했다면 패널은 닫히지 않습니다.
- 패널 위 편집기 머리글의 높이는 `--sf-drawer-dock-block-start` 변수로 지정합니다.

캔버스와 설정 사이를 자주 오가며 오랫동안 작업할 때는 고정 패널이 적합합니다. 짧게 확인하거나 설정을 마친 뒤 페이지로 돌아와야 한다면 `<sf-modal>`이나 일반 모달 드로어를 사용하세요. [사이드 패널 레퍼런스](/ko/smart/overlays/drawer/)

## 노드의 속성 필드

유형마다 속성 패널을 직접 만들 필요는 없습니다. 유형에 **편집기 매니페스트**(`simai.composition.editor-manifest`)를 정의해 사용자가 바꿀 수 있는 필드를 기술합니다. 각 필드가 쓰는 위치(`props`, `data`, `presentation`), 필드 종류, 범위, 선택지, 기본값, 레이블 키를 지정합니다.

필드 종류는 `choice`(목록 선택), `integer`(정수), `text`(문자열), `toggle`(스위치)입니다. 예를 들어 섹션에는 `surface`와 `contrast` 중 하나를 고르는 프리셋 필드가 있고, 열 구성에는 1~12의 열 수, 제목에는 1~6의 수준을 지정하는 필드가 있습니다.

편집기 매니페스트가 Recipe나 Document를 수정하지는 않습니다. 권한 관련 힌트는 제품의 레지스트리에서 조회할 이름일 뿐이며 Framework가 그 이름으로 권한을 허용하거나 거부하지 않습니다. 번역, 권한, 초안, 저장, 게시는 제품이 담당합니다. 스크립트 없이 필드를 표시할 때는 서버용 대체 렌더러(`renderFieldFallback`)와 제출된 폼 파서(`parseFieldSubmission`)를 사용할 수 있습니다.
