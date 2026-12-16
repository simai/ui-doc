---
title: "시각적으로 숨긴 콘텐츠"
description: "스크린 리더로 읽을 수 있는 상태를 유지하면서 텍스트를 화면에서 숨기거나 다시 표시합니다."
---

# 시각적으로 숨긴 콘텐츠

`sr-only`는 요소를 시각적으로 숨기면서 접근성 트리에 유지합니다. 스크린 리더는 해당 요소를 읽을 수 있습니다. `not-sr-only`는 요소를 다시 표시합니다. 아이콘 버튼의 레이블, 모양으로 구분되는 섹션의 제목, 음성으로 전달할 설명에 활용하세요.

## 예제

첫 번째 버튼에는 ‘×’만 표시됩니다. `sr-only`로 숨긴 ‘창 닫기’가 버튼의 접근 가능한 이름입니다. 두 번째 버튼은 `not-sr-only`를 사용해 같은 텍스트를 화면에도 표시합니다.

:::example {id="utilities/interactivity/sr-only" label="sr-only와 not-sr-only"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `sr-only` | `position: absolute !important; width: var(--sf-px) !important; height: var(--sf-px) !important; padding: 0 !important; margin: calc(-1 * var(--sf-px)) !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border-width: 0 !important` | — |
| `not-sr-only` | `position: static !important; width: auto !important; height: auto !important; padding: 0 !important; margin: 0 !important; overflow: visible !important; clip-path: none !important; white-space: normal !important` | — |

[적용 조건](/ko/guide/utilities/conditions/): 화면 너비 접두사와 상태 접두사는 없습니다.

클래스와 변수는 배포본의 CSS에서 가져오며 해당 버전과 함께 갱신됩니다.

## 변수

아래 토큰을 변경하면 이를 사용하는 모든 클래스와 컴포넌트에 반영됩니다. 공통 설정은 프로젝트 테마에 지정하세요. [전체 토큰 목록](/ko/guide/colour/all-tokens/)

| 변수 | 기본값 |
|:---|:---|
| `--sf-px` | `1px` |

## 사용 방법

`sr-only`는 요소를 한 픽셀로 줄이고 콘텐츠를 잘라 숨긴 뒤 일반 흐름에서 빼냅니다. 레이아웃 공간은 차지하지 않지만 DOM과 읽기 순서에는 남습니다.

```html
<button type="button">
  <span aria-hidden="true">×</span>
  <span class="sr-only">창 닫기</span>
</button>
```

같은 요소에 `not-sr-only`를 추가하면 `sr-only`를 해제합니다. 공통 템플릿에서 레이블에 `sr-only`를 지정했지만 특정 화면에는 그 레이블을 표시해야 할 때 사용할 수 있습니다.

| 목적 | 클래스 또는 속성 |
|:---|:---|
| 화면에서 숨기고 스크린 리더로 읽을 수 있게 하기 | `sr-only` |
| 모든 사용자에게서 숨기기 | [`hidden`](/ko/utilities/layout/display/) 클래스 또는 `hidden` 속성 |
| 화면에 표시하되 스크린 리더에서 숨기기 | `aria-hidden="true"` 속성 |

## 제약 사항

- 화면 너비와 상태 접두사를 지원하지 않으므로 `focus:not-sr-only`는 사용할 수 없습니다. 포커스를 받으면 나타나는 ‘본문으로 건너뛰기’ 링크에는 별도의 `:focus` 규칙을 작성하세요.
- Tab 키로 포커스를 받을 수 있는 요소 자체에 이 클래스를 적용하지 마세요. 키보드 포커스가 보이지 않는 곳에 놓입니다.
- 아이콘만 있는 Framework 컨트롤에는 `aria-label`로 접근 가능한 이름을 지정할 수 있습니다. 직접 작성한 버튼에서는 위 예제처럼 `sr-only`로 텍스트 레이블을 제공할 수 있습니다. 이 유틸리티의 숨김 선언에는 `!important`가 적용됩니다.

## 관련 문서

- [요소의 표시 방식](/ko/utilities/layout/display/)
- [요소의 가시성](/ko/utilities/layout/visibility/)
- [포커스](/ko/guide/size-and-type/focus/)
