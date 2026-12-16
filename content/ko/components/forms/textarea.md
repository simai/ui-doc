---
title: "여러 줄 입력 필드"
description: "댓글, 설명 등 여러 줄의 텍스트를 입력받습니다."
profile: reference
---

# 여러 줄 입력 필드

:badge[sf-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.9.2]{variant=outline scheme=on-surface size=1/2}

댓글, 설명 등 줄바꿈을 포함한 자유 텍스트에는 여러 줄 입력란을 사용하세요. 짧은 한 줄 값에는 [한 줄 입력란](/ko/components/forms/inputs/)을 사용합니다.

## 예제

:::example {id="components/textarea/overview" label="안내가 있는 댓글 입력란"}
:::

## 마크업

위 예제처럼 `label.sf-textarea` 안에 레이블 `sf-textarea-label`, 기본 `<textarea>`, 안내 `sf-textarea-hint-text-wrap`를 넣습니다.

- `<label class="sf-textarea">`에 크기 클래스, 모양 클래스(`sf-textarea--bordered` 또는 `sf-textarea--filled`), `flex flex-col` 유틸리티를 적용합니다. 스크립트는 `label.sf-textarea`로 입력란을 찾습니다.
- `sf-textarea-label` 안에 레이블 `sf-textarea-text`를 둡니다. 스크립트가 `aria-labelledby`로 레이블을, `aria-describedby`로 안내를 연결하고 입력 요소에 `id`가 없으면 할당합니다.
- 기본 `<textarea>`가 값과 `name`, `rows`, `maxlength`, `minlength`, `placeholder`, `autocomplete`, `inputmode`, `spellcheck`, `wrap`를 보유합니다. 브라우저가 별도 코드 없이 검증하고 제출합니다. 처음 표시할 줄 수는 `rows`로 정합니다.
- 안내는 선택 사항입니다. 자리표시자는 입력 시 사라지므로 레이블을 대신할 수 없습니다.

## 변형

### 보기

`sf-textarea--bordered`, `sf-textarea--filled` • [참조](#클래스)

`sf-textarea--bordered`는 얇은 테두리로 페이지 배경과 구분하고, `sf-textarea--filled`는 은은한 배경을 사용해 카드 안의 조밀한 폼에 적합합니다. 채우기형에 포커스가 있으면 테두리형과 같은 표면 배경을 사용합니다. 두 모양의 동작과 상태는 같으므로 한 폼에서는 한 모양으로 통일하세요.

:::example {id="components/textarea/variants" label="테두리형 및 채우기형 입력란"}
:::

### 테두리 없음

`sf-textarea--flush` • [참조](#클래스)

`sf-textarea--flush`는 메시지 작성란처럼 바깥 블록이 테두리, 배경, 그림자와 포커스를 관리하는 복합 요소 안에 쓰는 입력란입니다. 마우스 오버나 누름 상태에서도 자체 테두리, 배경, 그림자, 모서리 반경, 가로 여백, 크기 조절 손잡이, 포커스 링을 표시하지 않습니다. 상하 여백은 테두리형의 선을 포함한 여백과 같아서 한 줄 높이와 글자 위치가 같은 크기의 입력란·버튼과 맞습니다. `data-auto-grow`, `data-min-rows`, `data-max-rows`로 텍스트에 맞춰 높이를 조절할 수 있습니다.

복합 블록이 포커스를 표시하도록 예제처럼 `:has(:focus-visible)`로 윤곽선을 지정하세요. 입력란은 자체 포커스를 그리지 않습니다. 보이는 레이블이나 `aria-label`로 접근 가능한 이름을 제공합니다. 바깥 여백은 블록이 정하고, `--sf-textarea-padding-block`와 `--sf-textarea-padding-inline`는 입력란 자체의 여백을 바꿉니다.

:::example {id="components/textarea/flush" label="테두리 없음"}
:::

### 크기

`sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2`, `sf-textarea--size-3` • [참조](#클래스)

크기는 입력란 및 버튼과 같은 다섯 단계 `sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2`, `sf-textarea--size-3`입니다. 한 줄일 때 같은 단계의 한 줄 입력란과 높이가 같습니다(데스크톱 28, 32, 40, 48, 56px). 레이블, 텍스트, 안내, 여백이 함께 변합니다. 같은 폼의 다른 컨트롤과 크기를 맞추세요.

터치 지원 휴대폰에서는 iOS Safari가 포커스 시 화면을 확대하지 않도록 입력 글자를 16px 이상으로 표시합니다. 줄 높이와 입력란 높이는 선택한 크기를 유지합니다. 모든 프레임워크 입력란과 페이지의 사용자 지정 `input`, `textarea`, `select`에 적용됩니다.

:::example {id="components/textarea/sizes" label="여러 줄 입력란 크기"}
:::

### 너비

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [참조](#클래스)

입력할 값에 맞게 너비를 선택하세요. `short`는 너비 척도 20자(날짜, 숫자, 코드), `medium`는 28자(이름, 전화번호), `long`는 44자(경로, 이메일, 주소)입니다. 입력란 루트(`.sf-textarea`)에 클래스를 지정하면 해당 너비와 컨테이너 너비 중 작은 쪽을 넘지 않습니다. 16px 텍스트에서 각각 160, 224, 352px이며 조밀한 모드와 모바일에서는 140, 196, 308px입니다. 클래스가 없으면 컨테이너 전체 너비를 사용합니다. 스마트 컴포넌트 `sf-input-textarea`도 `width="short | medium | long"` 설정으로 같은 클래스를 출력하므로 처음부터 너비가 같습니다.

:::example {id="components/textarea/width" label="여러 줄 입력란 너비"}
:::

### 구성

레이블은 필수입니다. 레이블의 `sf-textarea-required` 별표는 필수 항목을 표시하며 보조 기술에서 숨깁니다. `<textarea>`의 `required` 속성이 필수 여부를 전달합니다. 별표가 있으면 스크립트가 `required`를 지정합니다. `sf-textarea-hint-text-wrap`는 입력란 아래에 계속 표시할 설명입니다.

:::example {id="components/textarea/composition" label="구성"}
:::

### 크기 조절

`sf-textarea--resize` • [참조](#클래스)

기본적으로 손잡이가 없으며 폼에서는 내용에 따라 높이가 늘어납니다(‘내용에 따른 높이’ 참조). 고정 높이 입력란에 명시적으로 크기 조절이 필요할 때 `sf-textarea--resize`로 세로 손잡이를 추가합니다. 터치 화면에서는 작은 모서리를 정확히 조작하기 어려우므로 손잡이를 표시하지 않습니다.

:::example {id="components/textarea/resize" label="크기 조절 방식"}
:::

### 내용에 따른 높이

`sf-textarea--auto-grow` • [참조](#클래스)

`<textarea>`에 `data-auto-grow`를 지정하거나 루트에 `sf-textarea--auto-grow` 클래스를 추가하면 내용에 맞게 높이가 변합니다. `data-min-rows`(기본 1)와 `data-max-rows`(기본 제한 없음)로 범위를 정합니다. 최대 높이 이후에는 내부에서 스크롤하고, 내용을 지우면 줄어듭니다. 한 줄은 같은 크기 입력란의 높이이며 이후에는 줄마다 한 줄 높이씩 늘어납니다. 직접 늘릴 수 없으며 `Enter`는 줄바꿈합니다. 스크립트에서는 `autoGrow`, `minRows`, `maxRows`로 설정합니다.

:::example {id="components/textarea/auto-grow" label="내용에 따른 높이"}
:::

### 글자 수

`sf-textarea--over` • [참조](#클래스)

입력란 아래 `sf-textarea-message` 행에 설명 `sf-textarea-hint-text-wrap`와 고정 폭 숫자 카운터 `sf-textarea-count`를 넣고 카운터는 줄 끝에 둡니다. 보이는 카운터는 스크린 리더에서 숨기고 래퍼 바로 뒤에 `aria-live="polite"`를 가진 시각적으로 숨겨진 `sf-textarea-count-said`로 글자 수를 알리세요. 제한을 넘으면 래퍼에 `sf-textarea--over`와 `error`를 함께 적용해 카운터와 테두리에 오류 색상을 표시합니다. 스마트 입력란은 한도의 80%에 도달하면 카운터를 보이고, 초과하면 두 클래스를 적용합니다.

:::example {id="components/textarea/counter" label="글자 수"}
:::

### 코드

`sf-textarea--code` • [참조](#클래스)

`sf-textarea--code`는 고정폭 코드 글꼴을 사용하며 긴 줄을 줄바꿈하지 않고 가로로 스크롤합니다. 맞춤법 검사를 끄려면 `<textarea>`에 `spellcheck="false"` 속성을 직접 지정하세요.

:::example {id="components/textarea/code" label="코드 입력란"}
:::

### 마스크

특수한 여러 줄 형식에서만 마스크가 필요합니다. `<textarea>`에 `data-mask="true"`와 `data-mask-pattern`를 지정합니다. 패턴에서 `0`는 숫자 한 자리입니다. 줄바꿈 `&#10;` 등 다른 문자는 마스크가 삽입합니다. 자유 텍스트에는 마스크를 사용하지 마세요.

:::example {id="components/textarea/mask" label="두 줄 마스크 입력란"}
:::

## 상태

기본 `<textarea>` 속성으로 상태를 정하고 오류만 래퍼 클래스로 지정합니다. 마우스 오버는 자동으로 표시됩니다.

### 사용 불가

기본 `disabled` 속성은 입력란과 텍스트를 흐리게 합니다. 포커스를 받지 않고 폼 제출에서 제외됩니다.

:::example {id="components/textarea/state-disabled" label="두 모양의 비활성 입력란"}
:::

### 읽기 전용

기본 `readonly` 속성은 포커스와 텍스트 선택·복사를 허용하며 값은 폼과 함께 제출됩니다. 두 모양 모두 배경 채우기 없이 연한 테두리(`--sf-outline-variant`)로 표시하고 마우스 오버로 바뀌지 않습니다.

:::example {id="components/textarea/state-readonly" label="읽기 전용"}
:::

### 오류

래퍼와 `<textarea>`에 `error` 클래스를 적용하면 테두리와 안내에 오류 색상이 나타납니다. `data-field-message="error"`가 있는 안내에 오류를 적으면 스크립트가 입력 요소에 `aria-invalid="true"`를 지정하고 `aria-errormessage`로 메시지를 연결합니다.

:::example {id="components/textarea/state-error" label="두 모양의 오류 입력란"}
:::

### 포커스

마우스로 클릭하거나 Tab으로 이동하면 동일하게 안쪽 2px 테두리가 포커스 색상으로 바뀝니다. 바깥 링은 없고 채우기형은 테두리형과 같은 표면 배경으로 바뀝니다. 예제에서 클릭하거나 Tab을 눌러 확인하세요.

:::example {id="components/textarea/state-focus" label="포커스된 입력란"}
:::

## 접근성

- 보이는 레이블을 제공하면 스크립트가 입력란에 연결합니다. 레이블을 표시하지 않는 경우 `<textarea>`에 `aria-label`를 지정하세요.
- 스크립트는 `aria-describedby`로 안내와 오류를 입력란에 연결합니다. 오류 메시지에 값을 고치는 방법을 적으세요.
- `maxlength`만 지정하면 브라우저가 알림 없이 입력을 잘라내므로 안내에도 최대 길이를 적으세요.
- 오류를 텍스트로도 설명하세요. 강제 색상 모드에서 포커스 링은 시스템 색상을 사용합니다.
- Enter는 새 줄을 입력하며 폼을 제출하지 않습니다.

## JavaScript

`SF.Textarea.setState(target, state)`로 입력 상태를 변경합니다. `target`는 래퍼나 내부 요소입니다. 상태 필드는 `value`, `disabled`, `error`(또는 `invalid`), `errorMessage`입니다. 스크립트는 오류를 안내에 쓰고 안내가 없으면 생성합니다. 빈 문자열은 안내를 비우므로 기존 안내 복원은 앱이 처리합니다. `value`를 변경하면 입력란에 `input` 이벤트가 발생합니다.

예제에서는 제출할 때 댓글 길이를 검사하고 입력이 충분해지면 오류를 지웁니다.

:::example {id="components/textarea/set-state" label="코드에서 오류 표시" preview=sandbox}
:::

래퍼 안에 `<textarea>`가 없으면 함수가 `false`를 반환합니다.

컴포넌트는 `Textarea` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있으며 `SF.Loader.ready('Textarea', callback)`는 등록된 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', (Textarea) => {
  const field = new Textarea({
    param: {label: '댓글', name: 'comment', required: false, placeholder: '', hint: '최대 500 자', maxLength: 500},
  });
  document.querySelector('#form').append(field.render());
}));
```

매개변수는 `label`, `name`, `value`, `placeholder`, `hint`, `size`(`1/2`, `1`, `2`), `type`(`bordered` 또는 `filled`), `rows`, `required`, `disabled`, `readonly`, `error`(또는 `invalid`)와 `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `spellcheck`, `wrap`, `mask` 및 `maskPattern` 또는 `maskOptions`입니다. 기본 입력란은 필수가 아니며 레이블과 자리표시자가 없습니다. `label`를 지정하고 필요하면 `required`와 `placeholder`를 추가하세요.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-textarea` |
| 구성 요소 | `sf-textarea-count`, `sf-textarea-count-said`, `sf-textarea-hint-text-wrap`, `sf-textarea-label`, `sf-textarea-message`, `sf-textarea-required`, `sf-textarea-text` |
| 수정자 | `sf-textarea--auto-grow`, `sf-textarea--bordered`, `sf-textarea--code`, `sf-textarea--filled`, `sf-textarea--flush`, `sf-textarea--over`, `sf-textarea--resize` |
| 크기 | `sf-textarea--size-1`, `sf-textarea--size-1/2`, `sf-textarea--size-1/3`, `sf-textarea--size-2`, `sf-textarea--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-textarea`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-textarea-background-color` | 기본 배경입니다. 마우스 오버, 포커스, 읽기 전용, 오류, 비활성 상태는 각각 별도 색상을 사용합니다. | `var(--sf-transparent)`. 스타일에 따라 다릅니다. |
| `--sf-textarea-border-color` | 기본 입력란 테두리입니다. | `var(--sf-outline)`. 스타일에 따라 다릅니다. |
| `--sf-textarea-color` | 입력한 텍스트의 색상입니다. 비활성 상태는 별도 색상을 사용합니다. | `var(--sf-on-surface)` |
| `--sf-textarea-radius` | 입력란의 모서리 반경입니다. | `var(--sf-radius--ui)` |
| `--sf-textarea-padding-inline` | 텍스트 앞뒤의 가로 여백입니다. | `calc(var(--sf-space-1) - var(--sf-px))`. 크기에 따라 다릅니다. |
| `--sf-textarea-padding-block` | 텍스트 위아래의 세로 여백입니다. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`. 크기에 따라 다릅니다. |
| `--sf-textarea-invalid-border-color` | 테두리형 입력란의 오류 테두리입니다. | `var(--sf-error)` |

```css
.sf-textarea {
  --sf-textarea-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-textarea`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-textarea--inset` | `var(--sf-space-1)` | `--sf-textarea--value-inset` |
| `--sf-textarea--line` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea textarea`의 값은 `max(var(--sf-textarea-textarea--line-height), var(--sf-textarea--touch-line, var(--sf-textarea-textarea--line-height)))`입니다. | `line-height`, `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--place-variant` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--filled`의 값은 `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))`입니다. | `--sf-textarea-placeholder--color` |
| `--sf-textarea--radius` | `var(--sf-textarea-radius, var(--sf-radius--ui))` | `--sf-textarea-textarea--border-end-end-radius`, `--sf-textarea-textarea--border-end-start-radius`, `--sf-textarea-textarea--border-start-end-radius`, `--sf-textarea-textarea--border-start-start-radius`, `--sf-textarea--value-inset` |
| `--sf-textarea--row-frame` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--auto-grow textarea[rows]`의 값은 `calc(var(--sf-textarea-textarea--padding-top) + var(--sf-textarea-textarea--padding-bottom) + 2 * var(--sf-px))`입니다. | `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--touch-line` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea:not(.sf-textarea--size-3):not(.sf-textarea--auto-grow) textarea:not([rows="1"])`의 값은 `var(--sf-text-height-1)`입니다. | `--sf-textarea--line` |
| `--sf-textarea--value-inset` | `calc(var(--sf-textarea--inset) + max(calc(var(--sf-px) * 0), var(--sf-textarea--radius) - var(--sf-radius-1/2)) / 2)` | `--sf-textarea-textarea--padding-inline-start`, `--sf-textarea-textarea--padding-inline-end` |
| `--sf-textarea-hint-text-wrap--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea .sf-textarea-hint-text-wrap`의 값은 `transparent`입니다. | `background-color` |
| `--sf-textarea-hint-text-wrap--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--bordered .sf-textarea-hint-text-wrap`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-textarea-hint-text-wrap--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-textarea-hint-text-wrap--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-textarea-hint-text-wrap--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-textarea-hint-text-wrap--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-textarea-label--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea .sf-textarea-label`의 값은 `transparent`입니다. | `background-color` |
| `--sf-textarea-label--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea .sf-textarea-label`의 값은 `var(--sf-space-1/4)`입니다. | `gap` |
| `--sf-textarea-placeholder--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea textarea::-webkit-input-placeholder`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-textarea-placeholder--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea textarea::-webkit-input-placeholder`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-textarea-placeholder--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-textarea-placeholder--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-textarea-required--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea .sf-textarea-required`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-textarea-required--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea .sf-textarea-required`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-textarea-required--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-textarea-required--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea .sf-textarea-required`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-textarea-required--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-textarea-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea .sf-textarea-text`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-textarea-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea .sf-textarea-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-textarea-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-textarea-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea .sf-textarea-text`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-textarea-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-textarea-textarea--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--bordered textarea`의 값은 `var(--sf-textarea-background-color, var(--sf-transparent))`입니다. | `background-color` |
| `--sf-textarea-textarea--border` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea textarea`의 값은 `var(--sf-px) solid`입니다. | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--bordered textarea`의 값은 `var(--sf-textarea-border-color, var(--sf-outline))`입니다. | `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea textarea`의 값은 `var(--sf-textarea--radius)`입니다. | `border-end-end-radius` |
| `--sf-textarea-textarea--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea textarea`의 값은 `var(--sf-textarea--radius)`입니다. | `border-end-start-radius` |
| `--sf-textarea-textarea--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea textarea`의 값은 `var(--sf-textarea--radius)`입니다. | `border-start-end-radius` |
| `--sf-textarea-textarea--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea textarea`의 값은 `var(--sf-textarea--radius)`입니다. | `border-start-start-radius` |
| `--sf-textarea-textarea--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea textarea:not(:disabled):not(.disabled):focus`의 값은 `none`입니다. | `box-shadow` |
| `--sf-textarea-textarea--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--bordered textarea`의 값은 `var(--sf-textarea-color, var(--sf-on-surface))`입니다. | `color` |
| `--sf-textarea-textarea--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-textarea-textarea--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-textarea-textarea--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-textarea-textarea--line-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea:not(.error).sf-textarea--filled:not(:has(textarea:disabled)) textarea`의 값은 `var(--sf-textarea-border-color, var(--sf-outline))`입니다. | `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`의 값은 `var(--sf-text-height-1)`입니다. | `--sf-textarea--line` |
| `--sf-textarea-textarea--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1 textarea`의 값은 `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))`입니다. | `padding-bottom`, `--sf-textarea--row-frame` |
| `--sf-textarea-textarea--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1 textarea`의 값은 `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))`입니다. | `padding-inline-end` |
| `--sf-textarea-textarea--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1 textarea`의 값은 `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))`입니다. | `padding-inline-start` |
| `--sf-textarea-textarea--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-textarea.sf-textarea--size-1 textarea`의 값은 `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))`입니다. | `padding-top`, `--sf-textarea--row-frame` |

## 관련 문서

- [한 줄 입력란](/ko/components/forms/inputs/)
- [스마트 여러 줄 입력란 컴포넌트](/ko/smart/forms/textarea/)
