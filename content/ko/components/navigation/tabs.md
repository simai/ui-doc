---
title: "탭"
description: "다른 페이지로 이동하지 않고 관련 콘텐츠를 전환합니다."
profile: reference
---

# 탭

:badge[sf-tabs]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

탭은 한 페이지에서 서로 관련된 섹션 중 하나를 표시합니다. 같은 대상의 섹션에 짧은 이름을 붙이세요. 정해진 순서로 진행하는 작업에는 [단계 표시](/ko/components/navigation/step/)를 사용합니다.

## 예제

:::example {id="components/tabs/overview" label="밑줄 탭"}
:::

## 마크업

위 예제처럼 `sf-tabs` → `sf-tabs-top-container` → 항목을 담은 `sf-tabs-top` 목록을 구성하고, 그 옆에 `sf-tabs-main-tab` 패널을 담은 `sf-tabs-main-container`를 둡니다.

- 루트 `sf-tabs`에 `flex flex-col` 유틸리티를 지정합니다. 루트의 변경자로 모양과 크기를 정합니다.
- `sf-tabs-top-container`(`flex` 유틸리티)가 탭 아래에 선을 그립니다.
- `flex` 유틸리티와 `aria-label`를 가진 `sf-tabs-top`가 목록이며, 탭은 바로 아래 자식입니다.
- 탭은 `sf-button` 버튼(또는 `sf-icon-button`)입니다. 버튼 모양, 색상 체계, 크기를 지정하며 보통 `sf-button--default sf-button--primary sf-button--size-1`를 사용합니다. 레이블은 `sf-button-text-container`에 넣습니다. 탭 모양이 버튼 색상을 정하고 아이콘과 텍스트를 배치하므로 버튼에 `flex items-cross-center` 유틸리티가 필요하지 않습니다.
- `sf-tabs-main-container` 안의 `sf-tabs-main-tab` 패널은 순서대로 탭과 연결됩니다. 탭과 패널 수를 맞추세요.
- 탭 행은 줄바꿈하거나 스크롤하지 않습니다. 공간이 부족한 항목은 행 끝의 ‘더 보기(n)’ 버튼에 모으고 선택한 탭은 항상 표시합니다. 항목 순서는 유지됩니다.

## 변형

### 보기

`sf-tabs--underline`, `sf-tabs--pills` • [참조](#클래스)

기본 밑줄형은 변경자를 생략하거나 `sf-tabs--underline`로 명시합니다. 텍스트 탭이 간격 없이 붙고 선택한 레이블의 글자 너비만큼 밑줄을 표시합니다. 페이지나 카드의 섹션에 적합합니다. `sf-tabs--pills`는 탭 사이가 4px인 채우기형입니다. 선택한 탭은 은은한 기본색(`--sf-primary-container`)으로 채우고 나머지는 테두리와 배경 없이 보이다가 마우스를 올리면 강조됩니다. 필터나 기간 전환에 적합합니다.

선택한 레이블이 굵어져도 탭 너비와 주변 항목 위치는 그대로입니다.

:::example {id="components/tabs/appearance" label="밑줄형과 채우기형"}
:::

### 크기

`sf-tabs--size-1-2`, `sf-tabs--size-1`, `sf-tabs--size-2` • [참조](#클래스)

루트의 크기 변경자는 버튼의 크기 단계에 따라 글자, 여백, 아이콘 간격을 정합니다. 탭 버튼에도 같은 단계(`sf-button--size-1/2`, `sf-button--size-1`, `sf-button--size-2`)를 지정하세요. 크기 1 탭은 같은 단계 버튼과 같은 40px 높이입니다.

:::example {id="components/tabs/sizes" label="세 가지 크기"}
:::

### 배치

`sf-tabs--vertical` • [참조](#클래스)

기본은 패널 위 가로 배치입니다. 섹션 수가 많은 설정 화면에서는 `sf-tabs--vertical`로 패널 옆에 세로로 배치할 수 있습니다. 루트에 `flex flex-row`, 목록에 `flex flex-col` 유틸리티를 지정하면 위·아래 방향키로 탐색합니다.

:::example {id="components/tabs/orientation" label="배치"}
:::

### 아이콘만 표시

좁은 도구 모음에서는 탭을 아이콘 버튼 `sf-icon-button`로 구성할 수 있습니다. 각 버튼에 `aria-label`를 지정하고 아이콘은 `aria-hidden="true"`로 숨기세요.

:::example {id="components/tabs/icons" label="아이콘 탭"}
:::

## 상태

### 선택됨

선택한 탭과 패널에는 `selected`를, 나머지 패널에는 `hidden`를 적용합니다. 초기 탭은 루트의 `data-active-index`에 0부터 시작하는 번호로 지정하거나 탭에 `selected` 클래스를 지정합니다. 둘 다 없으면 첫 탭을 엽니다. 스크립트가 `data-active-index`를 현재 탭과 동기화하며 속성값을 바꾸면 탭도 전환됩니다.

:::example {id="components/tabs/state-selected" label="두 번째 탭을 연 상태"}
:::

### 비활성

버튼에 `disabled` 속성, `disabled` 클래스 또는 `aria-disabled="true"`를 지정하면 선택할 수 없습니다. 클릭과 방향키 모두 해당 탭을 건너뜁니다.

:::example {id="components/tabs/disabled" label="비활성 탭"}
:::

### 포커스

포커스된 탭에는 `:focus-visible`에 따른 버튼 포커스 링이 나타납니다. 예제는 CSS가 의사 클래스와 같이 처리하는 `focus-visible` 클래스로 포커스를 표시합니다.

:::example {id="components/tabs/state-focus" label="포커스된 탭"}
:::

## 적용

### 이전 이름

이전 이름은 2027-01-01까지 지원되며 `SF.deprecations`에 기록됩니다.

| 이전 방식 | 권장 방식 |
|:---|:---|
| 변경자 없는 `sf-tabs` — 채운 버튼 | 해당 모양은 폐지되었습니다. 변경자가 없으면 밑줄형입니다. |
| `sf-tabs--full` | 밑줄형. 탭이 행을 균등 분할하되 각 탭은 자기 레이블보다 좁아지지 않습니다. |
| `nav > ul > li` 및 `sf-tab-inactive` / `sf-tab-active` 부분을 가진 `sf-tab` | `sf-tabs-top` 안에 버튼을 둔 `sf-tabs` |
| `sf-tab` 루트의 `data-active` | 루트의 `data-active-index` 또는 탭의 `selected` 클래스 |
| `SF.Tab` | `SF.Tabs.init()`와 `SF.Tabs.activate()` |
| `sf:tab-change` 이벤트 | 클래스 기반 탭에서는 이벤트를 보내지 않습니다. `data-active-index`를 관찰하거나 `sf-tabs-change` 이벤트를 제공하는 `<sf-tabs>`를 사용하세요. |

이전 단일 탭 문서 주소도 이 페이지로 연결됩니다.

## 접근성

스크립트가 역할과 관계를 설정합니다.

- `sf-tabs-top`에는 `role="tablist"`와 `aria-orientation`(`sf-tabs--vertical`일 때 `vertical`)를 지정합니다. 목록에 `aria-label`가 없으면 루트에서 가져옵니다.
- 각 탭에는 `role="tab"`, `aria-selected`, `aria-controls`와 레이블에서 가져온 이름을 지정합니다. 패널에는 `role="tabpanel"`, `aria-labelledby`, `tabindex="0"`를 지정합니다.
- 탭 순서에는 선택한 항목만 남습니다.

좌우 방향키(세로형은 위·아래)로 인접한 활성 탭을 선택하면 바로 열립니다. 오른쪽에서 왼쪽으로 쓰면 좌우 방향이 반대입니다. Home과 End는 처음과 끝으로 이동하고 Enter와 스페이스바는 버튼을 누릅니다. 각 탭 그룹에 `aria-label`로 고유한 이름을 지정하세요.

## JavaScript

스크립트가 나중에 추가된 요소까지 모든 `.sf-tabs`에 연결합니다. 탭과 패널을 관찰하므로 다시 초기화하지 않고 쌍을 추가할 수 있습니다. 스마트 컴포넌트 `<sf-tabs>`가 생성한 루트는 건너뜁니다. 클래스 기반 스크립트는 전환 이벤트를 보내지 않으며 스마트 컴포넌트는 `sf-tabs-change`를 제공합니다.

:::example {id="components/tabs/dynamic" label="탭 추가"}
:::

`SF.Tabs.activate(root, index)`로 번호에 해당하는 탭을 엽니다. `SF.Tabs.init(target)`는 `target` 안의 루트를 초기화하고 변경한 마크업을 다시 계산합니다. 컴포넌트는 `Tabs` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생할 때 `SF.Loader`가 제공되고 `SF.Loader.ready('Tabs', callback)`는 스크립트를 로드한 뒤 `callback`를 호출합니다.

:::example {id="components/tabs/activate" label="코드에서 탭 열기" preview=sandbox}
:::

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-tabs` |
| 구성 요소 | `sf-tabs-count`, `sf-tabs-errors`, `sf-tabs-icon-only`, `sf-tabs-main-container`, `sf-tabs-more`, `sf-tabs-more-errors`, `sf-tabs-name`, `sf-tabs-overflowed`, `sf-tabs-said`, `sf-tabs-settings`, `sf-tabs-settings-handle`, `sf-tabs-settings-label`, `sf-tabs-settings-list`, `sf-tabs-settings-pin`, `sf-tabs-settings-row`, `sf-tabs-squeezed`, `sf-tabs-top`, `sf-tabs-top-container`, `sf-tabs-top-container--tools` |
| 수정자 | `sf-tabs--edge-fade`, `sf-tabs--overflow-more`, `sf-tabs--overflow-wrap`, `sf-tabs--pills`, `sf-tabs--sticky`, `sf-tabs--underline`, `sf-tabs--vertical` |
| 크기 | `sf-tabs--size-1`, `sf-tabs--size-1-2`, `sf-tabs--size-2` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-tabs`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-tabs-color` | `underline` 및 `full` 모양의 기본 레이블·아이콘 색상입니다. 선택한 탭은 별도 색상을 사용합니다. | `var(--sf-on-surface-variant)`. 스타일에 따라 다릅니다. |
| `--sf-tabs-indicator-color` | `underline` 모양에서 선택한 탭 밑줄의 색상입니다. | `var(--sf-primary)`. 스타일에 따라 다릅니다. |
| `--sf-tabs-indicator-width` | 밑줄형의 선택한 레이블 아래 선 두께입니다. 탭 높이는 바뀌지 않습니다. | `calc(var(--sf-px) * 2)`. 스타일과 크기에 따라 다릅니다. |
| `--sf-tabs-border-color` | 탭 행 아래 구분선의 색상입니다. `pills`, `full` 및 세로 탭에는 구분선이 없습니다. | `var(--sf-outline-variant)`. 스타일에 따라 다릅니다. |
| `--sf-tabs-border-width` | 탭 행 아래 구분선의 두께입니다. `underline` 행은 그 위에 놓입니다. | `var(--sf-px)`. 스타일에 따라 다릅니다. |
| `--sf-tabs-gap` | 탭 사이 간격입니다. 밑줄형은 서로 붙고 채우기형은 --sf-space-1, 세로형의 행 간격은 --sf-space-1/4입니다. | `var(--sf-space-0)`. 스타일과 크기에 따라 다릅니다. |
| `--sf-tabs-padding-inline` | 밑줄형과 vertical 탭의 가로 여백입니다. 레이블 자체에는 여백이 없어 밑줄은 글자만큼 넓습니다. 밑줄형은 같은 크기 버튼의 여백(--sf-ui-N--space-x, N은 크기)을 사용합니다. 균등 분할(fit)이 아니면 첫 탭 시작과 마지막 탭 끝 여백은 없습니다. vertical은 메뉴 열과 같은 --sf-space-1입니다. | `var(--sf-ui-1--space-x)`. 스타일과 크기에 따라 다릅니다. |
| `--sf-tabs-sticky-top` | 고정 탭 행이 창 위에서 멈추는 거리입니다. 위에 고정된 머리글의 높이를 지정하세요. | `var(--sf-0)` |

```css
.sf-tabs {
  --sf-tabs-color: var(--sf-on-surface-variant);
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-tabs`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-tabs--bar-pad` | 기본값 없음. 수정자가 설정합니다. 설정 예: `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs, .sf-tabs:has(> .sf-tabs-top-container.sf-bar)):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `calc(var(--sf-ui-1--space-y-tightness-default) + var(--sf-bar--gap, var(--sf-space-1/3)))` | `--sf-button--padding-top`, `--sf-button--padding-bottom`, `--sf-icon-button--padding-top`, `--sf-icon-button--padding-bottom` |
| `--sf-tabs--fade` | 기본값 없음. 수정자가 설정합니다. 설정 예: `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-space-2)` | `--sf-tabs--fade-start`, `--sf-tabs--fade-end`, `mask-image`, `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--fade-end` | 기본값 없음. 수정자가 설정합니다. 설정 예: `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-right`, `--sf-tabs--fade-left` |
| `--sf-tabs--fade-left` | 기본값 없음. 수정자가 설정합니다. 설정 예: `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-start)` | `mask-image` |
| `--sf-tabs--fade-right` | 기본값 없음. 수정자가 설정합니다. 설정 예: `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-end)` | `mask-image` |
| `--sf-tabs--fade-start` | 기본값 없음. 수정자가 설정합니다. 설정 예: `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--focus-ink` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tabs-top .sf-button`의 값은 `var(--sf-on-surface)`입니다. | `--sf-focus--color` |
| `--sf-tabs--icon-gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tabs.sf-tabs--size-1-2:is(.sf-tabs--underline, .sf-tabs--vertical, :not(.sf-tabs--pills)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`의 값은 `var(--sf-ui-1/2--text-space-x)`입니다. | `-moz-column-gap`, `column-gap` |
| `--sf-tabs--icon-line` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))).sf-tabs--size-1-2 > .sf-tabs-top-container > .sf-tabs-top .sf-icon-button`의 값은 `var(--sf-text-height-1/2)`입니다. | `width`, `inline-size` |
| `--sf-tabs--line-drop` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tabs:is(.sf-tabs--underline, :not(.sf-tabs--pills):not(.sf-tabs--vertical)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`의 값은 `var(--sf-button--padding-bottom)`입니다. | `bottom`, `inset-block-end` |
| `--sf-tabs--narrow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tabs-top-container > .sf-tabs-top`의 값은 `1`입니다. | — |
| `--sf-tabs--padding-inline` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top .sf-button`의 값은 `var(--sf-tabs-padding-inline, var(--sf-ui-1--space-x))`입니다. | `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `flex` |
| `--sf-tabs-top--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tabs.sf-tabs--full > .sf-tabs-top-container > .sf-tabs-top`의 값은 `0`입니다. | `gap` |
| `--sf-tabs-top--margin` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top`의 값은 `0 0 calc(var(--sf-tabs-border-width, var(--sf-tabs--border-width, var(--sf-px))) * -1) 0`입니다. | `margin` |
| `--sf-tabs-top-container--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tabs--pills > .sf-tabs-top-container`의 값은 `transparent`입니다. | `border-color` |
| `--sf-tabs-top-container--border-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tabs--pills > .sf-tabs-top-container`의 값은 `0`입니다. | `border-width` |
| `--sf-tabs-top-container--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 설정 예: `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-bottom` |
| `--sf-tabs-top-container--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 설정 예: `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-end` |
| `--sf-tabs-top-container--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 설정 예: `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-start` |
| `--sf-tabs-top-container--padding-top` | 기본값 없음. 수정자가 설정합니다. 설정 예: `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-top` |

## 관련 문서

- [단계 표시기](/ko/components/navigation/step/)
- [탭](/ko/smart/navigation/tabs/)
