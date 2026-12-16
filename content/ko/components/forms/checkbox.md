---
title: "체크박스"
description: "독립적인 옵션을 켜거나 목록에서 여러 값을 선택합니다."
profile: reference
---

# 체크박스

:badge[sf-checkbox]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

체크박스는 독립적인 설정을 켜거나 목록에서 여러 값을 선택하는 데 사용합니다. 서로 배타적인 옵션 중 하나만 고를 때는 [라디오 버튼](/ko/components/forms/radio/)을, 설정을 즉시 전환할 때는 [스위치](/ko/components/forms/switch/)를 사용하세요.

## 예제

:::example {id="components/checkbox/overview" label="레이블이 있는 체크박스"}
:::

## 마크업

위 예제는 기본 마크업입니다. `label.sf-checkbox` 안에 `<input type="checkbox">`와 `sf-icon`를 가진 `sf-checkbox-box`, 레이블을 담은 `sf-checkbox-container`를 차례로 넣습니다.

- 래퍼 `<label class="sf-checkbox">`는 접근 가능한 이름과 클릭 영역을 제공합니다. 스크립트는 `label.sf-checkbox`로 체크박스를 찾습니다.
- 기본 `<input type="checkbox">`가 `name`, `value`, `checked`, `disabled`, 포커스, 폼 제출을 관리합니다. CSS는 `sf-checkbox-box`의 바로 아래 자식인 입력 요소만 숨깁니다. 다른 곳에 두면 브라우저 기본 체크박스도 표시됩니다.
- 입력 요소 뒤의 `sf-icon`에 스크립트가 선택 상태의 `check` 또는 부분 선택 상태의 `remove`를 넣습니다. 이 요소가 없으면 표시기는 비어 있습니다.
- 텍스트는 `sf-checkbox-container` 안에 넣습니다. 레이블 `sf-checkbox-label`는 `sf-checkbox-top` 안이나 컨테이너 바로 아래에 넣고 설명에는 `sf-checkbox-description`를 사용합니다.

## 변형

### 크기

`sf-checkbox--size-1/2`, `sf-checkbox--size-1`, `sf-checkbox--size-2` • [참조](#클래스)

폼 입력란, 라디오 버튼, 스위치와 같은 세 단계 `sf-checkbox--size-1/2`, `sf-checkbox--size-1`, `sf-checkbox--size-2`를 지원합니다. 표시기, 레이블, 설명 크기가 함께 바뀝니다. 같은 폼의 입력란 및 버튼과 크기를 맞추세요. 목록에서는 목록의 크기를 따릅니다.

:::example {id="components/checkbox/sizes" label="체크박스 크기"}
:::

### 구성

레이블은 접근 가능한 이름을 제공하므로 필수입니다. 설명에는 `sf-checkbox-description`를 사용합니다. 레이블 옆 `sf-checkbox-top` 안에 [물음표 아이콘](/ko/smart/feedback/help-mark/) `sf-help-mark` 아이콘을 두면 선택 상태를 바꾸지 않고 도움말을 여는 별도 버튼이 됩니다. 레이블에 `sf-icon` 아이콘만 넣으면 도움말이 열리지 않습니다. 스크립트가 `aria-labelledby` 및 `aria-describedby`로 레이블과 설명을 입력 요소에 연결하며, 직접 지정한 `id`는 유지합니다.

:::example {id="components/checkbox/composition" label="레이블, 설명 및 아이콘"}
:::

### 표시기 위치

`<label>` 안에서 두 부분을 배치하는 순서가 표시기 위치를 정합니다. 일반 폼에서는 줄 시작에, 설정 행에서는 전체 인터페이스의 배치 규칙에 맞춰 줄 끝에 놓을 수 있습니다.

:::example {id="components/checkbox/position" label="표시기 위치"}
:::

## 상태

상태는 기본 입력 요소가 관리합니다. 오류만 래퍼에 클래스를 지정합니다. 마우스 오버와 누름 상태는 자동으로 표시됩니다.

### 선택됨

기본 `checked` 상태에서는 표시기가 기본색으로 채워지고 체크 표시가 나타납니다.

:::example {id="components/checkbox/state-checked" label="선택 전과 선택 후" preview=sandbox}
:::

### 부분 선택

하위 항목 중 일부만 선택된 경우 체크 표시 대신 가로선을 표시합니다. 이 동작을 제공하는 기본 HTML 속성은 없으며 제출할 때 세 번째 값이 생기지도 않습니다. `input.indeterminate = true` 프로퍼티로 설정하거나 최초 연결 시 스크립트가 프로퍼티에 한 번 복사하는 `data-indeterminate` 속성을 사용합니다. 이후에는 JavaScript로 변경하세요.

:::example {id="components/checkbox/state-indeterminate" label="부분 선택"}
:::

### 비활성

기본 `disabled` 속성은 부분 선택을 포함한 모든 상태에서 표시기와 텍스트를 흐리게 합니다. 비활성 체크박스는 포커스를 받지 않고 폼 제출에서 제외됩니다.

:::example {id="components/checkbox/state-disabled" label="비활성 체크박스"}
:::

### 오류

래퍼의 `error` 클래스는 표시기 테두리를 오류 색상으로 바꿉니다. 오류 메시지를 설명에 넣으면 스크립트가 입력 요소에 연결하고 `aria-invalid="true"`도 지정합니다.

:::example {id="components/checkbox/state-error" label="오류가 있는 체크박스"}
:::

### 포커스

Tab으로 이동하면 `:focus-visible`에 따라 표시기에 포커스 링이 나타납니다. 예제는 입력 요소의 `focus-visible` 클래스로 포커스를 표시합니다. 컴포넌트 CSS는 이를 `:focus-visible`와 같이 처리합니다.

:::example {id="components/checkbox/state-focus" label="포커스된 체크박스"}
:::

## 접근성

- 표시되는 레이블은 입력 요소와 같은 `<label>` 안에 둡니다.
- 체크박스 그룹은 `<legend>`가 있는 `<fieldset>`로 감싸세요. 범례에는 공통 질문과 여러 항목을 선택할 수 있다는 안내를 적습니다. 각 체크박스는 자체 값을 제출합니다.
- 색상과 함께 텍스트로 오류를 설명하세요.
- 구체적인 이유가 없다면 항목을 미리 선택하지 마세요.
- 스페이스바로 선택 상태를 바꿀 수 있습니다. 컴포넌트가 포커스 표시를 그립니다.
- 줄 시작에 놓인 표시기는 논리적 시작 방향을 따르므로 오른쪽에서 왼쪽으로 쓰는 언어에서는 좌우가 바뀝니다.

:::example {id="components/checkbox/group" label="체크박스 그룹"}
:::

클래스 기반 체크박스는 텍스트 한 줄을 차지하며 그룹의 행 간격은 컨테이너가 정합니다. 표준 행 높이(`1` 크기에서 40, 설명이 있으면 60, 조밀한 영역에서 32)가 필요하면 `appearance="list"`를 지정한 [여러 옵션 중 선택](/ko/smart/forms/input-choice/) `sf-input-choice` 또는 스마트 체크박스를 사용하세요.

## JavaScript

`SF.Checkbox.setState(input, state)`는 기본 체크박스의 상태를 변경하고 표시기를 갱신합니다.

```js
const input = document.querySelector('input[name="mixed"]');
SF.Checkbox.setState(input, {checked: false, indeterminate: true, disabled: false});
```

함수는 `<input type="checkbox">`와 `checked`, `indeterminate`, `disabled` 필드만 받습니다. 다른 요소를 전달하면 `false`를 반환합니다. `change` 이벤트가 자동 발생하지 않으므로 애플리케이션에서 필요한 이벤트를 보내고 데이터 모델을 갱신하세요.

컴포넌트는 매개변수로 체크박스를 구성하는 `Checkbox` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생할 때 `SF.Loader`를 사용할 수 있으며, `SF.Loader.ready('Checkbox', callback)`는 등록된 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Checkbox', (Checkbox) => {
  const checkbox = new Checkbox({
    param: {name: 'updates', value: 'yes', title: '업데이트 받기', size: '1'},
  });
  document.querySelector('#settings').append(checkbox.render());
}));
```

매개변수는 `title`, `description`, `help`(도움말 아이콘 이름), `size`(`1/2`, `1`, `2`), `name`, `value`, `checked`, `disabled`, `indeterminate`입니다. `attrs`은 입력 요소에, `attrs.class`의 클래스는 래퍼에 적용됩니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-checkbox` |
| 구성 요소 | `sf-checkbox-box`, `sf-checkbox-container`, `sf-checkbox-description`, `sf-checkbox-label`, `sf-checkbox-top` |
| 크기 | `sf-checkbox--size-1`, `sf-checkbox--size-1/2`, `sf-checkbox--size-2` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-checkbox`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-checkbox-background-color` | 선택하지 않은 사각형의 채우기입니다. 선택, 오류, 비활성 상태는 별도 색상을 사용합니다. | `var(--sf-surface-place)` |
| `--sf-checkbox-border-color` | 선택하지 않은 사각형의 테두리입니다. 선택, 마우스 오버, 오류, 비활성 상태는 별도 색상을 사용합니다. | `var(--sf-outline)` |
| `--sf-checkbox-border-width` | 사각형 네 변의 테두리 두께입니다. | `var(--sf-px)` |
| `--sf-checkbox-radius` | 사각형의 모서리 반경입니다. | `var(--sf-radius--ui)` |
| `--sf-checkbox-size` | 사각형의 너비와 높이입니다. | `var(--sf-text-height-1)`. 크기에 따라 다릅니다. |
| `--sf-checkbox-gap` | 사각형과 레이블 사이의 가로 간격입니다. 모든 크기에서 --sf-space-1/2이며 기본 12, 조밀한 영역과 모바일에서는 8입니다. | `var(--sf-space-1/2)` |
| `--sf-checkbox-checked-background-color` | 선택, 부분 선택 또는 누름 상태의 채우기와 테두리입니다. 오류 및 비활성 상태는 별도 값을 사용합니다. | `var(--sf-primary)` |
| `--sf-checkbox-invalid-border-color` | 오류 상태의 사각형 테두리입니다. | `var(--sf-error)` |

```css
.sf-checkbox {
  --sf-checkbox-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-checkbox`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-checkbox--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition`, `transition-duration` |
| `--sf-checkbox--easing` | `var(--sf-ease-move)` | `transition`, `transition-timing-function` |
| `--sf-checkbox--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox--size-1/2`의 값은 `var(--sf-checkbox-gap, var(--sf-space-1/2))`입니다. | `gap` |
| `--sf-checkbox-box--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-box`의 값은 `var(--sf-checkbox-background-color, var(--sf-surface-place))`입니다. | `background-color` |
| `--sf-checkbox-box--border` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-box`의 값은 `var(--sf-checkbox-border-width, var(--sf-px)) solid`입니다. | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-checkbox-box--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-box`의 값은 `var(--sf-checkbox-border-color, var(--sf-outline))`입니다. | `border-color` |
| `--sf-checkbox-box--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-box`의 값은 `var(--sf-checkbox-radius, var(--sf-radius--ui))`입니다. | `border-end-end-radius` |
| `--sf-checkbox-box--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-box`의 값은 `var(--sf-checkbox-radius, var(--sf-radius--ui))`입니다. | `border-end-start-radius` |
| `--sf-checkbox-box--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-box`의 값은 `var(--sf-checkbox-radius, var(--sf-radius--ui))`입니다. | `border-start-end-radius` |
| `--sf-checkbox-box--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-box`의 값은 `var(--sf-checkbox-radius, var(--sf-radius--ui))`입니다. | `border-start-start-radius` |
| `--sf-checkbox-box--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox:has(input:not(:disabled):not(.disabled).focus-visible) .sf-checkbox-box`의 값은 `none`입니다. | `box-shadow` |
| `--sf-checkbox-box--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`의 값은 `var(--sf-checkbox-size, var(--sf-text-height-1/2))`입니다. | `height` |
| `--sf-checkbox-box--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`의 값은 `var(--sf-checkbox-size, var(--sf-text-height-1/2))`입니다. | `width` |
| `--sf-checkbox-container--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-container`의 값은 `transparent`입니다. | `background-color` |
| `--sf-checkbox-description--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-description`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-checkbox-description--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-description`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-checkbox-description--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-checkbox-description--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-description`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-checkbox-description--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`의 값은 `var(--sf-text-height-1/3)`입니다. | `line-height` |
| `--sf-checkbox-label--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-label`의 값은 `transparent`입니다. | `background-color` |
| `--sf-checkbox-label--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-label`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-checkbox-label--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-label`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-checkbox-label--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-checkbox-label--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-label`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-checkbox-label--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-checkbox-top--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-top`의 값은 `transparent`입니다. | `background-color` |
| `--sf-checkbox-top--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-checkbox .sf-checkbox-top`의 값은 `var(--sf-space-1/4)`입니다. | `gap` |

## 관련 문서

- [라디오 버튼](/ko/components/forms/radio/)
- [스위치](/ko/components/forms/switch/)
- [스마트 체크박스 컴포넌트](/ko/smart/forms/checkbox/)
