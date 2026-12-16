---
title: "외곽선 색상"
description: "테마 색상 역할로 요소 외곽선을 칠합니다. 포인터를 올리거나 포커스를 주거나 누를 때의 색상도 지정할 수 있습니다."
---

# 외곽선 색상

`outline-{색상}` 클래스는 테두리 바깥에 그려지는 외곽선 색상인 `outline-color`를 지정합니다. 외곽선은 레이아웃 공간을 차지하지 않습니다. 외곽선 두께 및 스타일 클래스와 함께 사용하면 이웃 요소를 밀지 않고 요소를 강조할 수 있습니다.

## 예제

### 역할

각 예제 아래에 색상 클래스를 표시했습니다. `outline outline-2`로 외곽선을 표시하고 `outline-offset-2`로 간격을 두었습니다.

:::example {id="utilities/outline/outline-color" label="외곽선 색상 역할"}
:::

### 상태

접두사가 붙은 색상은 해당 상태에서만 적용됩니다. 첫 번째 버튼에 포인터를 올리고 두 번째 버튼에는 Tab 키로 포커스를 옮긴 뒤 세 번째 버튼을 길게 눌러 보세요.

:::example {id="utilities/outline/outline-color-states" label="hover:, focus-visible: 및 active:"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `outline-transparent` | `outline-color: var(--sf-transparent)` | — |
| `outline-current` | `outline-color: var(--sf-current)` | — |
| `outline-outline` | `outline-color: var(--sf-outline)` | — |
| `outline-outline-variant` | `outline-color: var(--sf-outline-variant)` | — |
| `outline-primary` | `outline-color: var(--sf-primary-outline)` | — |
| `outline-secondary` | `outline-color: var(--sf-secondary-outline)` | — |
| `outline-tertiary` | `outline-color: var(--sf-tertiary-outline)` | — |
| `outline-error` | `outline-color: var(--sf-error-outline)` | — |
| `outline-warning` | `outline-color: var(--sf-warning-outline)` | — |
| `outline-success` | `outline-color: var(--sf-success-outline)` | — |
| `outline-info` | `outline-color: var(--sf-info-outline)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `active:`, `focus-visible:`, `focus:` 및 `hover:` 상태를 지원합니다. 예: `active:outline-transparent`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## 사용 방법

| 작업 | 클래스 |
| :--- | :--- |
| 은은한 외곽선 | `outline-outline-variant` |
| 눈에 잘 띄는 중립색 외곽선 | `outline-outline` |
| 강조, 선택 | `outline-primary` |
| 상태 | `outline-error`, `outline-warning`, `outline-success` |
| 글자색 | `outline-current` |
| 보이지 않는 외곽선 | `outline-transparent` |

기본 외곽선 스타일이 `none`이므로 색상 클래스만으로는 그려지지 않습니다. 코어의 `outline`는 `outline-variant` 색상의 1px 실선을 만듭니다. 색상 클래스로 색을 바꾸고 [두께](/ko/utilities/outline/outline-width/) 클래스로 두께를 조절할 수 있습니다.

```html
<div class="outline outline-2 outline-offset-2 outline-primary radius-surface">선택한 카드</div>
```

### 포커스

코어는 키보드 포커스(`:focus-visible`)의 외곽선을 `--sf-focus--*` 토큰으로 그립니다. 특정 요소만 색을 바꾸려면 `focus-visible:outline-*`를 사용하고 프로젝트 전체를 바꾸려면 토큰을 변경하세요.

## 제약 사항

- `focus:`는 마우스로 클릭해도 적용됩니다. 키보드 포커스에만 적용하려면 `focus-visible:`를 사용하세요.
- 화면 너비 접두사를 지원하지 않습니다.
- 최신 브라우저는 외곽선도 요소의 모서리 반경을 따릅니다. 구형 브라우저에서는 직사각형일 수 있습니다.

## 관련 문서

- [외곽선 두께](/ko/utilities/outline/outline-width/)
- [외곽선 스타일](/ko/utilities/outline/outline-style/)
- [외곽선 간격](/ko/utilities/outline/outline-offset/)
- [포커스](/ko/guide/size-and-type/focus/)
