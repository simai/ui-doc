---
title: "스피너"
description: "작업 시간과 진행률을 알 수 없을 때 진행 중임을 표시합니다."
profile: reference
---

# 스피너

:badge[sf-loader]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

완료 비율을 알 수 없는 작업에는 스피너를 사용합니다. 진행률을 알면 [진행 막대](/ko/components/feedback/progress-bar/)를, 양식이나 카드의 최종 모양을 예측할 수 있으면 [스켈레톤](/ko/components/feedback/skeleton/)을 사용하세요.

스피너는 SIMAI Framework에서 사용하는 로딩 표시입니다. 각 크기의 지름은 같은 단계의 버튼 아이콘과 일치하므로 별도 조정 없이 아이콘을 대체합니다. [로딩 중인 버튼](/ko/components/actions/buttons/#로딩)에서 이 방식을 사용합니다.

## 예제

:::example {id="components/spinner/basic" label="레이블이 있는 스피너"}
:::

## 마크업

기본 마크업은 속성이 지정된 빈 `sf-loader-container` 블록입니다. 스크립트가 SVG 호를 담은 `sf-loader--loading-indicator`와 레이블 `sf-loader--text`를 생성합니다.

- `data-infinite="true"`을 지정하면 스피너가 페이지에 있는 동안 애니메이션이 반복됩니다. 생략하면 한 번만 재생되므로 소요 시간을 알 수 없는 대기 상태에는 이 속성이 필요합니다.
- `data-label`은 그림 아래에 표시할 레이블입니다. `data-label` 값이 비어 있거나 없으면 스크린 리더에서 스피너를 숨깁니다.
- `data-label-hidden="true"`은 화면에서만 레이블을 숨기며 스크린 리더는 계속 읽을 수 있습니다. [스크린 리더 전용 레이블](#스크린-리더-전용-레이블)를 참고하세요.
- `data-delay`은 나타나기 전 대기 시간(밀리초)입니다. [표시 지연](#표시-지연)를 참고하세요.
- 블록은 자체 너비를 기준으로 콘텐츠를 가운데 정렬합니다.
- `sf-loader--size-…` 단계 클래스로 크기를 지정합니다. 기본값은 `1`입니다.

기본 모양은 링의 약 3분의 1 길이인 호가 초당 한 바퀴씩 일정하게 도는 형태입니다. `data-variant`에 사용하는 이전 스타일 `breathing`, `comet`, `dots`, `sf-loader--circles` 부분, 페이지의 `data-sf-spinner` 속성은 2027년 1월 1일까지 같은 호를 표시합니다. 새 마크업에는 사용하지 마세요. 페이지 로드 시 Framework가 표시하는 SIMAI 로고 시작 화면은 별도 요소입니다.

## 변형

### 크기

`sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1` • [참조](#클래스)

공통 크기 단계는 `sf-loader--size-1/3`, `sf-loader--size-1/2`, `sf-loader--size-1`, `sf-loader--size-2`, `sf-loader--size-3`입니다. 각 스피너의 지름과 선 두께는 같은 크기의 `sf-button` 아이콘과 일치합니다. 크기 클래스는 레이블의 글자 크기도 변경합니다.

| 단계 | 좁은 화면의 지름 | 60rem보다 넓은 화면의 지름 |
|:---|:---|:---|
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

옆의 버튼, 필드 또는 목록 행과 같은 크기를 사용하세요. 영역 전체의 대기 상태에는 `2` 또는 `3`가 적합합니다.

:::example {id="components/spinner/sizes" label="스피너 크기"}
:::

### 색상

독립된 스피너와 그 아래 레이블은 주변 본문보다 차분한 `on-surface-variant`을 사용합니다. 상위 요소의 글자색을 변경해도 바뀌지 않습니다. 버튼, 아이콘 버튼, 배지 또는 모달 안의 스피너는 해당 요소의 색상을 따릅니다. 직접 지정하려면 스피너 자체에 색상 유틸리티(`color-primary`)를 적용하거나 `--sf-spinner-color` 변수를 설정하세요. 유색 표면에서는 회색 호가 잘 보이지 않으므로 `color-on-primary` 등 표면의 텍스트 색상을 지정하세요.

:::example {id="components/spinner/color" label="스피너 색상"}
:::

## 상태

### 표시 지연

`data-delay`은 마크업에 추가된 뒤 표시될 때까지의 시간으로 0~60,000밀리초입니다. 대기 중에는 공간을 유지하면서 숨겨져 짧은 작업에서 깜빡이지 않습니다. 숫자 없이 `data-delay`만 지정하면 1초 뒤, `data-delay="0"`을 지정하면 즉시 표시됩니다. 속성이 없을 때도 즉시 표시됩니다. 예제의 버튼을 눌러 보세요. 두 스피너가 동시에 마크업에 추가됩니다.

:::example {id="components/spinner/delay" label="표시 지연"}
:::

### 스크린 리더 전용 레이블

`data-label-hidden="true"`과 `data-label`를 함께 사용하면 레이블이 화면에는 보이지 않아도 스크린 리더가 읽을 수 있습니다.

:::example {id="components/spinner/label-hidden" label="보이는 레이블과 스크린 리더 전용 레이블"}
:::

## 접근성

- 데이터를 기다리는 영역에는 로드가 끝날 때까지 `aria-busy="true"`을 지정합니다.
- 레이블이 있는 스피너는 일반 텍스트처럼 읽힙니다. 나타날 때 자동 안내하려면 `data-announce="true"`을 지정하세요. 스크립트가 `role="status"` 및 `aria-live="polite"`을 추가합니다.
- 레이블이 없는 스피너는 보조 기술에서 숨깁니다. 이 경우 인접 텍스트나 `aria-busy`로 로딩 상태를 전달하세요.
- 동작 줄이기 설정에서는 움직임과 호를 없애고 링 전체를 스피너 색상의 32% 농도로 표시합니다. 멈춘 호가 진행률로 오인되는 것을 막습니다.

## JavaScript

스크립트는 페이지 로드 시와 이후 마크업이 추가될 때 `.sf-loader-container` 블록을 초기화합니다. 속성을 변경하면 `SF.Spinner.render(element)`로 다시 그리세요.

컴포넌트는 `Spinner` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있으며 `SF.Loader.ready('Spinner', callback)`는 등록된 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Spinner', (Spinner) => {
  const spinner = new Spinner({param: {label: '로딩', infinite: true}});
  document.querySelector('#results').append(spinner.render());
}));
```

매개변수 `label`, `infinite`, `announce`, `labelHidden`, `delay`는 같은 속성에 대응합니다. 이렇게 생성한 스피너는 기본적으로 1초 뒤(`delay: 1000`)에 보이고 `delay: 0`을 지정하면 즉시 표시됩니다. 기본 로딩 문구는 페이지 언어를 따르며 직접 지정할 수도 있습니다. 지름과 선 두께는 `sf-loader--size-…` 크기 클래스나 기본 단계 `1`에서 가져옵니다. 이벤트는 발생시키지 않습니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 구성 요소 | `sf-loader-comet`, `sf-loader-comet-segment`, `sf-loader-container`, `sf-loader-dot`, `sf-loader-dot--active`, `sf-loader-dots`, `sf-loader-ring-accent`, `sf-loader-ring-filled`, `sf-loader-svg` |
| 수정자 | `sf-loader--circles`, `sf-loader--infinite`, `sf-loader--label-hidden`, `sf-loader--loading-indicator`, `sf-loader--pixel-geometry`, `sf-loader--text` |
| 크기 | `sf-loader--size-1`, `sf-loader--size-1/2`, `sf-loader--size-1/3`, `sf-loader--size-2`, `sf-loader--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-loader-container`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-spinner-color` | 호의 색상입니다. 값을 지정하지 않으면 독립된 스피너는 주변의 보조 색상, 버튼이나 다른 요소 안에서는 해당 요소의 색상을 사용합니다. | `var(--sf-on-surface-variant)` |
| `--sf-spinner-track-color` | 호 아래의 링 색상입니다. 색상과 불투명도를 함께 지정하며 링에 별도 불투명도 값은 없습니다. | `color-mix(in srgb, currentColor 16%, transparent)` |
| `--sf-spinner-size` | 그림의 크기이며 기본값은 같은 크기의 버튼 아이콘과 같습니다. | `var(--sf-text-height-1)`. 크기에 따라 다릅니다. |
| `--sf-spinner-stroke-width` | 24단위 아이콘 그리드에서의 링 두께 | `2` |
| `--sf-spinner-gap` | 그림과 레이블 사이 간격 | `var(--sf-space-1/2)`. 크기에 따라 다릅니다. |
| `--sf-spinner-text-color` | 그림 아래 레이블은 표시기 색상(currentColor)을 따릅니다. 독립된 스피너는 on-surface-variant, 버튼 등 컨트롤 안에서는 해당 요소의 색상을 사용합니다. | `currentColor` |

```css
.sf-loader-container {
  --sf-spinner-color: var(--sf-on-surface-variant);
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-loader`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-loader--look-accent` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`의 값은 `inline`입니다. | `display` |
| `--sf-loader--look-comet` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`의 값은 `none`입니다. | `display` |
| `--sf-loader--look-dash` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`의 값은 `30 70`입니다. | `stroke-dasharray` |
| `--sf-loader--look-dots` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`의 값은 `none`입니다. | `display` |
| `--sf-loader--look-motion` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`의 값은 `none`입니다. | `animation-name`, `animation-duration`, `animation-timing-function` |
| `--sf-loader--look-motion-duration` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`의 값은 `var(--sf-loader-cycle-duration)`입니다. | `animation-duration` |
| `--sf-loader--look-motion-easing` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`의 값은 `linear`입니다. | `animation-timing-function` |
| `--sf-loader--look-spin` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`의 값은 `sf-loader-svg-rotate`입니다. | `animation-name`, `animation-duration` |
| `--sf-loader--look-spin-duration` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`의 값은 `var(--sf-loader-arc-duration)`입니다. | `animation-duration` |
| `--sf-loader--look-track` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`의 값은 `inline`입니다. | `display` |
| `--sf-loader-arc-duration` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-loader-container`의 값은 `calc(var(--sf-duration-slow) * 2)`입니다. | `--sf-loader--look-spin-duration`, `animation-duration` |
| `--sf-loader-breath-duration` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-loader-container`의 값은 `calc(var(--sf-duration-slow) * 3)`입니다. | — |
| `--sf-loader-comet-duration` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-loader-container`의 값은 `calc(var(--sf-duration-slow) * 2)`입니다. | — |
| `--sf-loader-cycle-duration` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-loader-container`의 값은 `calc(var(--sf-duration-slow) * 6)`입니다. | `--sf-loader--look-motion-duration`, `animation-duration` |
| `--sf-loader-dot-duration` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-loader-container`의 값은 `calc(var(--sf-duration-slow) * 3)`입니다. | `animation`, `animation-delay` |
| `--sf-loader-spin-duration` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-loader-container`의 값은 `calc(var(--sf-duration-slow) * 4)`입니다. | — |
| `--sf-loader-stroke-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-loader-container`의 값은 `var(--sf-spinner-stroke-width, 2)`입니다. | `stroke-width` |
| `--sf-loader-svg-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-loader-container`의 값은 `var(--sf-spinner-size, var(--sf-text-height-1))`입니다. | `height` |
| `--sf-loader-svg-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-loader-container`의 값은 `var(--sf-spinner-size, var(--sf-text-height-1))`입니다. | `width` |
| `--sf-loader-text-gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-loader-container`의 값은 `var(--sf-spinner-gap, var(--sf-space-1/2))`입니다. | `gap` |
| `--sf-loader-text-line` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-loader-container`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-loader-text-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-loader-container`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-loader-track-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-loader-container`의 값은 `var(--sf-spinner-track-color, color-mix(in srgb, currentColor 16%, transparent))`입니다. | `stroke` |

## 관련 문서

- [진행률 표시줄](/ko/components/feedback/progress-bar/)
- [스켈레톤](/ko/components/feedback/skeleton/)
- [스피너 Smart 컴포넌트](/ko/smart/feedback/spinner/)
