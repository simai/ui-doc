---
title: "스크롤 스냅 유형"
description: "컨테이너에 스크롤 스냅을 적용해 스냅이 동작할 축과 항목에 맞춰 멈추는 강도를 정합니다."
---

# 스크롤 스냅 유형

`snap-x`, `snap-y`, `snap-both`, `snap-mandatory`, `snap-proximity`, `snap-none` 클래스는 컨테이너의 스크롤이 항목에 맞춰 멈추도록 `scroll-snap-type`을 지정합니다. 항목 중간에서 멈추지 않아야 하는 캐러셀, 갤러리, 단계별 피드에 사용하세요.

## 예제

### 스냅 강도

피드를 가로로 스크롤하다가 카드 사이에서 놓아 보세요. `snap-mandatory`는 항상 카드에 맞춰 이동하고, `snap-proximity`는 가까이 있을 때만 이동합니다. `snap-none`는 어느 위치에서나 멈춥니다. 카드에는 `snap-start`를 적용했습니다.

:::example {id="utilities/overscroll/scroll-snap-type" label="필수 스냅, 근접 스냅, 스냅 해제"}
:::

### 세로축

`snap-y`는 세로 스크롤에 스냅을 적용합니다. 목록을 스크롤하다 항목 시작 부근에서 놓아 보세요.

:::example {id="utilities/overscroll/scroll-snap-type-axis" label="세로 스냅"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `snap-x` | `scroll-snap-type: x var(--sf-snap-strictness, proximity)` | — |
| `snap-y` | `scroll-snap-type: y var(--sf-snap-strictness, proximity)` | — |
| `snap-both` | `scroll-snap-type: both var(--sf-snap-strictness, proximity)` | — |
| `snap-mandatory` | `--sf-snap-strictness: mandatory` | — |
| `snap-proximity` | `--sf-snap-strictness: proximity` | — |
| `snap-none` | `scroll-snap-type: none` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 컨테이너와 항목

스크롤 컨테이너에 스냅 유형을, 각 항목에는 [스냅 정렬](/ko/utilities/overscroll/scroll-snap-align/) 클래스로 스냅 기준점을 지정합니다. 항목에 정렬 클래스가 없으면 스냅이 작동하지 않습니다.

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <div class="snap-start shrink-none w-f4">…</div>
  <div class="snap-start shrink-none w-f4">…</div>
</div>
```

### 축과 강도 선택하기

| 클래스 | 사용 시점 |
| :--- | :--- |
| `snap-x` | 가로 피드: 브라우저 기본 강도(근접 스냅) |
| `snap-y` | 세로 목록 또는 전체 화면 슬라이드 |
| `snap-both` | 두 방향으로 스크롤하는 영역 |
| `snap-mandatory` | 항상 항목에 맞춰 멈추는 가로 피드 |
| `snap-proximity` | 항목에 가까울 때만 맞추는 가로 피드 |
| `snap-none` | 스냅 해제 |

## 제약 사항

- `snap-mandatory`와 `snap-proximity`는 자체적으로 축을 지정하며 항상 `x`입니다. `snap-y` 또는 `snap-both`와 함께 쓰면 축이 가로로 바뀝니다. 세로 필수 스냅이 필요하면 프로젝트 스타일에서 `scroll-snap-type: y mandatory`를 지정하세요.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [스크롤 스냅 정렬](/ko/utilities/overscroll/scroll-snap-align/)
- [스크롤 스냅 정지](/ko/utilities/overscroll/scroll-snap-stop/)
- [스크롤 안쪽 여백](/ko/utilities/overscroll/scroll-padding/)
