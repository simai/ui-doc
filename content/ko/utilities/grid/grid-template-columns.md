---
title: "그리드 열 템플릿"
description: "그리드 컨테이너를 지정한 수의 같은 너비 열로 나눕니다."
---

# 그리드 열 템플릿

`grid-col-*` 클래스는 컨테이너의 열 수인 `grid-template-columns`를 지정합니다. 열의 너비는 같으며 항목이 왼쪽부터 순서대로 배치됩니다. 카드 그리드, 폼, 페이지 배치에 [`grid`](/ko/utilities/layout/display/)와 함께 사용하세요.

## 예제

### 열 수

예제 위의 레이블은 컨테이너 클래스입니다.

:::example {id="utilities/grid/grid-template-columns" label="grid-col-2, grid-col-3, grid-col-4, grid-col-6"}
:::

### 화면 너비

너비 접두사가 붙으면 지정한 너비부터 적용됩니다. 좁은 화면에서는 한 열, `sm`부터 두 열, `lg`부터 네 열입니다. 뷰포트 너비를 바꿔 보세요.

:::example {id="utilities/grid/grid-template-columns-responsive" label="grid-col-1 sm:grid-col-2 lg:grid-col-4"}
:::

### 중첩 그리드

`grid-col-subgrid`는 부모 그리드의 열을 이어받아 내부 항목을 부모 열에 정확히 맞춥니다.

:::example {id="utilities/grid/grid-template-columns-subgrid" label="grid-col-subgrid"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `grid-col-1` | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `grid-col-{값}` | `grid-template-columns: repeat({값}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `grid-col-none` | `grid-template-columns: none` | — |
| `grid-col-subgrid` | `grid-template-columns: subgrid` | — |
| `grid-col-fit` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-f2)), 1fr))` | — |
| `grid-col-fit-{값}` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-{값})), 1fr))` | `f0`, `f2`, `f6`, `g0`, `g2`, `g6` |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:grid-col-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-f2` | `12rem` |
| `--sf-f0` | `10rem` |
| `--sf-f6` | `16rem` |
| `--sf-g0` | `20rem` |
| `--sf-g2` | `24rem` |
| `--sf-g6` | `32rem` |

## 사용 방법

### 선택 기준

- `grid-col-1` … `grid-col-12`는 너비가 같은 열을 만듭니다. [`col-span-*`](/ko/utilities/grid/grid-column/) 클래스를 사용하면 항목 하나가 여러 열을 차지합니다.
- `grid-col-none`는 템플릿을 해제합니다. 자동으로 생성되는 열의 너비는 [`auto-cols-*`](/ko/utilities/grid/grid-auto-columns/) 클래스로 지정합니다.
- `grid-col-subgrid`는 부모 그리드에서 여러 열에 걸쳐 있는 중첩 블록에 사용합니다.

### 카드 그리드

```html
<div class="grid grid-col-1 sm:grid-col-2 lg:grid-col-3 gap-2">
  <article>카드</article>
  <article>카드</article>
  <article>카드</article>
</div>
```

### 열두 개의 열

```html
<div class="grid grid-col-12 gap-2">
  <aside class="col-span-12 md:col-span-3">패널</aside>
  <main class="col-span-12 md:col-span-9">콘텐츠</main>
</div>
```

## 제약 사항

- 열은 `minmax(0, 1fr)`로 정의됩니다. 긴 단어나 넓은 이미지는 열을 넓히지 않고 밖으로 넘칩니다.
- 템플릿의 모든 열 너비는 같습니다. 클래스에서 개별 열 너비를 따로 지정할 수 없습니다.
- 열 순서는 쓰기 방향을 따르므로 `dir="rtl"`에서는 첫 번째 열이 오른쪽에 있습니다.

## 관련 문서

- [그리드 항목 열 범위](/ko/utilities/grid/grid-column/)
- [그리드 행 템플릿](/ko/utilities/grid/grid-template-rows/)
- [항목 사이 간격](/ko/utilities/grid-and-flexbox-utilities/gap/)
- [요소의 표시 방식](/ko/utilities/layout/display/)
