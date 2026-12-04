---
title: "요소 그림자 색상"
description: "유색 그림자는 2027-01-01에 SIMAI Framework에서 지원이 종료됩니다. 색상 없이 깊이를 표현하는 방법을 설명합니다."
---

# 요소 그림자 색상

`shadow-{색상}` 클래스는 **2027-01-01** 이후 지원이 종료되며 대체 클래스는 없습니다. 색이 있는 광채는 포커스나 상태 표시로 보일 수 있습니다. 포커스는 [링](/ko/utilities/outline/ring/)로, 상태는 요소 자체의 색상으로 표시하세요. 그날까지 이 클래스는 [요소 그림자](/ko/utilities/shadows/element-shadow/) 클래스가 그리는 두 그림자에 색상을 적용합니다. 새 마크업에 사용하지 마세요.

## 예제

### 깊이별 그림자에 색상 적용

각 예제 아래에 색상 클래스를 표시했습니다. 그림자는 `shadow-overlay`로 지정했습니다.

:::example {id="utilities/shadows/element-color" label="그림자 색상"}
:::

### 상태

접두사가 붙은 그림자 색상은 해당 상태에서만 바뀝니다. 버튼에 포인터를 올린 뒤 길게 눌러 보세요.

:::example {id="utilities/shadows/element-color-states" label="hover: 및 active:"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `shadow-primary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-secondary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-tertiary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-error` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-shade))` | — |
| `shadow-warning` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-shade))` | — |
| `shadow-success` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-shade))` | — |
| `shadow-info` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-shade))` | — |
| `shadow-on-surface` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-shade))` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `active:` 및 `hover:` 상태를 지원합니다. 예: `active:shadow-primary`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-shadow--alfa-fill` | `24%` |
| `--sf-shadow--alfa-shade` | `8%` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |

## 사용 방법

유색 그림자 대체 방법

| 용도 | 사용할 컴포넌트 |
| :--- | :--- |
| 선택한 카드 강조 | `primary-container` 배경이나 역할 색상의 테두리 |
| 포커스 표시 | [링](/ko/utilities/outline/ring/) |
| 오류나 성공 등의 상태 표시 | 요소 자체의 배경, 테두리 또는 아이콘 색상 |
| 강조 버튼을 위로 띄운 것처럼 표시 | 별도 색상을 지정하지 않은 `shadow-raised` 깊이의 그림자 |

새 그림자 클래스 이름으로 옮기는 방법은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#새-그림자-이름) 페이지의 표를 참고하세요.

## 제약 사항

- 이 클래스는 해당 요소의 `--sf-shadow-key-color` 및 `--sf-shadow-ambient-color` 색상만 바꿉니다. 그림자 클래스를 함께 사용해야 효과가 보입니다.
- 이 그림자 색상은 [드롭 섀도](/ko/utilities/shadows/drop-shadow/)에 영향을 주지 않습니다. 드롭 섀도 색상은 별도 클래스로 지정하며 해당 클래스도 같은 날짜에 지원이 종료됩니다.

## 관련 문서

- [요소 그림자](/ko/utilities/shadows/element-shadow/)
- [표면과 그림자](/ko/guide/colour/elevation/)
