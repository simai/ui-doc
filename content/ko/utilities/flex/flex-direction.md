---
title: "플렉스 배치 방향"
description: "플렉스 항목을 행이나 열로 배치하며 정방향 또는 역방향을 선택할 수 있습니다."
---

# 플렉스 배치 방향

`flex-row`와 `flex-col` 클래스는 플렉스 컨테이너의 주축을 행이나 열로 정하는 `flex-direction`를 설정합니다. `-reverse`가 붙은 변형은 항목을 역순으로 배치합니다. [`flex`](/ko/utilities/layout/display/)와 함께 사용해 항목 방향을 선택하거나 화면 너비에 맞게 바꾸세요.

## 예제

### 행과 열

세 항목의 마크업 순서는 모두 같습니다. 각 예제 위의 레이블은 컨테이너 클래스입니다.

:::example {id="utilities/flex/flex-direction" label="flex-row, flex-row-reverse, flex-col, flex-col-reverse"}
:::

### 화면 너비

화면 너비 접두사가 붙은 클래스는 지정한 너비부터 적용됩니다. 뷰포트 너비를 바꾸면 좁은 화면에서는 세로로, `md`부터는 가로로 배치됩니다.

:::example {id="utilities/flex/flex-direction-responsive" label="flex-col md:flex-row"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `flex-row` | `flex-direction: row` | — |
| `flex-col` | `flex-direction: column` | — |
| `flex-row-reverse` | `flex-direction: row-reverse` | — |
| `flex-col-reverse` | `flex-direction: column-reverse` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:flex-row`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `flex-row`는 플렉스 컨테이너의 기본 방향입니다. 다른 너비에서 적용한 `flex-col`를 다시 행으로 돌릴 때 사용합니다.
- `flex-col`는 항목을 세로로 쌓습니다. 모바일의 폼, 메뉴, 카드 목록 등에 사용하세요.
- `flex-row-reverse`와 `flex-col-reverse`는 시각적 순서만 바꿉니다. 마크업 순서는 그대로입니다.

### 모바일에서는 열, 넓은 화면에서는 행

```html
<div class="flex flex-col md:flex-row gap-2">
  <aside class="md:basis-1/4">필터</aside>
  <main class="md:basis-3/4">목록</main>
</div>
```

방향을 바꾸면 다른 클래스가 적용되는 축도 달라집니다. `flex-col`에서는 [`justify-*`](/ko/utilities/grid-and-flexbox-utilities/justify-content/) 클래스가 세로 정렬을, [`items-cross-*`](/ko/utilities/grid-and-flexbox-utilities/align-items/) 클래스가 가로 정렬을 담당합니다.

## 제약 사항

- `flex-row`는 쓰기 방향을 따릅니다. `dir="rtl"`에서는 행이 오른쪽에서 왼쪽으로 진행하고 `flex-row-reverse`에서는 반대로 진행합니다.
- `-reverse` 변형을 쓰면 화면 순서와 키보드 포커스 및 스크린 리더가 따르는 마크업 순서가 달라집니다. 순서가 의미를 전달한다면 마크업 자체를 변경하세요.

## 관련 문서

- [요소의 표시 방식](/ko/utilities/layout/display/)
- [플렉스 줄바꿈](/ko/utilities/flex/flex-wrap/)
- [항목 순서](/ko/utilities/grid-and-flexbox-utilities/order/)
- [주축 콘텐츠 정렬](/ko/utilities/grid-and-flexbox-utilities/justify-content/)
