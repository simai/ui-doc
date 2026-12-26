---
title: "선택 링"
description: "그림자로 요소 둘레에 링을 그립니다. 요소의 크기를 유지하면서 링의 두께와 색상을 지정합니다."
---

# 선택 링

`ring-{n}` 클래스는 `box-shadow` 속성으로 요소 주위에 단색 링을 그리고 `ring-{색상}` 클래스는 그 색을 지정합니다. 링은 공간을 차지하지 않으므로 다른 요소를 밀지 않습니다. 선택한 요금제, 카드, 색상 견본을 강조할 때 사용하세요.

이 클래스로 키보드 포커스를 그리지 마세요. Framework가 모든 요소에 일관된 포커스 표시를 적용합니다([포커스](/ko/guide/size-and-type/focus/) 참고).

## 예제

### 두께

각 예제 아래에 두께 클래스를 표시했습니다. 색상은 `ring-primary`로 지정했습니다.

:::example {id="utilities/outline/ring" label="ring-0 … ring-4"}
:::

### 색상

각 예제 아래에 색상 클래스를 표시했습니다. 두께는 `ring-2`로 지정했습니다.

:::example {id="utilities/outline/ring-color" label="링 색상"}
:::

### 상태

접두사가 없는 링은 선택된 항목을 표시합니다. `hover:` 접두사는 포인터가 있을 때만 링을 표시합니다. 두 번째 카드에 포인터를 올려 보세요.

:::example {id="utilities/outline/ring-states" label="선택 및 hover:"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `ring-{값}` | `--sf-ring-color: var(--sf-{값})` | `transparent`, `current`, `outline` |
| `ring-outline-variant` | `--sf-ring-color: var(--sf-outline-variant)` | — |
| `ring-surface-{값}` | `--sf-ring-color: var(--sf-surface-{값})` | `page`, `area`, `veil`, `inverse` |
| `ring-{값}-container` | `--sf-ring-color: var(--sf-{값}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-{값}-container-strong` | `--sf-ring-color: var(--sf-{값}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-on-surface` | `--sf-ring-color: var(--sf-on-surface)` | — |
| `ring-on-surface-variant` | `--sf-ring-color: var(--sf-on-surface-variant)` | — |
| `ring-{값}` | `--sf-ring-color: var(--sf-{값}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{값}` | `--sf-ring-offset-color: var(--sf-{값})` | `transparent`, `current`, `outline` |
| `ring-offset-outline-variant` | `--sf-ring-offset-color: var(--sf-outline-variant)` | — |
| `ring-offset-surface-{값}` | `--sf-ring-offset-color: var(--sf-surface-{값})` | `page`, `area`, `veil`, `inverse` |
| `ring-offset-{값}-container` | `--sf-ring-offset-color: var(--sf-{값}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{값}-container-strong` | `--sf-ring-offset-color: var(--sf-{값}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-on-surface` | `--sf-ring-offset-color: var(--sf-on-surface)` | — |
| `ring-offset-on-surface-variant` | `--sf-ring-offset-color: var(--sf-on-surface-variant)` | — |
| `ring-offset-{값}` | `--sf-ring-offset-color: var(--sf-{값}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-1` | `--sf-ring-offset-width: var(--sf-line--border)` | — |
| `ring-offset-2` | `--sf-ring-offset-width: var(--sf-line--indicator)` | — |
| `ring-offset-3` | `--sf-ring-offset-width: var(--sf-a3)` | — |
| `ring-offset-4` | `--sf-ring-offset-width: var(--sf-a4)` | — |
| `ring-offset-0` | `--sf-ring-offset-width: var(--sf-0)` | — |
| `ring-1` | `--sf-ring-width: var(--sf-line--border); --sf-ring-shadow:
var(--sf-ring-inset, ) 0 0 0 calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px)) color-mix( in srgb, transparent, var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))) calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%) ), 0 0 0 var(--sf-ring-offset-width, 0px) var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-2` | `--sf-ring-width: var(--sf-line--indicator); --sf-ring-shadow:
var(--sf-ring-inset, ) 0 0 0 calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px)) color-mix( in srgb, transparent, var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))) calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%) ), 0 0 0 var(--sf-ring-offset-width, 0px) var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-0` | `--sf-ring-width: var(--sf-0); --sf-ring-shadow:
var(--sf-ring-inset, ) 0 0 0 calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px)) color-mix( in srgb, transparent, var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))) calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%) ), 0 0 0 var(--sf-ring-offset-width, 0px) var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `focus-visible:`, `focus:`, `hover:` 상태를 지원합니다. 예: `focus-visible:ring-transparent`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-veil` | `light-dark(var(--sf-black--alfa-8), var(--sf-white--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |
| `--sf-ring-inset` | 테마에서 지정 |
| `--sf-focus--color` | `var(--sf-focus)` |
| `--sf-focus` | `light-dark(var(--sf-primary-50), var(--sf-primary-90))` |
| `--sf-ring--alpha` | 테마에서 지정 |
| `--sf-ring--alfa` | 테마에서 지정 |
| `--sf-place-shadow` | 테마에서 지정 |

## 사용 방법

### 링 구성하기

| 작업 | 클래스 |
| :--- | :--- |
| 두께 | `ring-1` … `ring-4`는 1~4px, `ring-0`는 링 제거 |
| 색상 | `ring-primary`, `ring-error`, `ring-outline` 등의 색상 역할 |
| 요소 안쪽의 링 | [`ring-inset`](/ko/utilities/outline/ring-inset/) |
| 투명도 | [`ring-opacity-*`](/ko/utilities/outline/ring-opacity/) |

색상 클래스가 없으면 링이 그려지지 않으므로 두께와 색상을 함께 지정하세요.

```html
<div class="ring-2 ring-primary radius-surface">선택한 요금제</div>
```

### 링이 나타나는 조건

| 접두사 | 적용 시점 |
| :--- | :--- |
| `hover:` | 포인터를 올렸을 때 |
| `focus-visible:`, `focus:` | 포커스를 받았을 때. Framework가 포커스를 표시하므로 그 위에 링을 겹치지 마세요 |

### 링과 그림자

링은 `box-shadow`로 그립니다. 같은 요소에 링 클래스와 [요소 그림자](/ko/utilities/shadows/element-shadow/) 클래스를 적용하면 서로 덮어써서 CSS에서 뒤에 선언된 쪽만 남습니다. 그림자가 있는 카드에 선택 링을 표시하려면 바깥 요소를 추가하거나 [`outline-*`](/ko/utilities/outline/outline-color/) 외곽선을 사용하세요.

## 제약 사항

- 색상 클래스가 없으면 링이 그려지지 않습니다. 코어의 링 색상 변수가 비어 있고 글자색이 대체값으로 적용되지 않기 때문입니다.
- 이 릴리스의 `ring-offset-{n}` 클래스는 여백을 남기지 않습니다. 여백 두께만큼 링이 두꺼워지고 `ring-offset-{색상}` 색상은 링 아래에 가려집니다. `ring-offset-0`는 링 전체를 제거합니다. 간격이 있는 링에는 [`outline-offset-*`](/ko/utilities/outline/outline-offset/)를 적용한 외곽선을 사용하세요.
- 화면 너비 접두사를 지원하지 않습니다.

## 관련 문서

- [안쪽 링](/ko/utilities/outline/ring-inset/)
- [링 투명도](/ko/utilities/outline/ring-opacity/)
- [외곽선 색상](/ko/utilities/outline/outline-color/)
- [포커스](/ko/guide/size-and-type/focus/)
