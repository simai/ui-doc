---
title: "툴팁"
description: "포인터를 올리거나 키보드 포커스를 주면 요소의 간단한 설명을 표시합니다."
profile: reference
---

# 툴팁

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.8.3]{variant=outline scheme=on-surface size=1/2}

툴팁은 호버 또는 키보드 포커스 시 짧은 설명을 표시합니다. 터치스크린에서는 길게 눌러야 볼 수 있으므로 동작을 수행하는 데 꼭 필요한 정보를 툴팁에만 넣지 마세요.

## 예제

버튼에 포인터를 올리거나 Tab 키로 이동하세요. 포인터를 툴팁 위로 옮겨도 열린 상태를 유지합니다. Escape를 누르면 포커스가 이동하지 않고 닫힙니다.

:::example {id="components/tooltip/overview" label="버튼 툴팁"}
:::

## 마크업

`sf-tooltip-anchor` 래퍼 안에 트리거와 `sf-tooltip` 표면을 둡니다. 그 안에 `sf-tooltip-content`, `sf-tooltip-text` 및 `sf-tooltip-supporting-text`가 있는 `sf-tooltip-wrap`를 배치한 뒤 꼬리 `sf-tooltip-tail`을 넣습니다.

- 트리거에는 버튼, 링크, 필드처럼 포커스를 받는 기본 HTML 요소를 사용하세요. `<sf-button-icon>` 같은 Smart 컴포넌트 태그에 연결하면 내부 버튼이 아니라 태그 자체에 설명이 적용됩니다. 툴팁에는 클래스 기반 버튼 `sf-icon-button`를 사용하세요. 트리거의 `data-tooltip`에 표면의 `id`를 지정합니다. `data-tooltip`가 비어 있으면 같은 래퍼의 표면을 사용합니다.
- 표면에 스타일, 크기 및 화살표 위치를 지정합니다. `hidden` 속성은 처음 표시하기 전까지 표면을 숨깁니다.
- `sf-tooltip-text`은 기본 텍스트, `sf-tooltip-supporting-text`는 보충 설명입니다. 단축키는 `sf-tooltip-text` 안에 텍스트 뒤에 넣고 각 키에 `<kbd>`가 있는 `<kbd class="sf-kbd--group sf-tooltip-shortcut">`를 사용합니다. 꼬리 `sf-tooltip-tail`은 스크린 리더에서 숨깁니다.
- 아이콘 버튼에는 이름을 반복하는 별도 툴팁이 필요하지 않습니다. [`<sf-button-icon>`](/ko/smart/actions/icon-buttons/) Smart 버튼이 자체 이름을 표시합니다.
- 래퍼와 트리거가 없으면 표면이 자동으로 숨겨지거나 배치되지 않습니다. [범위 슬라이더](/ko/components/forms/range-slider/)처럼 표시 여부를 자체 관리하는 컴포넌트는 이 방식을 사용합니다.

## 변형

### 보기

`sf-tooltip--dark`, `sf-tooltip--light` • [참조](#클래스)

`sf-tooltip--dark`은 어떤 배경에서도 잘 보이는 대비 높은 어두운 표면입니다. `sf-tooltip--light`는 테두리가 없는 밝은 플로팅 표면입니다. 두 스타일 모두 표면과 꼬리에 하나의 그림자가 적용됩니다. 스타일 클래스 없는 `.sf-tooltip`은 어둡게 표시됩니다.

:::example {id="components/tooltip/appearances" label="툴팁 스타일"}
:::

툴팁은 12/16 크기 텍스트와 4×8px 안쪽 여백을 사용합니다. 짧은 설명을 위한 요소이므로 트리거가 커져도 크기는 그대로입니다. 이전 `sf-tooltip--size-*` 클래스는 모양을 바꾸지 않으므로 기존 마크업에 남겨도 됩니다.

### 화살표 위치

`sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-none` • [참조](#클래스)

기본 툴팁에는 화살표가 없습니다. 트리거 아래 4px에 표시되며 창 아래쪽에서는 위로 뒤집힙니다. 화살표를 넣으면 화살표 끝과 트리거 사이에 4px가 남습니다. 아래 화살표(`sf-tooltip--arrow-bottom-*`)는 트리거 위에, 위 화살표(`sf-tooltip--arrow-top-*`)는 아래에, `sf-tooltip--arrow-inline-end`은 시작 쪽에, `sf-tooltip--arrow-inline-start`는 끝 쪽에 툴팁을 배치합니다. `center`, `inline-start`, `inline-end` 접미사는 글쓰기 방향에 따라 가운데, 시작, 끝으로 정렬합니다. `sf-tooltip--arrow-none`은 화살표를 없앱니다. 공간이 부족하면 반대편에 표시하고 화살표도 뒤집습니다. `left`, `right`, `top-left`, `top-right`, `bottom-left`, `bottom-right`는 물리적 방향을 지정해 글쓰기 방향에 따라 반전되지 않습니다.

:::example {id="components/tooltip/arrows" label="툴팁 위치"}
:::

### 긴 텍스트

짧은 툴팁은 텍스트 너비에 맞추고 긴 툴팁은 `--sf-tooltip--max-inline-size` 너비로 제한합니다. 전체가 최대 두 줄이며 기본 텍스트나 설명만 있으면 두 줄, 둘 다 있으면 각각 한 줄까지 표시합니다. 더 긴 내용은 페이지당 한 번 콘솔에 안내됩니다. 긴 설명은 요소 옆의 물음표 도움말([`sf-help-mark`](/ko/smart/feedback/help-mark/))을 사용하세요.

:::example {id="components/tooltip/wrapping" label="긴 텍스트가 있는 툴팁"}
:::

## 접근성

- 스크립트는 표면에 `role="tooltip"`을 지정하고 기존 설명을 유지한 채 트리거의 `aria-describedby`에 표면의 `id`를 추가합니다. 툴팁은 트리거의 이름을 보충합니다. 아이콘 버튼 자체에는 `aria-label`로 이름을 지정하세요. 툴팁이 이름만 반복하면 `aria-describedby`에 추가하지 않아 스크린 리더가 두 번 읽지 않습니다.
- 포인터를 올리면 0.5초 후, 키보드로 포커스하면 즉시 열립니다. 첫 툴팁이 열린 뒤 인접 툴팁은 지연 없이 열립니다. 포인터가 툴팁 위에 머무는 동안 닫히지 않으며 Escape를 누르면 트리거의 포커스를 유지하며 닫힙니다.
- 터치스크린에서는 0.5초간 길게 누르면 표시되고 손가락을 뗀 후에도 1.5초간 유지됩니다. 길게 누르면 버튼 동작은 실행되지 않으며 짧게 누르면 일반 클릭으로 처리합니다.
- 툴팁 안에 링크, 버튼 또는 필드를 넣지 마세요. 대화형 콘텐츠에는 대화상자나 팝오버를 사용하세요.
- 툴팁은 사용자가 제어하는 팝업 창이 아니므로 트리거에 `aria-expanded`이나 `aria-haspopup`를 지정하지 마세요.

## JavaScript

스크립트는 페이지 로드 시 및 이후 추가된 마크업에서 `[data-tooltip]` 트리거를 찾아 자동 초기화합니다. Framework의 공통 위치 지정 모듈이 스크롤과 창 크기 변경 시 툴팁을 트리거와 함께 이동합니다. 별도 이벤트는 발생시키지 않습니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-tooltip` |
| 구성 요소 | `sf-tooltip-anchor`, `sf-tooltip-content`, `sf-tooltip-shortcut`, `sf-tooltip-supporting-text`, `sf-tooltip-tail`, `sf-tooltip-text`, `sf-tooltip-wrap` |
| 수정자 | `sf-tooltip--arrow-bottom-center`, `sf-tooltip--arrow-bottom-inline-end`, `sf-tooltip--arrow-bottom-inline-start`, `sf-tooltip--arrow-bottom-left`, `sf-tooltip--arrow-bottom-right`, `sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-left`, `sf-tooltip--arrow-none`, `sf-tooltip--arrow-right`, `sf-tooltip--arrow-top-center`, `sf-tooltip--arrow-top-inline-end`, `sf-tooltip--arrow-top-inline-start`, `sf-tooltip--arrow-top-left`, `sf-tooltip--arrow-top-right`, `sf-tooltip--dark`, `sf-tooltip--light` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-tooltip`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-tooltip-background-color` | 꼬리를 포함한 툴팁 배경색 | `var(--sf-surface-inverse)`. 스타일에 따라 다릅니다. |
| `--sf-tooltip-color` | 기본 텍스트와 설명 텍스트 색상 | `var(--sf-on-surface-inverse)`. 스타일에 따라 다릅니다. |
| `--sf-tooltip-border-color` | 모든 스타일에 적용되는 테두리 색상입니다. 어두운 스타일에서는 두께를 지정해야 테두리가 보입니다. | `var(--sf-outline-variant)`. 스타일에 따라 다릅니다. |
| `--sf-tooltip-border-width` | 네 변의 테두리 두께입니다. 밝은 스타일은 가는 선을 사용하고 어두운 스타일은 직접 지정하기 전까지 테두리가 없습니다. | `0`. 스타일에 따라 다릅니다. |
| `--sf-tooltip-radius` | 모서리 반경 | `var(--sf-radius--ui)` |
| `--sf-tooltip-padding-inline` | 텍스트의 인라인 시작 및 끝 여백 | `var(--sf-a8)`. 크기에 따라 다릅니다. |
| `--sf-tooltip-padding-block` | 텍스트 위아래 여백 | `var(--sf-a4)`. 크기에 따라 다릅니다. |
| `--sf-tooltip-gap` | 기본 텍스트와 설명 텍스트 사이 간격 | `var(--sf-space-1/4)` |

```css
.sf-tooltip {
  --sf-tooltip-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-tooltip`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-tooltip--tail-gap` | `calc(var(--sf-tooltip-tail-half) * 1.4142 + var(--sf-space-1/4))` | `bottom`, `inset-block-end`, `top`, `inset-block-start`, `inset-inline-end`, `inset-inline-start` |
| `--sf-tooltip-content--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip--dark .sf-tooltip-content`의 값은 `var(--sf-tooltip-background-color, var(--sf-surface-inverse))`입니다. | `background-color` |
| `--sf-tooltip-content--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip .sf-tooltip-content`의 값은 `var(--sf-tooltip-radius, var(--sf-radius--ui))`입니다. | `border-end-end-radius` |
| `--sf-tooltip-content--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip .sf-tooltip-content`의 값은 `var(--sf-tooltip-radius, var(--sf-radius--ui))`입니다. | `border-end-start-radius` |
| `--sf-tooltip-content--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip .sf-tooltip-content`의 값은 `var(--sf-tooltip-radius, var(--sf-radius--ui))`입니다. | `border-start-end-radius` |
| `--sf-tooltip-content--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip .sf-tooltip-content`의 값은 `var(--sf-tooltip-radius, var(--sf-radius--ui))`입니다. | `border-start-start-radius` |
| `--sf-tooltip-supporting-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip.sf-tooltip--dark .sf-tooltip-supporting-text`의 값은 `var(--sf-tooltip-color, var(--sf-on-surface-inverse))`입니다. | `color` |
| `--sf-tooltip-supporting-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip .sf-tooltip-supporting-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-tooltip-supporting-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip .sf-tooltip-supporting-text`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-tooltip-supporting-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip .sf-tooltip-supporting-text`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-tooltip-supporting-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip .sf-tooltip-supporting-text`의 값은 `var(--sf-text-height-1/3)`입니다. | `line-height` |
| `--sf-tooltip-tail--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip.sf-tooltip--dark .sf-tooltip-tail`의 값은 `var(--sf-tooltip-background-color, var(--sf-surface-inverse))`입니다. | `background-color` |
| `--sf-tooltip-tail-corner-offset` | `var(--sf-b6)` | `inset-inline-start`, `inset-inline-end` |
| `--sf-tooltip-tail-half` | `calc(var(--sf-tooltip-tail-size) / 2)` | `--sf-tooltip--tail-gap`, `inset-inline-start`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-tooltip-tail-size` | `var(--sf-b2)` | `--sf-tooltip-tail-half`, `width`, `height` |
| `--sf-tooltip-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip--dark .sf-tooltip-text`의 값은 `var(--sf-tooltip-color, var(--sf-on-surface-inverse))`입니다. | `color` |
| `--sf-tooltip-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip .sf-tooltip-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-tooltip-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip .sf-tooltip-text`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-tooltip-wrap--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip .sf-tooltip-wrap`의 값은 `transparent`입니다. | `background-color` |
| `--sf-tooltip-wrap--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tooltip .sf-tooltip-wrap`의 값은 `var(--sf-tooltip-gap, var(--sf-space-1/4))`입니다. | `gap` |

## 관련 문서

- [툴팁 Smart 컴포넌트](/ko/smart/feedback/tooltip/)
