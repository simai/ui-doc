---
title: "스크롤 스냅 정지"
description: "빠르게 스크롤해도 항목을 건너뛰지 않고 하나씩 멈추게 합니다."
---

# 스크롤 스냅 정지

`snap-always` 및 `snap-normal` 클래스는 `scroll-snap-stop`를 지정해 빠르게 스크롤할 때 스냅 항목을 건너뛸 수 있는지 정합니다. 단계를 건너뛰면 안 되는 피드와 슬라이드에는 `snap-always`를 사용하세요.

## 예제

터치패드나 손가락으로 피드를 빠르게 밀어 보세요. 각 카드는 피드 너비 전체를 차지합니다. `snap-normal`에서는 여러 카드를 건너뛸 수 있고, `snap-always`에서는 다음 카드에 멈춥니다.

:::example {id="utilities/overscroll/scroll-snap-stop" label="건너뛰기와 반드시 멈추기"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `snap-normal` | `scroll-snap-stop: normal` | — |
| `snap-always` | `scroll-snap-stop: always` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 값 선택하기

| 클래스 | 빠른 스크롤 |
| :--- | :--- |
| `snap-normal` | 요소를 건너뛸 수 있음(기본 동작) |
| `snap-always` | 각 요소에 멈춤 |

각 항목에 정렬 클래스와 함께 적용하세요.

```html
<div class="flex overflow-auto snap-x snap-mandatory">
  <section class="snap-start snap-always shrink-none w-full">단계 1</section>
  <section class="snap-start snap-always shrink-none w-full">단계 2</section>
</div>
```

## 제약 사항

- 스냅 유형이 있는 컨테이너 안에서 스냅 정렬을 지정한 요소에만 적용됩니다.
- 마우스 휠은 단계적으로 스크롤하므로 보통 항목을 건너뛰지 않습니다. 터치패드나 터치스크린에서 차이가 잘 보입니다.
- 긴 피드에 `snap-always`를 쓰면 항목을 하나씩 넘겨야 합니다. 카탈로그나 갤러리에는 `snap-normal`를 유지하세요.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [스크롤 스냅 유형](/ko/utilities/overscroll/scroll-snap-type/)
- [스크롤 스냅 정렬](/ko/utilities/overscroll/scroll-snap-align/)
