---
title: "스크롤 스냅 정렬"
description: "스크롤이 멈출 때 요소의 어느 가장자리나 중앙을 컨테이너의 해당 위치에 맞출지 정합니다."
---

# 스크롤 스냅 정렬

`snap-start`, `snap-center`, `snap-end`, `snap-align-none` 클래스는 `scroll-snap-align`를 지정해 요소의 어느 지점을 컨테이너에 맞출지 정합니다. [스냅 유형](/ko/utilities/overscroll/scroll-snap-type/)가 지정된 컨테이너 내부의 각 요소에 적용하세요.

## 예제

피드를 가로로 스크롤한 뒤 놓아 보세요. 레이블은 카드에 적용한 클래스입니다. 카드는 피드의 시작, 중앙 또는 끝에 맞춰 멈춥니다.

:::example {id="utilities/overscroll/scroll-snap-align" label="시작, 중앙, 끝"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `snap-start` | `scroll-snap-align: start` | — |
| `snap-end` | `scroll-snap-align: end` | — |
| `snap-center` | `scroll-snap-align: center` | — |
| `snap-align-none` | `scroll-snap-align: none` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 정렬 선택하기

| 클래스 | 카드가 멈추는 위치 |
| :--- | :--- |
| `snap-start` | 컨테이너 시작: 왼쪽에서 오른쪽으로 읽는 피드 |
| `snap-center` | 중앙: 한 번에 카드 하나를 강조하는 캐러셀 |
| `snap-end` | 컨테이너 끝 |
| `snap-align-none` | 맞추지 않음: 피드의 특정 요소를 제외할 때 |

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <figure class="snap-center shrink-none w-f6">…</figure>
  <figure class="snap-center shrink-none w-f6">…</figure>
</div>
```

컨테이너 가장자리와 카드 사이의 간격은 스크롤 [안쪽](/ko/utilities/overscroll/scroll-padding/) 및 [바깥쪽](/ko/utilities/overscroll/scroll-margin/) 여백으로 지정합니다.

## 제약 사항

- 컨테이너에 스냅 유형이 없으면 이 클래스는 효과가 없습니다.
- `start`와 `end`는 논리 방향입니다. 오른쪽에서 왼쪽으로 쓰는 가로 피드에서는 시작이 오른쪽입니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [스크롤 스냅 유형](/ko/utilities/overscroll/scroll-snap-type/)
- [스크롤 스냅 정지](/ko/utilities/overscroll/scroll-snap-stop/)
