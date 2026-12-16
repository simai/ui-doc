---
title: "교차축에서 개별 항목 정렬"
description: "한 플렉스 또는 그리드 항목만 나머지 항목과 다르게 교차축에 정렬합니다."
---

# 교차축에서 개별 항목 정렬

`self-cross-*` 클래스는 `align-self`를 설정해 컨테이너의 [`items-cross-*`](/ko/utilities/grid-and-flexbox-utilities/align-items/)와 관계없이 한 항목의 교차축 위치를 정합니다. 카드 아래쪽의 버튼이나 위쪽 모서리의 아이콘처럼 한 행에서 특정 항목을 다르게 배치할 때 사용하세요.

## 예제

### 값

`items-cross-stretch` 컨테이너에서 양쪽 항목은 높이 전체로 늘어나며 가운데 항목에는 자체 정렬 클래스를 적용했습니다.

:::example {id="utilities/grid-and-flexbox-utilities/align-self" label="self-cross-auto … self-cross-baseline"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `self-cross-auto` | `align-self: auto` | — |
| `self-cross-start` | `align-self: start` | — |
| `self-cross-end` | `align-self: end` | — |
| `self-cross-center` | `align-self: center` | — |
| `self-cross-stretch` | `align-self: stretch` | — |
| `self-cross-baseline` | `align-self: baseline` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:self-cross-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `self-cross-auto`는 컨테이너의 정렬을 따르는 기본값입니다. 다른 화면 너비에서 지정한 `self-cross-*`를 해제할 때 사용하세요.
- `self-cross-start`, `self-cross-center`, `self-cross-end`는 자체 높이를 유지한 항목을 시작, 중앙, 끝에 정렬합니다.
- `self-cross-stretch`는 항목을 행의 전체 높이로 늘립니다.
- `self-cross-baseline`는 같은 방식으로 정렬한 이웃 항목과 텍스트 기준선을 맞춥니다.

### 늘어나지 않는 버튼

```html
<div class="flex gap-2">
  <p>여러 줄로 표시되는 긴 설명.</p>
  <button class="self-cross-start" type="button">자세히 보기</button>
</div>
```

## 제약 사항

- 플렉스 또는 그리드 컨테이너의 직계 자식에 적용합니다.
- [`flex-col`](/ko/utilities/flex/flex-direction/)에서는 교차축이 가로 방향이어서 이 클래스가 너비 방향으로 정렬합니다.

## 관련 문서

- [교차축에서 전체 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/align-items/)
- [셀의 주축에서 개별 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/justify-self/)
- [두 축에서 개별 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/place-self/)
