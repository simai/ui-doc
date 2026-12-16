---
title: "구분선 스타일"
description: "컨테이너 내 이웃 요소 사이의 선을 실선, 파선, 점선 또는 이중선으로 표시합니다."
---

# 구분선 스타일

컨테이너에 `divider-{스타일}` 클래스를 적용하면 [구분선 두께](/ko/utilities/divider/divider-width/) 클래스로 그린 선의 모양이 바뀝니다. 항목 사이에 파선, 점선, 이중선이 필요할 때 사용하세요. 선을 없애려면 `divider-none`를 사용하세요.

## 예제

`divider-y-3 divider-outline`를 적용한 목록입니다. 각 목록 아래에는 스타일 클래스를 표시했습니다.

:::example {id="utilities/divider/divider-style" label="구분선 스타일"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `divide-solid` (`.divide-solid > :not([hidden]) ~ :not([hidden])`) | `border-style: solid` | — |
| `divide-dashed` (`.divide-dashed > :not([hidden]) ~ :not([hidden])`) | `border-style: dashed` | — |
| `divide-dotted` (`.divide-dotted > :not([hidden]) ~ :not([hidden])`) | `border-style: dotted` | — |
| `divide-double` (`.divide-double > :not([hidden]) ~ :not([hidden])`) | `border-style: double` | — |
| `divide-none` (`.divide-none > :not([hidden]) ~ :not([hidden])`) | `border-style: none` | — |
| `divide-hidden` (`.divide-hidden > :not([hidden]) ~ :not([hidden])`) | `border-style: hidden !important` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

| 클래스 | 선 |
| :--- | :--- |
| `divider-solid` | 실선(기본 스타일) |
| `divider-dashed` | 파선 |
| `divider-dotted` | 점선 |
| `divider-double` | 이중선: `divider-y-3` 이상에서 뚜렷하게 보임 |
| `divider-none`, `divider-hidden` | 선 없음 |

`divider-none`로 선을 없앨 수 있습니다. 예를 들어 공통 템플릿을 통해 구분선 클래스를 받은 중첩 목록에 적용하세요.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant divider-none">…</ul>
```

각 클래스에는 `divider-` 대신 `divide-`를 쓰는 별칭이 있습니다. 마크업에는 `divider-`를 사용하세요.

## 제약 사항

- `divider-hidden`는 `!important`로 선언되어 다른 모든 선 스타일보다 우선합니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [구분선 두께](/ko/utilities/divider/divider-width/)
- [구분선 색상](/ko/utilities/divider/divider-color/)
- [테두리 스타일](/ko/utilities/border/border-style/)
