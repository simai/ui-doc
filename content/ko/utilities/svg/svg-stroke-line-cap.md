---
title: "선 끝 모양"
description: "닫히지 않은 SVG 선의 끝을 잘린 모양, 둥근 모양, 사각형 중에서 선택합니다."
---

# 선 끝 모양

`linecap-*` 클래스는 열린 SVG 선의 끝 모양인 `stroke-linecap`를 지정합니다. 둥근 선 아이콘에는 `linecap-round`를 사용하세요.

## 예제

### 폼

빨간 선은 실제 경로의 끝을 나타냅니다.

:::example {id="utilities/svg/svg-stroke-line-cap" label="선 끝 모양 비교"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `linecap-butt` | `stroke-linecap: butt` | — |
| `linecap-round` | `stroke-linecap: round` | — |
| `linecap-square` | `stroke-linecap: square` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선 끝 모양 선택하기

| 클래스 | 선 끝 |
| :--- | :--- |
| `linecap-butt` | 경로 끝에서 정확히 잘림(기본값) |
| `linecap-round` | 둥글며 선 굵기의 절반만큼 돌출 |
| `linecap-square` | 사각형이며 선 굵기의 절반만큼 돌출 |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

이 속성은 상속됩니다. `<svg>`에 클래스를 적용하면 내부의 모든 선에 적용됩니다.

## 제약 사항

- 끝 모양은 열린 선에서만 보입니다. 닫힌 경로에는 끝이 없습니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [선 연결 모양](/ko/utilities/svg/svg-stroke-line-join/)
- [선 굵기](/ko/utilities/svg/svg-stroke-width/)
