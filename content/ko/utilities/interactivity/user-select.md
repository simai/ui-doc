---
title: "텍스트 선택"
description: "텍스트 선택을 막거나 클릭 한 번으로 블록 전체를 선택하거나 일반적인 선택 동작을 복원합니다."
---

# 텍스트 선택

`select-*` 클래스는 `user-select` 속성으로 텍스트를 선택할 수 있는지, 어떻게 선택하는지 지정합니다. 버튼이나 드래그 요소에서 실수로 텍스트가 선택되는 것을 막거나 코드와 번호를 클릭 한 번으로 선택하게 할 때 사용하세요.

## 예제

각 블록에서 마우스로 텍스트를 선택해 보세요. `select-all` 블록은 클릭하면 전체가 선택됩니다. 세 번째 블록은 `select-text`가 적용된 주문 번호만 선택할 수 있습니다.

:::example {id="utilities/interactivity/user-select" label="select-none, select-all, select-text, select-auto"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `select-none` | `user-select: none` | — |
| `select-auto` | `user-select: auto` | — |
| `select-text` | `user-select: text` | — |
| `select-contain` | `user-select: contain` | — |
| `select-all` | `user-select: all` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

| 클래스 | 선택 |
| :--- | :--- |
| `select-none` | 선택할 수 없음 |
| `select-text` | 선택 가능. `select-none`를 적용한 블록 내부에서도 가능 |
| `select-all` | 클릭하면 요소의 모든 콘텐츠를 선택 |
| `select-contain` | 안에서 시작한 선택이 요소 밖으로 확장되지 않음 |
| `select-auto` | 브라우저와 부모 요소의 설정을 따름 |

복사할 명령:

```html
<code class="select-all">npm install simai-framework</code>
```

카드 자체는 클릭할 수 있고 안쪽 주문 번호는 복사할 수 있는 예:

```html
<div class="select-none cursor-pointer">
  주문 <span class="select-text">4815-1623</span>
</div>
```

## 제약 사항

- `select-none`를 적용해도 페이지 소스에 텍스트가 남으므로 복사를 방지할 수 없습니다. 사용자가 읽는 일반 텍스트는 선택할 수 있도록 두세요.
- `select-contain`를 지원하지 않는 브라우저도 있습니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [커서 모양](/ko/utilities/interactivity/cursor/)
