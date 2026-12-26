---
title: "배경 클리핑"
description: "배경을 테두리 영역, 안쪽 여백 영역, 콘텐츠 영역 또는 글자 모양 안에만 표시합니다."
---

# 배경 클리핑

`bg-clip-*` 클래스는 `background-clip`를 지정해 배경을 어디까지 칠할지 정합니다. 테두리 아래, 안쪽 여백까지, 콘텐츠에만 또는 글자 안에만 칠할 수 있습니다. 반투명하거나 끊긴 테두리 아래를 비워 두거나 글자를 그라데이션으로 채울 때 사용하세요.

## 예제

### 테두리, 안쪽 여백, 콘텐츠

세 예제 모두 파선 테두리와 안쪽 여백이 있습니다. `bg-clip-border`에서만 테두리의 틈 사이로 배경색이 보이며 `bg-clip-content`에서는 안쪽 여백이 비어 있습니다.

:::example {id="utilities/background/background-clip" label="bg-clip-border, bg-clip-padding 및 bg-clip-content"}
:::

### 글자 안의 배경

`bg-clip-text`는 글자 안쪽에만 배경을 남깁니다. 배경이 보이도록 글자색을 투명하게 지정하세요.

:::example {id="utilities/background/background-clip-text" label="bg-clip-text 그라데이션과 함께 사용"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `bg-clip-border` | `background-clip: border-box` | — |
| `bg-clip-padding` | `background-clip: padding-box` | — |
| `bg-clip-content` | `background-clip: content-box` | — |
| `bg-clip-text` | `background-clip: text` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:bg-clip-border`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

| 클래스 | 배경 표시 영역 |
| :--- | :--- |
| `bg-clip-border` | 테두리 바깥 가장자리까지(브라우저 기본값) |
| `bg-clip-padding` | 테두리 안쪽 가장자리까지. 테두리 아래는 비워 둠 |
| `bg-clip-content` | 안쪽 여백을 제외한 콘텐츠 영역에만 표시 |
| `bg-clip-text` | 텍스트 글자 안에만 표시 |

### 그라데이션 텍스트

`bg-clip-text`는 투명한 글자색과 배경 이미지(그라데이션 또는 이미지 파일)를 함께 사용합니다.

```html
<h2 class="bg-clip-text color-transparent gr-line-2 gr1-primary gr2-tertiary">
  그라데이션 제목
</h2>
```

### 화면 너비

너비 접두사를 붙이면 지정한 너비부터 클래스가 적용됩니다. 예: `md:bg-clip-padding`.

## 제약 사항

- `bg-clip-text`와 `color-transparent`를 함께 사용하면 배경 이미지가 없을 때 텍스트가 보이지 않습니다. 두 테마에서 그라데이션과 페이지 배경의 대비를 확인하세요.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [배경 기준 영역](/ko/utilities/background/background-origin/)
- [그라데이션 유형](/ko/utilities/background/background-gradient-type/)
- [글자색](/ko/utilities/text-formatting/text-color/)
