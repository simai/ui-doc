---
title: "선 연결 모양"
description: "SVG 선분이 만나는 모서리의 모양을 정합니다."
---

# 선 연결 모양

`linejoin-*` 클래스는 SVG 선분 연결부의 모양인 `stroke-linejoin`를 지정합니다. 부드러운 선 아이콘에는 `linejoin-round`를, 뾰족한 모서리가 튀어나오지 않아야 할 때는 `linejoin-bevel`를 사용하세요.

## 예제

### 폼

굵은 선으로 그린 같은 예각을 비교합니다.

:::example {id="utilities/svg/svg-stroke-line-join" label="선 연결 모양 비교"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `linejoin-miter` | `stroke-linejoin: miter` | — |
| `linejoin-arcs` | `stroke-linejoin: arcs` | — |
| `linejoin-bevel` | `stroke-linejoin: bevel` | — |
| `linejoin-miter-clip` | `stroke-linejoin: miter-clip` | — |
| `linejoin-round` | `stroke-linejoin: round` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선 끝 모양 선택하기

| 클래스 | 각도 |
| :--- | :--- |
| `linejoin-miter` | 뾰족함(기본값) |
| `linejoin-round` | 둥금 |
| `linejoin-bevel` | 모서리를 잘라냄 |
| `linejoin-miter-clip` | 뾰족하며 끝이 너무 길면 잘라냄 |
| `linejoin-arcs` | 선분의 곡률을 원호로 연장 |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

속성은 상속됩니다. `<svg>`에 클래스를 적용하면 내부 도형 전체에 적용됩니다.

## 제약 사항

- `linejoin-miter-clip` 및 `linejoin-arcs`를 지원하지 않는 브라우저가 있습니다. Chromium에서는 적용되지 않으며 `linejoin-miter`와 같은 모양으로 그려집니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [선 끝 모양](/ko/utilities/svg/svg-stroke-line-cap/)
- [선 굵기](/ko/utilities/svg/svg-stroke-width/)
