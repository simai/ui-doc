---
title: "플레이스홀더 색상"
description: "비어 있는 입력 필드의 안내 문구에 테마 역할 색상을 적용합니다. 포인터를 올리거나 포커스를 받는 상태도 지정할 수 있습니다."
---

# 플레이스홀더 색상

`placeholder-*` 클래스는 필드가 비어 있을 때 표시하는 안내 문구(`::placeholder`)의 색상을 지정합니다. 배경에 맞춰 가독성을 확보하거나 상태에 따라 안내 문구 색상을 바꿀 때 사용하세요.

## 예제

### 역할

필드 아래에는 안내 문구 클래스를 표시했습니다. `bg-primary` 배경에는 짝을 이루는 `placeholder-on-primary` 역할을 사용했습니다.

:::example {id="utilities/forms/placeholder-color" label="역할별 플레이스홀더 색상"}
:::

### 포인터 및 포커스 상태

접두사가 붙은 색상은 해당 상태에서만 적용됩니다. 첫 번째 필드에 포인터를 올려 보세요. 두 번째 필드를 클릭하면 안내 문구가 사라집니다.

:::example {id="utilities/forms/placeholder-color-states" label="hover:placeholder-* 및 focus:placeholder-*"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `placeholder-{값}` | `.placeholder-{값}::-webkit-input-placeholder { color: var(--sf-{값}) }; .placeholder-{값}::-moz-placeholder { color: var(--sf-{값}) }; .placeholder-{값}:-ms-input-placeholder { color: var(--sf-{값}) }; .placeholder-{값}::-ms-input-placeholder { color: var(--sf-{값}) }; .placeholder-{값}::placeholder { color: var(--sf-{값}) }` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{값}` | `.placeholder-on-{값}::-webkit-input-placeholder { color: var(--sf-on-{값}) }; .placeholder-on-{값}::-moz-placeholder { color: var(--sf-on-{값}) }; .placeholder-on-{값}:-ms-input-placeholder { color: var(--sf-on-{값}) }; .placeholder-on-{값}::-ms-input-placeholder { color: var(--sf-on-{값}) }; .placeholder-on-{값}::placeholder { color: var(--sf-on-{값}) }` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-surface-{값}` | `.placeholder-on-surface-{값}::-webkit-input-placeholder { color: var(--sf-on-surface-{값}) }; .placeholder-on-surface-{값}::-moz-placeholder { color: var(--sf-on-surface-{값}) }; .placeholder-on-surface-{값}:-ms-input-placeholder { color: var(--sf-on-surface-{값}) }; .placeholder-on-surface-{값}::-ms-input-placeholder { color: var(--sf-on-surface-{값}) }; .placeholder-on-surface-{값}::placeholder { color: var(--sf-on-surface-{값}) }` | `fixed`, `variant`, `inverse`, `disabled` |
| `placeholder-on-surface-inverse-fixed` | `.placeholder-on-surface-inverse-fixed::-webkit-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-moz-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed:-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::placeholder { color: var(--sf-on-surface-inverse-fixed) }` | — |
| `placeholder-on-{값}-container` | `.placeholder-on-{값}-container::-webkit-input-placeholder { color: var(--sf-on-{값}-container) }; .placeholder-on-{값}-container::-moz-placeholder { color: var(--sf-on-{값}-container) }; .placeholder-on-{값}-container:-ms-input-placeholder { color: var(--sf-on-{값}-container) }; .placeholder-on-{값}-container::-ms-input-placeholder { color: var(--sf-on-{값}-container) }; .placeholder-on-{값}-container::placeholder { color: var(--sf-on-{값}-container) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{값}-container-graphic` | `.placeholder-on-{값}-container-graphic::-webkit-input-placeholder { color: var(--sf-on-{값}-container-graphic) }; .placeholder-on-{값}-container-graphic::-moz-placeholder { color: var(--sf-on-{값}-container-graphic) }; .placeholder-on-{값}-container-graphic:-ms-input-placeholder { color: var(--sf-on-{값}-container-graphic) }; .placeholder-on-{값}-container-graphic::-ms-input-placeholder { color: var(--sf-on-{값}-container-graphic) }; .placeholder-on-{값}-container-graphic::placeholder { color: var(--sf-on-{값}-container-graphic) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `focus:` 및 `hover:` 상태를 지원합니다. 예: `focus:placeholder-transparent`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |

## 사용 방법

안내 문구는 보조 텍스트이므로 일반 표면에는 `placeholder-on-surface-variant`를 사용합니다. 역할별 배경이나 컨테이너 위의 필드에는 짝을 이루는 `placeholder-on-*` 역할을 사용하세요. 예를 들어 `bg-primary` 위에는 `placeholder-on-primary`, `bg-error-container` 위에는 `placeholder-on-error-container`입니다.

```html
<input class="bg-surface-area color-on-surface placeholder-on-surface-variant focus:placeholder-transparent"
       placeholder="이름과 성">
```

`focus:placeholder-transparent`는 필드가 포커스를 받으면 안내 문구를 숨깁니다. 색상과 별도로 투명도를 지정하려면 [`placeholder-opacity-*`](/ko/utilities/forms/placeholder-opacity/) 클래스를 사용하세요.

## 제약 사항

- 안내 문구는 입력하면 사라지고 스크린 리더가 항상 읽지는 않으므로 필드 레이블을 대신할 수 없습니다. `label` 또는 `aria-label`로 레이블을 제공하세요.
- 밝은 입력 필드 위의 밝은 안내 문구는 명암비가 4.5:1에 미치지 못할 수 있습니다. 밝은 테마와 어두운 테마에서 모두 확인하세요.
- 화면 너비 접두사를 지원하지 않습니다.

## 관련 문서

- [플레이스홀더 불투명도](/ko/utilities/forms/placeholder-opacity/)
- [글자색](/ko/utilities/text-formatting/text-color/)
- [입력 필드](/ko/components/forms/inputs/)
