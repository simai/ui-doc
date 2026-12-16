---
title: "셀의 주축에서 개별 항목 정렬"
description: "그리드 항목 하나를 셀 내부에서 가로로 정렬합니다."
---

# 셀의 주축에서 개별 항목 정렬

`self-main-*` 클래스는 `justify-self`를 정해 컨테이너의 [`items-main-*`](/ko/utilities/grid-and-flexbox-utilities/justify-items/)와 관계없이 특정 그리드 항목의 가로 위치를 지정합니다. 한 항목만 이웃과 다르게 놓을 때 사용하세요.

## 예제

### 값

한 열 그리드에서 항목 너비는 텍스트 너비와 같습니다. 레이블은 항목 클래스입니다.

:::example {id="utilities/grid-and-flexbox-utilities/justify-self" label="self-main-auto … self-main-stretch"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `self-main-auto` | `justify-self: auto` | — |
| `self-main-start` | `justify-self: start` | — |
| `self-main-end` | `justify-self: end` | — |
| `self-main-center` | `justify-self: center` | — |
| `self-main-stretch` | `justify-self: stretch` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:self-main-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `self-main-auto`는 컨테이너의 정렬을 따르는 기본값입니다. 다른 화면 너비에서 지정한 `self-main-*`를 해제할 때 사용하세요.
- `self-main-start`, `self-main-center`, `self-main-end`는 항목 자체 너비를 유지하며 셀의 시작, 중앙, 끝에 놓습니다.
- `self-main-stretch`는 항목을 셀 너비 전체로 늘립니다.

### 폼 끝에 놓인 버튼

```html
<form class="grid gap-2">
  <label>이름 <input type="text"></label>
  <button class="self-main-end" type="submit">보내기</button>
</form>
```

## 제약 사항

- 그리드에서만 동작합니다. 플렉스 컨테이너에서는 `justify-self`가 적용되지 않으므로 항목 하나를 줄 끝에 놓으려면 `m-inline-start-auto` 여백을 사용하세요.
- 셀 시작은 쓰기 방향을 따릅니다. `dir="rtl"`에서는 `self-main-start`가 오른쪽 가장자리에 맞춥니다.

## 관련 문서

- [셀의 주축에서 전체 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/justify-items/)
- [교차축에서 개별 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/align-self/)
- [두 축에서 개별 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/place-self/)
