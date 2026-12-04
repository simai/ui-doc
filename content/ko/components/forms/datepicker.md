---
title: "날짜 선택기"
description: "날짜, 선택한 날, 기간, 월, 연도를 표시하는 달력 클래스입니다."
profile: reference
---

# 날짜 선택기

:badge[sf-datepicker]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

달력은 한 달의 날짜, 선택한 날짜 또는 기간을 표시합니다. CSS 클래스는 모양을 제공하고 같은 마크업을 구성하는 [스마트 달력 컴포넌트](/ko/smart/forms/datepicker/)가 월 이동, 날짜 선택, 키보드 조작을 처리합니다. 자체 코드나 서버에서 달력을 구성할 때 이 클래스를 사용할 수 있습니다.

## 예제

:::example {id="components/datepicker/overview" label="선택한 날짜가 있는 달력"}
:::

## 마크업

위 예제처럼 `sf-datepicker` 안에 머리글 `sf-datepicker-top`, `sf-datepicker-weekday`를 가진 요일 행 `sf-datepicker-row`, 날짜 행 `sf-datepicker-row`을 가진 `sf-datepicker-main`를 배치합니다.

- `sf-datepicker`는 그림자, 둥근 모서리, 일곱 날짜에 맞는 너비를 가진 달력 표면입니다. `role="group"`와 월을 알리는 `aria-label`를 지정하세요.
- `sf-datepicker-top`에 `grid items-cross-center` 유틸리티를 사용해 머리글을 이전 버튼, 월 이름 `sf-datepicker-period`, 다음 버튼의 세 열로 나눕니다. 스마트 달력처럼 화살표 버튼에 `sf-icon-button--size-1/2`를 사용하면 머리글 높이가 날짜 행과 같습니다.
- 요일은 `grid grid-col-7` 행 안에 `sf-datepicker-weekday`로 넣습니다. 날짜 버튼이 전체 날짜를 알려 주므로 요일 행은 보조 기술에서 숨기세요.
- 각 날짜는 `<button type="button" class="sf-datepicker-day">`로 표시합니다. `sf-datepicker-day-date`에는 일자를, `aria-label`에는 전체 날짜를 지정합니다.
- 월이나 연도를 고를 때는 날짜 위에 `sf-datepicker-text` 버튼을 담은 `sf-datepicker-context`를 놓습니다.

## 변형

### 날짜 표시 방식

`sf-datepicker-day-off`는 주말 숫자를 다른 색으로 표시하며 주말도 선택할 수 있습니다. `sf-datepicker-another-month`는 첫 주와 마지막 주에 보이는 이전·다음 달 날짜를 흐리게 합니다. `sf-datepicker-day-info`는 숫자 아래에 남은 좌석, 행사 수, 가격 등 짧은 정보를 표시합니다. `sf-datepicker-day-special`는 공휴일이나 행사가 있는 날에 점을 표시합니다.

:::example {id="components/datepicker/day-kinds" label="날짜 표시 방식"}
:::

### 월 및 연도 칸

날짜를 표시하지 않고 월이나 연도를 고르는 칸은 `sf-datepicker-text`입니다. 날짜와 같은 상태 `active`, `disabled` 및 기간 상태 `sf-datepicker-text-start`, `sf-datepicker-text-selected`, `sf-datepicker-text-end`를 사용합니다. 기간 표시가 끊어지지 않도록 간격 없는 그리드(`gap-*` 클래스 없는 `grid grid-col-3`)에 배치하세요. 중간 칸을 포함해 기간 안의 모든 칸에 `aria-pressed="true"`를 지정합니다.

:::example {id="components/datepicker/text-cells" label="월 및 연도 칸"}
:::

## 상태

날짜 상태는 클래스와 버튼의 기본 `disabled` 속성으로 지정합니다. 마우스 오버와 누름 상태는 자동으로 나타납니다.

### 선택됨

`active`는 주말을 포함해 선택된 날을 기본색으로 채웁니다. `aria-pressed="true"` 또는 `aria-label`에도 선택 상태를 알려 주세요.

:::example {id="components/datepicker/state-active" label="선택한 날짜"}
:::

### 기간

기간의 첫날에는 `sf-datepicker-day-start`, 중간 날짜에는 `sf-datepicker-day-selected`, 마지막 날에는 `sf-datepicker-day-end`를 지정합니다. 첫날과 마지막 날은 기본색으로 채우고 바깥쪽 모서리를 둥글게 처리합니다. 중간 구간은 밝은 색으로 이어집니다.

:::example {id="components/datepicker/state-range" label="기간 시작 14 ~ 9월 18일"}
:::

### 비활성

버튼의 기본 `disabled` 또는 `disabled` 클래스는 숫자와 설명을 흐리게 합니다. 비활성 주말은 일반 주말 색상을 사용하지 않습니다. 기본 `disabled`는 탭 순서에서도 날짜를 제외합니다.

:::example {id="components/datepicker/state-disabled" label="비활성 날짜"}
:::

### 포커스

Tab으로 이동하면 `:focus-visible`에 따라 날짜에 포커스 링이 나타납니다. 예제는 CSS가 `:focus-visible`와 같이 처리하는 `focus-visible` 클래스로 포커스를 표시합니다.

:::example {id="components/datepicker/state-focus" label="포커스된 날짜"}
:::

## 접근성

- 날짜 버튼의 `aria-label`에는 ‘2026년 9월 15일’처럼 전체 날짜를 지정하세요. 일자만 있으면 스크린 리더로 월과 연도를 알 수 없습니다.
- 선택, 기간, 주말, 비활성 상태는 색상 외에 `aria-pressed`, `disabled`, `aria-label`의 텍스트로도 전달하세요. 정적 클래스 마크업에서 날짜는 `aria-pressed`를 가진 버튼입니다. [스마트 달력](/ko/smart/forms/datepicker/)는 날짜를 `role="grid"` 표로 구성하고 각 날짜를 `aria-selected`를 가진 `role="gridcell"`로, 오늘을 `aria-current="date"`로 표시합니다.
- 오늘 날짜에는 `aria-current="date"`(또는 `sf-datepicker-day-today` 클래스)를 지정하세요. 해당 날짜에 테두리가 생깁니다.
- 방향키, Home, End로 날짜를 탐색하고 월을 넘기는 기능은 Smart Datepicker 또는 자체 코드에서 구현합니다.
- 강제 색상 모드에서 선택한 날짜와 비활성 날짜는 시스템 색상을 사용합니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-datepicker` |
| 구성 요소 | `sf-datepicker-another-month`, `sf-datepicker-choice`, `sf-datepicker-container`, `sf-datepicker-context`, `sf-datepicker-day`, `sf-datepicker-day-date`, `sf-datepicker-day-end`, `sf-datepicker-day-info`, `sf-datepicker-day-mark`, `sf-datepicker-day-mark--dot`, `sf-datepicker-day-mark--error`, `sf-datepicker-day-mark--neutral`, `sf-datepicker-day-mark--success`, `sf-datepicker-day-mark--tertiary`, `sf-datepicker-day-mark--warning`, `sf-datepicker-day-off`, `sf-datepicker-day-selected`, `sf-datepicker-day-special`, `sf-datepicker-day-start`, `sf-datepicker-day-today`, `sf-datepicker-dayline`, `sf-datepicker-dayline-date`, `sf-datepicker-grid`, `sf-datepicker-indicator`, `sf-datepicker-main`, `sf-datepicker-period`, `sf-datepicker-preset`, `sf-datepicker-presets`, `sf-datepicker-ribbon`, `sf-datepicker-ribbon-month`, `sf-datepicker-ribbon-title`, `sf-datepicker-row`, `sf-datepicker-sheet-close`, `sf-datepicker-sheet-foot`, `sf-datepicker-sheet-head`, `sf-datepicker-sheet-presets`, `sf-datepicker-sheet-summary`, `sf-datepicker-sheet-title`, `sf-datepicker-sheet-today`, `sf-datepicker-sheet-weekdays`, `sf-datepicker-text`, `sf-datepicker-text-end`, `sf-datepicker-text-selected`, `sf-datepicker-text-start`, `sf-datepicker-time`, `sf-datepicker-time-part`, `sf-datepicker-time-separator`, `sf-datepicker-time-step`, `sf-datepicker-time-value`, `sf-datepicker-top`, `sf-datepicker-top--years`, `sf-datepicker-week`, `sf-datepicker-weekday`, `sf-datepicker-weekday-off`, `sf-datepicker-weekdays`, `sf-datepicker-wrap` |
| 수정자 | `sf-datepicker--inline`, `sf-datepicker--presets`, `sf-datepicker--range`, `sf-datepicker--sheet`, `sf-datepicker--time` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-datepicker`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-datepicker-background-color` | 달력과 월·연도 목록의 배경입니다. | `var(--sf-surface-popup)` |
| `--sf-datepicker-day-color` | 기본 날짜 숫자의 색상입니다. 다른 달, 주말, 비활성, 선택 상태는 각각 별도 색상을 사용합니다. | `var(--sf-on-surface)` |
| `--sf-datepicker-selected-background-color` | 선택한 날짜와 선택 기간의 양 끝입니다. | `var(--sf-primary)` |
| `--sf-datepicker-selected-color` | 선택한 날의 숫자 색상입니다. | `var(--sf-on-primary)` |
| `--sf-datepicker-range-background-color` | 선택한 기간 안쪽 날짜입니다. | `var(--sf-primary-container)` |
| `--sf-datepicker-weekday-color` | 그리드 위의 요일 이름입니다. | `var(--sf-on-surface-variant)` |
| `--sf-datepicker-day-off` | 주말 색상 역할입니다. 오류 상태 색상 대신 팔레트의 빨간색을 사용합니다. 이전 달과 다음 달 날짜에는 이 색을 80%로 적용합니다. | `light-dark(var(--sf-red-40), var(--sf-red-80))` |

```css
.sf-datepicker {
  --sf-datepicker-background-color: var(--sf-surface-popup);
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-datepicker`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-datepicker--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker.sf-datepicker--sheet`의 값은 `var(--sf-surface-place, var(--sf-surface-popup))`입니다. | `--sf-datepicker-context--background-color`, `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-datepicker--border-bottom-left-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker.sf-datepicker--sheet`의 값은 `var(--sf-0)`입니다. | `border-end-start-radius` |
| `--sf-datepicker--border-bottom-right-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker.sf-datepicker--sheet`의 값은 `var(--sf-0)`입니다. | `border-end-end-radius` |
| `--sf-datepicker--border-top-left-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker.sf-datepicker--sheet`의 값은 `var(--sf-0)`입니다. | `border-start-start-radius` |
| `--sf-datepicker--border-top-right-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker.sf-datepicker--sheet`의 값은 `var(--sf-0)`입니다. | `border-start-end-radius` |
| `--sf-datepicker--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker.sf-datepicker--sheet`의 값은 `none`입니다. | `box-shadow` |
| `--sf-datepicker--day-off-color` | `var(--sf-datepicker-day-off, light-dark(var(--sf-red-40), var(--sf-red-80)))` | `--sf-datepicker-day-date--color`, `--sf-datepicker-day-info--color`, `--sf-datepicker-weekday--color` |
| `--sf-datepicker--inline-size` | `calc(var(--sf-datepicker-day--height, var(--sf-ui-1--control-height)) * 7 + var(--sf-datepicker--padding-left, var(--sf-space-1/3)) + var(--sf-datepicker--padding-right, var(--sf-space-1/3)))` | `width`, `inline-size` |
| `--sf-datepicker--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker.sf-datepicker--sheet`의 값은 `var(--sf-0)`입니다. | `padding-bottom` |
| `--sf-datepicker--padding-left` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker.sf-datepicker--sheet`의 값은 `var(--sf-0)`입니다. | `--sf-datepicker--inline-size`, `padding-inline-start` |
| `--sf-datepicker--padding-right` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker.sf-datepicker--sheet`의 값은 `var(--sf-0)`입니다. | `--sf-datepicker--inline-size`, `padding-inline-end` |
| `--sf-datepicker--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker.sf-datepicker--sheet`의 값은 `var(--sf-0)`입니다. | `padding-top` |
| `--sf-datepicker-another-month--opacity` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day.sf-datepicker-another-month:not(:disabled):not(.active):not(.disabled):not(.sf-datepicker-day-selected):not(.sf-datepicker-day-start):not(.sf-datepicker-day-end)`의 값은 `1`입니다. | `opacity` |
| `--sf-datepicker-context--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker .sf-datepicker-context`의 값은 `var(--sf-datepicker--background-color, var(--sf-datepicker-background-color, var(--sf-surface-popup)))`입니다. | `background` |
| `--sf-datepicker-day--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day`의 값은 `var(--sf-transparent)`입니다. | `background-color` |
| `--sf-datepicker-day--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`의 값은 `0`입니다. | `border-end-end-radius` |
| `--sf-datepicker-day--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`의 값은 `0`입니다. | `border-end-start-radius` |
| `--sf-datepicker-day--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`의 값은 `0`입니다. | `border-start-end-radius` |
| `--sf-datepicker-day--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`의 값은 `0`입니다. | `border-start-start-radius` |
| `--sf-datepicker-day--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker.sf-datepicker--sheet`의 값은 `var(--sf-ui-2--control-height)`입니다. | `height`, `block-size`, `--sf-datepicker--inline-size` |
| `--sf-datepicker-day-date--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day .sf-datepicker-day-date`의 값은 `var(--sf-datepicker-day-color, var(--sf-on-surface))`입니다. | `color` |
| `--sf-datepicker-day-date--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day .sf-datepicker-day-date`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-datepicker-day-date--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day .sf-datepicker-day-date`의 값은 `var(--sf-text--size)`입니다. | `font-size` |
| `--sf-datepicker-day-date--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day .sf-datepicker-day-date`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-datepicker-day-date--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day .sf-datepicker-day-date`의 값은 `var(--sf-text--height)`입니다. | `line-height`, `top`, `inset-block` |
| `--sf-datepicker-day-info--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day .sf-datepicker-day-info`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-datepicker-day-info--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day .sf-datepicker-day-info`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-datepicker-day-info--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day .sf-datepicker-day-info`의 값은 `var(--sf-text-size-1/4)`입니다. | `font-size` |
| `--sf-datepicker-day-info--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day .sf-datepicker-day-info`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-datepicker-day-info--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day .sf-datepicker-day-info`의 값은 `var(--sf-text-height-1/4)`입니다. | `line-height` |
| `--sf-datepicker-day-mark--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day > .sf-datepicker-day-mark`의 값은 `var(--sf-primary)`입니다. | `color` |
| `--sf-datepicker-day-mark--size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day > .sf-datepicker-day-mark`의 값은 `var(--sf-a6)`입니다. | `width`, `inline-size`, `height`, `block-size` |
| `--sf-datepicker-day-special--size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-day.sf-datepicker-day-special .sf-datepicker-day-date::after`의 값은 `var(--sf-space-1/4)`입니다. | `width`, `inline-size`, `height`, `block-size`, `margin-inline-start` |
| `--sf-datepicker-main--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker .sf-datepicker-main`의 값은 `var(--sf-transparent)`입니다. | `background-color` |
| `--sf-datepicker-presets--inline-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker.sf-datepicker--presets`의 값은 `calc(var(--sf-ui-1--control-height) * 5)`입니다. | `width`, `inline-size`, `flex` |
| `--sf-datepicker-row--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker .sf-datepicker-row`의 값은 `var(--sf-transparent)`입니다. | `background-color` |
| `--sf-datepicker-text--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-text`의 값은 `var(--sf-transparent)`입니다. | `background-color` |
| `--sf-datepicker-text--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-text.sf-datepicker-text-start`의 값은 `var(--sf-radius-square)`입니다. | `border-end-end-radius` |
| `--sf-datepicker-text--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-text.sf-datepicker-text-end`의 값은 `var(--sf-radius-square)`입니다. | `border-end-start-radius` |
| `--sf-datepicker-text--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-text.sf-datepicker-text-start`의 값은 `var(--sf-radius-square)`입니다. | `border-start-end-radius` |
| `--sf-datepicker-text--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-text.sf-datepicker-text-end`의 값은 `var(--sf-radius-square)`입니다. | `border-start-start-radius` |
| `--sf-datepicker-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker-text`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-datepicker-top--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker .sf-datepicker-top`의 값은 `var(--sf-surface-popup)`입니다. | `background-color` |
| `--sf-datepicker-top--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker .sf-datepicker-top`의 값은 `var(--sf-space-1/4)`입니다. | `padding-bottom` |
| `--sf-datepicker-top--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker .sf-datepicker-top`의 값은 `var(--sf-space-1/3)`입니다. | `padding-inline-end` |
| `--sf-datepicker-top--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker .sf-datepicker-top`의 값은 `var(--sf-space-1/3)`입니다. | `padding-inline-start` |
| `--sf-datepicker-top--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker .sf-datepicker-top`의 값은 `var(--sf-space-1/4)`입니다. | `padding-top` |
| `--sf-datepicker-weekday--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-datepicker .sf-datepicker-weekday.sf-datepicker-weekday-off`의 값은 `var(--sf-datepicker--day-off-color)`입니다. | `color` |

## 관련 문서

- [스마트 달력 컴포넌트](/ko/smart/forms/datepicker/)
