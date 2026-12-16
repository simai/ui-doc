---
title: "구분선 색상"
description: "컨테이너 안에서 이웃한 요소 사이의 선에 테마 색상 역할을 적용합니다."
---

# 구분선 색상

컨테이너에 `divider-{색상}` 클래스를 적용하면 [구분선 두께](/ko/utilities/divider/divider-width/) 클래스로 그린 선의 색을 지정할 수 있습니다. 은은한 목록에는 `divider-outline-variant`, 선명한 목록에는 `divider-outline`를 사용하세요. 선으로 의미를 전달할 때는 강조 또는 상태 역할을 사용하세요.

## 예제

### 역할

`divider-y-2`를 적용한 목록입니다. 각 목록 아래에는 색상 클래스를 표시했습니다.

:::example {id="utilities/divider/divider-color" label="구분선 색상 역할"}
:::

### 포인터를 올렸을 때

`hover:` 접두사를 붙이면 컨테이너에 포인터를 올렸을 때 색상이 바뀝니다. 목록 위에 포인터를 올려 보세요.

:::example {id="utilities/divider/divider-color-hover" label="hover:divider-primary"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `divide-transparent` (`.divide-transparent > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-transparent) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-current` (`.divide-current > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-current) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline` (`.divide-outline > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline-variant` (`.divide-outline-variant > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline-variant) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-primary` (`.divide-primary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-primary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-secondary` (`.divide-secondary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-secondary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-tertiary` (`.divide-tertiary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-tertiary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-error` (`.divide-error > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-error-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-warning` (`.divide-warning > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-warning-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-success` (`.divide-success > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-success-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-info` (`.divide-info > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-info-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `hover:` 상태를 지원합니다. 예: `hover:divider-transparent`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-divider--alfa` | `1` |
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
| 목록이나 메뉴의 은은한 구분선 | `divider-outline-variant` |
| 선명한 선 | `divider-outline` |
| 강조 | `divider-primary`, `divider-secondary`, `divider-tertiary` |
| 상태 | `divider-error`, `divider-warning`, `divider-success` |
| 컨테이너의 글자색 | `divider-current` |
| 자리를 유지하는 투명한 구분선 | `divider-transparent` |

색상 클래스만으로는 선이 그려지지 않습니다. 두께 클래스도 추가하세요.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">받은 편지함</li>
  <li class="p-y-2">보낸 편지함</li>
</ul>
```

각 클래스에는 `divider-` 대신 `divide-`를 사용하는 별칭이 있습니다. `divide-primary`와 `divider-primary`는 같습니다. 마크업에서는 `divider-`를 사용하세요.

## 제약 사항

- `hover:`는 개별 항목이 아니라 컨테이너에 포인터를 올렸을 때 적용됩니다.
- 화면 너비 접두사를 지원하지 않습니다.

## 관련 문서

- [구분선 두께](/ko/utilities/divider/divider-width/)
- [구분선 투명도](/ko/utilities/divider/divider-opacity/)
- [테두리 색상](/ko/utilities/border/border-color/)
