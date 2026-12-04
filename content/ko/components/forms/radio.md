---
title: "라디오 버튼"
description: "서로 배타적인 옵션 중 하나를 선택합니다."
profile: reference
---

# 라디오 버튼

:badge[sf-radio-button]{variant=outline scheme=on-surface size=1/2} :badge[1.6.2]{variant=outline scheme=on-surface size=1/2}

모든 옵션을 한눈에 보여 주고 하나만 선택하게 할 때 라디오 버튼을 사용하세요. 독립적인 설정에는 [체크박스](/ko/components/forms/checkbox/)를, 긴 목록에는 드롭다운 목록을 사용합니다.

## 예제

:::example {id="components/radio/overview" label="라디오 버튼 그룹"}
:::

## 마크업

위 예제는 기본 마크업입니다. `label.sf-radio-button` 안에 `<input type="radio">`와 `sf-radio-button-mark`를 가진 `sf-radio-button-box`, 레이블을 담은 `sf-radio-button-container`를 차례로 넣습니다.

- 크기 클래스를 지정한 `<label class="sf-radio-button">`가 래퍼입니다. 접근 가능한 이름과 클릭 영역을 제공합니다. 스크립트는 `label.sf-radio-button`로 라디오 버튼을 찾습니다.
- 기본 `<input type="radio">`가 `name`, `value`, `checked`, `disabled`, 포커스, 폼 제출을 관리합니다. 같은 그룹의 버튼에는 동일한 `name`을 지정합니다. CSS는 `sf-radio-button-box`의 바로 아래 자식인 입력 요소만 숨기므로 중간에 래퍼를 넣지 마세요.
- `sf-radio-button-mark`는 선택된 버튼 안의 점을 그립니다. 장식이므로 `aria-hidden="true"`를 지정합니다.
- 텍스트는 `sf-radio-button-container` 안에 넣습니다. 레이블 `sf-radio-button-text`는 `sf-radio-button-top` 안이나 컨테이너 바로 아래에 넣고 설명에는 `sf-radio-button-description`를 사용합니다.
- 클래스 기반 라디오 버튼은 텍스트 한 줄을 차지하고, 그룹의 행 간격은 컨테이너가 정합니다. 표준 행 높이(`1` 크기에서 40, 설명이 있으면 60, 조밀한 영역에서 32)가 필요하면 `appearance="list"`를 지정한 [여러 옵션 중 선택](/ko/smart/forms/input-choice/) `sf-input-choice` 또는 스마트 라디오 버튼을 사용하세요.

## 변형

### 크기

`sf-radio-button--size-1/2`, `sf-radio-button--size-1`, `sf-radio-button--size-2` • [참조](#클래스)

폼 입력란, 체크박스, 스위치와 같은 세 단계 `sf-radio-button--size-1/2`, `sf-radio-button--size-1`, `sf-radio-button--size-2`를 지원합니다. 표시기, 레이블, 설명 크기가 함께 바뀝니다. 같은 폼의 다른 입력란 및 버튼과 크기를 맞추세요.

:::example {id="components/radio/sizes" label="라디오 버튼 크기"}
:::

### 구성

레이블은 접근 가능한 이름을 제공하므로 필수입니다. 설명에는 `sf-radio-button-description`를 사용합니다. 레이블 옆 `sf-radio-button-top`에 [물음표 아이콘](/ko/smart/feedback/help-mark/) `sf-help-mark` 아이콘을 놓으면 선택을 바꾸지 않고 도움말을 여는 별도 버튼이 됩니다. 스크립트가 레이블과 설명을 입력 요소에 연결합니다.

:::example {id="components/radio/composition" label="레이블, 설명 및 아이콘"}
:::

### 표시기 위치

`<label>` 안에서 자식을 배치하는 순서가 표시기 위치를 정합니다. 일반 폼은 줄 시작, 설정 행은 줄 끝이 적합합니다. 끝에 놓으려면 `sf-radio-button-container`를 먼저 넣고 래퍼에 `content-main-between`를 추가합니다.

:::example {id="components/radio/position" label="표시기 위치"}
:::

## 상태

상태는 기본 입력 요소가 관리합니다. 오류만 래퍼에 클래스를 지정합니다. 스크립트가 래퍼의 `active`, `disabled` 클래스를 입력 상태에 맞춰 갱신합니다. 마우스 오버는 자동으로 표시됩니다.

### 선택됨

기본 `checked` 상태에서는 원 테두리가 기본색으로 채워지고 가운데 점이 생깁니다. 같은 `name`를 가진 버튼 중 하나를 선택하면 나머지는 해제됩니다.

:::example {id="components/radio/state-checked" label="선택 전과 선택 후"}
:::

### 비활성

기본 `disabled` 속성을 설정하면 선택 여부에 관계없이 표시기와 텍스트가 흐려집니다. 포커스를 받지 않고 폼 제출에서도 제외됩니다.

:::example {id="components/radio/state-disabled" label="비활성 라디오 버튼"}
:::

### 오류

래퍼의 `error` 클래스는 표시기 테두리를 오류 색상으로 바꿉니다. 오류 메시지를 설명에 넣으면 스크립트가 입력 요소에 연결하고 `aria-invalid="true"`도 지정합니다.

:::example {id="components/radio/state-error" label="오류가 있는 라디오 버튼"}
:::

### 포커스

Tab으로 이동하면 `:focus-visible`에 따라 표시기에 포커스 링이 나타납니다. 예제는 입력 요소의 `focus-visible` 클래스로 포커스를 표시합니다. 컴포넌트 CSS는 이를 `:focus-visible`와 같이 처리합니다.

:::example {id="components/radio/state-focus" label="포커스된 라디오 버튼"}
:::

## 접근성

- 그룹을 `<legend>`가 있는 `<fieldset>`로 감싸고 위 예제처럼 범례에 그룹 전체의 질문을 적으세요.
- 표시되는 레이블은 입력 요소와 같은 `<label>` 안에 둡니다.
- Tab을 누르면 그룹에서 선택된 버튼으로 이동하고, 방향키로 그룹 안의 선택을 바꿉니다. 같은 `name`를 사용하는 버튼에 대한 브라우저 기본 동작입니다.
- 색상과 함께 텍스트로 오류를 설명하세요.
- 표시기를 줄 시작에 놓으면 논리적 시작 방향을 따르므로 오른쪽에서 왼쪽으로 쓰는 언어에서는 좌우가 바뀝니다. 강제 색상 모드에서는 시스템 색상을 사용합니다.

## JavaScript

`SF.Radio.setState(input, state)`는 기본 라디오 버튼의 `checked` 및 `disabled` 속성을 바꾸고 그룹 전체를 다시 표시합니다.

```js
const input = document.querySelector('input[name="delivery"][value="download"]');
SF.Radio.setState(input, {checked: true});
```

이 함수는 `<input type="radio">`만 받습니다. 다른 요소를 전달하면 `false`를 반환합니다. `change` 이벤트는 발생시키지 않으며, 폼 초기화는 스크립트가 자동으로 감지합니다.

컴포넌트는 `Radio` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있으며 `SF.Loader.ready('Radio', callback)`는 등록된 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Radio', (Radio) => {
  const option = new Radio({param: {name: 'delivery', value: 'courier', title: '택배', size: '1'}});
  document.querySelector('#delivery').append(option.render());
}));
```

매개변수는 `title`, `description`, `help`(도움말 아이콘 이름), `size`(`1/2`, `1`, `2`), `name`, `value`, `checked`, `disabled`입니다. `type: 'font'`를 사용하면 전체 견본 그룹을 구성합니다. `count`은 타일 개수, `text`는 견본, `value`와 `description`은 값과 설명 배열, `checked`은 선택된 타일 번호입니다. `attrs`은 입력 요소에, `attrs.class`의 클래스는 래퍼에 적용됩니다.

## 클래스

**`sf-radio-button`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-radio-button` |
| 구성 요소 | `sf-radio-button-box`, `sf-radio-button-container`, `sf-radio-button-description`, `sf-radio-button-mark`, `sf-radio-button-text`, `sf-radio-button-top` |
| 크기 | `sf-radio-button--size-1`, `sf-radio-button--size-1/2`, `sf-radio-button--size-2` |

**`sf-radio-wrap`**

| 구분 | 클래스 |
|:---|:---|

**`sf-radio-group`**

| 구분 | 클래스 |
|:---|:---|

**`sf-radio-text`**

| 구분 | 클래스 |
|:---|:---|

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-radio-button`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-radio-button-background-color` | 링의 채우기 색상입니다. 포커스 상태는 별도 색상을 사용합니다. | `transparent` |
| `--sf-radio-button-border-color` | 선택하지 않은 링의 색상입니다. 선택, 마우스 오버, 오류, 비활성 상태에는 각각 별도 색상을 사용합니다. | `var(--sf-outline)` |
| `--sf-radio-button-border-width` | 링 두께입니다. | `var(--sf-px)` |
| `--sf-radio-button-color` | 기본 레이블 색상입니다. 비활성 상태는 별도 색상을 사용합니다. | `var(--sf-on-surface)` |
| `--sf-radio-button-size` | 링의 너비와 높이입니다. | `var(--sf-text-height-1)`. 크기에 따라 다릅니다. |
| `--sf-radio-button-gap` | 원과 레이블 사이의 가로 간격입니다. 모든 크기에서 --sf-space-1/2이며 기본 12, 조밀한 영역과 모바일에서는 8입니다. | `var(--sf-space-1/2)` |
| `--sf-radio-button-checked-color` | 선택 상태의 링 테두리와 점 채우기입니다. 비활성 상태는 별도 값을 사용합니다. | `var(--sf-primary)` |
| `--sf-radio-button-invalid-border-color` | 오류 상태의 라디오 버튼 링입니다. | `var(--sf-error)` |

```css
.sf-radio-button {
  --sf-radio-button-background-color: transparent;
}
```

### 내부 구조

나머지는 컴포넌트 내부 변수입니다. 변경자가 값을 지정하고 각 부분에서 읽습니다. 이름과 구조는 릴리스마다 달라질 수 있으므로 프로젝트에서 지정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-radio-button`, `.sf-radio-wrap`, `.sf-radio-group`, `.sf-radio-text`)에서 가져옵니다. 기본값이 없으면 변경자만 해당 변수를 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-radio-button--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-wrap--type-font:hover`의 값은 `transparent`입니다. | `background-color` |
| `--sf-radio-button--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition-duration`, `transition` |
| `--sf-radio-button--easing` | `var(--sf-ease-move)` | `transition-timing-function`, `transition` |
| `--sf-radio-button--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button--size-1/2`의 값은 `var(--sf-radio-button-gap, var(--sf-space-1/2))`입니다. | `gap` |
| `--sf-radio-button-box--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-box`의 값은 `var(--sf-radio-button-background-color, transparent)`입니다. | `background-color` |
| `--sf-radio-button-box--border` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-box`의 값은 `var(--sf-px) solid`입니다. | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color`, `inset-inline-end` |
| `--sf-radio-button-box--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-box`의 값은 `var(--sf-radio-button-border-color, var(--sf-outline))`입니다. | `border-color` |
| `--sf-radio-button-box--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-box`의 값은 `var(--sf-radius-circle)`입니다. | `border-end-end-radius` |
| `--sf-radio-button-box--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-box`의 값은 `var(--sf-radius-circle)`입니다. | `border-end-start-radius` |
| `--sf-radio-button-box--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-box`의 값은 `var(--sf-radius-circle)`입니다. | `border-start-end-radius` |
| `--sf-radio-button-box--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-box`의 값은 `var(--sf-radius-circle)`입니다. | `border-start-start-radius` |
| `--sf-radio-button-box--border-style` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-box`의 값은 `solid`입니다. | `border-style` |
| `--sf-radio-button-box--border-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-box`의 값은 `var(--sf-radio-button-border-width, var(--sf-px))`입니다. | `border-width`, `inset-inline-end` |
| `--sf-radio-button-box--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button:has(input:not(:disabled):not(.disabled).focus-visible) .sf-radio-button-box`의 값은 `none`입니다. | `box-shadow` |
| `--sf-radio-button-box--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-box`의 값은 `var(--sf-a0)`입니다. | `gap` |
| `--sf-radio-button-box--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`의 값은 `var(--sf-radio-button-size, var(--sf-text-height-1/2))`입니다. | `height`, `--sf-radio-button-mark--height` |
| `--sf-radio-button-box--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`의 값은 `var(--sf-radio-button-size, var(--sf-text-height-1/2))`입니다. | `width`, `--sf-radio-button-mark--width` |
| `--sf-radio-button-container--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-container`의 값은 `transparent`입니다. | `background-color` |
| `--sf-radio-button-description--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-description`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-radio-button-description--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-description`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-radio-button-description--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-radio-button-description--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-description`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-radio-button-description--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`의 값은 `var(--sf-text-height-1/3)`입니다. | `line-height` |
| `--sf-radio-button-mark--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button:has(input:checked):not(:has(input:disabled)) .sf-radio-button-mark`의 값은 `var(--sf-radio-button-checked-color, var(--sf-primary))`입니다. | `background-color` |
| `--sf-radio-button-mark--border-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-mark`의 값은 `var(--sf-radius-circle)`입니다. | `border-radius` |
| `--sf-radio-button-mark--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`의 값은 `calc(var(--sf-radio-button-box--height) / 2)`입니다. | `height` |
| `--sf-radio-button-mark--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`의 값은 `calc(var(--sf-radio-button-box--width) / 2)`입니다. | `width` |
| `--sf-radio-button-text--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-text`의 값은 `transparent`입니다. | `background-color` |
| `--sf-radio-button-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-text`의 값은 `var(--sf-radio-button-color, var(--sf-on-surface))`입니다. | `color` |
| `--sf-radio-button-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-radio-button-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-radio-button-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-radio-button-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-radio-button-top--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button .sf-radio-button-top`의 값은 `transparent`입니다. | `background-color` |
| `--sf-radio-button-top--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-top`의 값은 `var(--sf-space-1/4)`입니다. | `gap` |

## 관련 문서

- [세그먼트 컨트롤](/ko/smart/actions/segmented/) — 타일로 글꼴 스타일이나 짧은 옵션을 선택합니다.
- [체크박스](/ko/components/forms/checkbox/)
- [스위치](/ko/components/forms/switch/)
- [스마트 라디오 버튼 컴포넌트](/ko/smart/forms/radio/)
