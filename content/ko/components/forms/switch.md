---
title: "스위치"
description: "폼을 제출하지 않고 설정을 즉시 켜거나 끕니다."
profile: reference
---

# 스위치

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

스위치는 누르는 즉시 설정을 켜거나 끕니다. 확인 후 폼을 제출할 때 값을 전송해야 한다면 [체크박스](/ko/components/forms/checkbox/)를 사용하세요.

## 예제

:::example {id="components/switch/overview" label="레이블이 있는 스위치"}
:::

## 마크업

위 예제는 기본 마크업입니다. `label.sf-switch` 안에 `<input type="checkbox">`와 `sf-switch-inner`를 가진 `sf-switch-toggler`, 레이블과 설명을 담은 `sf-switch-container-wrap`를 차례로 넣습니다.

- 크기 클래스를 지정한 `<label class="sf-switch">`가 래퍼입니다. 접근 가능한 이름과 클릭 영역을 제공합니다. 스크립트는 `label.sf-switch`로 스위치를 찾습니다.
- `sf-switch-toggler` 안의 기본 `<input type="checkbox" role="switch">`가 `name`, `value`, `checked`, `disabled`, 포커스, 폼 제출을 관리합니다. CSS는 입력 요소를 투명하게 만들고 트랙 전체에 맞춥니다.
- `sf-switch-inner`는 움직이는 손잡이입니다. 장식 요소이므로 `aria-hidden="true"`를 지정합니다.
- 텍스트는 `sf-switch-container-wrap`에 넣습니다. `sf-switch-container`와 `sf-switch-top` 안에 레이블 `sf-switch-text`를 넣고, 설명에는 `sf-switch-description`를 사용합니다.
- 클래스 기반 스위치는 텍스트 한 줄을 차지하고 설정 목록의 행 간격은 컨테이너가 정합니다. [스마트 스위치](/ko/smart/forms/switch/) `sf-switch`를 간격 없이 세로로 배치하면 표준 행 높이가 적용됩니다. `1` 크기에서는 40, 설명이 있으면 60, 조밀한 영역에서는 32입니다.

:::example {id="components/switch/settings-list" label="설정 목록"}
:::

## 변형

### 크기

`sf-switch--size-1/2`, `sf-switch--size-1`, `sf-switch--size-2` • [참조](#클래스)

폼 입력란, 체크박스, 라디오 버튼과 같은 세 단계 `sf-switch--size-1/2`, `sf-switch--size-1`, `sf-switch--size-2`를 지원합니다. 트랙 높이는 해당 크기의 레이블 줄 높이와 같습니다. 같은 폼의 입력란 및 버튼과 크기를 맞추세요.

:::example {id="components/switch/sizes" label="스위치 크기"}
:::

### 트랙 길이

`sf-switch--short` • [참조](#클래스)

기본 트랙의 길이는 높이의 두 배입니다. 조밀한 설정 목록에서는 `sf-switch--short`로 높이의 1.5배까지 줄일 수 있습니다.

:::example {id="components/switch/track" label="기본 트랙과 짧은 트랙"}
:::

### 손잡이 안의 아이콘

`sf-switch-icon--off`, `sf-switch-icon--on` • [참조](#클래스)

별도 변경자 없이 `sf-switch-inner` 안에 아이콘을 넣습니다. `sf-icon` 하나만 넣으면 두 상태에 같은 아이콘이 표시됩니다. `sf-switch-icon--off` 및 `sf-switch-icon--on` 클래스의 아이콘을 각각 넣으면 상태를 바꿀 때 교체됩니다. 아이콘은 장식이며 설정 이름은 레이블로 제공합니다.

:::example {id="components/switch/icons" label="손잡이 안의 아이콘"}
:::

### 구성

레이블은 접근 가능한 이름을 제공하므로 필수입니다. 설명에는 `sf-switch-description`를 사용합니다. 레이블 옆 `sf-switch-top`에 [물음표 아이콘](/ko/smart/feedback/help-mark/) `sf-help-mark` 아이콘을 두면 설정을 바꾸지 않고 도움말을 여는 별도 버튼이 됩니다. 스크립트는 레이블과 설명을 입력 요소에 연결합니다. 래퍼의 `data-sf-switch-on-text`와 `data-sf-switch-off-text`에는 각 상태의 설명을 함께 지정하세요. 전환할 때마다 해당 설명을 표시합니다.

:::example {id="components/switch/composition" label="구성"}
:::

### 위치

`<label>` 안에서 자식을 배치하는 순서가 스위치 위치를 정합니다. 일반 폼에서는 줄 시작에, 설정 행에서는 줄 끝에 놓을 수 있습니다. 끝에 놓으려면 `sf-switch-container-wrap`를 먼저 넣고 래퍼에 `content-main-between`를 추가합니다.

:::example {id="components/switch/position" label="위치"}
:::

## 상태

상태는 기본 입력 요소가 관리합니다. 스크립트가 래퍼의 `active` 및 `disabled` 클래스를 입력 상태와 동기화하고 `active`에 따라 손잡이를 이동하고 아이콘을 바꿉니다. 마우스 오버와 누름 상태는 자동으로 표시됩니다.

### 켜짐

기본 `checked` 상태에서 트랙이 기본색으로 채워지고 손잡이가 논리적 끝으로 이동합니다.

:::example {id="components/switch/state-checked" label="꺼짐 및 켜짐 상태"}
:::

### 비활성

기본 `disabled` 속성을 설정하면 켜짐 여부에 관계없이 트랙, 손잡이, 텍스트가 흐려집니다. 포커스를 받지 않고 폼 제출에서 제외됩니다.

:::example {id="components/switch/state-disabled" label="비활성 스위치"}
:::

### 포커스

Tab으로 이동하면 `:focus-visible`에 따라 트랙에 포커스 링이 나타납니다. 예제는 입력 요소의 `focus-visible` 클래스로 포커스를 표시하며 CSS는 이를 `:focus-visible`와 같이 처리합니다.

:::example {id="components/switch/state-focus" label="포커스된 스위치"}
:::

## 접근성

- 입력 요소의 `role="switch"`는 스크린 리더에 스위치임을 알립니다. 상태는 ‘켜짐’ 또는 ‘꺼짐’으로 안내됩니다.
- ‘알림 켜기’ 같은 작업 대신 ‘알림’처럼 설정 이름을 레이블로 지정하세요. 레이블과 입력 요소를 같은 `<label>` 안에 둡니다.
- 스위치는 설정을 즉시 바꿉니다. 확인이나 폼 제출이 필요한 설정에는 체크박스를 사용하세요.
- 스페이스바로 전환할 수 있습니다. 포커스 표시는 컴포넌트가 그립니다. 강제 색상 모드에서 트랙과 손잡이는 시스템 색상을 사용합니다.
- 손잡이와 아이콘은 보조 기술에서 숨깁니다. 입력 요소가 상태를 전달합니다.
- `prefers-reduced-motion`에서는 애니메이션 없이 손잡이가 이동합니다. 오른쪽에서 왼쪽으로 쓰는 언어에서는 반대 방향으로 움직입니다.

## JavaScript

`SF.Switch.setState(input, state)`는 기본 스위치의 상태를 바꾸고 래퍼를 갱신합니다.

```js
const input = document.querySelector('input[name="notifications"]');
SF.Switch.setState(input, {checked: true, disabled: false});
```

함수는 `<input type="checkbox">`와 `checked`, `disabled` 필드만 받습니다. 다른 요소를 전달하면 `false`를 반환합니다. `change` 이벤트는 발생시키지 않으며, 폼 초기화는 스크립트가 감지합니다.

컴포넌트는 매개변수로 스위치를 구성하는 `Switch` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생할 때 `SF.Loader`를 사용할 수 있으며 `SF.Loader.ready('Switch', callback)`는 등록된 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Switch', (Switch) => {
  const control = new Switch({
    param: {name: 'autosave', title: '자동 저장', on: '켜짐', off: '꺼짐', size: '1'},
  });
  document.querySelector('#settings').append(control.render());
}));
```

매개변수는 `title`(또는 `label`), `description`, `help`(도움말 아이콘 이름), `size`(`1/2`, `1`, `2`), `name`, `value`, `checked`, `disabled`, `on` 및 `off`(함께 지정하는 두 상태의 설명)입니다. `attrs`는 입력 요소에, `attrs.class`의 클래스는 래퍼에 적용됩니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-switch` |
| 구성 요소 | `sf-switch-container`, `sf-switch-container-wrap`, `sf-switch-description`, `sf-switch-icon--off`, `sf-switch-icon--on`, `sf-switch-inner`, `sf-switch-text`, `sf-switch-toggler`, `sf-switch-top` |
| 수정자 | `sf-switch--short` |
| 크기 | `sf-switch--size-1`, `sf-switch--size-1/2`, `sf-switch--size-2` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-switch`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-switch-background-color` | 꺼진 트랙의 채우기입니다. 켜짐, 누름, 비활성 상태에는 각각 다른 색상을 사용합니다. | `var(--sf-surface-place)` |
| `--sf-switch-border-color` | 기본 트랙의 테두리입니다. 마우스 오버와 비활성 상태에는 각각 다른 색상을 사용합니다. | `var(--sf-outline)` |
| `--sf-switch-border-width` | 트랙 테두리 두께입니다. 손잡이 위치는 바깥쪽 가장자리를 기준으로 계산하므로 두께가 달라져도 그대로입니다. | `var(--sf-px)` |
| `--sf-switch-radius` | 트랙의 모서리 반경입니다. | `var(--sf-radius-circle)` |
| `--sf-switch-color` | 레이블 색상입니다. 비활성 상태에는 별도 색상을 사용합니다. | `var(--sf-on-surface)` |
| `--sf-switch-gap` | 트랙과 레이블 사이의 가로 간격입니다. 모든 크기에서 --sf-space-1/2이며 기본 12, 조밀한 영역과 모바일에서는 8입니다. | `var(--sf-space-1/2)` |

```css
.sf-switch {
  --sf-switch-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-switch`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-switch--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-switch--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-switch--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch--size-1/2`의 값은 `var(--sf-switch-gap, var(--sf-space-1/2))`입니다. | `gap` |
| `--sf-switch--ratio` | `2` | `--sf-switch-toggler--width`, `--sf-switch-inner--travel` |
| `--sf-switch--seat` | `var(--sf-a2)` | `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `--sf-switch-inner--height`, `--sf-switch-inner--width` |
| `--sf-switch--track-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch.sf-switch--size-1/2`의 값은 `var(--sf-text-height-1/2)`입니다. | `--sf-switch-toggler--height`, `--sf-switch-toggler--width`, `--sf-switch-inner--height`, `--sf-switch-inner--width`, `--sf-switch-inner--travel` |
| `--sf-switch-container--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-container`의 값은 `transparent`입니다. | `background-color` |
| `--sf-switch-container--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-container`의 값은 `var(--sf-switch-color, var(--sf-on-surface))`입니다. | `color` |
| `--sf-switch-container--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch.sf-switch--size-1/2 .sf-switch-container`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-switch-container--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-container`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-switch-container--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-container`의 값은 `var(--sf-a0)`입니다. | `gap` |
| `--sf-switch-container--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch.sf-switch--size-1/2 .sf-switch-container`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-switch-container-wrap--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-container-wrap`의 값은 `transparent`입니다. | `background-color` |
| `--sf-switch-container-wrap--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-container-wrap`의 값은 `var(--sf-space-0)`입니다. | `gap` |
| `--sf-switch-description--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-description`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-switch-description--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-description`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-switch-description--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch.sf-switch--size-1/2 .sf-switch-description`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-switch-description--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-description`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-switch-description--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch.sf-switch--size-1/2 .sf-switch-description`의 값은 `var(--sf-text-height-1/3)`입니다. | `line-height` |
| `--sf-switch-inner--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-inner`의 값은 `var(--sf-on-surface-variant)`입니다. | `background-color` |
| `--sf-switch-inner--border-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-inner`의 값은 `var(--sf-radius-circle)`입니다. | `border-radius` |
| `--sf-switch-inner--direction` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `[dir=rtl] .sf-switch .sf-switch-inner`의 값은 `-1`입니다. | `transform` |
| `--sf-switch-inner--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-inner`의 값은 `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))`입니다. | `height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-switch-inner--travel` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-inner`의 값은 `0px`입니다. | `transform` |
| `--sf-switch-inner--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-inner`의 값은 `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))`입니다. | `width` |
| `--sf-switch-toggler--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `var(--sf-switch-background-color, var(--sf-surface-place))`입니다. | `--sf-icon--color`, `background-color` |
| `--sf-switch-toggler--border` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `var(--sf-px) solid`입니다. | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `border-color` |
| `--sf-switch-toggler--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `var(--sf-switch-border-color, var(--sf-outline))`입니다. | `border-color` |
| `--sf-switch-toggler--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `var(--sf-switch-radius, var(--sf-radius-circle))`입니다. | `border-end-end-radius` |
| `--sf-switch-toggler--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `var(--sf-switch-radius, var(--sf-radius-circle))`입니다. | `border-end-start-radius` |
| `--sf-switch-toggler--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `var(--sf-switch-radius, var(--sf-radius-circle))`입니다. | `border-start-end-radius` |
| `--sf-switch-toggler--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `var(--sf-switch-radius, var(--sf-radius-circle))`입니다. | `border-start-start-radius` |
| `--sf-switch-toggler--border-style` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `solid`입니다. | `border-style` |
| `--sf-switch-toggler--border-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `var(--sf-switch-border-width, var(--sf-px))`입니다. | `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top` |
| `--sf-switch-toggler--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch:has(input:not(:disabled):not(.disabled).focus-visible) .sf-switch-toggler`의 값은 `none`입니다. | `box-shadow` |
| `--sf-switch-toggler--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `var(--sf-switch--track-height)`입니다. | `height` |
| `--sf-switch-toggler--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))`입니다. | `padding-bottom` |
| `--sf-switch-toggler--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))`입니다. | `padding-inline-end` |
| `--sf-switch-toggler--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))`입니다. | `padding-inline-start` |
| `--sf-switch-toggler--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))`입니다. | `padding-top` |
| `--sf-switch-toggler--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-toggler`의 값은 `calc(var(--sf-switch--track-height) * var(--sf-switch--ratio))`입니다. | `width` |
| `--sf-switch-top--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch .sf-switch-top`의 값은 `transparent`입니다. | `background-color` |
| `--sf-switch-top--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-switch.sf-switch--size-1/2 .sf-switch-top`의 값은 `var(--sf-space-1/4)`입니다. | `gap` |

## 관련 문서

- [체크박스](/ko/components/forms/checkbox/)
- [스마트 스위치 컴포넌트](/ko/smart/forms/switch/)
