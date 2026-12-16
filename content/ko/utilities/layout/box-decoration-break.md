---
title: "줄바꿈된 인라인 요소의 꾸밈"
description: "여러 줄에 걸친 인라인 요소의 배경, 테두리, 안쪽 여백과 둥근 모서리를 줄마다 반복할지 설정합니다."
---

# 줄바꿈된 인라인 요소의 꾸밈

인라인 요소가 여러 줄에 걸치면 브라우저는 요소를 줄마다 조각으로 나눕니다. `box-slice`와 `box-clone`은 CSS의 `box-decoration-break`를 설정해 요소 전체에 적용한 꾸밈을 줄 경계에서 자를지, 각 조각에 같은 꾸밈을 반복할지 정합니다. 배경과 테두리가 있는 강조 문구, 라벨, 링크가 줄바꿈될 때 사용합니다.

## 예제

동일한 인라인 요소에 배경, 테두리, 안쪽 여백과 둥근 모서리를 적용하고 세 줄로 나눴습니다. 각 예제 위에는 적용한 클래스가 표시됩니다.

:::example {id="utilities/layout/box-decoration-break" label="box-slice와 box-clone"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `box-slice` | `box-decoration-break: slice` | — |
| `box-clone` | `box-decoration-break: clone` | — |

[적용 조건](/ko/guide/utilities/conditions/)으로 화면 너비나 상태를 지정할 수 없습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

`box-slice`는 브라우저의 기본값입니다. 요소를 한 줄처럼 꾸민 뒤 줄바꿈 지점에서 자릅니다. 첫 줄의 시작과 마지막 줄의 끝에서만 모서리가 둥글고 테두리가 닫힙니다. 중간에 줄이 바뀌는 지점에는 안쪽 여백이 추가되지 않습니다.

`box-clone`은 각 조각을 별도의 요소처럼 꾸밉니다. 줄마다 테두리, 둥근 모서리, 안쪽 여백과 그림자가 생기고 배경도 다시 그려집니다.

```html
<p class="line-loose">
  <span class="box-clone p-x-2 bg-primary-container color-on-primary-container radius-ui">
    여러 줄에 걸쳐 표시되는 강조 문구
  </span>
</p>
```

인라인 요소의 세로 안쪽 여백은 줄 간격을 늘리지 않습니다. 배경이나 테두리가 위아래 줄과 겹치면 [`line-loose`](/ko/utilities/typography/line-height/) 등으로 줄 높이를 늘리세요.

## 제약 사항

- 인라인 요소가 여러 줄로 나뉘어야 차이가 보입니다. 한 줄에서는 두 클래스가 똑같이 보입니다.
- 화면 너비 및 상태 접두사를 지원하지 않습니다.

## 관련 문서

- [줄 높이](/ko/utilities/typography/line-height/)
- [안쪽 여백](/ko/utilities/indents/padding/)
