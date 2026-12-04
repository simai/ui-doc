---
title: "닫기 버튼"
description: "창, 패널 또는 알림을 닫는 버튼에 닫기 기호를 표시합니다."
profile: reference
---

# 닫기 버튼

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

닫기 버튼은 창, 패널 또는 알림을 닫거나 태그를 제거합니다. 이 문서는 직접 마크업을 구성할 때 사용하는 클래스를 설명합니다. 일반적으로는 동일한 마크업을 생성하고 버튼에 ‘닫기’라는 이름을 지정하는 [닫기 버튼](/ko/smart/actions/close/) Smart 컴포넌트를 사용하세요.

## 예제

:::example {id="components/close/overview" label="닫기 버튼"}
:::

## 마크업

위 예제는 기본 마크업입니다. `button.sf-icon-button.sf-icon-button--close` 안에 `span.sf-close`, 그 안에 `span.sf-close-icon`을 배치하세요.

- 기본 HTML `<button type="button">`에 `sf-icon-button sf-icon-button--size-* sf-icon-button--close` 클래스(아이콘 버튼의 영역과 크기), `sf-button-close` 클래스와 스타일 및 색상 클래스(`sf-button-close--ghost sf-button-close--on-surface`)를 지정합니다.
- `aria-hidden="true"`가 있는 `sf-close`은 닫기 기호를 감싸고 여백을 제공합니다. 그 안의 `sf-close-icon`이 X 모양을 그립니다.
- 기호 크기 `sf-close--size-*`은 버튼 크기 `sf-icon-button--size-*`와 일치해야 합니다.
- 닫기와 포커스 복귀는 모달, 알림 또는 애플리케이션 스크립트에서 처리합니다. `sf-close`에는 별도의 JavaScript가 없습니다.

## 변형

### 크기

닫기 버튼은 아이콘 버튼의 다섯 가지 크기(`1/3`, `1/2`, `1`, `2`, `3`)를 사용합니다. 주변 컨트롤에 맞추세요. 창 제목 영역에서는 다른 창 버튼과 같은 크기를, 태그 안에서는 더 작은 크기를 사용합니다.

:::example {id="components/close/sizes" label="닫기 버튼 크기"}
:::

### 보기

세 가지 스타일을 제공합니다. 기본 `sf-button-close--ghost`은 주변 텍스트와 같은 색의 X를 표시하고 호버 시 주변 아이콘 버튼과 같은 모양의 반투명 배경을 표시합니다. `sf-button-close--radius-rounded`를 지정하면 이 배경이 원형이 됩니다. `sf-button-close--plain`은 배경 없이 호버 시 기호만 진해지고 포커스 시 링이 나타납니다. 태그, 입력 내용 또는 행을 제거할 때 적합합니다(입력 내용 지우기에는 [배경 없는 아이콘 버튼](/ko/components/actions/icon-buttons/#배경-없음) 사용). `sf-button-close--media`는 사진과 동영상 위에 놓는 반투명 검은 원과 흰색 X로, 두 테마에서 동일합니다. 기호 색상은 `sf-button-close--on-surface` 또는 `sf-button-close--on-surface-variant`로 지정합니다. 색이 있는 레이블 위에서는 `sf-button-close--backdrop-color`을 사용하세요. X와 호버 배경은 레이블 텍스트 색상을 따르며 비활성 X는 불투명도가 절반으로 줄어듭니다.

색상을 직접 지정할 때는 공개 변수 `--sf-close-color`을 사용합니다. 버튼에 포함되지 않은 기호의 기본값은 `--sf-on-surface-variant`입니다. 버튼 안에서는 스타일에 따라 `--on-surface`, `--on-surface-variant` 또는 레이블 색상을 사용하며 직접 지정한 변수가 우선합니다.

:::example {id="components/close/appearance" label="닫기 버튼 스타일"}
:::

### 기호 크기

기호 크기는 `1/4`부터 `7`까지 지원합니다. 큰 기호는 넓은 뷰어와 같은 특수한 레이아웃에 적합합니다. 실제 클릭 영역은 버튼이 결정합니다.

:::example {id="components/close/glyph-sizes" label="닫기 기호 크기"}
:::

## 상태

버튼이 호버와 누름 상태를 자동으로 표시합니다.

### 비활성

HTML 기본 속성 `disabled`을 지정하면 버튼과 기호가 흐려지며 버튼은 포커스를 받거나 동작하지 않습니다.

:::example {id="components/close/state-disabled" label="비활성"}
:::

### 포커스

Tab 키로 이동하면 `:focus-visible`에 따라 버튼에 포커스 링이 표시됩니다. 예제의 `focus-visible` 클래스는 CSS에서 `:focus-visible`과 동일하게 처리됩니다.

:::example {id="components/close/state-focus" label="포커스를 받은 닫기 버튼"}
:::

## 접근성

- `aria-label`로 버튼에 ‘창 닫기’ 또는 ‘알림 닫기’처럼 대상을 포함한 이름을 지정하세요. 한 페이지에 닫기 버튼이 여러 개 있어도 이름으로 구분할 수 있어야 합니다.
- 기호는 보조 기술에서 숨깁니다(`aria-hidden="true"`). 포커스와 상태, 동작은 기호를 감싼 버튼이 담당합니다.
- 창이나 패널을 닫은 뒤에는 이를 열었던 요소로 포커스를 되돌리세요.
- 고대비 모드에서는 시스템 텍스트 색상으로 기호를 그립니다. 비활성 버튼은 `GrayText` 색상을 사용합니다.

## 클래스

**`sf-close`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-close` |
| 구성 요소 | `sf-close-icon` |
| 크기 | `sf-close--size-1`, `sf-close--size-1/2`, `sf-close--size-1/3`, `sf-close--size-1/4`, `sf-close--size-2`, `sf-close--size-3`, `sf-close--size-4`, `sf-close--size-5`, `sf-close--size-6`, `sf-close--size-7` |

**`sf-button-close`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-button-close` |
| 수정자 | `sf-button-close--backdrop-color`, `sf-button-close--ghost`, `sf-button-close--media`, `sf-button-close--on-surface-variant`, `sf-button-close--plain`, `sf-button-close--radius-rounded` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-close`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-close-color` | 마스크의 채우기로 그리는 X 기호의 색상입니다. 강제 색상 모드에서는 시스템 색상을 유지합니다. | `var(--sf-on-surface)` |
| `--sf-close-background-color` | 기호 뒤에 표시할 배경색입니다. 기본값은 없으며 기호를 감싼 버튼이 배경을 그립니다. | `transparent` |
| `--sf-close-glyph-size` | X 기호의 너비와 높이 | `var(--sf-text-size-1/3)`. 크기에 따라 다릅니다. |
| `--sf-close-padding-inline` | 기호의 인라인 시작 및 끝 여백 | `var(--sf-a4)`. 크기에 따라 다릅니다. |
| `--sf-close-padding-block` | 기호 위아래 여백 | `var(--sf-a4)`. 크기에 따라 다릅니다. |

```css
.sf-close {
  --sf-close-color: var(--sf-on-surface);
}
```

### 내부 구조

나머지는 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-close`, `.sf-button-close`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-close--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close--size-1`의 값은 `var(--sf-a4)`입니다. | `padding-bottom` |
| `--sf-close--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close--size-1`의 값은 `var(--sf-a4)`입니다. | `padding-inline-end` |
| `--sf-close--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close--size-1`의 값은 `var(--sf-a4)`입니다. | `padding-inline-start` |
| `--sf-close--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close--size-1`의 값은 `var(--sf-a4)`입니다. | `padding-top` |
| `--sf-close-icon---webkit-mask-image` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close.sf-close--size-1 .sf-close-icon`의 값은 `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")`입니다. | — |
| `--sf-close-icon---webkit-mask-repeat` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close .sf-close-icon`의 값은 `no-repeat`입니다. | — |
| `--sf-close-icon---webkit-mask-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close .sf-close-icon`의 값은 `contain`입니다. | — |
| `--sf-close-icon--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close .sf-close-icon`의 값은 `var(--sf-close-color, var(--sf-on-surface-variant))`입니다. | `background-color` |
| `--sf-close-icon--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close.sf-close--size-1 .sf-close-icon`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-close-icon--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close.sf-close--size-1 .sf-close-icon`의 값은 `var(--sf-text-size-1)`입니다. | `height` |
| `--sf-close-icon--mask-image` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close.sf-close--size-1 .sf-close-icon`의 값은 `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")`입니다. | `mask-image` |
| `--sf-close-icon--mask-repeat` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close .sf-close-icon`의 값은 `no-repeat`입니다. | `mask-repeat` |
| `--sf-close-icon--mask-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close .sf-close-icon`의 값은 `contain`입니다. | `mask-size` |
| `--sf-close-icon--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-close.sf-close--size-1 .sf-close-icon`의 값은 `var(--sf-text-size-1)`입니다. | `width` |
| `--sf-button-close--base` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button.sf-button-close.sf-button-close--plain`의 값은 `var(--sf-on-surface)`입니다. | `--sf-button-close--ink` |
| `--sf-button-close--ink` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon-button.sf-button-close`의 값은 `var(--sf-on-surface)`입니다. | `--sf-close-icon--background-color` |

## 관련 문서

- [아이콘 버튼](/ko/components/actions/icon-buttons/)
- [닫기 버튼 Smart 컴포넌트](/ko/smart/actions/close/)
