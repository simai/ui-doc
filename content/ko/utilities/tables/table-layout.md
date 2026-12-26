---
title: "표 레이아웃"
description: "모든 셀의 콘텐츠를 기준으로 할지 첫 행을 기준으로 할지, 브라우저의 열 너비 계산 방식을 정합니다."
---

# 표 레이아웃

`table-auto`와 `table-fixed`는 브라우저가 표 너비를 열에 나누는 방식인 `table-layout`를 지정합니다. 셀의 데이터와 관계없이 일정한 열 너비가 필요하면 `table-fixed`를 사용하세요.

## 예제

같은 표에 다른 클래스를 적용했습니다. `table-auto`에서는 긴 텍스트가 있는 열이 너비 대부분을 차지하고 `table-fixed`에서는 열 너비가 같으며 텍스트가 줄바꿈됩니다.

:::example {id="utilities/tables/table-layout" label="table-auto 및 table-fixed"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `table-auto` | `table-layout: auto` | — |
| `table-fixed` | `table-layout: fixed` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

| 클래스 | 열 너비 |
| :--- | :--- |
| `table-auto` | 모든 셀의 콘텐츠 기준(기본값) |
| `table-fixed` | 첫 행 또는 `col` 요소의 너비를 기준으로 하며 남은 공간은 똑같이 나눔 |

`table-fixed`를 사용할 때는 첫 행의 셀에서 열 너비를 지정하세요.

```html
<table class="table table-fixed">
  <thead>
    <tr><th class="w-e0">코드</th><th>설명</th><th class="w-f0">상태</th></tr>
  </thead>
  …
</table>
```

`table-fixed`에서는 각 열의 너비를 결정하기 위해 모든 행을 읽을 필요가 없어 큰 표를 더 빠르게 렌더링합니다.

## 제약 사항

- `table-fixed`는 표에 너비가 지정되어야 적용됩니다. `table` 클래스는 `width: 100%`를 지정합니다.
- `table-fixed`의 좁은 열에서 공백이 없는 긴 단어는 셀 밖으로 넘칠 수 있습니다. 셀에 단어 줄바꿈을 설정하세요.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [표 기본 스타일](/ko/utilities/tables/tables-default-parameters/)
- [표 테두리 및 셀 간격](/ko/utilities/tables/table-border-spacing/)
