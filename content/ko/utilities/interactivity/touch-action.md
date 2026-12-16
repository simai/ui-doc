---
title: "터치 동작"
description: "터치스크린에서 브라우저가 직접 처리할 제스처를 지정합니다. 축별 스크롤, 확대·축소를 허용하거나 모든 처리를 스크립트에 맡길 수 있습니다."
---

# 터치 동작

`touch-*` 클래스는 `touch-action`를 설정해 가로 또는 세로 스크롤, 두 손가락 확대·축소 중 브라우저가 처리할 제스처를 지정합니다. 나머지는 페이지 스크립트가 처리합니다. 지도, 캐러셀, 그리기 영역, 슬라이더에 사용하세요.

## 예제

터치스크린이나 개발자 도구의 터치 에뮬레이션에서 영역을 여러 방향으로 쓸어 보세요. 마우스 동작에는 영향을 주지 않습니다.

:::example {id="utilities/interactivity/touch-action" label="touch-auto, touch-pan-x, touch-pan-y, touch-none"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `touch-auto` | `touch-action: auto` | — |
| `touch-none` | `touch-action: none` | — |
| `touch-pan-x` | `touch-action: pan-x` | — |
| `touch-pan-left` | `touch-action: pan-left` | — |
| `touch-pan-right` | `touch-action: pan-right` | — |
| `touch-pan-y` | `touch-action: pan-y` | — |
| `touch-pan-up` | `touch-action: pan-up` | — |
| `touch-pan-down` | `touch-action: pan-down` | — |
| `touch-pinch-zoom` | `touch-action: pinch-zoom` | — |
| `touch-manipulation` | `touch-action: manipulation` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

| 클래스 | 브라우저가 처리하는 동작 |
| :--- | :--- |
| `touch-auto` | 모든 제스처 |
| `touch-none` | 없음. 스크립트가 제스처 처리 |
| `touch-pan-x` | 가로 스크롤 |
| `touch-pan-y` | 세로 스크롤 |
| `touch-pan-left`, `touch-pan-right` | 왼쪽 또는 오른쪽으로 시작하는 스크롤 |
| `touch-pan-up`, `touch-pan-down` | 위 또는 아래로 시작하는 스크롤 |
| `touch-pinch-zoom` | 두 손가락 확대·축소 |
| `touch-manipulation` | 스크롤과 확대·축소 허용, 두 번 탭하여 확대는 제외 |

페이지의 세로 스크롤을 허용하는 가로 캐러셀:

```html
<div class="touch-pan-y">…스크립트로 넘기는 슬라이드…</div>
```

모든 제스처를 스크립트가 처리하는 지도 또는 그리기 영역:

```html
<canvas class="touch-none"></canvas>
```

`touch-manipulation`는 두 번 탭을 감지하기 위해 브라우저가 적용하는 탭 반응 지연을 없앱니다.

## 제약 사항

- 큰 블록에 `touch-none`를 적용하면 손가락이 해당 블록에 있는 동안 페이지를 스크롤하거나 확대할 수 없습니다.
- `pan-left`, `pan-right`, `pan-up`, `pan-down`, `pinch-zoom`의 지원 범위는 브라우저마다 다릅니다. 대상 기기에서 확인하세요.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [포인터 이벤트](/ko/utilities/forms/pointer-events/)
- [스크롤 동작](/ko/utilities/overscroll/overscroll-behavior/)
