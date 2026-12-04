---
title: "요소의 크기 계산 방식"
description: "요소에 지정한 너비와 높이에 테두리와 안쪽 여백을 포함할지 설정합니다."
---

# 요소의 크기 계산 방식

`box-border`와 `box-content`는 CSS의 `box-sizing`을 설정합니다. 테두리와 안쪽 여백을 포함한 전체 크기를 지정할 때는 `box-border`를, 콘텐츠 영역의 크기를 지정할 때는 `box-content`를 사용합니다.

## 예제

두 상자에 같은 너비, 높이, 안쪽 여백, 테두리를 지정했습니다. 점선은 지정한 크기를 나타냅니다. 각 상자 위에는 적용한 클래스가 표시됩니다.

:::example {id="utilities/layout/box-sizing" label="box-border와 box-content"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `box-border` | `box-sizing: border-box` | — |
| `box-content` | `box-sizing: content-box` | — |

[적용 조건](/ko/guide/utilities/conditions/)으로 화면 너비나 상태를 지정할 수 없습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 기본 계산 방식

프레임워크의 기본 스타일은 모든 요소와 `::before`, `::after` 가상 요소에 `box-sizing: border-box`를 적용합니다. 따라서 지정한 너비와 높이에는 이미 테두리와 안쪽 여백이 포함됩니다. 외부 위젯 등에서 다른 스타일이 계산 방식을 바꾼 경우 `box-border`로 기본 방식을 복원할 수 있습니다.

### 콘텐츠 영역의 크기 지정

`box-content`를 적용하면 지정한 너비와 높이는 콘텐츠 영역에만 적용됩니다. 테두리와 안쪽 여백만큼 요소의 전체 크기가 커집니다. 테두리 안에 있는 이미지나 캔버스의 크기를 정확히 지정할 때 유용합니다.

```html
<div class="box-content w-f2 h-e6 p-3 border-8 border-primary">
  콘텐츠 영역의 크기는 정확히 w-f2 × h-e6입니다.
</div>
```

## 제약 사항

- 화면 너비 및 상태 접두사를 지원하지 않습니다. 클래스는 모든 화면 크기에서 적용됩니다.
- `w-full`인 요소에 `box-content`를 적용하면 테두리와 안쪽 여백만큼 부모보다 넓어집니다.

## 관련 문서

- [너비](/ko/utilities/sizes/width/)
- [높이](/ko/utilities/sizes/height/)
- [안쪽 여백](/ko/utilities/indents/padding/)
