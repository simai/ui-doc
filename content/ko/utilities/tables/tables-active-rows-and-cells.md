---
title: "활성 행과 셀"
description: "선택한 행이나 셀 및 포인터 아래에 있는 행을 강조합니다."
---

# 활성 행과 셀

`table-active`는 선택한 행이나 셀에 선택 배경색을, `table-hover`는 포인터 아래의 행에 강조색을 적용합니다. 클릭으로 행을 선택하거나 여는 표에 사용하세요.

## 예제

### 선택한 행과 셀

`tr`에 `table-active`를 적용하면 행 전체가, `td`에 적용하면 셀 하나만 강조됩니다.

:::example {id="utilities/tables/tables-active-rows-and-cells" label="table-active 행과 셀에 적용"}
:::

### 포인터 아래의 행

`table-hover` 클래스가 적용된 표의 행 위에 포인터를 올려 보세요.

:::example {id="utilities/tables/tables-active-rows-and-cells-hover" label="table-hover"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `table-active` | `--sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg); .table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; tr.table-active > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }` | — |
| `table-stripe` | `:is(.table-stripe, .table-stripe-col) > :not(caption) > tr.table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; :is(.table-stripe, .table-stripe-col) > :not(caption) > tr > .table-active:nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr.table-active:nth-of-type(odd) > :nth-child(n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` (`.table-stripe-col > :not(caption) > tr.table-active > :nth-child(2n)`) | `--sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg)` | — |
| `table-hover` | `.table-hover > tbody > tr:hover > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-hover.table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-table-active-bg` | 테마에서 지정 |
| `--sf-table-active-color` | 테마에서 지정 |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-px` | `1px` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-table-hover-bg` | 테마에서 지정 |
| `--sf-table-hover-color` | 테마에서 지정 |

## 사용 방법

두 클래스 모두 `table` 표 안에서 작동합니다. 셀 배경은 `table`가 그리고 두 클래스는 해당 변수 `--sf-table-accent-bg`만 변경합니다.

```html
<table class="table table-hover">
  <tbody>
    <tr class="table-active" aria-selected="true">…</tr>
    <tr>…</tr>
  </tbody>
</table>
```

`table-hover`는 표에 적용합니다. `tbody` 안의 행은 강조되고 헤더는 제외됩니다. `table-active`는 현재 선택한 행이나 셀에 적용합니다.

색상은 표의 변수로 지정합니다.

| 변수 | `table` 클래스에서의 값 |
| :--- | :--- |
| `--sf-table-active-bg` | `var(--sf-surface-state-select)` |
| `--sf-table-active-color` | `var(--sf-on-surface)` |
| `--sf-table-hover-bg` | `var(--sf-surface-state-hover)` |
| `--sf-table-hover-color` | `var(--sf-on-surface)` |

## 제약 사항

- 선택 배경과 [`table-stripe`](/ko/utilities/tables/tables-alternating-rows-and-columns/) 줄무늬의 배경이 같아 줄무늬 행을 선택해도 구분되지 않습니다. 줄무늬와 포인터 강조는 셀에 배경을 적용해 행의 `table-active`를 덮으므로 이런 표에서는 각 셀에 `table-active`를 지정하세요.
- 색상만으로 선택 상태를 알 수 없으므로 스크린 리더용 표시도 추가하세요. 예를 들어 `grid` 역할의 표에 `aria-selected="true"`를 사용합니다.
- `table-hover` 자체가 포인터에 반응하므로 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [행 및 열 줄무늬](/ko/utilities/tables/tables-alternating-rows-and-columns/)
- [표 기본 스타일](/ko/utilities/tables/tables-default-parameters/)
