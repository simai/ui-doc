---
title: "선 색상"
description: "SVG 도형의 선에 테마의 테두리 색상 역할을 적용합니다."
---

# 선 색상

`stroke-*` 클래스는 테마의 테두리 역할로 SVG 도형의 선 색상인 `stroke`를 지정합니다. 선 아이콘, 도식, 차트에 사용하세요.

## 예제

### 역할

:::example {id="utilities/svg/svg-stroke-color" label="선 색상"}
:::

### 포인터를 올렸을 때

원에 포인터를 올리면 선이 `primary` 색상으로 바뀝니다.

:::example {id="utilities/svg/svg-stroke-color-hover" label="hover:stroke-primary"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `stroke-transparent` | `stroke: var(--sf-transparent)` | — |
| `stroke-current` | `stroke: var(--sf-current)` | — |
| `stroke` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-outline` | `stroke: var(--sf-outline)` | — |
| `stroke-outline-variant` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-primary` | `stroke: var(--sf-primary)` | — |
| `stroke-secondary` | `stroke: var(--sf-secondary)` | — |
| `stroke-tertiary` | `stroke: var(--sf-tertiary)` | — |
| `stroke-error` | `stroke: var(--sf-error)` | — |
| `stroke-warning` | `stroke: var(--sf-warning)` | — |
| `stroke-success` | `stroke: var(--sf-success)` | — |
| `stroke-info` | `stroke: var(--sf-info)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `hover:` 상태를 지원합니다. 예: `hover:stroke-transparent`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## 사용 방법

### 역할 선택하기

| 클래스 | 역할 |
| :--- | :--- |
| `stroke`, `stroke-outline-variant` | 은은한 테두리: `--sf-outline-variant` |
| `stroke-outline` | 뚜렷한 테두리: `--sf-outline` |
| `stroke-primary`, `stroke-secondary`, `stroke-tertiary` | 강조 역할의 테두리: `--sf-primary-outline` 등 |
| `stroke-error`, `stroke-warning`, `stroke-success` | 상태 역할의 테두리 |
| `stroke-current` | 글자색 |
| `stroke-transparent` | 보이는 선 없음 |

선 색상은 채우기가 아니라 테두리 역할(`--sf-outline-*`)을 따릅니다. `stroke-primary`는 `fill-primary` 채우기 색상이 아니라 강조 입력 필드의 테두리 색상과 같습니다.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## 제약 사항

- 화면 너비 접두사를 지원하지 않습니다.

## 관련 문서

- [선 굵기](/ko/utilities/svg/svg-stroke-width/)
- [채우기 색상](/ko/utilities/svg/svg-fill-color/)
- [테두리 색상](/ko/utilities/border/border-color/)
