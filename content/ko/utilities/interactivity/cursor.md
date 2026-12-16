---
title: "커서 모양"
description: "요소 위에서 마우스 커서를 손 모양, 금지, 대기, 드래그 또는 크기 조절 등으로 표시합니다."
---

# 커서 모양

`cursor-*` 클래스는 요소 위에 표시할 커서 모양인 `cursor` 속성을 지정합니다. 태그만으로 드러나지 않는 동작을 표시할 때 사용하세요. 예를 들어 클릭, 드래그, 크기 조절이 가능하거나 일시적으로 사용할 수 없는 요소에 적용합니다.

## 예제

### 동작과 상태

타일 위에 포인터를 올리면 해당 클래스의 커서가 표시됩니다.

:::example {id="utilities/interactivity/cursor" label="동작 및 상태 커서"}
:::

### 크기 조절

드래그할 수 있는 가장자리, 모서리, 행 또는 열 구분선의 커서입니다.

:::example {id="utilities/interactivity/cursor-resize" label="크기 조절 커서"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `cursor-{값}` | `cursor: {값}` | `auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `progress`, `crosshair`, `cell`, `alias`, `copy` |
| `cursor-grab` | `cursor: -webkit-grab; cursor: grab` | — |
| `cursor-grabbing` | `cursor: -webkit-grabbing; cursor: grabbing` | — |
| `cursor-not-allowed` | `cursor: not-allowed` | — |
| `cursor-no-drop` | `cursor: no-drop` | — |
| `cursor-context-menu` | `cursor: context-menu` | — |
| `cursor-zoom-in` | `cursor: -webkit-zoom-in; cursor: zoom-in` | — |
| `cursor-zoom-out` | `cursor: -webkit-zoom-out; cursor: zoom-out` | — |
| `cursor-all-scroll` | `cursor: all-scroll` | — |
| `cursor-{값}-resize` | `cursor: {값}-resize` | `w`, `n`, `ew`, `ns`, `ne`, `nw`, `se`, `sw`, `nesw`, `nwse`, `col`, `row` |
| `cursor-e-resize` | `cursor: e-resize` | — |
| `cursor-s-resize` | `cursor: s-resize` | — |
| `cursor-vertical-text` | `cursor: vertical-text` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

| 클래스 | 사용 시점 |
| :--- | :--- |
| `cursor-pointer` | 링크나 버튼은 아니지만 클릭에 반응하는 요소 |
| `cursor-not-allowed` | 현재 사용할 수 없는 동작 |
| `cursor-wait`, `cursor-progress` | 로드 중. `progress`를 쓰면 인터페이스를 계속 조작할 수 있음 |
| `cursor-grab`, `cursor-grabbing` | 드래그 가능한 요소. 두 번째 값은 드래그 중에 사용 |
| `cursor-move` | 모든 방향으로 이동할 수 있는 요소 |
| `cursor-text` | 선택하거나 편집할 수 있는 텍스트 |
| `cursor-help` | 도구 설명이 있는 요소 |
| `cursor-zoom-in`, `cursor-zoom-out` | 클릭하면 이미지 확대 또는 축소 |
| `cursor-col-resize`, `cursor-row-resize` | 열 또는 행 구분선 |
| `cursor-{방향}-resize` | 드래그할 수 있는 가장자리나 모서리: `n`, `e`, `s`, `w`, `ne`, `nw`, `se`, `sw`, `ew`, `ns`, `nesw`, `nwse` |

```html
<div role="button" tabindex="0" class="cursor-pointer">카드 열기</div>
<img src="photo.jpg" alt="상품 사진" class="cursor-zoom-in">
```

`href`가 있는 링크와 활성 버튼에는 Framework 기본 레이어가 손 모양 커서를 지정하므로 클래스가 필요하지 않습니다. `cursor-*` 클래스가 있는 버튼은 해당 클래스의 커서를 사용합니다.

## 제약 사항

- 커서는 마우스와 스타일러스에서만 보입니다. 터치스크린에는 표시되지 않으므로 모든 사용자에게 필요한 정보를 커서만으로 전달하지 마세요.
- `cursor-not-allowed`는 클릭을 막지 않습니다. `disabled` 속성을 적용하거나 핸들러가 동작하지 않도록 구현하세요.
- [`pointer-event-none`](/ko/utilities/forms/pointer-events/)가 적용된 요소에서는 자체 커서가 표시되지 않습니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [포인터 이벤트](/ko/utilities/forms/pointer-events/)
- [텍스트 선택](/ko/utilities/interactivity/user-select/)
- [크기 조절](/ko/utilities/forms/resize/)
