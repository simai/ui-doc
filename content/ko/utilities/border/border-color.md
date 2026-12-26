---
title: "테두리 색상"
description: "테두리에 테마 색상 역할을 지정해 밝은 테마와 어두운 테마에 맞게 색을 바꿉니다."
---

# 테두리 색상

`border-{색상}` 클래스는 테마 역할로 `border-color`를 설정합니다. 일반 구분선에는 `border-outline-variant`, 입력 필드의 테두리에는 `border-outline`를 사용하세요. 선택, 오류 또는 성공을 표시하려면 강조 또는 상태 역할을 사용하세요.

## 예제

### 역할

주요 테두리 역할입니다. 각 예제 아래에는 색상 클래스를 표시했습니다. 두께는 `border-4`로 설정했습니다.

:::example {id="utilities/border/border-color" label="테두리 색상 역할"}
:::

### 은은한 색상과 표면 색상

`-container`와 `-transparent-overlay`는 각 역할의 연한 색으로 테두리를 그립니다. 표면 색상은 페이지 배경과 같아서 색이 채워진 영역 위에서는 둘레가 잘려 나간 것처럼 보입니다.

:::example {id="utilities/border/border-color-soft" label="-container, -transparent-overlay 및 표면 색상"}
:::

### 상태

접두사가 붙은 색상은 해당 상태에서만 적용됩니다. 필드에 포인터를 올린 뒤 클릭하고, 버튼은 누른 상태로 유지해 보세요.

:::example {id="utilities/border/border-color-states" label="hover:, focus: 및 active:"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `border-{값}` | `border-color: var(--sf-{값})` | `transparent`, `current`, `outline` |
| `border-outline-variant` | `border-color: var(--sf-outline-variant)` | — |
| `border-surface-{값}` | `border-color: var(--sf-surface-{값})` | `page`, `area`, `veil`, `inverse` |
| `border-{값}-container` | `border-color: var(--sf-{값}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-{값}-container-strong` | `border-color: var(--sf-{값}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-on-surface` | `border-color: var(--sf-on-surface)` | — |
| `border-on-surface-variant` | `border-color: var(--sf-on-surface-variant)` | — |
| `border-{값}` | `border-color: var(--sf-{값}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

변경 기록 `utility-c17-legacy-palette-classes` 항목의 다른 클래스는 지원이 종료될 예정이며 2027-01-01까지 동작합니다. 새 마크업에는 색조가 가장 가까운 역할 클래스를 사용하세요. 예: `border-on-surface`([프로젝트 업데이트 방법](/ko/guide/connection/updating/)).

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `active:`, `focus:`, `hover:` 상태를 지원합니다. 예: `active:border-transparent`.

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
| `--sf-hue-outline` | 테마에서 지정 |

## 사용 방법

### 선택 기준

| 작업 | 클래스 |
| :--- | :--- |
| 은은한 카드 테두리나 구분선 | `border-outline-variant` |
| 입력 필드 테두리나 뚜렷한 윤곽선 | `border-outline` |
| 선택한 요소, 포커스 | `border-primary` |
| 오류, 경고, 성공, 정보 | `border-error`, `border-warning`, `border-success`, `border-info` |
| 글자색과 같은 테두리 | `border-current` |
| 단색 배경과 아바타 사이를 구분하는 여백 효과 | `border-surface-area`, `border-surface-page` |
| 크기를 유지하는 투명 테두리 | `border-transparent` |

색상 클래스만으로는 테두리가 생기지 않습니다. 두께는 [테두리 두께](/ko/utilities/border/border-width/) 클래스로 설정하세요. 코어의 `border`는 `outline-variant` 색상의 1px 테두리를 만들고, 색상 클래스를 추가하면 이를 다시 칠합니다.

```html
<div class="border border-primary radius-surface p-3">선택한 요금제</div>
<input class="border-1 border-outline hover:border-on-surface-variant focus:border-primary">
```

### 이웃 요소를 밀지 않는 테두리

특정 상태에서만 테두리가 보여야 한다면 기본 상태에 투명한 테두리를 지정하세요. 상태가 바뀌어도 요소 크기가 유지됩니다.

```html
<button class="border-2 border-transparent hover:border-primary">요금제</button>
```

## 제약 사항

- 화면 너비 접두사는 없으며 `hover:`, `focus:` 및 `active:` 상태를 지원합니다.
- 스크린 리더는 테두리 색상에서 상태를 알 수 없습니다. 필드의 오류를 오류 메시지 텍스트와 연결하세요.

## 관련 문서

- [테두리 두께](/ko/utilities/border/border-width/)
- [테두리 스타일](/ko/utilities/border/border-style/)
- [모서리 반경](/ko/utilities/border/border-radius/)
- [테두리](/ko/guide/size-and-type/borders-and-radii/#테두리)
