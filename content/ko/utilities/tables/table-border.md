---
title: "표 테두리"
description: "모든 셀과 표 전체에 테두리를 그립니다."
---

# 표 테두리

`table-border`는 열 사이의 세로선과 표 바깥 테두리를 추가합니다. 각 행에는 위아래 테두리, 각 셀에는 좌우 테두리가 생깁니다. 열을 분명히 구분해야 하는 조밀한 데이터 표에 사용하세요.

## 예제

왼쪽의 `table` 표에는 행 아래에만 가로선이 있습니다. 오른쪽에는 `table-border`를 추가해 모든 셀에 테두리를 표시했습니다.

:::example {id="utilities/tables/table-border" label="table 및 table table-border"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `table-border` | `.table-border > :not(caption) > * { border-width: var(--sf-px) var(--sf-0) }; .table-border > :not(caption) > * > * { border-width: var(--sf-0) var(--sf-px) }` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-0` | `0` |

## 사용 방법

`table` 요소에 선 색상과 셀 여백을 지정하는 `table`와 함께 적용하세요.

```html
<table class="table table-border">
  <thead>…</thead>
  <tbody>…</tbody>
</table>
```

선은 `table` 클래스의 `--sf-table-border-color` 색상을 사용하며 기본값은 `outline-variant` 역할입니다. 특정 표의 선 색만 바꾸려면 그 표에서 변수를 지정하세요.

## 제약 사항

- 표의 외곽선은 행과 셀 테두리로 이뤄져 있어 테두리를 합칠 때만 완전하게 보입니다. `table` 클래스가 있는 페이지에서 표의 기본 모드입니다. `border-separate`에서는 행 테두리가 그려지지 않습니다.
- 직계 자식 `thead`, `tbody`, `tfoot` 및 그 안의 행에 적용됩니다. 표 설명 `caption`에는 테두리가 없습니다.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [표 기본 스타일](/ko/utilities/tables/tables-default-parameters/)
- [표 테두리 및 셀 간격](/ko/utilities/tables/table-border-spacing/)
