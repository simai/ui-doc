---
title: "표 테두리 및 셀 간격"
description: "인접 셀의 테두리를 합치거나 분리하고 셀 사이의 간격을 정합니다."
---

# 표 테두리 및 셀 간격

`border-collapse`와 `border-separate` 클래스는 인접 셀의 테두리를 합칠지 정하며 `border-spacing-*`는 여백 척도에 따라 셀 사이 간격을 지정합니다. 하나의 격자선이 있는 표나 간격을 둔 독립 셀을 만들 때 사용하세요.

## 예제

### 합친 테두리와 분리된 테두리

각 셀에 테두리가 있습니다. `border-collapse`에서는 이웃한 테두리가 한 줄로 합쳐지고 `border-separate`에서는 각 셀이 자체 테두리를 유지합니다.

:::example {id="utilities/tables/table-border-spacing" label="border-collapse 및 border-separate"}
:::

### 셀 간격 척도

척도에 따른 셀 간격을 비교합니다. 각 표 아래에 적용한 클래스를 표시했습니다.

:::example {id="utilities/tables/table-border-spacing-scale" label="흐림 단계 border-spacing"}
:::

### 한 축에 적용

`border-spacing-x-*`는 열 사이, `border-spacing-y-*`는 행 사이 간격을 넓힙니다.

:::example {id="utilities/tables/table-border-spacing-axis" label="border-spacing-x 및 border-spacing-y"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `border-collapse` | `border-collapse: collapse` | — |
| `border-separate` | `border-collapse: separate` | — |
| `border-spacing-{값}` | `border-spacing: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-x-0` | `border-spacing: var(--sf-space-0) 0` | — |
| `border-spacing-y-0` | `border-spacing: 0 var(--sf-space-0)` | — |
| `border-spacing-x-{값}` | `border-spacing: var(--sf-space-{값}) 0` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-y-{값}` | `border-spacing: 0 var(--sf-space-{값})` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; 적용 시작 너비 lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 적용 시작 너비 lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 적용 시작 너비 lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 적용 시작 너비 lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); 적용 시작 너비 lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); 적용 시작 너비 lg: var(--sf-e0)` |

CSS에서 클래스 이름의 슬래시는 `var(--sf-space-1\/4)`처럼 이스케이프합니다.

## 사용 방법

셀 간격은 테두리 분리 모드에서만 적용되므로 `border-spacing-*`를 `border-separate`와 함께 사용하세요.

```html
<table class="border-separate border-spacing-2">…</table>
```

페이지에 [`table`](/ko/utilities/tables/tables-default-parameters/) 클래스가 적용된 표가 있으면 모든 `table` 요소에 `border-collapse: collapse`가 적용됩니다. 특정 표에 `border-separate`를 적용하면 분리 모드로 돌아갑니다.

셀 간격은 여백과 같은 척도를 사용하며 넓은 화면에서 더 커집니다.

| 클래스 | `lg` 미만 | `lg` 이상 |
| :--- | ---: | ---: |
| `border-spacing-0` | 0 | 0 |
| `border-spacing-1/4` | 4px | 4px |
| `border-spacing-1/3` | 8px | 8px |
| `border-spacing-1/2` | 8px | 12px |
| `border-spacing-1` | 12px | 16px |
| `border-spacing-2` | 16px | 20px |
| `border-spacing-3` | 16px | 24px |
| `border-spacing-4` | 24px | 32px |
| `border-spacing-5` | 32px | 40px |
| `border-spacing-6` | 32px | 48px |
| `border-spacing-7` | 40px | 56px |
| `border-spacing-8` | 48px | 64px |

표의 값은 `1rem = 16px` 기준입니다.

## 제약 사항

- `border-spacing-x-*`는 가로 간격을 설정하며 세로 간격을 0으로 만듭니다. `border-spacing-y-*`는 반대로 동작합니다. 따라서 `border-spacing-x-4 border-spacing-y-2`를 조합하면 하나만 적용됩니다. 축마다 다른 값을 주려면 직접 CSS 규칙으로 `border-spacing`를 지정하세요.
- `lg` 미만에서는 인접 단계 `1/3`와 `1/2`, `2`와 `3`, `5`와 `6`가 각각 같은 간격을 만듭니다.
- 표와 `display: table` 및 `inline-table` 요소에만 적용됩니다.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [표 테두리](/ko/utilities/tables/table-border/)
- [표 기본 스타일](/ko/utilities/tables/tables-default-parameters/)
- [표 레이아웃](/ko/utilities/tables/table-layout/)
