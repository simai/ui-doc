---
title: "변형 기준점"
description: "회전, 확대·축소, 기울이기의 기준점을 중앙, 가장자리 또는 모서리에 지정합니다."
---

# 변형 기준점

`origin-*` 클래스는 회전, 확대·축소, 기울이기 중 움직이지 않는 기준점인 `transform-origin`을 지정합니다. 기본값은 요소 중앙입니다. 모서리를 중심으로 회전하거나 드롭다운 메뉴가 버튼 쪽 가장자리에서부터 펼쳐져야 할 때 사용하세요.

## 예제

### 회전

모든 예제는 15° 회전(`rotate-15`)했습니다. 점선은 회전 전 위치이고 레이블은 고정된 모서리나 가장자리의 기준점 클래스입니다.

:::example {id="utilities/transform/transform-origin" label="회전 기준점"}
:::

### 크기 배율

서로 다른 기준점을 중심으로 예제를 축소(`scale-1/4`)했습니다.

:::example {id="utilities/transform/transform-origin-scale" label="확대·축소 기준점"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `origin-center` | `transform-origin: center` | — |
| `origin-top` | `transform-origin: top` | — |
| `origin-top-inline-end` | `transform-origin: top right` | — |
| `origin-inline-end` | `transform-origin: right` | — |
| `origin-bottom-inline-end` | `transform-origin: bottom right` | — |
| `origin-bottom` | `transform-origin: bottom` | — |
| `origin-bottom-inline-start` | `transform-origin: bottom left` | — |
| `origin-inline-start` | `transform-origin: left` | — |
| `origin-top-inline-start` | `transform-origin: top left` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 기준점 선택하기

| 클래스 | 기준점 |
| :--- | :--- |
| `origin-center` | 중앙(기본값) |
| `origin-top`, `origin-bottom` | 위쪽 또는 아래쪽 가장자리의 중앙 |
| `origin-inline-start`, `origin-inline-end` | 왼쪽 또는 오른쪽 가장자리의 중앙 |
| `origin-top-inline-start`, `origin-top-inline-end` | 왼쪽 위 또는 오른쪽 위 모서리 |
| `origin-bottom-inline-start`, `origin-bottom-inline-end` | 왼쪽 아래 또는 오른쪽 아래 모서리 |

### 버튼에서 펼쳐지는 메뉴

버튼 아래 메뉴가 자체 중앙이 아닌 버튼에서 아래로 펼쳐지도록 위쪽 가장자리를 확대·축소 기준점으로 지정하세요.

```html
<div class="origin-top transition-transform scale-1/2">…</div>
```

## 제약 사항

- `inline-start`와 `inline-end`는 물리 방향 `left`와 `right`를 지정합니다. 오른쪽에서 왼쪽으로 쓰는 문서에서도 서로 바뀌지 않습니다.
- 기준점 자체로는 아무것도 움직이지 않습니다. 회전, 확대·축소, 기울이기 클래스와 함께 사용하세요.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [회전](/ko/utilities/transform/transform-rotate/)
- [크기 배율](/ko/utilities/transform/transform-scale/)
- [기울이기](/ko/utilities/transform/transform-skew/)
