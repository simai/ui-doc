---
title: "암시적 그리드 열 너비"
description: "템플릿 없이 그리드가 자동으로 생성하는 열의 너비를 지정합니다."
---

# 암시적 그리드 열 너비

`auto-cols-*` 클래스는 템플릿에 없어서 그리드가 자동으로 만드는 열의 너비인 `grid-auto-columns`를 지정합니다. 버튼 모음, 탭 행, 카드 피드처럼 항목 수에 따라 열 수가 바뀌는 경우 `grid-flow-col`와 함께 사용하세요.

## 예제

### 열 너비

열 템플릿 없이 `grid-flow-col`를 적용한 그리드입니다. 항목마다 열 하나를 차지합니다. 예제 위에는 컨테이너 클래스가 표시됩니다.

:::example {id="utilities/grid/grid-auto-columns" label="auto-cols, auto-cols-min, auto-cols-max, auto-cols-fr"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `auto-cols` | `grid-auto-columns: auto` | — |
| `auto-cols-min` | `grid-auto-columns: -webkit-min-content; grid-auto-columns: min-content` | — |
| `auto-cols-max` | `grid-auto-columns: -webkit-max-content; grid-auto-columns: max-content` | — |
| `auto-cols-fr` | `grid-auto-columns: minmax(0, 1fr)` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:auto-cols`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `auto-cols`는 콘텐츠에 맞추고 남은 공간을 열 사이에 나눕니다. 기본값입니다.
- `auto-cols-min`는 가장 긴 단어에 맞춰 텍스트를 줄바꿈하므로 열이 가장 좁아집니다.
- `auto-cols-max`는 줄바꿈하지 않은 텍스트에 맞춥니다. 남는 공간은 채우지 않습니다.
- `auto-cols-fr`는 열 수와 관계없이 너비를 같게 합니다.

### 너비가 같은 버튼

```html
<div class="grid grid-flow-col auto-cols-fr gap-1">
  <button type="button">뒤로</button>
  <button type="button">초안 저장</button>
  <button type="button">다음</button>
</div>
```

## 제약 사항

- 템플릿 밖에서 생성된 열에만 적용됩니다. `grid-col-*`에서는 항목 때문에 템플릿 오른쪽에 추가된 열이 해당합니다.

## 관련 문서

- [그리드 자동 배치](/ko/utilities/grid/grid-auto-flow/)
- [암시적 그리드 행 높이](/ko/utilities/grid/grid-auto-rows/)
- [그리드 열 템플릿](/ko/utilities/grid/grid-template-columns/)
