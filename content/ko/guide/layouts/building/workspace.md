---
title: "작업 영역"
description: "탐색 레일, 목록, 본문, 패널이 컨테이너의 너비에 따라 재배치되는 애플리케이션 화면을 구성합니다."
---

# 작업 영역

**작업 영역**은 탐색 레일, 목록, 본문, 패널로 애플리케이션 화면을 구성하는 레이아웃입니다. 예를 들어 대화 목록, 열린 대화, 출처 보기 패널을 함께 배치할 수 있습니다. 작업 영역 자체의 너비에 맞춰 배치가 바뀌므로 다른 페이지 안이나 사이드바에서도 사용할 수 있습니다. 스타일은 `core.css`, 스크립트는 `core.js`에 포함되어 있어 별도로 로드할 파일이 없습니다.

## 예제

:::example {id="guide/workspace/overview" label="목록, 대화, 패널"}
:::

## 마크업

각 영역은 아래 순서로 `.sf-workspace`의 바로 아래에 배치합니다. 모든 영역은 선택 사항입니다. 마크업 순서가 읽기 순서와 `Tab` 탐색 순서가 됩니다. 작업 영역은 부모의 높이를 채우며 각 영역은 독립적으로 스크롤됩니다.

- `.sf-workspace-rail`은 탐색 레일입니다.
- `.sf-workspace-list`는 목록입니다.
- `.sf-workspace-main`은 본문입니다. 그 안에 `.sf-workspace-back` 버튼을 놓습니다.
- `.sf-workspace-panel`은 패널입니다.

## 너비에 따른 배치

| 컨테이너 너비 | 화면 구성 |
|:---|:---|
| 넓은 너비(기본 64rem) 이상 | 레일, 목록, 본문, 열린 패널이 나란히 표시됩니다. |
| 중간 너비(기본 40rem) 이상, 넓은 너비 미만 | 레일, 목록, 본문이 나란히 표시되고 패널은 그 위로 열립니다. |
| 중간 너비 미만 | 레일과 목록 또는 본문을 표시합니다. 패널은 그 위로 열립니다. |

컨테이너 쿼리에서는 변수를 읽을 수 없으므로 중단점은 클래스로 지정합니다. 중간 중단점은 `sf-workspace--split-g6`, `-h0`, `-h2`, `-h4`로 각각 32, 40, 48, 56rem을 지정합니다(기본값 `h0`). 넓은 중단점은 `sf-workspace--wide-h4`, `-h6`, `-h8`, `-i0`, `-i2`로 각각 56, 64, 72, 80, 96rem을 지정합니다(기본값 `h6`). 중간 중단점은 넓은 중단점보다 작아야 합니다.

각 영역의 너비와 모양은 다음 공개 변수로 조정합니다.

| 변수 | 기본값 | 용도 |
|:---|:---|:---|
| `--sf-workspace-rail` | `auto` | 레일 너비. 지정하지 않으면 콘텐츠에 맞춥니다. |
| `--sf-workspace-list` | `var(--sf-g0)`, 20rem | 본문 옆에 표시되는 목록의 너비 |
| `--sf-workspace-panel` | `var(--sf-g1)`, 22rem | 열 또는 오버레이로 표시되는 패널의 너비 |
| `--sf-workspace-gap` | `var(--sf-0)` | 영역 사이 간격 |
| `--sf-workspace-divider-color` | `var(--sf-outline-variant)` | 영역 사이 구분선 색상 |
| `--sf-workspace-drawer-background-color` | `var(--sf-surface-popup)` | 오버레이 패널 배경색 |

본문은 남은 공간을 차지합니다. 오른쪽에서 왼쪽으로 쓰는 문서에서는 오른쪽에 레일이 놓이고 왼쪽에서 패널이 열립니다.

## 상태

`.sf-workspace`의 속성으로 상태를 지정합니다.

- `data-sf-workspace-view="list"` 또는 `"main"`은 좁은 너비에서 표시할 영역을 지정합니다. 기본값은 목록이며, 중간 너비 이상에서는 이 속성이 배치에 영향을 주지 않습니다.
- `data-sf-workspace-panel="open"`은 패널을 엽니다. 이 속성이 없으면 어떤 너비에서도 패널이 보이지 않습니다. 패널이 열린 상태에서 너비가 바뀌어도 열린 상태는 유지됩니다.
- `data-sf-workspace-list="hidden"`은 모든 너비에서 목록을 숨깁니다. 예를 들어 사이드바에서 대화 하나만 열 때 사용할 수 있습니다. 이 경우 뒤로 가기 버튼도 숨겨집니다.

## 좁은 화면과 뒤로 가기 버튼

`.sf-workspace-back`은 좁은 너비에서 본문이 열려 있고 돌아갈 목록이 있을 때만 표시됩니다. 버튼을 누르면 별도의 메서드 호출 없이 목록으로 돌아갑니다. 직접 동작을 처리하려면 `preventDefault()`를 호출하세요.

현재 열린 목록 항목에 `aria-current`를 지정하면 목록으로 돌아갈 때 그 항목으로 포커스가 이동합니다. 본문으로 전환하면 뒤로 가기 버튼으로 이동합니다. 포커스는 기존에 포커스가 있던 영역이 숨겨질 때만 이동합니다.

## 오버레이 패널

넓은 중단점 미만에서는 패널이 본문 위로 열리고 작업 영역의 나머지 부분은 어두워집니다. 이 상태에서는 [드로어](/ko/smart/overlays/drawer/)처럼 동작합니다.

- 포커스가 패널 안으로 이동합니다.
- 나머지 영역은 비활성 상태(`inert`)가 되며 `Tab` 탐색은 패널 안에 머뭅니다.
- 패널이 최상위 레이어이면 `Escape`로 닫을 수 있습니다. 어두워진 배경을 눌러도 닫힙니다.
- 패널을 닫으면 열기 전 위치로 포커스가 돌아갑니다.

`prefers-reduced-motion: reduce`일 때는 슬라이드 애니메이션 없이 패널이 나타납니다.

## 스크립트

```js
const workspace = SF.workspace(element);
workspace.show('main');   // 'list'도 가능
workspace.panel(true);    // 열기. panel(false)는 닫기, panel()은 전환
workspace.view;           // 'list' 또는 'main'
workspace.panelOpen;      // true 또는 false
workspace.layout;         // 'narrow', 'split' 또는 'wide'
```

속성을 직접 변경해도 같은 효과가 납니다. 코어는 각 `.sf-workspace`의 속성 변화를 감지합니다. 나중에 삽입한 작업 영역의 패널이 이미 열린 상태라면 첫 속성 변경, 첫 클릭 또는 `SF.workspace(element)` 호출 시 초기화됩니다. 삽입 직후 초기화하려면 직접 호출하세요. 코어는 섀도 DOM 안의 작업 영역을 감시하지 않습니다.

상태를 어떤 방식으로 변경하든 작업 영역 요소에서 다음 이벤트가 발생해 상위로 전파됩니다.

- `sf-workspace-view`는 표시할 뷰가 변경될 때 발생합니다. 데이터는 `detail: {view}`입니다.
- `sf-workspace-panel`은 패널이 열리거나 닫힐 때 발생합니다. 데이터는 `detail: {open}`입니다. 패널이 열로 표시되다가 오버레이로 바뀌기만 하면 발생하지 않습니다.

아래 예제의 버튼은 `show()`와 `panel()`을 호출합니다. 작업 영역 아래의 상태 줄은 `view`, `panelOpen`, `layout`을 읽어 표시하고 로그에는 이벤트가 기록됩니다. 크기 조절 버튼으로 예제를 좁혀 보세요. 한 번에 한 화면만 보이고 패널이 그 위로 열립니다.

:::example {id="guide/workspace/script" label="스크립트로 작업 영역 제어" preview=sandbox log="sf-workspace-view sf-workspace-panel" log_open=true}
:::
