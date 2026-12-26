---
title: "콘텐츠"
description: "빈 콘텐츠를 지정하거나 제거해 ::before 및 ::after 가상 요소를 생성하거나 숨깁니다."
---

# 콘텐츠

`::before` 및 `::after` 가상 요소의 `content` 속성을 설정합니다. 컴포넌트의 장식 가상 요소를 없앨 때는 `*-none`, 배경이나 테두리 또는 크기만으로 표시할 가상 요소를 생성할 때는 `*-empty`를 사용하세요.

## 예제

예제에서 `demo-badge` 및 `demo-dot` 스타일은 `::before` 가상 요소를 그립니다. `before-none`는 ‘새 항목’ 표시를 없애고 `before-empty`는 점을 만듭니다. `content` 속성이 없으면 가상 요소가 나타나지 않습니다.

:::example {id="utilities/typography/content" label="before-none 및 before-empty"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `before-none` (`.before-none::before`) | `content: none` | — |
| `after-none` (`.after-none::after`) | `content: none` | — |
| `before-empty` (`.before-empty::before`) | `content: ''` | — |
| `after-empty` (`.after-empty::after`) | `content: ''` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

가상 요소가 나타나려면 `content`가 필요합니다. 빈 값 `''`를 사용하면 텍스트 없이 생성되며 모양은 프로젝트 스타일로 지정합니다.

```css
.status::before {
  display: inline-block;
  inline-size: 0.5rem;
  block-size: 0.5rem;
  border-radius: 50%;
  background-color: var(--sf-success);
}
```

```html
<span class="status before-empty">온라인</span>
```

`before-none`와 `after-none`는 컴포넌트나 프로젝트 스타일이 추가한 가상 요소를 원래 스타일을 바꾸지 않고 제거합니다.

## 제약 사항

- 클래스는 `content`만 지정합니다. 가상 요소의 크기, 색상, 위치는 직접 지정하세요.
- 스크린 리더가 `content` 안의 텍스트를 읽을 수 있습니다. 의미 있는 텍스트는 마크업에 넣고 가상 요소에는 장식만 두세요.
- 유틸리티 클래스는 캐스케이드의 유틸리티 레이어에 있으므로 레이어 바깥에서 `content`를 지정한 스타일이 우선합니다.

## 관련 문서

- [캐스케이드 레이어](/ko/guide/colour/cascade-layers/)
