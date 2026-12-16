---
title: "글자색"
description: "밝은 테마와 어두운 테마에 맞게 바뀌는 테마 역할 색상을 텍스트에 적용합니다."
---

# 글자색

`color-*` 클래스는 표면 위의 텍스트(`color-on-surface`), 강조 및 상태 역할(`color-primary`, `color-error`), 색상 배경 위 텍스트의 역할을 지정합니다. 테마를 바꾸면 역할 색상도 달라집니다. 팔레트의 개별 단계에는 클래스가 없습니다. 역할에 없는 색조는 [고정 팔레트](/ko/guide/colour/palettes/#고정-팔레트)에서 가져오세요.

## 예제

### 표면 위의 텍스트

일반 표면의 세 가지 텍스트 단계, 반전 표면의 텍스트, 테마에 따라 바뀌지 않는 두 색상을 비교합니다. 테마를 전환해 보세요. 역할 색상은 바뀌지만 `-fixed`는 그대로입니다.

:::example {id="utilities/text-formatting/text-color" label="표면 텍스트 역할"}
:::

### 강조와 상태

일반 표면에 적용한 강조 및 상태 역할입니다.

:::example {id="utilities/text-formatting/text-color-accent" label="강조 및 상태 역할"}
:::

### 색상 배경 위의 텍스트

`color-on-*` 역할은 짝을 이루는 `bg-*` 배경 위에서 읽기 좋은 색을 제공합니다.

:::example {id="utilities/text-formatting/text-color-on-fill" label="color-on-* 색상 배경 위"}
:::

### 컨테이너 위의 텍스트와 아이콘

은은한 `bg-*-container` 컨테이너에서 텍스트는 `color-on-*-container`, 아이콘은 `color-on-*-container-graphic`를 사용합니다.

:::example {id="utilities/text-formatting/text-color-on-container" label="color-on-*-container 및 -graphic"}
:::

### 상태

접두사는 해당 상태에서만 색을 적용합니다. 첫 예제에는 포인터를 올리고 두 번째는 Tab 키나 클릭으로 포커스를 준 뒤 세 번째는 길게 눌러 보세요.

:::example {id="utilities/text-formatting/text-color-states" label="hover:, focus: 및 active:"}
:::

### 특수 값

`color-inherit`와 `color-current`는 버튼처럼 자체 색상을 갖는 요소가 부모의 색상을 사용하게 합니다. `color-transparent`는 텍스트를 보이지 않게 합니다.

:::example {id="utilities/text-formatting/text-color-keywords" label="color-inherit, color-current, color-transparent"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `color-{값}` | `color: var(--sf-{값})` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{값}` | `color: var(--sf-on-{값})` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-surface-{값}` | `color: var(--sf-on-surface-{값})` | `fixed`, `variant`, `inverse`, `disabled` |
| `color-on-surface-inverse-fixed` | `color: var(--sf-on-surface-inverse-fixed)` | — |
| `color-on-{값}-container` | `color: var(--sf-on-{값}-container)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{값}-container-graphic` | `color: var(--sf-on-{값}-container-graphic)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

변경 기록 `utility-c17-legacy-palette-classes` 항목의 다른 클래스는 지원이 종료될 예정이며 2027-01-01까지 동작합니다. 새 마크업에는 색조가 가장 가까운 역할 클래스를 사용하세요. 예: `color-on-surface`([프로젝트 업데이트 방법](/ko/guide/connection/updating/)).

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `active:`, `focus:`, `hover:` 상태를 지원합니다. 예: `active:color-transparent`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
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
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-hue` | 테마에서 지정 |
| `--sf-on-hue` | 테마에서 지정 |
| `--sf-on-hue-container` | 테마에서 지정 |
| `--sf-on-hue-container-graphic` | 테마에서 지정 |

## 사용 방법

### 표면 위의 텍스트

일반 표면의 텍스트에는 세 단계가 있습니다.

| 클래스 | 용도 |
|:---|:---|
| `color-on-surface` | 본문 |
| `color-on-surface-variant` | 보조 텍스트: 설명, 레이블, 메타데이터 |
| `color-on-surface-inverse` | 반전 표면 `bg-surface-inverse` 위의 텍스트 |

```html
<article class="bg-surface-page">
  <h2 class="color-on-surface">제목 및 본문</h2>
  <p class="color-on-surface-variant">보조 설명 또는 메타데이터</p>
</article>
```

`color-on-surface-fixed`와 `color-on-surface-inverse-fixed`는 테마를 바꿔도 변하지 않습니다. 사진처럼 바뀌지 않는 배경 위의 텍스트에 사용합니다.

### 강조 및 상태

`color-primary`, `color-secondary`, `color-tertiary`는 강조 역할이고 `color-success`, `color-warning`, `color-error`는 상태 역할입니다. `color-on-surface-disabled`는 비활성 요소의 글자색입니다. 정보 메시지에는 `color-info`를 사용하세요.

배경과 짝을 이루는 역할을 사용하세요. `bg-primary` 위에는 `color-on-primary`, `bg-primary-container` 위에는 `color-on-primary-container`입니다. 중첩 요소에 `color-on-primary`를 적용해도 같은 원칙입니다. 강한 `bg-<역할>` 배경에서는 배경색이 아니라 그 위의 글자색을 사용합니다. 색이 있는 배지 안의 인라인 `code`는 배지 색에서 글자색과 배경색을 얻으므로 별도 색상 클래스가 필요 없습니다. `-graphic`로 끝나는 변형은 컨테이너 위의 아이콘과 그래픽용입니다. 텍스트에는 이 접미사가 없는 변형을 사용하세요.

```html
<div class="bg-error-container p-2">
  <i class="sf-icon color-on-error-container-graphic" aria-hidden="true">error</i>
  <span class="color-on-error-container">저장하지 못했습니다</span>
</div>
```

### 상태

`hover:`, `focus:`, `active:` 접두사는 각각 포인터를 올리거나 포커스를 주거나 누를 때 색상을 바꿉니다. `focus:`는 마우스 클릭을 포함한 모든 포커스에 적용됩니다.

```html
<a class="color-on-surface hover:color-primary" href="/ru/">문서</a>
```

## 제약 사항

- `color-secondary`는 강조 역할이며 텍스트 중요도 단계가 아닙니다. 보조 텍스트에는 `color-on-surface-variant`를 사용하세요.
- `--sf-surface-disabled`는 거의 투명한 비활성 요소 배경색이므로 글자색으로 사용하면 읽기 어렵습니다. 비활성 텍스트 색상은 `color-on-surface-disabled`입니다.
- `--sf-on-surface-muted` 토큰에는 기본 제공 클래스가 없습니다. `--sf-on-surface-variant`보다 약한 단계가 필요하면 프로젝트에서 클래스를 정의하고 두 테마의 대비를 확인하세요.

  ```css
  .color-on-surface-muted {
    color: var(--sf-on-surface-muted);
  }
  ```

- 화면 너비 접두사가 없으므로 너비에 따라 글자색이 바뀌지 않습니다.
- 색상만으로 의미를 전달하지 마세요. 오류와 성공에는 텍스트나 아이콘도 사용하세요.

## 관련 문서

- [색상 역할](/ko/guide/colour/colour-roles/)
- [색상과 테마](/ko/guide/colour/palettes/)
- [배경색](/ko/utilities/background/background-color/)
