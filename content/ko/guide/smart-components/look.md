---
title: "스마트 컴포넌트의 모양"
description: "설정, 템플릿, 새 컴포넌트 중 무엇을 선택할지 알아보고, 공개 CSS 변수로 상태별 모양을 조정하는 방법을 살펴봅니다."
---

# 스마트 컴포넌트의 모양

컴포넌트의 모양을 바꾸는 방법은 변경 대상에 따라 달라집니다. 이 글에서는 페이지가 사용할 수 있는 CSS 변수, 호스트에 표시되는 상태, 복합 컴포넌트 안에서 변수가 전달되는 방식을 설명합니다.

## 설정, 템플릿, 새 컴포넌트 선택하기

| 변경 대상 | 방법 |
|:---|:---|
| 색상, 크기, 밀도, 모서리 반경, 아이콘 | 같은 템플릿의 **설정**을 변경합니다. |
| 인터페이스를 유지하면서 같은 요소의 배치나 각 요소를 렌더링하는 컴포넌트를 변경 | **템플릿**을 만듭니다. |
| 인터페이스 또는 호스트 포트 | 용도에 맞는 이름으로 **새 컴포넌트**를 만듭니다. |

템플릿 이름은 제품명 대신 `rows`, `cards`, `rail`처럼 배치를 나타내는 말로 정하세요. 아래의 `sf-record-list`는 설명용 태그이며 배포본에는 포함되지 않습니다.

```html
<sf-record-list collection="orders" template="cards" size="1/2"></sf-record-list>
```

## 페이지에서 변경할 수 있는 항목

컴포넌트는 외부에서 변경할 수 있는 스타일을 다음과 같이 선언합니다.

- 필수 항목인 `css-variables`에는 공개 변수 5~10개를 선언합니다. 각 변수에 타입과 적용할 상태를 지정합니다.
- 선택 항목인 `parts`에는 페이지에서 사용할 수 있는 클래스를 나열합니다. 컴포넌트는 일반 DOM에 렌더링되므로 `::part` 대신 클래스 선택자를 사용합니다.

배포본의 스위치 컴포넌트 `sf-switch`는 다음과 같이 선언합니다.

```json
"css-variables": {
  "--sf-switch-color": {"type": "color", "state": "default"},
  "--sf-switch-background-color": {"type": "color", "state": "default"},
  "--sf-switch-border-color": {"type": "color", "state": "default"},
  "--sf-switch-border-width": {"type": "length", "state": "default"},
  "--sf-switch-radius": {"type": "length", "state": "default"},
  "--sf-switch-gap": {"type": "length", "state": "default"},
  "--sf-switch-checked-background-color": {"type": "color", "state": "checked"},
  "--sf-switch-checked-thumb-color": {"type": "color", "state": "checked"}
},
"host-states": {"data-inherited": "boolean"}
```

그 밖의 클래스는 내부 구현에 속합니다. 페이지가 비공개 클래스에 의존하면 템플릿이 바뀔 때 스타일이 깨질 수 있습니다.

## 상태별 변수

- 페이지에서 색을 바꿀 수 있는 상태마다 별도의 공개 변수를 제공합니다. 예를 들어 선택 상태의 배경색은 `--sf-switch-checked-background-color`로 지정합니다.
- 상태에 대한 스타일 규칙은 공개 변수를 먼저 읽고, 값이 없을 때 역할 토큰을 사용합니다.

  ```css
  .sf-switch:has(input:checked):not(:has(input:disabled)) .sf-switch-toggler {
    --sf-switch-toggler--background-color: var(--sf-switch-checked-background-color, var(--sf-primary));
  }
  ```

- 모양을 결정하는 상태는 호스트에 반영하고 `host-states`에 선언합니다. [마크업과 템플릿](/ko/guide/smart-components/markup/)을 참고하세요.
- 코드에서 대체값과 함께 읽는 `--sf-<태그>-<이름>` 형식의 변수는 `css-variables`에 선언해야 검증을 통과합니다.

## 변수를 지정하는 범위

변수는 테마, 바깥쪽 복합 컴포넌트, 중첩된 복합 컴포넌트, 개별 구성 요소의 네 수준에서 지정할 수 있습니다. 가장 가까운 값이 적용됩니다. 한 요소에 지정한 값은 같은 태그를 사용하는 이웃 요소에 영향을 주지 않습니다.

```css
/* 전체 테마 */
:root { --sf-switch-checked-background-color: var(--sf-success); }
/* 복합 컴포넌트 하나 */
#checkout { --sf-switch-checked-background-color: var(--sf-primary); }
/* 역할로 지정한 구성 요소 하나 */
#checkout [data-sf-role=gift] { --sf-switch-checked-background-color: var(--sf-warning); }
```

## 복합 컴포넌트의 변수 공개

복합 컴포넌트는 구성 요소의 변수 중 외부에 공개할 항목을 선언합니다. 페이지에서는 복합 컴포넌트의 호스트에 값을 지정하거나 역할 선택자(`[data-sf-role=gift]`)로 특정 요소에 지정합니다. 포털을 통해 렌더링하는 레이어는 호스트가 선언한 변수의 계산값을 가져갑니다.

## 함께 보기

- [마크업과 템플릿](/ko/guide/smart-components/markup/)에서 마크업에 상태를 표시하는 방법을 확인하세요.
- [이름과 공통 용어](/ko/guide/smart-components/names/)에서 태그 이름에 모양을 넣지 않는 이유를 살펴보세요.
- [창과 패널](/ko/guide/smart-components/layers/)에서 포털을 사용하는 레이어의 동작을 확인하세요.
