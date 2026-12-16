---
title: "범위 슬라이더"
description: "정해진 범위에서 값 하나 또는 두 경곗값을 선택합니다."
profile: reference
---

# 범위 슬라이더

:badge[sf-range-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

범위 슬라이더는 손잡이를 끌어 값 하나나 범위의 양 끝을 정합니다. 최솟값과 최댓값이 있는 가격, 볼륨, 거리의 대략적인 조정에 적합합니다. 정확한 숫자가 중요하면 옆에 [수량 입력란](/ko/components/forms/quantity/) 또는 [텍스트 입력란](/ko/components/forms/inputs/)를 제공하세요.

## 예제

:::example {id="components/range-slider/overview" label="볼륨 슬라이더" preview=sandbox log="sf-range-slider-start sf-range-slider-end sf-range-slider-change change" log_console=true log_open=false}
:::

## 마크업

위 예제처럼 빈 `<div class="sf-range-slider">`에 `data-*` 속성으로 설정을 지정하고 접근 가능한 이름을 제공합니다. 스크립트는 `.sf-range-slider`로 슬라이더를 찾아 눈금, 채움 영역, 손잡이를 구성합니다.

- `data-min`와 `data-max`는 최솟값과 최댓값이며 기본값은 0과 100입니다. `data-start`는 초기값입니다. 손잡이가 두 개면 숫자 두 개를 쉼표로 구분합니다.
- `data-step`는 단계 간격입니다. 생략하면 연속적으로 조정할 수 있습니다.
- 블록에 `aria-label` 또는 `aria-labelledby`로 접근 가능한 이름을 지정하면 스크립트가 손잡이에 적용합니다. 손잡이가 두 개면 `data-lower-label`와 `data-upper-label`를 지정하세요.
- 스크립트가 현재 값을 블록의 `data-value`에 기록합니다.
- 초기화 시 쓰기 방향에 따라 눈금 방향을 정합니다. 오른쪽에서 왼쪽으로 쓰면 오른쪽이 최솟값입니다.

## 변형

### 단일 값과 범위

`data-multiple`가 없으면 손잡이는 하나입니다. `data-multiple="true"`를 사용하고 `data-start`에 두 숫자를 지정하면 하한 및 상한 손잡이가 생깁니다. `data-margin`는 두 손잡이 사이의 최소 간격입니다.

:::example {id="components/range-slider/multiple" label="손잡이 한 개와 두 개"}
:::

### 값 레이블

다른 입력란처럼 위쪽에 이름을 표시하고 같은 줄 끝에 ‘5,000~20,000원’처럼 현재 값을 표시합니다. `sf-range-slider-group`가 입력란을 감싸고 `sf-range-slider-head` 행 안에 이름 `sf-range-slider-name`와 값 `sf-range-slider-output`를 넣습니다. [Smart 슬라이더](/ko/smart/forms/range-slider/)도 이 구조를 사용합니다. `data-labelledby`로 손잡이를 이름에 연결하고 `data-prefix`와 `data-suffix`로 단위를 추가합니다.

`data-label`로 조작 중 값 표시 방식을 정합니다. 기본 `none`는 값을 숨기고, `tooltip`는 드래그하거나 키보드 포커스를 받는 동안만 손잡이 위에 값을 표시합니다. 손잡이 아래에 항상 표시하는 `text`는 호환성을 위해 유지됩니다. 레이블은 눈금 밖으로 나가지 않으며 두 손잡이가 가까워지면 하나로 합쳐집니다.

:::example {id="components/range-slider/labels" label="값 레이블"}
:::

### 값 레이블 위치

`data-tooltip-position`로 도구 설명을 손잡이 위(기본 `top`) 또는 아래(`bottom`)에 놓습니다.

:::example {id="components/range-slider/label-position" label="값 레이블 위치"}
:::

### 트랙 채우기

한 손잡이의 기본 채움 구간은 최솟값부터 손잡이까지입니다. ‘이상’ 조건에는 `data-connect="upper"`로 손잡이부터 최댓값까지 채웁니다. 손잡이가 두 개면 둘 사이를 채웁니다.

:::example {id="components/range-slider/connect" label="트랙 채우기"}
:::

### 단계와 정밀도

`data-step`로 단계를 지정하며 지수 표기(`1e-3`)도 허용합니다. 값의 소수 자릿수는 단계에서 가져옵니다. `data-precision`는 보이는 정밀도만 바꾸고 이벤트와 보조 기술에는 원래 값을 제공합니다. 표기는 페이지 언어를 따릅니다. `data-locale`로 언어를 바꾸거나 연도나 코드에는 `data-grouping="false"`로 자릿수 구분자를 생략하세요.

:::example {id="components/range-slider/precision" label="단계와 정밀도"}
:::

### 키보드 조작

기본적으로 손잡이가 포커스를 받습니다. 방향키는 한 단계, Home과 End는 양 끝, PageUp·PageDown 및 Shift+방향키는 큰 단계(기본 10단계 또는 `data-page-step` 값)만큼 이동합니다. `data-keyboard="false"`는 손잡이를 탭 순서에서 제외합니다. 옆의 입력란처럼 키보드로 같은 값을 입력할 다른 수단이 있을 때만 사용하세요.

:::example {id="components/range-slider/keyboard" label="키보드 조작을 지원하는 손잡이와 제외된 손잡이"}
:::

### 단계 눈금

`data-ticks="true"`는 20단계 이하일 때 각 단계에 점을 표시합니다. 장식용 점은 보조 기술에서 숨깁니다.

:::example {id="components/range-slider/ticks" label="단계 눈금"}
:::

## 상태

비활성 상태는 블록 속성으로 설정합니다. 포커스, 드래그, 마우스 오버는 컴포넌트가 처리합니다.

### 비활성

블록의 `disabled` 속성이나 `disabled` 클래스는 트랙과 손잡이를 흐리게 표시합니다. 손잡이에 `aria-disabled="true"`가 적용되고 탭 순서에서 제외됩니다. 스크립트는 초기화할 때 이 상태를 읽습니다. 이후 바꾸려면 `SF.RangeSlider.unbind`와 `SF.RangeSlider.bind`로 다시 초기화하세요.

:::example {id="components/range-slider/state-disabled" label="비활성 슬라이더"}
:::

### 읽기 전용

블록의 `readonly` 속성, `readonly` 또는 `data-readonly="true"` 클래스를 지정하면 손잡이는 포커스를 받지만 마우스나 키보드로 값을 바꿀 수 없습니다. 손잡이에 `aria-readonly="true"`가 적용됩니다.

:::example {id="components/range-slider/state-readonly" label="읽기 전용"}
:::

### 포커스

Tab으로 이동하면 `:focus-visible`에 따라 손잡이에 포커스 링이 나타납니다. 예제에서는 손잡이가 동적으로 생성되므로 짧은 스크립트로 `focus-visible` 클래스를 추가합니다.

:::example {id="components/range-slider/state-focus" label="포커스된 손잡이"}
:::

## 접근성

- 각 손잡이는 `aria-valuemin`, `aria-valuemax`, `aria-valuenow`와 접두사·접미사를 포함한 `aria-valuetext`를 가진 `role="slider"`입니다. 두 손잡이의 허용 범위는 서로의 위치와 `data-margin`를 반영합니다.
- 블록에 `aria-label` 또는 `aria-labelledby`로 접근 가능한 이름을 제공하세요. 두 손잡이에는 `data-lower-label`와 `data-upper-label`를 지정합니다.
- 방향키는 한 단계씩 이동하고, Home과 End는 경곗값으로 이동합니다. 오른쪽에서 왼쪽으로 쓰는 경우 좌우 방향키 동작이 반대입니다.
- 정확한 값이 필요하면 슬라이더 옆에 입력란도 제공하세요.
- `prefers-reduced-motion`에서는 손잡이가 애니메이션 없이 이동합니다. 강제 색상 모드에서는 트랙과 손잡이에 시스템 색상을 사용합니다.

## JavaScript

슬라이더는 블록에서 버블링하는 이벤트로 움직임을 알립니다. `detail`에는 `value`(숫자 또는 숫자 두 개의 배열), `values`(항상 배열), `handle`(손잡이 번호), `component`(블록)가 들어갑니다.

| 이벤트 | 발생 시점 |
|:---|:---|
| `sf-range-slider-start` | 손잡이 이동 시작 |
| `sf-range-slider-update` | 이동 중 값 변경 |
| `sf-range-slider-end` | 이동 종료 |
| `sf-range-slider-set`, `sf-range-slider-change` | 값 설정 완료 |
| `change` | 사용자가 값을 설정함. `setValue`로는 발생하지 않음 |

이 예제에서는 손잡이를 놓을 때 선택한 예산 범위로 프로젝트를 필터링합니다.

:::example {id="components/range-slider/change" label="예산 필터" preview=sandbox log="change sf-range-slider-end" log_open=false}
:::

코드에서 `SF.RangeSlider`로 슬라이더를 제어할 수 있습니다.

| 함수 | 동작 |
|:---|:---|
| `SF.RangeSlider.getValue(root)` | 숫자 또는 숫자 두 개의 배열로 값을 반환합니다. |
| `SF.RangeSlider.setValue(root, value)` | 숫자, 배열 또는 `"20,80"` 문자열로 값을 지정합니다. |
| `SF.RangeSlider.bind(root)` | 예를 들어 `unbind` 후 슬라이더를 다시 초기화하고 반환합니다. |
| `SF.RangeSlider.unbind(root)` | 슬라이더를 해제하고 마크업을 비웁니다. |

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-range-slider` |
| 구성 요소 | `sf-range-slider-base`, `sf-range-slider-field`, `sf-range-slider-field-box`, `sf-range-slider-field-dash`, `sf-range-slider-field-input`, `sf-range-slider-field-ruler`, `sf-range-slider-field-unit`, `sf-range-slider-field-word`, `sf-range-slider-group`, `sf-range-slider-group--field`, `sf-range-slider-group--size-1`, `sf-range-slider-group--size-1/2`, `sf-range-slider-group--size-2`, `sf-range-slider-handle`, `sf-range-slider-handle--dragging`, `sf-range-slider-handle-lower`, `sf-range-slider-handle-upper`, `sf-range-slider-head`, `sf-range-slider-hint`, `sf-range-slider-label`, `sf-range-slider-labels`, `sf-range-slider-labels--bottom`, `sf-range-slider-labels--merged`, `sf-range-slider-labels--top`, `sf-range-slider-line`, `sf-range-slider-name`, `sf-range-slider-name-unit`, `sf-range-slider-origin`, `sf-range-slider-output`, `sf-range-slider-progress`, `sf-range-slider-progress-line`, `sf-range-slider-scale`, `sf-range-slider-scale-mark`, `sf-range-slider-scale-mark--end`, `sf-range-slider-scale-mark--start`, `sf-range-slider-tick`, `sf-range-slider-ticks`, `sf-range-slider-touch-area`, `sf-range-slider-track`, `sf-range-slider-track-column`, `sf-range-slider-visual` |
| 크기 | `sf-range-slider--size-1`, `sf-range-slider--size-1/2`, `sf-range-slider--size-2` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-range-slider`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-range-slider-track-color` | 선택 영역 밖의 트랙 채우기입니다. | `var(--sf-outline)` |
| `--sf-range-slider-fill-color` | 선택된 트랙 구간의 채우기입니다. | `var(--sf-primary)` |
| `--sf-range-slider-handle-color` | 기본 손잡이 원의 색상입니다. 비활성 상태는 별도 색상을 사용합니다. | `var(--sf-primary)` |
| `--sf-range-slider-handle-inner-color` | 속이 빈 손잡이의 가운데 색상입니다. 지정하지 않으면 단색 원이 되고 지정하면 가운데를 해당 색으로 채웁니다. | `transparent` |
| `--sf-range-slider-value-color` | 일반 텍스트나 도구 설명으로 표시한 값의 색상입니다. | `var(--sf-on-surface)` |

```css
.sf-range-slider {
  --sf-range-slider-track-color: var(--sf-outline);
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-range-slider`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-range-slider--hit` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-range-slider .sf-range-slider-touch-area`의 값은 `max(var(--sf-range-slider--row, var(--sf-ui-1--control-height)), var(--sf-ui-2--control-height))`입니다. | `top`, `bottom`, `inset-block`, `left`, `right`, `inset-inline` |
| `--sf-range-slider--label-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-range-slider-group--size-1/2`의 값은 `var(--sf-text-height-1/3)`입니다. | `line-height`, `height`, `block-size` |
| `--sf-range-slider--label-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-range-slider-group--size-1/2`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-range-slider--row` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-range-slider-group--size-1/2`의 값은 `var(--sf-ui-1/2--control-height)`입니다. | `min-height`, `min-block-size`, `--sf-range-slider--hit`, `height`, `block-size` |
| `--sf-range-slider--space-x` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-range-slider-group--size-1/2`의 값은 `var(--sf-ui-1/2--space-x)`입니다. | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-range-slider--text-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-range-slider-group--size-1/2`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-range-slider--text-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-range-slider-group--size-1/2`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |

## 관련 문서

- [스마트 범위 슬라이더 컴포넌트](/ko/smart/forms/range-slider/)
