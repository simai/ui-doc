---
title: "요소의 가시성"
description: "레이아웃에서 차지하는 공간을 유지하면서 요소를 숨기거나 다시 표시합니다."
---

# 요소의 가시성

`visible`과 `invisible`은 CSS의 `visibility` 속성을 지정합니다. 숨긴 요소는 화면에 그려지지 않고 클릭에도 반응하지 않지만 원래 공간은 유지합니다. 요소를 표시하거나 숨길 때 주변 요소의 위치가 바뀌지 않아야 하는 경우에 사용하세요.

## 예제

각 예제는 두 번째 블록에 위에 표시된 클래스를 적용합니다. 세 번째 예제의 [`hidden`](/ko/utilities/layout/display/)은 블록과 함께 그 공간도 제거합니다.

:::example {id="utilities/layout/visibility" label="visible, invisible, hidden 비교"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `visible` | `visibility: visible` | — |
| `invisible` | `visibility: hidden` | — |

[적용 조건](/ko/guide/utilities/conditions/): 화면 너비 조건은 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`입니다. 상태 조건은 없습니다. 예: `sm:visible`.

클래스와 변수는 배포본의 CSS에서 가져오며 해당 버전과 함께 갱신됩니다.

## 사용 방법

### 주변 요소의 위치를 유지하면서 숨기기

`invisible`은 요소가 있던 자리를 비워 둡니다. 항목을 선택한 뒤에만 저장 버튼을 표시하면서도 주변 요소의 위치를 유지하고 싶을 때 유용합니다.

```html
<button type="button" class="invisible">저장</button>
```

### 특정 화면 너비에서 표시하기

`visible`로 `invisible`을 해제할 수 있습니다. 너비 조건을 붙이면 지정한 너비 이상에서 클래스가 적용됩니다.

```html
<div class="invisible md:visible">md 이상에서 표시</div>
```

### invisible, hidden, sr-only 중에서 선택하기

- `invisible`: 요소를 숨기되 레이아웃에서 차지하는 공간을 유지합니다.
- [`hidden`](/ko/utilities/layout/display/): 요소와 그 공간을 모두 제거합니다.
- [`sr-only`](/ko/utilities/interactivity/sr-only/): 화면에서는 숨기고 스크린 리더에서는 읽을 수 있게 합니다.

## 제약 사항

- `invisible`로 숨긴 요소는 스크린 리더로 읽거나 키보드로 포커스를 이동할 수 없습니다.
- `invisible`을 지정한 부모 안에서도 자손에 `visible`을 지정하면 해당 자손은 표시됩니다.
- 이 계열은 상태 조건을 지원하지 않습니다. 예를 들어 `hover:visible`은 사용할 수 없습니다.

## 관련 문서

- [요소의 표시 방식](/ko/utilities/layout/display/)
- [시각적으로 숨긴 콘텐츠](/ko/utilities/interactivity/sr-only/)
- [불투명도](/ko/utilities/filters/opacity/)
