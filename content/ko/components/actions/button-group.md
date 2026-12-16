---
title: "버튼 그룹"
description: "서로 관련된 버튼을 하나의 테두리로 묶습니다."
profile: reference
---

# 버튼 그룹

:badge[sf-button-group]{variant=outline scheme=on-surface size=1/2} :badge[1.7.2]{variant=outline scheme=on-surface size=1/2}

그룹은 관련된 버튼을 하나의 간결한 요소로 묶습니다. 버튼이 맞닿는 부분은 테두리 하나로 표시하고 바깥쪽 모서리는 버튼의 곡률을 유지합니다. 같은 대상에 적용하는 관련 동작에 사용하세요. 여러 값 중 하나를 선택할 때는 [세그먼트 선택기 Smart 컴포넌트](/ko/smart/actions/segmented/)를 사용하세요. 버튼형 또는 선택 표시가 있는 트랙형을 지원합니다.

## 예제

:::example {id="components/button-group/overview" label="버튼 그룹"}
:::

## 마크업

위 예제는 컨테이너 `<div class="sf-button-group">`와 그 바로 아래에 있는 `sf-button` 클래스의 [버튼](/ko/components/actions/buttons/)으로 기본 마크업을 구성하는 방법을 보여 줍니다.

- 버튼은 컨테이너의 직계 자식이어야 그룹에 포함됩니다. 아이콘 버튼 `sf-icon-button`도 레이블이 있는 버튼과 같은 방식으로 연결됩니다.
- 컨테이너에 `aria-label` 또는 `aria-labelledby`로 접근 가능한 이름을 지정하세요. 역할이 지정되지 않은 경우 컴포넌트 스크립트가 `group` 역할을 추가합니다.
- 스크립트는 버튼 순서에 따라 세그먼트 클래스 `segment-start`, `segment-middle`, `segment-end`을 지정하고 버튼이 추가되거나 삭제되면 갱신합니다. 이 클래스를 직접 작성할 필요는 없습니다.
- 그룹의 모든 버튼에는 같은 크기와 색상 체계를 사용합니다. 버튼 종류와 관계없이 그룹 전체에 가는 회색 테두리가 하나 생기고 버튼 사이에는 구분선 하나가 표시됩니다. 버튼 종류에 따라 배경만 바뀌므로 투명 버튼도 그룹 안에서는 테두리가 있는 것처럼 보입니다.
- 메뉴가 달린 버튼에는 [분할 버튼](/ko/components/actions/buttons/#메뉴가-있는-버튼)을 사용하세요.

## 변형

### 방향

기본적으로 버튼은 가로로 배치됩니다. 컨테이너에 `data-orientation="vertical"` 속성을 지정하면 버튼이 세로로 쌓여 그룹의 전체 너비를 채우고 하나의 테두리를 공유합니다. 좁은 사이드바에는 세로 그룹이 적합합니다. 스크립트는 `aria-orientation="vertical"`도 인식하며 그 값을 `data-orientation`에 옮깁니다.

:::example {id="components/button-group/orientation" label="방향"}
:::

### 아이콘 버튼

아이콘 버튼을 묶어 서식 도구 모음을 만들 수 있습니다. 버튼 사이는 선 하나로 구분되며 안쪽 모서리는 직각이고 바깥쪽 모서리는 버튼의 곡률을 유지합니다. 같은 크기라면 아이콘 버튼과 레이블이 있는 버튼을 한 그룹에 함께 넣을 수 있습니다.

:::example {id="components/button-group/icon-buttons" label="그룹 안의 아이콘 버튼"}
:::

### 너비가 부족할 때

그룹이 컨테이너보다 넓으면 자동으로 전체 너비의 세로 그룹으로 바뀝니다. 바깥쪽 테두리와 버튼 사이의 구분선은 하나씩 유지됩니다. 공간이 다시 확보되면 가로 배열로 돌아갑니다. 가로 스크롤은 생기지 않습니다. `data-orientation` 속성을 지정한 그룹의 방향은 스크립트가 변경하지 않습니다.

그룹을 한 줄로 유지하려면 `overflow="more"`을 지정하세요. 공간이 부족하면 끝에서부터 버튼이 같은 크기와 스타일의 ‘더 보기’(⋯) 메뉴로 이동합니다. 이 메뉴에는 숨겨진 버튼의 아이콘과 이름이 표시되며 항목을 선택하면 원래 버튼이 실행됩니다. 버튼의 `priority` 속성으로 우선순위를 지정합니다. `priority="1"`이 가장 높은 우선순위이며 숫자가 클수록 먼저 숨겨집니다. 속성이 없는 버튼은 가장 먼저 숨겨지고 `priority="pin"`은 항상 표시됩니다. 기본 버튼과 눌린 버튼도 계속 표시됩니다. 숨겨진 버튼에는 스크립트가 `sf-button-group-out` 클래스를 추가합니다.

:::example {id="components/button-group/overflow" label="좁은 컨테이너에서 세로 배열과 ‘더 보기’"}
:::

## 상태

### 눌린 버튼

`aria-pressed="true"` 또는 `active` 클래스가 있는 버튼은 인접한 버튼보다 위에 배치되어 그룹의 공통 테두리 위에 자신의 테두리를 그립니다. `aria-pressed`은 다른 버튼과 독립적으로 값을 켜고 끄는 토글 버튼에만 사용하세요. 예외는 `data-theme`가 지정된 `sf-theme-button` 버튼으로 만든 테마 선택 그룹입니다. 프레임워크가 `aria-pressed`을 설정하여 선택한 모드의 버튼을 눌린 상태로 표시합니다([테마](/ko/components/tools/theme/) 참조).

:::example {id="components/button-group/state-pressed" label="토글 버튼 그룹"}
:::

### 포커스

Tab 키로 이동하면 현재 버튼 안쪽에 포커스 링이 그려집니다. 공통 테두리 위에 그려지므로 인접 세그먼트에 가려지지 않습니다. 마우스로 클릭할 때는 링이 표시되지 않습니다. 예제에서 사용하는 `focus-visible` 클래스는 CSS에서 `:focus-visible`와 동일하게 처리됩니다.

:::example {id="components/button-group/state-focus" label="그룹 안에서 포커스를 받은 버튼"}
:::

## 접근성

- `group` 역할과 접근 가능한 이름이 있는 컨테이너는 버튼 간의 관계를 보조 기술에 전달합니다.
- 각 버튼은 Tab 키로 개별 접근할 수 있으며 기본 동작을 유지합니다. 그룹은 키 입력을 가로채지 않습니다.
- 여러 값 중 하나를 선택할 때 라디오 버튼의 의미 체계를 직접 구현할 필요는 없습니다. Smart Button Group이 `radiogroup`을 생성하고 Tab 정지점 하나를 관리합니다. `toolbar` 역할은 방향키 탐색을 완전히 지원하는 실제 도구 모음에만 사용하세요.
- 스크립트는 `aria-orientation`을 지원하는 역할(`toolbar`, `radiogroup`, `tablist`, `menu`, `listbox`, `tree`)에만 해당 속성을 유지합니다. `group` 역할에서는 제거합니다.
- 오른쪽에서 왼쪽으로 쓰는 환경에서는 바깥쪽 모서리와 세그먼트 경계가 좌우 반전됩니다.

## JavaScript

페이지가 로드되면 컴포넌트 스크립트가 `.sf-button-group` 그룹을 찾아 역할, 방향, 세그먼트 클래스를 설정하고 버튼의 추가와 삭제를 감시합니다. 나중에 삽입한 마크업에는 다음 두 함수를 사용할 수 있습니다.

- `SF.ButtonGroup.init(target)`은 `target`(기본값 `document`) 내부의 모든 그룹을 초기화합니다. `target` 자체가 그룹이면 그 그룹도 초기화합니다.
- `SF.ButtonGroup.sync(group)`은 그룹 하나의 역할, 방향 및 세그먼트를 한 번 다시 계산합니다.

이 컴포넌트는 이벤트를 발생시키지 않습니다. `SF.ButtonGroup` 객체는 컴포넌트 스크립트와 함께 제공되며, Loader는 `.sf-button-group`를 발견하면 해당 스크립트를 로드합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`을 사용할 수 있습니다. `SF.Loader.ready('ButtonGroup', callback)`은 컴포넌트가 등록되면 함수를 호출합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ButtonGroup', () => {
  SF.ButtonGroup.init(document.querySelector('#toolbar-area'));
}));
```

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-button-group` |
| 구성 요소 | `sf-button-group-message`, `sf-button-group-message--size-1/2`, `sf-button-group-message--size-1/3`, `sf-button-group-message--size-2`, `sf-button-group-out` |
| 수정자 | `sf-button-group--invalid` |

같은 스타일시트에는 [세그먼트 선택기](/ko/smart/actions/segmented/#개발자에게) 트랙용 클래스도 있습니다. `sf-segmented`에서 사용하는 클래스로, 버튼 그룹의 설정이 아닙니다. 해당 클래스는 `sf-button-group--backdrop-color`, `sf-button-group--backdrop-media`, `sf-button-group--folded`, `sf-button-group--full-width`, `sf-button-group--on-surface`, `sf-button-group--plate-raised`, `sf-button-group--primary`, `sf-button-group--radius-default`, `sf-button-group--radius-rounded`, `sf-button-group--radius-square`, `sf-button-group--secondary`, `sf-button-group--segmented`, `sf-button-group--size-1/2`, `sf-button-group--size-1/3`, `sf-button-group--size-2`, `sf-button-group--size-3`, `sf-button-group-count`, `sf-button-group-icon-only`, `sf-button-group-label--hidden`, `sf-button-group-narrow`, `sf-button-group-plate`, `sf-button-group-segment`입니다. 버튼 그룹에는 이 클래스가 필요하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-button-group`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-button-group-background-color` | 기본 상태에서 세그먼트 트랙의 배경색입니다. | `var(--sf-surface-container)`. 스타일에 따라 다릅니다. |
| `--sf-button-group-padding` | 트랙 네 방향의 안쪽 여백이며 세그먼트 사이의 간격이기도 합니다. 선택 표시와 트랙 모서리의 곡선은 같은 중심을 유지합니다. | `var(--sf-a4)`. 스타일과 크기에 따라 다릅니다. |
| `--sf-button-group-radius` | 트랙의 모서리 반경입니다. 기본값은 주변 버튼과 동일한 시스템 반경입니다. 세그먼트와 선택 표시의 모서리가 트랙의 모서리와 중심을 공유하도록 트랙 반경에서 안쪽 여백을 뺍니다. 반경의 최솟값은 `a2`입니다. `radius` 속성을 지정하면 그 값이 우선합니다. | `var(--sf-button-radius, var(--sf-radius--ui))`. 스타일과 크기에 따라 다릅니다. |
| `--sf-button-group-color` | 선택되지 않은 세그먼트의 기본 레이블 및 아이콘 색상입니다. 호버, 누름 및 비활성 상태는 각각의 색상을 유지합니다. | `var(--sf-on-surface-container-variant)`. 스타일에 따라 다릅니다. |
| `--sf-button-group-plate-background-color` | 선택한 세그먼트 아래에 표시하는 배경색입니다. 비활성 상태는 자체 배경색을 유지합니다. | `var(--sf-place--plate, light-dark(var(--sf-surface-raised), var(--sf-surface-container-active)))`. 스타일과 색상 체계에 따라 다릅니다. |
| `--sf-button-group-plate-color` | 선택한 세그먼트의 레이블, 아이콘 및 숫자 색상입니다. | `var(--sf-place--on-plate, var(--sf-on-surface))`. 스타일과 색상 체계에 따라 다릅니다. |
| `--sf-button-group-count-color` | 선택되지 않은 세그먼트의 숫자 색상입니다. 선택된 세그먼트에는 선택 표시의 콘텐츠 색상이 적용됩니다. | `currentColor`. 스타일에 따라 다릅니다. |

```css
.sf-button-group {
  --sf-button-group-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-button-group`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-button-group--count-gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button-group.sf-button-group--segmented`의 값은 `var(--sf-ui-1--text-space-x)`입니다. | `margin-inline-start` |
| `--sf-button-group--padding` | 기본값 없음. 수정자가 설정합니다. 설정 예: `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-padding, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-ui-1--space-y-tightness-low)))` | `--sf-button-group--plate-inner-radius`, `gap`, `padding`, `--sf-button-group--segment-padding-block`, `--sf-button-group--segment-padding-inline-start`, `--sf-button-group--segment-padding-inline-end` |
| `--sf-button-group--plate-fill` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button-group--segmented.sf-button-group--primary`의 값은 `var(--sf-button-group-plate-background-color, var(--sf-primary))`입니다. | `--sf-button--background-color`, `background-color` |
| `--sf-button-group--plate-inner-radius` | 기본값 없음. 수정자가 설정합니다. 설정 예: `.sf-button-group.sf-button-group--segmented`: `max(var(--sf-a2), calc(var(--sf-button-group--plate-radius) - var(--sf-button-group--padding)))` | `border-radius` |
| `--sf-button-group--plate-radius` | 기본값 없음. 수정자가 설정합니다. 설정 예: `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-radius, var(--sf-button-radius, var(--sf-radius--ui)))` | `--sf-button-group--radius`, `--sf-button-group--plate-inner-radius` |
| `--sf-button-group--plate-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button-group--segmented.sf-button-group--primary`의 값은 `none`입니다. | `--sf-button--box-shadow`, `box-shadow` |
| `--sf-button-group--plate-variant` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button-group--segmented.sf-button-group--plate-raised`의 값은 `var(--sf-on-surface-raised-variant)`입니다. | `--sf-on-surface-variant` |
| `--sf-button-group--radius` | 기본값 없음. 수정자가 설정합니다. 설정 예: `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group--plate-radius)` | `border-radius` |
| `--sf-button-group--segment-padding-block` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button-group--segmented > .sf-button-group-segment`의 값은 `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-top) - var(--sf-button-group--padding)))`입니다. | `padding-top`, `padding-bottom`, `padding-block`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-button-group--segment-padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button-group--segmented > .sf-button-group-segment`의 값은 `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-end) - var(--sf-button-group--padding)))`입니다. | `padding-inline-end` |
| `--sf-button-group--segment-padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button-group--segmented > .sf-button-group-segment`의 값은 `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-start) - var(--sf-button-group--padding)))`입니다. | `padding-inline-start` |
| `--sf-button-group--text-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button-group.sf-button-group--segmented`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-button-group--text-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-button-group.sf-button-group--segmented`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |

## 관련 문서

- [버튼](/ko/components/actions/buttons/)
- [세그먼트 선택기 Smart 컴포넌트](/ko/smart/actions/segmented/)
