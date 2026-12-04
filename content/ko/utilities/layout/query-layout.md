---
title: "컨테이너 너비에 따른 배치"
description: "가장 가까운 쿼리 컨테이너의 너비에 따라 표시 방식, 배치 방향, 열 수, 정렬, 간격을 바꿉니다."
---

# 컨테이너 너비에 따른 배치

`cq-sm:`, `cq-md:`, `cq-lg:`, `cq-xl:` 접두사는 가장 가까운 [쿼리 컨테이너](/ko/utilities/layout/query-container/)의 너비가 해당 기준 이상일 때 배치 클래스를 적용합니다. 같은 블록을 여러 너비의 열에 넣어야 한다면 이 조건을 사용하세요. 창 너비가 그대로여도 블록에 주어진 공간에 따라 배치가 달라집니다.

## 예제

### 방향과 열 수 바꾸기

점선 컨테이너의 오른쪽 아래 모서리를 끌어 너비를 줄여 보세요. 컨테이너 너비가 `sm` 이상이면 첫 번째 그룹의 항목은 가로로 나열되고 그리드는 두 열이 됩니다. `md` 이상이면 그리드는 네 열이 됩니다.

:::example {id="utilities/layout/query-layout" label="cq-sm:flex-row, cq-sm:grid-col-2, cq-md:grid-col-4"}
:::

### 정렬, 간격, 표시 여부 바꾸기

컨테이너가 좁으면 제목과 동작 항목이 세로로 쌓입니다. `sm` 이상이면 두 항목은 양 끝에 놓이고 세로로 가운데 정렬되며 간격이 커집니다. 두 번째 그룹에서는 같은 기준 너비부터 한 항목이 숨겨지고 다른 항목이 나타납니다. 예제의 마크업과 아래 CSS 표에서 양 끝 정렬을 지정하는 클래스는 `cq-sm:content-main-between`입니다.

:::example {id="utilities/layout/query-layout-align" label="cq-sm:content-main-between, cq-sm:gap-3, cq-sm:hidden"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `cq-sm:block` (`.cq-sm:block.cq-sm:block`) | `display: block` | — |
| `cq-sm:inline-block` (`.cq-sm:inline-block.cq-sm:inline-block`) | `display: inline-block` | — |
| `cq-sm:flex` (`.cq-sm:flex.cq-sm:flex`) | `display: flex` | — |
| `cq-sm:inline-flex` (`.cq-sm:inline-flex.cq-sm:inline-flex`) | `display: inline-flex` | — |
| `cq-sm:grid` (`.cq-sm:grid.cq-sm:grid`) | `display: grid` | — |
| `cq-sm:hidden` (`.cq-sm:hidden.cq-sm:hidden`) | `display: none` | — |
| `cq-sm:flex-row` (`.cq-sm:flex-row.cq-sm:flex-row`) | `flex-direction: row` | — |
| `cq-sm:flex-col` (`.cq-sm:flex-col.cq-sm:flex-col`) | `flex-direction: column` | — |
| `cq-sm:flex-row-reverse` (`.cq-sm:flex-row-reverse.cq-sm:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-sm:flex-col-reverse` (`.cq-sm:flex-col-reverse.cq-sm:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-sm:flex-wrap` (`.cq-sm:flex-wrap.cq-sm:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-sm:flex-wrap-reverse` (`.cq-sm:flex-wrap-reverse.cq-sm:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-sm:flex-nowrap` (`.cq-sm:flex-nowrap.cq-sm:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-sm:grid-col-1` (`.cq-sm:grid-col-1.cq-sm:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-sm:grid-col-{값}` (`.cq-sm:grid-col-{값}.cq-sm:grid-col-{값}`) | `grid-template-columns: repeat({값}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm:grid-col-none` (`.cq-sm:grid-col-none.cq-sm:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-sm:grid-col-subgrid` (`.cq-sm:grid-col-subgrid.cq-sm:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-sm:col-span-{값}` (`.cq-sm:col-span-{값}.cq-sm:col-span-{값}`) | `grid-column: span {값} / span {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm:col-span-full` (`.cq-sm:col-span-full.cq-sm:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-sm:col-auto` (`.cq-sm:col-auto.cq-sm:col-auto`) | `grid-column: auto` | — |
| `cq-sm:col-start-{값}` (`.cq-sm:col-start-{값}.cq-sm:col-start-{값}`) | `grid-column-start: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-sm:order-{값}` (`.cq-sm:order-{값}.cq-sm:order-{값}`) | `order: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm:order-first` (`.cq-sm:order-first.cq-sm:order-first`) | `order: -9999` | — |
| `cq-sm:order-last` (`.cq-sm:order-last.cq-sm:order-last`) | `order: 9999` | — |
| `cq-sm:order-none` (`.cq-sm:order-none.cq-sm:order-none`) | `order: 0` | — |
| `cq-sm:content-main-start` (`.cq-sm:content-main-start.cq-sm:content-main-start`) | `justify-content: flex-start` | — |
| `cq-sm:content-main-end` (`.cq-sm:content-main-end.cq-sm:content-main-end`) | `justify-content: flex-end` | — |
| `cq-sm:content-main-center` (`.cq-sm:content-main-center.cq-sm:content-main-center`) | `justify-content: center` | — |
| `cq-sm:content-main-{값}` (`.cq-sm:content-main-{값}.cq-sm:content-main-{값}`) | `justify-content: space-{값}` | `between`, `around`, `evenly` |
| `cq-sm:items-cross-{값}` (`.cq-sm:items-cross-{값}.cq-sm:items-cross-{값}`) | `align-items: {값}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-sm:gap-{값}` (`.cq-sm:gap-{값}.cq-sm:gap-{값}`) | `gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm:row-gap-{값}` (`.cq-sm:row-gap-{값}.cq-sm:row-gap-{값}`) | `row-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm:col-gap-{값}` (`.cq-sm:col-gap-{값}.cq-sm:col-gap-{값}`) | `column-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm/sidebar:block` (`.cq-sm/sidebar:block.cq-sm/sidebar:block`) | `display: block` | — |
| `cq-sm/sidebar:inline-block` (`.cq-sm/sidebar:inline-block.cq-sm/sidebar:inline-block`) | `display: inline-block` | — |
| `cq-sm/sidebar:flex` (`.cq-sm/sidebar:flex.cq-sm/sidebar:flex`) | `display: flex` | — |
| `cq-sm/sidebar:inline-flex` (`.cq-sm/sidebar:inline-flex.cq-sm/sidebar:inline-flex`) | `display: inline-flex` | — |
| `cq-sm/sidebar:grid` (`.cq-sm/sidebar:grid.cq-sm/sidebar:grid`) | `display: grid` | — |
| `cq-sm/sidebar:hidden` (`.cq-sm/sidebar:hidden.cq-sm/sidebar:hidden`) | `display: none` | — |
| `cq-sm/sidebar:flex-row` (`.cq-sm/sidebar:flex-row.cq-sm/sidebar:flex-row`) | `flex-direction: row` | — |
| `cq-sm/sidebar:flex-col` (`.cq-sm/sidebar:flex-col.cq-sm/sidebar:flex-col`) | `flex-direction: column` | — |
| `cq-sm/sidebar:flex-row-reverse` (`.cq-sm/sidebar:flex-row-reverse.cq-sm/sidebar:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-sm/sidebar:flex-col-reverse` (`.cq-sm/sidebar:flex-col-reverse.cq-sm/sidebar:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-sm/sidebar:flex-wrap` (`.cq-sm/sidebar:flex-wrap.cq-sm/sidebar:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-sm/sidebar:flex-wrap-reverse` (`.cq-sm/sidebar:flex-wrap-reverse.cq-sm/sidebar:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-sm/sidebar:flex-nowrap` (`.cq-sm/sidebar:flex-nowrap.cq-sm/sidebar:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-sm/sidebar:grid-col-1` (`.cq-sm/sidebar:grid-col-1.cq-sm/sidebar:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-sm/sidebar:grid-col-{값}` (`.cq-sm/sidebar:grid-col-{값}.cq-sm/sidebar:grid-col-{값}`) | `grid-template-columns: repeat({값}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm/sidebar:grid-col-none` (`.cq-sm/sidebar:grid-col-none.cq-sm/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-sm/sidebar:grid-col-subgrid` (`.cq-sm/sidebar:grid-col-subgrid.cq-sm/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-sm/sidebar:col-span-{값}` (`.cq-sm/sidebar:col-span-{값}.cq-sm/sidebar:col-span-{값}`) | `grid-column: span {값} / span {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm/sidebar:col-span-full` (`.cq-sm/sidebar:col-span-full.cq-sm/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-sm/sidebar:col-auto` (`.cq-sm/sidebar:col-auto.cq-sm/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-sm/sidebar:col-start-{값}` (`.cq-sm/sidebar:col-start-{값}.cq-sm/sidebar:col-start-{값}`) | `grid-column-start: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-sm/sidebar:order-{값}` (`.cq-sm/sidebar:order-{값}.cq-sm/sidebar:order-{값}`) | `order: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm/sidebar:order-first` (`.cq-sm/sidebar:order-first.cq-sm/sidebar:order-first`) | `order: -9999` | — |
| `cq-sm/sidebar:order-last` (`.cq-sm/sidebar:order-last.cq-sm/sidebar:order-last`) | `order: 9999` | — |
| `cq-sm/sidebar:order-none` (`.cq-sm/sidebar:order-none.cq-sm/sidebar:order-none`) | `order: 0` | — |
| `cq-sm/sidebar:content-main-start` (`.cq-sm/sidebar:content-main-start.cq-sm/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-sm/sidebar:content-main-end` (`.cq-sm/sidebar:content-main-end.cq-sm/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-sm/sidebar:content-main-center` (`.cq-sm/sidebar:content-main-center.cq-sm/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-sm/sidebar:content-main-{값}` (`.cq-sm/sidebar:content-main-{값}.cq-sm/sidebar:content-main-{값}`) | `justify-content: space-{값}` | `between`, `around`, `evenly` |
| `cq-sm/sidebar:items-cross-{값}` (`.cq-sm/sidebar:items-cross-{값}.cq-sm/sidebar:items-cross-{값}`) | `align-items: {값}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-sm/sidebar:gap-{값}` (`.cq-sm/sidebar:gap-{값}.cq-sm/sidebar:gap-{값}`) | `gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm/sidebar:row-gap-{값}` (`.cq-sm/sidebar:row-gap-{값}.cq-sm/sidebar:row-gap-{값}`) | `row-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm/sidebar:col-gap-{값}` (`.cq-sm/sidebar:col-gap-{값}.cq-sm/sidebar:col-gap-{값}`) | `column-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md:block` (`.cq-md:block.cq-md:block`) | `display: block` | — |
| `cq-md:inline-block` (`.cq-md:inline-block.cq-md:inline-block`) | `display: inline-block` | — |
| `cq-md:flex` (`.cq-md:flex.cq-md:flex`) | `display: flex` | — |
| `cq-md:inline-flex` (`.cq-md:inline-flex.cq-md:inline-flex`) | `display: inline-flex` | — |
| `cq-md:grid` (`.cq-md:grid.cq-md:grid`) | `display: grid` | — |
| `cq-md:hidden` (`.cq-md:hidden.cq-md:hidden`) | `display: none` | — |
| `cq-md:flex-row` (`.cq-md:flex-row.cq-md:flex-row`) | `flex-direction: row` | — |
| `cq-md:flex-col` (`.cq-md:flex-col.cq-md:flex-col`) | `flex-direction: column` | — |
| `cq-md:flex-row-reverse` (`.cq-md:flex-row-reverse.cq-md:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-md:flex-col-reverse` (`.cq-md:flex-col-reverse.cq-md:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-md:flex-wrap` (`.cq-md:flex-wrap.cq-md:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-md:flex-wrap-reverse` (`.cq-md:flex-wrap-reverse.cq-md:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-md:flex-nowrap` (`.cq-md:flex-nowrap.cq-md:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-md:grid-col-1` (`.cq-md:grid-col-1.cq-md:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-md:grid-col-{값}` (`.cq-md:grid-col-{값}.cq-md:grid-col-{값}`) | `grid-template-columns: repeat({값}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md:grid-col-none` (`.cq-md:grid-col-none.cq-md:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-md:grid-col-subgrid` (`.cq-md:grid-col-subgrid.cq-md:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-md:col-span-{값}` (`.cq-md:col-span-{값}.cq-md:col-span-{값}`) | `grid-column: span {값} / span {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md:col-span-full` (`.cq-md:col-span-full.cq-md:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-md:col-auto` (`.cq-md:col-auto.cq-md:col-auto`) | `grid-column: auto` | — |
| `cq-md:col-start-{값}` (`.cq-md:col-start-{값}.cq-md:col-start-{값}`) | `grid-column-start: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-md:order-{값}` (`.cq-md:order-{값}.cq-md:order-{값}`) | `order: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md:order-first` (`.cq-md:order-first.cq-md:order-first`) | `order: -9999` | — |
| `cq-md:order-last` (`.cq-md:order-last.cq-md:order-last`) | `order: 9999` | — |
| `cq-md:order-none` (`.cq-md:order-none.cq-md:order-none`) | `order: 0` | — |
| `cq-md:content-main-start` (`.cq-md:content-main-start.cq-md:content-main-start`) | `justify-content: flex-start` | — |
| `cq-md:content-main-end` (`.cq-md:content-main-end.cq-md:content-main-end`) | `justify-content: flex-end` | — |
| `cq-md:content-main-center` (`.cq-md:content-main-center.cq-md:content-main-center`) | `justify-content: center` | — |
| `cq-md:content-main-{값}` (`.cq-md:content-main-{값}.cq-md:content-main-{값}`) | `justify-content: space-{값}` | `between`, `around`, `evenly` |
| `cq-md:items-cross-{값}` (`.cq-md:items-cross-{값}.cq-md:items-cross-{값}`) | `align-items: {값}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-md:gap-{값}` (`.cq-md:gap-{값}.cq-md:gap-{값}`) | `gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md:row-gap-{값}` (`.cq-md:row-gap-{값}.cq-md:row-gap-{값}`) | `row-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md:col-gap-{값}` (`.cq-md:col-gap-{값}.cq-md:col-gap-{값}`) | `column-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md/sidebar:block` (`.cq-md/sidebar:block.cq-md/sidebar:block`) | `display: block` | — |
| `cq-md/sidebar:inline-block` (`.cq-md/sidebar:inline-block.cq-md/sidebar:inline-block`) | `display: inline-block` | — |
| `cq-md/sidebar:flex` (`.cq-md/sidebar:flex.cq-md/sidebar:flex`) | `display: flex` | — |
| `cq-md/sidebar:inline-flex` (`.cq-md/sidebar:inline-flex.cq-md/sidebar:inline-flex`) | `display: inline-flex` | — |
| `cq-md/sidebar:grid` (`.cq-md/sidebar:grid.cq-md/sidebar:grid`) | `display: grid` | — |
| `cq-md/sidebar:hidden` (`.cq-md/sidebar:hidden.cq-md/sidebar:hidden`) | `display: none` | — |
| `cq-md/sidebar:flex-row` (`.cq-md/sidebar:flex-row.cq-md/sidebar:flex-row`) | `flex-direction: row` | — |
| `cq-md/sidebar:flex-col` (`.cq-md/sidebar:flex-col.cq-md/sidebar:flex-col`) | `flex-direction: column` | — |
| `cq-md/sidebar:flex-row-reverse` (`.cq-md/sidebar:flex-row-reverse.cq-md/sidebar:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-md/sidebar:flex-col-reverse` (`.cq-md/sidebar:flex-col-reverse.cq-md/sidebar:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-md/sidebar:flex-wrap` (`.cq-md/sidebar:flex-wrap.cq-md/sidebar:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-md/sidebar:flex-wrap-reverse` (`.cq-md/sidebar:flex-wrap-reverse.cq-md/sidebar:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-md/sidebar:flex-nowrap` (`.cq-md/sidebar:flex-nowrap.cq-md/sidebar:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-md/sidebar:grid-col-1` (`.cq-md/sidebar:grid-col-1.cq-md/sidebar:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-md/sidebar:grid-col-{값}` (`.cq-md/sidebar:grid-col-{값}.cq-md/sidebar:grid-col-{값}`) | `grid-template-columns: repeat({값}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md/sidebar:grid-col-none` (`.cq-md/sidebar:grid-col-none.cq-md/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-md/sidebar:grid-col-subgrid` (`.cq-md/sidebar:grid-col-subgrid.cq-md/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-md/sidebar:col-span-{값}` (`.cq-md/sidebar:col-span-{값}.cq-md/sidebar:col-span-{값}`) | `grid-column: span {값} / span {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md/sidebar:col-span-full` (`.cq-md/sidebar:col-span-full.cq-md/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-md/sidebar:col-auto` (`.cq-md/sidebar:col-auto.cq-md/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-md/sidebar:col-start-{값}` (`.cq-md/sidebar:col-start-{값}.cq-md/sidebar:col-start-{값}`) | `grid-column-start: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-md/sidebar:order-{값}` (`.cq-md/sidebar:order-{값}.cq-md/sidebar:order-{값}`) | `order: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md/sidebar:order-first` (`.cq-md/sidebar:order-first.cq-md/sidebar:order-first`) | `order: -9999` | — |
| `cq-md/sidebar:order-last` (`.cq-md/sidebar:order-last.cq-md/sidebar:order-last`) | `order: 9999` | — |
| `cq-md/sidebar:order-none` (`.cq-md/sidebar:order-none.cq-md/sidebar:order-none`) | `order: 0` | — |
| `cq-md/sidebar:content-main-start` (`.cq-md/sidebar:content-main-start.cq-md/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-md/sidebar:content-main-end` (`.cq-md/sidebar:content-main-end.cq-md/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-md/sidebar:content-main-center` (`.cq-md/sidebar:content-main-center.cq-md/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-md/sidebar:content-main-{값}` (`.cq-md/sidebar:content-main-{값}.cq-md/sidebar:content-main-{값}`) | `justify-content: space-{값}` | `between`, `around`, `evenly` |
| `cq-md/sidebar:items-cross-{값}` (`.cq-md/sidebar:items-cross-{값}.cq-md/sidebar:items-cross-{값}`) | `align-items: {값}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-md/sidebar:gap-{값}` (`.cq-md/sidebar:gap-{값}.cq-md/sidebar:gap-{값}`) | `gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md/sidebar:row-gap-{값}` (`.cq-md/sidebar:row-gap-{값}.cq-md/sidebar:row-gap-{값}`) | `row-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md/sidebar:col-gap-{값}` (`.cq-md/sidebar:col-gap-{값}.cq-md/sidebar:col-gap-{값}`) | `column-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg:block` (`.cq-lg:block.cq-lg:block`) | `display: block` | — |
| `cq-lg:inline-block` (`.cq-lg:inline-block.cq-lg:inline-block`) | `display: inline-block` | — |
| `cq-lg:flex` (`.cq-lg:flex.cq-lg:flex`) | `display: flex` | — |
| `cq-lg:inline-flex` (`.cq-lg:inline-flex.cq-lg:inline-flex`) | `display: inline-flex` | — |
| `cq-lg:grid` (`.cq-lg:grid.cq-lg:grid`) | `display: grid` | — |
| `cq-lg:hidden` (`.cq-lg:hidden.cq-lg:hidden`) | `display: none` | — |
| `cq-lg:flex-row` (`.cq-lg:flex-row.cq-lg:flex-row`) | `flex-direction: row` | — |
| `cq-lg:flex-col` (`.cq-lg:flex-col.cq-lg:flex-col`) | `flex-direction: column` | — |
| `cq-lg:flex-row-reverse` (`.cq-lg:flex-row-reverse.cq-lg:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-lg:flex-col-reverse` (`.cq-lg:flex-col-reverse.cq-lg:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-lg:flex-wrap` (`.cq-lg:flex-wrap.cq-lg:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-lg:flex-wrap-reverse` (`.cq-lg:flex-wrap-reverse.cq-lg:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-lg:flex-nowrap` (`.cq-lg:flex-nowrap.cq-lg:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-lg:grid-col-1` (`.cq-lg:grid-col-1.cq-lg:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-lg:grid-col-{값}` (`.cq-lg:grid-col-{값}.cq-lg:grid-col-{값}`) | `grid-template-columns: repeat({값}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg:grid-col-none` (`.cq-lg:grid-col-none.cq-lg:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-lg:grid-col-subgrid` (`.cq-lg:grid-col-subgrid.cq-lg:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-lg:col-span-{값}` (`.cq-lg:col-span-{값}.cq-lg:col-span-{값}`) | `grid-column: span {값} / span {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg:col-span-full` (`.cq-lg:col-span-full.cq-lg:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-lg:col-auto` (`.cq-lg:col-auto.cq-lg:col-auto`) | `grid-column: auto` | — |
| `cq-lg:col-start-{값}` (`.cq-lg:col-start-{값}.cq-lg:col-start-{값}`) | `grid-column-start: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-lg:order-{값}` (`.cq-lg:order-{값}.cq-lg:order-{값}`) | `order: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg:order-first` (`.cq-lg:order-first.cq-lg:order-first`) | `order: -9999` | — |
| `cq-lg:order-last` (`.cq-lg:order-last.cq-lg:order-last`) | `order: 9999` | — |
| `cq-lg:order-none` (`.cq-lg:order-none.cq-lg:order-none`) | `order: 0` | — |
| `cq-lg:content-main-start` (`.cq-lg:content-main-start.cq-lg:content-main-start`) | `justify-content: flex-start` | — |
| `cq-lg:content-main-end` (`.cq-lg:content-main-end.cq-lg:content-main-end`) | `justify-content: flex-end` | — |
| `cq-lg:content-main-center` (`.cq-lg:content-main-center.cq-lg:content-main-center`) | `justify-content: center` | — |
| `cq-lg:content-main-{값}` (`.cq-lg:content-main-{값}.cq-lg:content-main-{값}`) | `justify-content: space-{값}` | `between`, `around`, `evenly` |
| `cq-lg:items-cross-{값}` (`.cq-lg:items-cross-{값}.cq-lg:items-cross-{값}`) | `align-items: {값}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-lg:gap-{값}` (`.cq-lg:gap-{값}.cq-lg:gap-{값}`) | `gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg:row-gap-{값}` (`.cq-lg:row-gap-{값}.cq-lg:row-gap-{값}`) | `row-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg:col-gap-{값}` (`.cq-lg:col-gap-{값}.cq-lg:col-gap-{값}`) | `column-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg/sidebar:block` (`.cq-lg/sidebar:block.cq-lg/sidebar:block`) | `display: block` | — |
| `cq-lg/sidebar:inline-block` (`.cq-lg/sidebar:inline-block.cq-lg/sidebar:inline-block`) | `display: inline-block` | — |
| `cq-lg/sidebar:flex` (`.cq-lg/sidebar:flex.cq-lg/sidebar:flex`) | `display: flex` | — |
| `cq-lg/sidebar:inline-flex` (`.cq-lg/sidebar:inline-flex.cq-lg/sidebar:inline-flex`) | `display: inline-flex` | — |
| `cq-lg/sidebar:grid` (`.cq-lg/sidebar:grid.cq-lg/sidebar:grid`) | `display: grid` | — |
| `cq-lg/sidebar:hidden` (`.cq-lg/sidebar:hidden.cq-lg/sidebar:hidden`) | `display: none` | — |
| `cq-lg/sidebar:flex-row` (`.cq-lg/sidebar:flex-row.cq-lg/sidebar:flex-row`) | `flex-direction: row` | — |
| `cq-lg/sidebar:flex-col` (`.cq-lg/sidebar:flex-col.cq-lg/sidebar:flex-col`) | `flex-direction: column` | — |
| `cq-lg/sidebar:flex-row-reverse` (`.cq-lg/sidebar:flex-row-reverse.cq-lg/sidebar:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-lg/sidebar:flex-col-reverse` (`.cq-lg/sidebar:flex-col-reverse.cq-lg/sidebar:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-lg/sidebar:flex-wrap` (`.cq-lg/sidebar:flex-wrap.cq-lg/sidebar:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-lg/sidebar:flex-wrap-reverse` (`.cq-lg/sidebar:flex-wrap-reverse.cq-lg/sidebar:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-lg/sidebar:flex-nowrap` (`.cq-lg/sidebar:flex-nowrap.cq-lg/sidebar:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-lg/sidebar:grid-col-1` (`.cq-lg/sidebar:grid-col-1.cq-lg/sidebar:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-lg/sidebar:grid-col-{값}` (`.cq-lg/sidebar:grid-col-{값}.cq-lg/sidebar:grid-col-{값}`) | `grid-template-columns: repeat({값}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg/sidebar:grid-col-none` (`.cq-lg/sidebar:grid-col-none.cq-lg/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-lg/sidebar:grid-col-subgrid` (`.cq-lg/sidebar:grid-col-subgrid.cq-lg/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-lg/sidebar:col-span-{값}` (`.cq-lg/sidebar:col-span-{값}.cq-lg/sidebar:col-span-{값}`) | `grid-column: span {값} / span {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg/sidebar:col-span-full` (`.cq-lg/sidebar:col-span-full.cq-lg/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-lg/sidebar:col-auto` (`.cq-lg/sidebar:col-auto.cq-lg/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-lg/sidebar:col-start-{값}` (`.cq-lg/sidebar:col-start-{값}.cq-lg/sidebar:col-start-{값}`) | `grid-column-start: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-lg/sidebar:order-{값}` (`.cq-lg/sidebar:order-{값}.cq-lg/sidebar:order-{값}`) | `order: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg/sidebar:order-first` (`.cq-lg/sidebar:order-first.cq-lg/sidebar:order-first`) | `order: -9999` | — |
| `cq-lg/sidebar:order-last` (`.cq-lg/sidebar:order-last.cq-lg/sidebar:order-last`) | `order: 9999` | — |
| `cq-lg/sidebar:order-none` (`.cq-lg/sidebar:order-none.cq-lg/sidebar:order-none`) | `order: 0` | — |
| `cq-lg/sidebar:content-main-start` (`.cq-lg/sidebar:content-main-start.cq-lg/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-lg/sidebar:content-main-end` (`.cq-lg/sidebar:content-main-end.cq-lg/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-lg/sidebar:content-main-center` (`.cq-lg/sidebar:content-main-center.cq-lg/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-lg/sidebar:content-main-{값}` (`.cq-lg/sidebar:content-main-{값}.cq-lg/sidebar:content-main-{값}`) | `justify-content: space-{값}` | `between`, `around`, `evenly` |
| `cq-lg/sidebar:items-cross-{값}` (`.cq-lg/sidebar:items-cross-{값}.cq-lg/sidebar:items-cross-{값}`) | `align-items: {값}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-lg/sidebar:gap-{값}` (`.cq-lg/sidebar:gap-{값}.cq-lg/sidebar:gap-{값}`) | `gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg/sidebar:row-gap-{값}` (`.cq-lg/sidebar:row-gap-{값}.cq-lg/sidebar:row-gap-{값}`) | `row-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg/sidebar:col-gap-{값}` (`.cq-lg/sidebar:col-gap-{값}.cq-lg/sidebar:col-gap-{값}`) | `column-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl:block` (`.cq-xl:block.cq-xl:block`) | `display: block` | — |
| `cq-xl:inline-block` (`.cq-xl:inline-block.cq-xl:inline-block`) | `display: inline-block` | — |
| `cq-xl:flex` (`.cq-xl:flex.cq-xl:flex`) | `display: flex` | — |
| `cq-xl:inline-flex` (`.cq-xl:inline-flex.cq-xl:inline-flex`) | `display: inline-flex` | — |
| `cq-xl:grid` (`.cq-xl:grid.cq-xl:grid`) | `display: grid` | — |
| `cq-xl:hidden` (`.cq-xl:hidden.cq-xl:hidden`) | `display: none` | — |
| `cq-xl:flex-row` (`.cq-xl:flex-row.cq-xl:flex-row`) | `flex-direction: row` | — |
| `cq-xl:flex-col` (`.cq-xl:flex-col.cq-xl:flex-col`) | `flex-direction: column` | — |
| `cq-xl:flex-row-reverse` (`.cq-xl:flex-row-reverse.cq-xl:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-xl:flex-col-reverse` (`.cq-xl:flex-col-reverse.cq-xl:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-xl:flex-wrap` (`.cq-xl:flex-wrap.cq-xl:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-xl:flex-wrap-reverse` (`.cq-xl:flex-wrap-reverse.cq-xl:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-xl:flex-nowrap` (`.cq-xl:flex-nowrap.cq-xl:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-xl:grid-col-1` (`.cq-xl:grid-col-1.cq-xl:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-xl:grid-col-{값}` (`.cq-xl:grid-col-{값}.cq-xl:grid-col-{값}`) | `grid-template-columns: repeat({값}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl:grid-col-none` (`.cq-xl:grid-col-none.cq-xl:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-xl:grid-col-subgrid` (`.cq-xl:grid-col-subgrid.cq-xl:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-xl:col-span-{값}` (`.cq-xl:col-span-{값}.cq-xl:col-span-{값}`) | `grid-column: span {값} / span {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl:col-span-full` (`.cq-xl:col-span-full.cq-xl:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-xl:col-auto` (`.cq-xl:col-auto.cq-xl:col-auto`) | `grid-column: auto` | — |
| `cq-xl:col-start-{값}` (`.cq-xl:col-start-{값}.cq-xl:col-start-{값}`) | `grid-column-start: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-xl:order-{값}` (`.cq-xl:order-{값}.cq-xl:order-{값}`) | `order: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl:order-first` (`.cq-xl:order-first.cq-xl:order-first`) | `order: -9999` | — |
| `cq-xl:order-last` (`.cq-xl:order-last.cq-xl:order-last`) | `order: 9999` | — |
| `cq-xl:order-none` (`.cq-xl:order-none.cq-xl:order-none`) | `order: 0` | — |
| `cq-xl:content-main-start` (`.cq-xl:content-main-start.cq-xl:content-main-start`) | `justify-content: flex-start` | — |
| `cq-xl:content-main-end` (`.cq-xl:content-main-end.cq-xl:content-main-end`) | `justify-content: flex-end` | — |
| `cq-xl:content-main-center` (`.cq-xl:content-main-center.cq-xl:content-main-center`) | `justify-content: center` | — |
| `cq-xl:content-main-{값}` (`.cq-xl:content-main-{값}.cq-xl:content-main-{값}`) | `justify-content: space-{값}` | `between`, `around`, `evenly` |
| `cq-xl:items-cross-{값}` (`.cq-xl:items-cross-{값}.cq-xl:items-cross-{값}`) | `align-items: {값}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-xl:gap-{값}` (`.cq-xl:gap-{값}.cq-xl:gap-{값}`) | `gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl:row-gap-{값}` (`.cq-xl:row-gap-{값}.cq-xl:row-gap-{값}`) | `row-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl:col-gap-{값}` (`.cq-xl:col-gap-{값}.cq-xl:col-gap-{값}`) | `column-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl/sidebar:block` (`.cq-xl/sidebar:block.cq-xl/sidebar:block`) | `display: block` | — |
| `cq-xl/sidebar:inline-block` (`.cq-xl/sidebar:inline-block.cq-xl/sidebar:inline-block`) | `display: inline-block` | — |
| `cq-xl/sidebar:flex` (`.cq-xl/sidebar:flex.cq-xl/sidebar:flex`) | `display: flex` | — |
| `cq-xl/sidebar:inline-flex` (`.cq-xl/sidebar:inline-flex.cq-xl/sidebar:inline-flex`) | `display: inline-flex` | — |
| `cq-xl/sidebar:grid` (`.cq-xl/sidebar:grid.cq-xl/sidebar:grid`) | `display: grid` | — |
| `cq-xl/sidebar:hidden` (`.cq-xl/sidebar:hidden.cq-xl/sidebar:hidden`) | `display: none` | — |
| `cq-xl/sidebar:flex-row` (`.cq-xl/sidebar:flex-row.cq-xl/sidebar:flex-row`) | `flex-direction: row` | — |
| `cq-xl/sidebar:flex-col` (`.cq-xl/sidebar:flex-col.cq-xl/sidebar:flex-col`) | `flex-direction: column` | — |
| `cq-xl/sidebar:flex-row-reverse` (`.cq-xl/sidebar:flex-row-reverse.cq-xl/sidebar:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-xl/sidebar:flex-col-reverse` (`.cq-xl/sidebar:flex-col-reverse.cq-xl/sidebar:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-xl/sidebar:flex-wrap` (`.cq-xl/sidebar:flex-wrap.cq-xl/sidebar:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-xl/sidebar:flex-wrap-reverse` (`.cq-xl/sidebar:flex-wrap-reverse.cq-xl/sidebar:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-xl/sidebar:flex-nowrap` (`.cq-xl/sidebar:flex-nowrap.cq-xl/sidebar:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-xl/sidebar:grid-col-1` (`.cq-xl/sidebar:grid-col-1.cq-xl/sidebar:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-xl/sidebar:grid-col-{값}` (`.cq-xl/sidebar:grid-col-{값}.cq-xl/sidebar:grid-col-{값}`) | `grid-template-columns: repeat({값}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl/sidebar:grid-col-none` (`.cq-xl/sidebar:grid-col-none.cq-xl/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-xl/sidebar:grid-col-subgrid` (`.cq-xl/sidebar:grid-col-subgrid.cq-xl/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-xl/sidebar:col-span-{값}` (`.cq-xl/sidebar:col-span-{값}.cq-xl/sidebar:col-span-{값}`) | `grid-column: span {값} / span {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl/sidebar:col-span-full` (`.cq-xl/sidebar:col-span-full.cq-xl/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-xl/sidebar:col-auto` (`.cq-xl/sidebar:col-auto.cq-xl/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-xl/sidebar:col-start-{값}` (`.cq-xl/sidebar:col-start-{값}.cq-xl/sidebar:col-start-{값}`) | `grid-column-start: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-xl/sidebar:order-{값}` (`.cq-xl/sidebar:order-{값}.cq-xl/sidebar:order-{값}`) | `order: {값}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl/sidebar:order-first` (`.cq-xl/sidebar:order-first.cq-xl/sidebar:order-first`) | `order: -9999` | — |
| `cq-xl/sidebar:order-last` (`.cq-xl/sidebar:order-last.cq-xl/sidebar:order-last`) | `order: 9999` | — |
| `cq-xl/sidebar:order-none` (`.cq-xl/sidebar:order-none.cq-xl/sidebar:order-none`) | `order: 0` | — |
| `cq-xl/sidebar:content-main-start` (`.cq-xl/sidebar:content-main-start.cq-xl/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-xl/sidebar:content-main-end` (`.cq-xl/sidebar:content-main-end.cq-xl/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-xl/sidebar:content-main-center` (`.cq-xl/sidebar:content-main-center.cq-xl/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-xl/sidebar:content-main-{값}` (`.cq-xl/sidebar:content-main-{값}.cq-xl/sidebar:content-main-{값}`) | `justify-content: space-{값}` | `between`, `around`, `evenly` |
| `cq-xl/sidebar:items-cross-{값}` (`.cq-xl/sidebar:items-cross-{값}.cq-xl/sidebar:items-cross-{값}`) | `align-items: {값}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-xl/sidebar:gap-{값}` (`.cq-xl/sidebar:gap-{값}.cq-xl/sidebar:gap-{값}`) | `gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl/sidebar:row-gap-{값}` (`.cq-xl/sidebar:row-gap-{값}.cq-xl/sidebar:row-gap-{값}`) | `row-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl/sidebar:col-gap-{값}` (`.cq-xl/sidebar:col-gap-{값}.cq-xl/sidebar:col-gap-{값}`) | `column-gap: var(--sf-space-{값})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

[적용 조건](/ko/guide/utilities/conditions/): 화면 너비와 상태 접두사는 없습니다. 컨테이너 너비 조건은 `cq-sm:`, `cq-sm/sidebar:`, `cq-md:`, `cq-md/sidebar:`, `cq-lg:`, `cq-lg/sidebar:`, `cq-xl:`, `cq-xl/sidebar:`입니다. 예: `cq-sm:block`.

클래스와 변수는 배포본의 CSS에서 가져오며 해당 버전과 함께 갱신됩니다.

## 변수

클래스는 아래 테마 토큰을 참조합니다. 토큰 값을 바꾸면 이를 참조하는 모든 클래스와 컴포넌트에 반영됩니다. 공통 설정은 프로젝트 테마에 지정하세요. [전체 토큰 목록](/ko/guide/colour/all-tokens/)

| 변수 | 기본값 |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; lg 이상: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; lg 이상: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; lg 이상: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); lg 이상: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); lg 이상: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); lg 이상: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); lg 이상: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); lg 이상: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); lg 이상: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); lg 이상: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); lg 이상: var(--sf-e0)` |

CSS에서 변수 이름에 포함된 슬래시는 이스케이프해야 합니다. 예: `var(--sf-space-1\/4)`.

## 사용 방법

### 기준 너비

`cq-sm:`부터 `cq-xl:`까지의 기준값은 화면 너비 조건인 `sm:`부터 `xl:`까지와 같습니다. 단, 비교 대상은 컨테이너의 너비입니다. `cq-xxl:`은 지원하지 않습니다. `cq-*` 조건은 기준 너비 이상에서 적용되므로 좁은 컨테이너의 기본 배치를 먼저 지정한 뒤 넓은 컨테이너에 필요한 변경을 추가하세요.

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 cq-lg:grid-col-3 gap-1 cq-sm:gap-2">
    …
  </div>
</section>
```

### 접두사를 지원하는 클래스

컨테이너 조건은 다음 배치 클래스에서 사용할 수 있습니다.

- 표시 방식: `block`, `inline-block`, `flex`, `inline-flex`, `grid`, `hidden`
- Flex 방향과 줄바꿈: `flex-row`, `flex-col`, 각각의 `-reverse` 변형, `flex-wrap`, `flex-wrap-reverse`, `flex-nowrap`
- 그리드 열: `grid-col-1`부터 `grid-col-12`, `grid-col-none`, `grid-col-subgrid`
- 정렬: `justify-*`, `items-cross-*`
- 간격: `gap-*`, `row-gap-*`, `col-gap-*`. 값은 `0`부터 `8`까지의 정수와 `1/4`, `1/3`, `1/2`입니다.

전체 목록은 위의 클래스 표를 참고하세요.

### 이름이 있는 컨테이너

`cq-sm/sidebar:`처럼 이름을 지정하면 가장 가까운 `query-container/sidebar`의 너비가 기준이 됩니다. 사이에 있는 이름 없는 컨테이너는 건너뜁니다.

```html
<aside class="query-container/sidebar">
  <nav class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</nav>
</aside>
```

## 제약 사항

- 조상 요소 중에 `query-container`가 없으면 `cq-*` 클래스가 적용되지 않습니다.
- 한 클래스에서 `cq-*`와 화면 너비 또는 상태 조건을 동시에 쓸 수 없습니다. 예를 들어 `md:cq-sm:flex`는 지원하지 않습니다.
- 크기, 안쪽 여백, 바깥 여백, 위치, 색상에는 `cq-*`를 붙일 수 없습니다.

## 관련 문서

- [컨테이너 쿼리](/ko/utilities/layout/query-container/)
- [요소의 표시 방식](/ko/utilities/layout/display/)
- [Flex 배치 방향](/ko/utilities/flex/flex-direction/)
- [그리드 열 템플릿](/ko/utilities/grid/grid-template-columns/)
- [유틸리티의 적용 조건](/ko/guide/utilities/conditions/)
