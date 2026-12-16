---
title: "테두리 스타일"
description: "요소 전체, 한 축 또는 한 면의 테두리 선을 실선, 파선, 점선, 이중선 등으로 설정합니다."
---

# 테두리 스타일

`border-{스타일}` 클래스는 `border-style`를 지정합니다. 모든 면, 한 축 또는 한 면에 실선, 파선, 점선, 이중선, 들어간 모양의 선을 적용합니다. 드롭 영역, 초안, 삽입 위치처럼 기본 실선과 구분해야 할 때 사용하세요.

## 예제

### 스타일

각 예제 아래에 스타일 클래스를 표시했습니다. 두께와 색상은 `border-4`와 `border-outline`로 정했습니다.

:::example {id="utilities/border/border-style" label="선 스타일"}
:::

### 방향과 축

한 면의 클래스는 그 면의 스타일만 바꾸고 나머지는 실선으로 유지합니다.

:::example {id="utilities/border/border-style-sides" label="면과 축의 스타일"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `border-{값}` | `border-style: {값}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-start-{값}` | `border-inline-start-style: {값}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-end-{값}` | `border-inline-end-style: {값}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-top-{값}` | `border-top-style: {값}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-bottom-{값}` | `border-bottom-style: {값}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-x-{값}` | `border-inline-start-style: {값}; border-inline-end-style: {값}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-y-{값}` | `border-top-style: {값}; border-bottom-style: {값}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

| 클래스 | 선 |
| :--- | :--- |
| `border-solid` | 실선: 모든 요소의 기본 스타일 |
| `border-dashed` | 파선 |
| `border-dotted` | 점선 |
| `border-double` | 이중선: `border-3` 이상에서 뚜렷하게 보임 |
| `border-inset` | 들어간 모양의 테두리: 위쪽과 왼쪽이 더 어두움 |
| `border-hidden`, `border-none` | 테두리 없음 |

코어는 모든 요소에 `border-style: solid`를 적용하므로 실선 테두리에는 두께 클래스만 있으면 됩니다. 선 모양을 바꾸거나 실선으로 되돌릴 때 스타일 클래스를 사용하세요.

```html
<div class="border-2 border-dashed border-outline radius-surface p-4">
  파일을 여기에 끌어다 놓으세요
</div>
```

### 방향

| 패턴 | 적용 범위 |
| :--- | :--- |
| `border-top-{스타일}`, `border-bottom-{스타일}` | 위쪽 또는 아래쪽 |
| `border-inline-start-{스타일}`, `border-inline-end-{스타일}` | 줄의 시작 쪽 또는 끝 쪽 |
| `border-x-{스타일}` | 가로 방향의 양쪽 |
| `border-y-{스타일}` | 위쪽과 아래쪽 |

## 제약 사항

- 가로 방향 이름은 논리 방향입니다. 오른쪽에서 왼쪽으로 쓰면 `inline-start`와 `inline-end`의 위치가 바뀝니다.
- `border-hidden`와 `border-none`의 차이는 테두리를 합치는 표에서 드러납니다. `hidden`는 인접 셀의 테두리까지 숨깁니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [테두리 두께](/ko/utilities/border/border-width/)
- [테두리 색상](/ko/utilities/border/border-color/)
- [구분선 스타일](/ko/utilities/divider/divider-style/)
