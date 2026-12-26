---
title: "플렉스 속성 조합"
description: "플렉스 항목의 확장, 축소, 기준 크기를 한 클래스로 지정합니다."
---

# 플렉스 속성 조합

`flex-*` 클래스는 단축 속성 `flex`를 지정해 플렉스 항목의 확장, 축소, 기준 크기를 함께 설정합니다. 자주 쓰는 조합에는 개별 `grow`, `shrink`, `basis-*` 대신 이 클래스를 사용하세요.

## 예제

### 확장

텍스트 길이가 다른 세 항목에 같은 클래스를 적용했습니다. `flex-1`는 같은 너비로, `flex-auto`는 긴 항목을 더 넓게 배치합니다. `flex-initial`에서는 항목이 늘어나지 않아 빈 공간이 남습니다.

:::example {id="utilities/flex/flexibility" label="flex-1, flex-auto 및 flex-initial"}
:::

### 축소

컨테이너 너비가 항목을 합친 너비보다 작습니다. `flex-none` 또는 `flex-content`를 적용한 항목은 텍스트 너비를 유지하고 `flex-initial`를 적용한 항목은 줄어들면서 줄바꿈합니다.

:::example {id="utilities/flex/flexibility-none" label="flex-none, flex-content 및 flex-initial 좁은 컨테이너에서"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `flex-1` | `flex: 1 1 0%` | — |
| `flex-auto` | `flex: 1 1 auto` | — |
| `flex-content` | `flex: 1 0 auto` | — |
| `flex-initial` | `flex: 0 1 auto` | — |
| `flex-none` | `flex: none` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:flex-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

| 클래스 | 확장 | 축소 | 기준 크기 |
| :--- | :--- | :--- | :--- |
| `flex-1` | 예 | 예 | 0: 공간을 똑같이 나눔 |
| `flex-auto` | 예 | 예 | 자체 크기 |
| `flex-content` | 예 | 아니요 | 자체 크기 |
| `flex-initial` | 아니요 | 예 | 자체 크기 |
| `flex-none` | 아니요 | 아니요 | 자체 크기 |

`flex-initial`는 플렉스 항목의 기본값과 같습니다. 다른 화면 너비에서 기본 동작을 복원할 때 사용하세요.

### 너비가 같은 열

```html
<div class="flex gap-2">
  <div class="flex-1">단</div>
  <div class="flex-1">긴 텍스트가 있는 열</div>
  <div class="flex-1">단</div>
</div>
```

### 사이드 패널 및 본문 영역

```html
<div class="flex gap-2">
  <aside class="flex-none w-g0">고정 너비 패널</aside>
  <main class="flex-1 min-w-0">본문 영역</main>
</div>
```

## 제약 사항

- 플렉스 컨테이너의 직계 자식에만 적용됩니다.
- `flex-1`를 적용해도 가장 긴 단어나 이미지보다 작아지지 않습니다. 더 줄이려면 `min-w-0`를 추가하세요.
- 이 페이지의 `flex`는 항목에 적용하는 속성값입니다. 요소를 플렉스 컨테이너로 만드는 `flex` 클래스는 [요소의 표시 방식](/ko/utilities/layout/display/)에서 설명합니다.

## 관련 문서

- [플렉스 항목 확장](/ko/utilities/flex/flex-grow/)
- [플렉스 항목 축소](/ko/utilities/flex/flex-shrink/)
- [플렉스 기준 크기](/ko/utilities/flex/flex-basis/)
- [요소의 표시 방식](/ko/utilities/layout/display/)
