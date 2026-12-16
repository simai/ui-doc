---
title: "두 축에서 개별 항목 정렬"
description: "한 클래스로 그리드 항목 하나를 셀의 가로와 세로에 함께 정렬합니다."
---

# 두 축에서 개별 항목 정렬

`self-*` 클래스는 `align-self` 및 `justify-self`를 한 값으로 정하는 `place-self`를 설정합니다. 컨테이너의 [`items-*`](/ko/utilities/grid-and-flexbox-utilities/place-items/)와 관계없이 특정 항목을 셀의 모서리나 중앙에 놓을 때 사용하세요.

## 예제

### 값

높이가 지정된 단일 셀 그리드입니다. 레이블은 항목 클래스입니다.

:::example {id="utilities/grid-and-flexbox-utilities/place-self" label="self-auto … self-stretch"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `self-auto` | `align-self: auto; justify-self: auto; place-self: auto` | — |
| `self-start` | `align-self: start; justify-self: start; place-self: start` | — |
| `self-end` | `align-self: end; justify-self: end; place-self: end` | — |
| `self-center` | `align-self: center; justify-self: center; place-self: center` | — |
| `self-stretch` | `align-self: stretch; justify-self: stretch; place-self: stretch` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:self-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `self-auto`는 컨테이너의 정렬을 따르는 기본값입니다. 다른 화면 너비에서 지정한 `self-*`를 해제할 때 사용하세요.
- `self-start`, `self-center`, `self-end`는 항목 자체 크기를 유지하면서 셀의 두 축에서 시작, 중앙, 끝에 배치합니다.
- `self-stretch`는 항목이 셀 전체를 채우게 합니다.

### 카드 모서리의 레이블

```html
<div class="grid">
  <img class="row-start-1 col-start-1" src="photo.jpg" alt="사진">
  <span class="row-start-1 col-start-1 self-start">신상품</span>
</div>
```

## 제약 사항

- 플렉스 컨테이너에서는 `align-self` 부분만 적용됩니다. [`self-cross-*`](/ko/utilities/grid-and-flexbox-utilities/align-self/)처럼 항목을 교차축으로 정렬합니다.
- 클래스는 항목에 적용합니다. 컨테이너에 적용하지 마세요.

## 관련 문서

- [두 축의 전체 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/place-items/)
- [교차축에서 개별 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/align-self/)
- [셀의 주축에서 개별 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/justify-self/)
