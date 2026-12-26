---
title: "행 및 열 줄무늬"
description: "행이나 열을 하나씩 건너 색을 입혀 읽던 줄을 쉽게 따라갈 수 있게 합니다."
---

# 행 및 열 줄무늬

`table-stripe`는 본문의 홀수 행, `table-stripe-col`는 짝수 열에 배경색을 적용합니다. 이웃 행이나 열과 혼동하기 쉬운 길거나 넓은 표에 사용하세요.

## 예제

왼쪽은 행 줄무늬, 오른쪽은 열 줄무늬입니다.

:::example {id="utilities/tables/tables-alternating-rows-and-columns" label="table-stripe 및 table-stripe-col"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `table-stripe` | `.table-stripe > tbody > tr:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr[aria-selected=true]:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` | `.table-stripe-col > :not(caption) > tr > :nth-child(2n) { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr:hover > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr[aria-selected=true] > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-table-stripe-bg` | 테마에서 지정 |
| `--sf-table-stripe-color` | 테마에서 지정 |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |

## 사용 방법

`table`와 함께 표에 적용하세요. `table`가 셀 배경을 그리고 줄무늬 클래스는 그 변수를 바꿉니다.

```html
<table class="table table-stripe">…</table>
```

| 클래스 | 색이 적용되는 범위 |
| :--- | :--- |
| `table-stripe` | `tbody`의 첫 번째, 세 번째, 다섯 번째 행 등(헤더 제외) |
| `table-stripe-col` | 헤더를 포함한 모든 행의 두 번째, 네 번째 열 등 |

줄무늬 배경은 `--sf-table-stripe-bg`로 지정하며 기본값 `var(--sf-surface-state-hover)`는 불투명도 4%의 포인터 오버 레이어입니다. 줄무늬 안의 글자색은 `--sf-table-stripe-color`입니다. 반투명 배경이므로 여러 표면과 양쪽 테마에서 읽을 수 있습니다.

## 제약 사항

- 줄무늬가 행의 `table-active` 배경을 덮고 같은 색상을 사용합니다. [활성 행과 셀](/ko/utilities/tables/tables-active-rows-and-cells/)를 참고하세요.
- 각 `tbody`마다 행 번호를 처음부터 셉니다.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [활성 행과 셀](/ko/utilities/tables/tables-active-rows-and-cells/)
- [표 기본 스타일](/ko/utilities/tables/tables-default-parameters/)
