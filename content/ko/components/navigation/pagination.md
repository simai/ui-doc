---
title: "페이지 매김"
description: "긴 목록을 페이지로 나누고 이전·다음 페이지나 원하는 페이지로 이동합니다."
profile: reference
---

# 페이지 매김

:badge[sf-pagination]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

페이지 탐색은 긴 결과 목록을 나누고 현재 페이지와 이동할 수 있는 페이지를 표시합니다. 대상 목록 바로 뒤에 배치하세요.

클래스는 페이지 번호 행과 번호 입력란을 표시합니다. 완성된 레이아웃은 [스마트 페이지 탐색](/ko/smart/navigation/pagination/)에서 `appearance` 속성으로 선택합니다.

| 보기 | 모양 | 위치 |
|:---|:---|:---|
| `field` | `⇤ ‹ [3] 중 12 › ⇥` | 조밀한 표 |
| `numbers` | `‹ 1 … 4 [5] 6 … 12 ›` | 웹사이트, 카탈로그, 검색 결과 |
| `arrows` | `‹ 뒤로 · 페이지 3 · 다음 ›` | 전체 페이지 수를 모르거나 근삿값만 아는 경우 |
| `cursor` | `맨 위로 · 다음 ›` | 번호나 마지막 페이지가 없는 목록 |
| `more` | `더 보기 20` | 피드, 대화상자에서 항목 선택 |

같은 컴포넌트가 ‘전체 240개 중 41~60’과 ‘20개씩 ▾’ 선택기도 제공합니다.

## 예제

:::example {id="components/pagination/overview" label="목록 아래의 페이지 탐색과 범위 표시"}
:::

## 마크업

위 예제의 기본 구조는 `<nav class="sf-pagination">` → 목록 `sf-pagination-list` → 항목 `sf-pagination-item`입니다.

- 루트는 `aria-label`가 있는 `<nav>`입니다. 페이지 탐색에는 이동 기능만 넣습니다. ‘전체 96개 중 41~60’과 ‘20개씩 ▾’는 목록의 정보이므로 `<nav>` 밖의 인접한 행에 배치하세요.
- `list-none m-0 p-0` 유틸리티를 적용한 `<ol class="sf-pagination-list">` 목록의 각 항목에는 페이지 하나 또는 화살표 하나를 넣습니다. 가로 간격은 8px이며 조밀한 모드에서는 4px입니다.
- 페이지 번호는 `flex items-cross-center content-main-center` 유틸리티를 지정한 `sf-page-number`입니다. 1단계 컨트롤 크기의 정사각형이고 자릿수가 많으면 가로로 늘어납니다.
- 이전·다음 화살표에는 `sf-icon-button--ghost` 모양과 `sf-icon-button--on-surface` 색상 체계의 아이콘 버튼 `sf-icon-button`를 사용합니다. `sf-pagination-direction` 클래스가 오른쪽에서 왼쪽으로 쓰는 언어에서 화살표를 반전합니다.
- 이 컴포넌트에는 스크립트가 없습니다. 앱이나 스마트 컴포넌트가 번호, 주소, 이동을 관리합니다.
- 클래스 표의 나머지 기능인 행 수 선택(`sf-pagination-count`), 선택한 행 수, 표시 범위는 스마트 페이지 탐색이 구성합니다.

모바일이나 사이드바처럼 좁은 열에서는 각 번호의 너비가 숫자에 맞게 줄어들어 한 줄을 유지합니다.

페이지 위에 바로 놓인 목록은 탐색 행 아래 선으로 끝을 표시합니다. 카드, 회색 표면, `bg-surface-*` 블록, 고정 패널, 팝업 안에서는 영역의 가장자리나 배경이 목록 끝을 나타내므로 선을 투명하게 해 이중선을 방지합니다. 1px 공간은 남아 행 높이가 유지됩니다. 이 선과 ‘더 보기’ 행의 선은 공개 변수 `--sf-pagination-divider-color`로 설정합니다. 페이지에 별도 프레임이 있다면 `transparent`로 지정하세요.

```css
.list-box { border: var(--sf-px) solid var(--sf-outline-variant); --sf-pagination-divider-color: transparent; }
```

## 변형

### 크기

`sf-pagination--size-1/2` • [참조](#클래스)

기본 번호와 화살표는 1단계(40px)입니다. 조밀한 표 아래에서는 `sf-pagination--size-1/2`로 행 전체를 1/2단계(32px, 아이콘 20px)로 줄입니다. 화살표를 `sf-icon-button--size-1`로 지정하면 행 변경자가 화살표도 함께 줄입니다.

:::example {id="components/pagination/sizes" label="크기 1 및 1/2"}
:::

### 페이지 링크

페이지마다 주소가 있으면 번호와 화살표를 `<a href>` 링크로 구성하세요. 새 탭 열기, 주소 복사, JavaScript 없는 이동이 가능합니다. 화살표 링크는 같은 아이콘 버튼에 `rel="prev"`와 `rel="next"`를 지정합니다. 첫 페이지의 이전 화살표와 마지막 페이지의 다음 화살표는 주소를 빼고 `aria-disabled="true"`를 지정합니다. 주소를 바꾸지 않고 스크립트로 목록을 바꿀 때는 버튼을 사용하세요. 예제는 문서에 머물면서 현재 페이지 표시만 갱신합니다.

:::example {id="components/pagination/links" label="번호 링크"}
:::

### 긴 페이지 범위

`sf-page-number--ellipsis` • [참조](#클래스)

첫 페이지, 마지막 페이지, 현재 페이지와 양옆 번호를 표시하고 생략한 범위는 말줄임표 `sf-page-number--ellipsis`로 나타냅니다. 말줄임표는 텍스트이므로 포커스를 받지 않으며 항목을 `aria-hidden="true"`로 숨깁니다.

:::example {id="components/pagination/long-range" label="중간을 생략한 페이지 번호"}
:::

### 페이지 번호 입력란

표처럼 목록이 길면 화살표 사이에 현재 번호를 표시하고 원하는 페이지를 직접 입력하게 할 수 있습니다. `sf-pagination-page-input` 클래스와 `sf-input` 입력 요소를 가진 `sf-pagination-page-field`를 사용하세요. 전체 수가 확실하면 뒤에 `sf-pagination-of`로 ‘/ 12’처럼 표시합니다. 처음·이전·다음·마지막 화살표는 `sf-pagination-direction`가 있는 아이콘 버튼입니다. 번호 입력 후 이동은 직접 구현합니다. 스마트 컴포넌트 [`<sf-pagination>`](/ko/smart/navigation/pagination/)는 `total`와 `page-size`로 페이지 수를 계산하고 `Enter`로 이동한 뒤 `sf-page-change` 이벤트를 발생시킵니다.

:::example {id="components/pagination/page-field" label="페이지 번호 입력란"}
:::

## 상태

번호는 기본 배경이 없는 버튼입니다. 마우스를 올리거나 누르면 해당 버튼 배경이 자동으로 적용됩니다.

### 현재 페이지

`selected`(또는 `aria-current="page"`)는 현재 페이지를 테두리 없이 은은한 기본색 `--sf-primary-container`로 채웁니다. `aria-current="page"`도 지정하세요.

:::example {id="components/pagination/state-current" label="일반 페이지와 현재 페이지"}
:::

### 비활성

`disabled`는 번호를 흐리게 합니다. 버튼에 `disabled` 속성도 지정해 포커스를 제외하세요. 첫 페이지나 마지막 페이지의 비활성 화살표는 기본 예제처럼 `disabled` 속성으로 비활성화합니다.

:::example {id="components/pagination/state-disabled" label="비활성 번호"}
:::

### 포커스

포커스된 번호에는 `:focus-visible`에 따른 링이 나타납니다. 예제는 CSS가 의사 클래스와 같이 처리하는 `focus-visible` 클래스로 포커스를 표시합니다.

:::example {id="components/pagination/state-focus" label="포커스된 번호"}
:::

## 적용

### 이전 이름

`sf-page-number--circle`는 이전 이름입니다. 원형 모양은 폐지되었으며 이 클래스는 2027-01-01까지 정사각형으로 표시되고 `SF.deprecations`에 기록됩니다. `sf-page-number--square`는 남기거나 제거해도 됩니다. 모양은 정사각형 하나입니다. `<nav>` 안의 ‘검색 결과: …’(`sf-pagination-total`)는 탐색 행 옆의 범위 표시로 교체하세요.

## 접근성

- 루트는 ‘검색 결과 페이지’처럼 `aria-label`로 이름을 지정한 `<nav>`이며 번호는 목록으로 구성합니다.
- 현재 페이지에 `selected`와 `aria-current="page"`를 지정합니다.
- 번호에는 ‘4페이지’ 형태의 `aria-label`를, 화살표에는 ‘이전 페이지’, ‘다음 페이지’를 지정합니다. 아이콘에는 `aria-hidden="true"`를 적용합니다.
- 말줄임표는 스크린 리더와 탭 순서에서 제외합니다.
- 번호와 화살표는 Enter로 작동하고 버튼은 스페이스바로도 작동합니다. 포커스 링은 컴포넌트가 표시합니다.

## 클래스

**`sf-pagination`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-pagination` |
| 구성 요소 | `sf-pagination-actions`, `sf-pagination-actions-count`, `sf-pagination-actions-separator`, `sf-pagination-bottom`, `sf-pagination-container`, `sf-pagination-count`, `sf-pagination-gap`, `sf-pagination-item`, `sf-pagination-item-field`, `sf-pagination-left`, `sf-pagination-link`, `sf-pagination-list`, `sf-pagination-main`, `sf-pagination-marked`, `sf-pagination-marked-text`, `sf-pagination-more`, `sf-pagination-of`, `sf-pagination-page`, `sf-pagination-page-field`, `sf-pagination-page-input`, `sf-pagination-pages-label`, `sf-pagination-place`, `sf-pagination-progress`, `sf-pagination-range`, `sf-pagination-shown`, `sf-pagination-slot`, `sf-pagination-top`, `sf-pagination-total` |
| 수정자 | `sf-pagination--footer`, `sf-pagination--more` |
| 크기 | `sf-pagination--size-1/2` |

**`sf-page-number`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-page-number` |
| 수정자 | `sf-page-number--ellipsis`, `sf-page-number--square` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트가 내부 변수의 값을 읽고 변경자가 이를 지정합니다. 표는 모양을 결정하는 요소를 설명합니다. 내부 변수의 이름과 구조는 달라질 수 있으므로 프로젝트의 모양은 공통 토큰으로, 스마트 컴포넌트의 세부 구조는 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-pagination`, `.sf-page-number`)에서 가져오며 기본값이 없는 변수는 변경자에서만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-pagination--block-size` | `calc(2 * var(--sf-pagination--padding-block) + var(--sf-pagination--control-height) + var(--sf-px))` | `min-height`, `min-block-size` |
| `--sf-pagination--control-height` | `var(--sf-ui-1--control-height)` | `--sf-pagination--block-size`, `flex`, `min-width`, `min-inline-size`, `--sf-page-number--width`, `height`, `block-size` |
| `--sf-pagination--padding-block` | `var(--sf-space-1)` | `--sf-pagination--block-size`, `--sf-pagination-main--padding-bottom`, `--sf-pagination-main--padding-top` |
| `--sf-pagination--place-x` | `var(--sf-ui-1--text-space-x)` | `min-width`, `min-inline-size`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `--sf-page-number--space-x` |
| `--sf-pagination--space-x` | `var(--sf-ui-1--space-x)` | `flex` |
| `--sf-pagination--text-height` | `var(--sf-text-height-1)` | `line-height` |
| `--sf-pagination--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-pagination-actions--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination-actions`의 값은 `var(--sf-surface-raised)`입니다. | `background-color` |
| `--sf-pagination-actions--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination-actions`의 값은 `var(--sf-outline-variant)`입니다. | `border-top-color`, `border-block-start-color` |
| `--sf-pagination-actions--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination-actions`의 값은 `var(--sf-gap--groups)`입니다. | `gap` |
| `--sf-pagination-actions--padding-block` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination-actions`의 값은 `var(--sf-space-1)`입니다. | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-pagination-actions--padding-inline` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination-actions`의 값은 `var(--sf-space-2)`입니다. | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-pagination-actions--radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination-actions`의 값은 `var(--sf-radius--surface)`입니다. | `border-radius` |
| `--sf-pagination-block-size-1` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:root`의 값은 `calc(2 * var(--sf-space-1) + var(--sf-ui-1--control-height) + var(--sf-px))`입니다. | — |
| `--sf-pagination-bottom--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-bottom`의 값은 `transparent`입니다. | `background-color` |
| `--sf-pagination-bottom--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-bottom`의 값은 `var(--sf-space-1/2)`입니다. | `gap` |
| `--sf-pagination-bottom--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-bottom`의 값은 `var(--sf-space-1)`입니다. | `padding-bottom` |
| `--sf-pagination-bottom--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-bottom`의 값은 `var(--sf-space-1)`입니다. | `padding-top` |
| `--sf-pagination-container--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-container`의 값은 `transparent`입니다. | `background-color` |
| `--sf-pagination-container--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination.sf-pagination--size-1/2`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-pagination-container--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-container`의 값은 `var(--sf-pagination-gap, var(--sf-space-1/3))`입니다. | `gap` |
| `--sf-pagination-container--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination.sf-pagination--size-1/2`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-pagination-count--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-count`의 값은 `transparent`입니다. | `background-color` |
| `--sf-pagination-count--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination.sf-pagination--size-1/2`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-pagination-count--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-count`의 값은 `var(--sf-space-1/3)`입니다. | `gap` |
| `--sf-pagination-count--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination.sf-pagination--size-1/2`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-pagination-left--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-left`의 값은 `transparent`입니다. | `background-color` |
| `--sf-pagination-left--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-left`의 값은 `var(--sf-space-1)`입니다. | `gap` |
| `--sf-pagination-main--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-main`의 값은 `transparent`입니다. | `background-color` |
| `--sf-pagination-main--border-bottom-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-main`의 값은 `var(--sf-px)`입니다. | `border-bottom-width` |
| `--sf-pagination-main--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-main`의 값은 `var(--sf-pagination-divider-color, var(--sf-pagination-main--line-on-place, var(--sf-outline-variant)))`입니다. | `border-color` |
| `--sf-pagination-main--border-style` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-main`의 값은 `solid`입니다. | `border-style` |
| `--sf-pagination-main--line-on-place` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-main`의 값은 `color-mix(in srgb, transparent, var(--sf-place--ink-variant) 0%)`입니다. | `--sf-pagination-main--border-color` |
| `--sf-pagination-main--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-main`의 값은 `var(--sf-pagination--padding-block)`입니다. | `padding-bottom` |
| `--sf-pagination-main--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-main`의 값은 `var(--sf-pagination--padding-block)`입니다. | `padding-top` |
| `--sf-pagination-marked--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-marked`의 값은 `transparent`입니다. | `background-color` |
| `--sf-pagination-marked--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-marked`의 값은 `var(--sf-space-1/3)`입니다. | `gap` |
| `--sf-pagination-marked-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-marked-text:nth-child(1)`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-pagination-marked-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-marked-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-pagination-marked-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination.sf-pagination--size-1/2`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-pagination-marked-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-marked-text:nth-child(1)`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-pagination-marked-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination.sf-pagination--size-1/2`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-pagination-page-input--digits` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-page-field`의 값은 `1`입니다. | `width`, `inline-size` |
| `--sf-pagination-top--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-top`의 값은 `transparent`입니다. | `background-color` |
| `--sf-pagination-top--border-bottom-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-top`의 값은 `var(--sf-px)`입니다. | `border-bottom-width` |
| `--sf-pagination-top--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-top`의 값은 `var(--sf-pagination-divider-color, var(--sf-outline-variant))`입니다. | `border-color` |
| `--sf-pagination-top--border-style` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-top`의 값은 `solid`입니다. | `border-style` |
| `--sf-pagination-top--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-top`의 값은 `calc(var(--sf-space-3) - var(--sf-space-1))`입니다. | `padding-bottom` |
| `--sf-pagination-total--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-total`의 값은 `transparent`입니다. | `background-color` |
| `--sf-pagination-total--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination.sf-pagination--size-1/2`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-pagination-total--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination .sf-pagination-total`의 값은 `var(--sf-space-1/3)`입니다. | `gap` |
| `--sf-pagination-total--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination.sf-pagination--size-1/2`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-page-number--background-color` | `var(--sf-pagination-page-background-color, transparent)` | `background-color` |
| `--sf-page-number--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-page-number--square`의 값은 `var(--sf-pagination-page-radius, var(--sf-radius--ui))`입니다. | `border-end-end-radius` |
| `--sf-page-number--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-page-number--square`의 값은 `var(--sf-pagination-page-radius, var(--sf-radius--ui))`입니다. | `border-end-start-radius` |
| `--sf-page-number--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-page-number--square`의 값은 `var(--sf-pagination-page-radius, var(--sf-radius--ui))`입니다. | `border-start-end-radius` |
| `--sf-page-number--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-page-number--square`의 값은 `var(--sf-pagination-page-radius, var(--sf-radius--ui))`입니다. | `border-start-start-radius` |
| `--sf-page-number--border-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-page-number--ellipsis`의 값은 `0`입니다. | `border-width` |
| `--sf-page-number--color` | `var(--sf-pagination-page-color, var(--sf-on-surface))` | `color` |
| `--sf-page-number--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination.sf-pagination--size-1/2`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-page-number--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-page-number--ellipsis`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-page-number--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination.sf-pagination--size-1/2`의 값은 `var(--sf-ui-1/2--control-height)`입니다. | `height`, `block-size` |
| `--sf-page-number--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination.sf-pagination--size-1/2`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-page-number--space-x` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination.sf-pagination--size-1/2`의 값은 `var(--sf-ui-1/2--space-x)`입니다. | `padding-left`, `padding-right`, `padding-inline`, `min-width`, `min-inline-size` |
| `--sf-page-number--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-pagination.sf-pagination--size-1/2`의 값은 `var(--sf-ui-1/2--control-height)`입니다. | `min-width`, `min-inline-size` |

## 관련 문서

- [스마트 페이지 탐색 컴포넌트](/ko/smart/navigation/pagination/)
- [아이콘 버튼](/ko/components/actions/icon-buttons/)
