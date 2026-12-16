---
title: "주축 콘텐츠 정렬"
description: "플렉스 항목이나 그리드 열을 시작, 중앙, 끝에 놓고 남는 공간을 나눕니다."
---

# 주축 콘텐츠 정렬

`justify-*` 클래스는 `justify-content`를 지정해 플렉스 항목의 주축 배치와 남은 공간 배분을 정합니다. 그리드 열 전체가 컨테이너보다 좁을 때는 열에 같은 방식으로 적용됩니다. 버튼 모음, 헤더, 탐색 메뉴에 사용하세요.

## 예제

### 값

플렉스 항목 세 개입니다. 예제 위의 레이블은 컨테이너 클래스입니다.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content" label="justify-start … justify-evenly"}
:::

### 화면 너비

너비 접두사를 붙이면 지정한 너비부터 적용됩니다. 좁은 화면에서는 중앙에 모이고 `md`부터 양쪽 가장자리에 배치됩니다. 뷰포트 너비를 바꿔 보세요.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content-responsive" label="justify-center md:justify-between"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `content-main-start` | `justify-content: flex-start` | — |
| `content-main-end` | `justify-content: flex-end` | — |
| `content-main-center` | `justify-content: center` | — |
| `content-main-between` | `justify-content: space-between` | — |
| `content-main-around` | `justify-content: space-around` | — |
| `content-main-evenly` | `justify-content: space-evenly` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:justify-start`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `justify-start`, `justify-center`, `justify-end`는 항목을 시작, 중앙, 끝에 모읍니다.
- `justify-between`는 처음과 마지막 항목을 가장자리에 붙이고 나머지 공간을 항목 사이에 같은 크기로 나눕니다.
- `justify-around`는 항목 양쪽에 같은 여백을 둡니다. 가장자리 여백은 항목 사이 간격의 절반입니다.
- `justify-evenly`는 항목 사이와 양쪽 가장자리에 같은 간격을 둡니다.

### 왼쪽에 로고, 오른쪽에 메뉴가 있는 헤더

```html
<header class="flex justify-between items-cross-center">
  <a href="/">로고</a>
  <nav>메뉴</nav>
</header>
```

주축은 배치 방향을 따릅니다. [`flex-col`](/ko/utilities/flex/flex-direction/)에서는 세로 방향으로 정렬합니다. 다른 축은 [`items-cross-*`](/ko/utilities/grid-and-flexbox-utilities/align-items/), 두 축은 [`start-start` … `end-end`](/ko/utilities/grid-and-flexbox-utilities/flex-align/) 클래스로 정렬합니다.

### 별칭

각 클래스의 별칭은 `content-main-start`, `content-main-center`, `content-main-end`, `content-main-between`, `content-main-around`, `content-main-evenly`이며 값은 같습니다. 마크업에는 `justify-*`를 사용하세요.

## 제약 사항

- 이 클래스는 남는 공간만 배분합니다. 항목이 늘어나면(`grow`, `flex-1`) 남는 공간이 없으므로 효과가 없습니다.
- `justify-start`와 `justify-end`는 쓰기 방향을 따릅니다. `dir="rtl"`에서는 줄 시작이 오른쪽입니다.

## 관련 문서

- [교차축에서 전체 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/align-items/)
- [두 축 동시 정렬](/ko/utilities/grid-and-flexbox-utilities/flex-align/)
- [두 축의 콘텐츠 정렬](/ko/utilities/grid-and-flexbox-utilities/place-content/)
- [플렉스 배치 방향](/ko/utilities/flex/flex-direction/)
