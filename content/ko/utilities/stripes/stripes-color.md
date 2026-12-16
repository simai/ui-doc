---
title: "줄무늬 색상"
description: "테마의 색상 역할을 사용해 줄무늬 배경의 선을 칠합니다."
---

# 줄무늬 색상

`stripe-{색상}` 클래스는 [줄무늬](/ko/utilities/stripes/stripes/) 클래스로 그린 선의 색을 지정합니다. 자리표시자 배경에는 은은한 색을, 강조할 영역에는 강조색을 사용하세요.

## 예제

각 예제 아래에 색상 클래스를 표시했습니다. 패턴과 간격은 `stripe-3 stripe-size-4`로 설정했습니다.

:::example {id="utilities/stripes/stripes-color" label="줄무늬 색상"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `stripe-transparent` | `--sf-stripe--color: var(--sf-transparent)` | — |
| `stripe-current` | `--sf-stripe--color: var(--sf-current)` | — |
| `stripe-inherit` | `--sf-stripe--color: var(--sf-inherit)` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |

## 사용 방법

| 작업 | 클래스 |
| :--- | :--- |
| 선명한 선 | `stripe-on-surface`, `stripe-primary`, `stripe-secondary`, `stripe-tertiary` |
| 은은한 선 | `stripe-surface-container-strong`, `stripe-primary-container`, `stripe-secondary-container`, `stripe-tertiary-container` |
| 글자색 | `stripe-current` |
| 패턴 클래스를 유지하면서 선 숨기기 | `stripe-transparent` |

이 클래스는 `--sf-stripe--color` 변수를 바꿉니다. 색상 클래스가 없으면 선은 `surface-inverse` 값을 사용합니다.

```html
<div class="stripe-4 stripe-size-4 stripe-primary-container h-e0"></div>
```

## 제약 사항

- `stripe-inherit`는 부모의 변숫값을 사용합니다. 색상 클래스가 없는 요소가 상속하는 값과 같습니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [줄무늬](/ko/utilities/stripes/stripes/)
- [줄무늬 간격](/ko/utilities/stripes/stripes-size/)
