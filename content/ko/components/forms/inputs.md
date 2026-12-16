---
title: "텍스트 필드"
description: "이름, 이메일, 비밀번호, 검색어처럼 짧은 한 줄 값을 입력받습니다."
profile: reference
---

# 텍스트 필드

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.14.3]{variant=outline scheme=on-surface size=1/2}

이름, 이메일 주소, 비밀번호, 검색어처럼 짧은 한 줄 값을 받습니다. 줄바꿈이 필요한 텍스트에는 [여러 줄 입력란](/ko/components/forms/textarea/)을, 일정 간격으로 조정할 숫자에는 [수량 입력란](/ko/components/forms/quantity/)을 사용하세요.

## 예제

:::example {id="components/inputs/overview" label="안내가 있는 이메일 입력란"}
:::

## 마크업

위 예제처럼 `label.sf-input` 안에 레이블 `sf-input-label`, 기본 `<input>`를 담은 프레임 `sf-input-field`, 안내 `sf-input-hint-text-wrap`를 배치합니다. 레이블 옆에 물음표가 있는 구성은 [레이블에 설명을 연결한 입력란](#레이블에-설명을-연결한-입력란)를 참고하세요.

- `<label class="sf-input">`에 크기 클래스, 모양 클래스(`sf-input--bordered` 또는 `sf-input--filled`), `flex flex-col` 유틸리티를 지정합니다. 스크립트는 `label.sf-input`로 입력란을 찾습니다.
- `sf-input-label` 안에 레이블 `sf-input-text`를 둡니다. 스크립트가 `aria-labelledby`로 레이블을, `aria-describedby`로 안내를 연결하고 입력 요소에 `id`가 없으면 지정합니다.
- `sf-input-field`가 프레임을 그리고 입력 요소와 같은 줄에 놓일 시작 아이콘, 끝의 `sf-input-right` 텍스트, 도움말 아이콘을 담습니다.
- 기본 `<input>`가 값, `name`, 유형, `required`, `readonly`, `disabled`, `autocomplete`, `inputmode`, `minlength`, `maxlength`, `pattern`를 보유합니다. 브라우저가 별도 코드 없이 검증하고 제출합니다.
- 자리표시자는 입력 형식의 예시입니다. 레이블은 별도로 제공하세요.

## 변형

### 보기

`sf-input--bordered`, `sf-input--filled` • [참조](#클래스)

`sf-input--bordered`는 얇은 테두리로 페이지 배경과 구분합니다. `sf-input--filled`는 은은한 배경으로 조밀한 폼과 패널에 적합합니다. 채우기형에 포커스가 있으면 테두리형과 같은 표면 배경으로 바뀝니다. 두 모양의 동작과 상태는 같으므로 한 폼에서는 한 모양으로 통일하세요.

:::example {id="components/inputs/variants" label="테두리형 및 채우기형 입력란"}
:::

### 크기

`sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2`, `sf-input--size-3` • [참조](#클래스)

`sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2`, `sf-input--size-3`의 다섯 단계가 있습니다. 데스크톱에서 28, 32, 40, 48, 56px로 같은 단계의 버튼과 높이가 같습니다. 레이블, 텍스트, 아이콘, 안내 크기가 함께 바뀝니다.

터치 지원 휴대폰에서는 iOS Safari가 포커스 시 화면을 확대하지 않도록 입력 글자를 16px 이상으로 표시합니다. 줄 높이와 입력란 높이는 선택한 크기를 유지합니다. 모든 프레임워크 입력란과 페이지의 사용자 지정 `input`, `textarea`, `select`에 적용됩니다.

:::example {id="components/inputs/sizes" label="텍스트 입력란 크기"}
:::

### 너비

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [참조](#클래스)

입력할 값에 맞게 너비를 선택하세요. `short`는 너비 척도 20자(날짜, 숫자, 코드), `medium`는 28자(이름, 전화번호), `long`는 44자(경로, 이메일, 주소)입니다. 입력란 루트(`.sf-input`)에 클래스를 지정하면 해당 너비와 컨테이너 너비 중 작은 쪽을 넘지 않습니다. 16px 텍스트에서 각각 160, 224, 352px이며 조밀한 모드와 모바일에서는 140, 196, 308px입니다. 클래스가 없으면 컨테이너 전체 너비를 사용합니다. 스마트 컴포넌트 `sf-input`도 `width="short | medium | long"` 설정으로 같은 클래스를 출력하므로 처음부터 너비가 같습니다.

:::example {id="components/inputs/width" label="입력값에 따른 너비"}
:::

### 입력 유형

기본 속성 `type`에 `text`, `email`, `password`, `search`, `tel` 또는 `url`를 지정합니다. `autocomplete` 및 `inputmode`와 함께 휴대폰 키보드와 자동 완성 제안을 정하며 입력란 모양은 바뀌지 않습니다.

:::example {id="components/inputs/types" label="이메일, 비밀번호, 검색어 및 전화번호"}
:::

### 구성

레이블은 필수입니다. `sf-input-required` 별표는 보조 기술에서 숨기며 입력 요소의 `required`가 필수 여부를 전달합니다. 별표가 있으면 스크립트가 이 속성을 지정합니다. 입력 요소 앞 `sf-icon` 아이콘은 용도를 안내합니다. 국가 코드 ‘+7’이나 `https://`처럼 값 앞의 텍스트는 `sf-input-start`에 넣고, 단위·통화처럼 값 뒤의 텍스트는 `sf-input-right` 안의 `sf-input-text`에 넣습니다. 둘 다 설명 색상을 사용합니다. 끝의 단축키는 `sf-input-shortcut`입니다. 프레임 끝의 도움말 아이콘 `sf-icon sf-icon-hint`는 `sf-input-hint`로 감쌉니다. 고정 안내는 아래의 `sf-input-hint-text-wrap`에 넣습니다.

`sf-input--radius-rounded`는 아이콘 여백을 유지하고 양 끝을 둥글게 만듭니다. `sf-input--radius-square`는 모서리를 직각으로 표시합니다.

:::example {id="components/inputs/composition" label="구성"}
:::

### 글자 수

입력란 아래 `sf-input-message` 행에 설명 `sf-input-hint-text-wrap`와 고정 폭 숫자 카운터 `sf-input-count`를 넣고 카운터를 줄 끝에 둡니다. 보이는 카운터는 `aria-hidden="true"`로 숨기고 래퍼 바로 뒤에 `aria-live="polite"`를 가진 시각적으로 숨겨진 `sf-input-count-said`로 글자 수를 알립니다. 스마트 입력란은 자동으로 갱신하며 직접 작성한 마크업은 자체 스크립트로 갱신하세요. 한도를 넘으면 래퍼에 `sf-input--over`와 `error`를 함께 지정해 카운터와 테두리에 오류 색상을 표시합니다. 스마트 입력란은 두 클래스를 자동 적용합니다.

:::example {id="components/inputs/counter" label="글자 수"}
:::

### 마스크

`label.sf-input` 또는 내부 입력 요소에 `data-mask="true"`를 지정해 마스크를 켭니다. `data-mask-pattern`에 패턴을, `data-mask-options`에 전체 설정을 JSON으로 지정합니다(`{"mask": "+{7}(000)000-00-00"}`). 입력 요소 설정이 래퍼 설정보다 우선하며 `data-mask-options`가 `data-mask-pattern`보다 우선합니다.

패턴은 다음과 같이 해석합니다.

- `0`는 숫자, `a`는 글자, `*`는 임의 문자입니다.
- `{…}`는 값에 포함되는 고정 부분입니다. `+{7}`가 `+7`로 표시되고 마스크를 제거한 값도 `7`로 시작합니다.
- `\`는 다음 문자를 이스케이프합니다. 그 밖의 문자는 화면에만 표시하는 고정 문자로 값에는 포함되지 않습니다.
- `[`와 `]`는 허용되지만 무시됩니다. 지연 마스크에서는 모든 위치가 선택 사항입니다.

`data-mask-lazy="false"`는 전체 패턴을 즉시 표시하고 `data-mask-placeholder-char`는 빈 위치의 문자(`_`)를 정합니다. 숫자 마스크는 `{"mask": "Number"}`이고 설정은 `scale`(소수 자릿수, 기본 2), `radix`(기본 `,`), `thousandsSeparator`, `signed`, `min`, `max`, `padFractionalZeros`, `normalizeZeros`입니다. 입력 중에는 자릿수가 구분되고 포커스를 잃을 때 범위를 적용하고 필요한 0을 채웁니다.

마스크와 함께 적절한 `type`, 브라우저 검증, 서버 검증을 사용하세요.

:::example {id="components/inputs/mask" label="마스크가 있는 전화번호"}
:::

### 레이블에 설명을 연결한 입력란

레이블 옆 [물음표 아이콘](/ko/smart/feedback/help-mark/)를 누르면 설명이 열립니다. `<label>` 안에 넣으면 아이콘이 레이블의 컨트롤이 되어 레이블을 눌러도 입력란 대신 설명이 열립니다. 따라서 래퍼 `<div class="sf-input">`에 `sf-input-text` 클래스의 레이블 `<label for>`를 넣고 아이콘은 `sf-input-label` 안에서 레이블 옆에 배치하세요.

스크립트는 `label.sf-input`만 자동으로 찾습니다. `div` 래퍼는 `sf-loader-ready` 이후 `SF.Input.setState(래퍼, {})`를 호출해 연결하세요. 입력란에 `aria-labelledby`와 안내용 `aria-describedby`를 지정하고 같은 연결을 오류 표시에도 사용합니다. 래퍼 자체를 전달하세요. `div` 내부 요소를 전달해도 상위 래퍼를 찾아가지 않습니다. 이 형식에는 마스크가 적용되지 않습니다.

:::example {id="components/inputs/help-mark" label="레이블 옆에 물음표가 있는 입력란"}
:::

### 작업 버튼이 있는 입력란

‘복사’, ‘새로 고침’, ‘삭제’ 버튼은 입력란 뒤의 같은 줄에서 입력란 크기를 따릅니다. `sf-input--size-1` 입력란에는 크기 1 버튼을 사용합니다. `flex flex-wrap items-cross-end gap-1` 행은 줄바꿈을 허용하고 `grow basis-60` 입력란은 줄 너비의 일부에서 시작해 늘어납니다. 버튼을 `flex gap-1`로 묶으면 공간이 부족할 때 함께 아래로 내려갑니다. `items-cross-end`로 레이블 대신 입력란 아래쪽에 맞춥니다.

:::example {id="components/inputs/with-actions" label="API-버튼이 있는 키"}
:::

## 상태

상태는 기본 입력 속성으로 지정하고 오류만 래퍼 클래스로 표시합니다. 마우스 오버와 누름 상태는 자동입니다.

### 사용 불가

기본 `disabled` 속성은 프레임, 텍스트, 레이블을 흐리게 합니다. 포커스를 받지 않고 폼 제출에서 제외됩니다.

:::example {id="components/inputs/state-disabled" label="두 모양의 비활성 입력란"}
:::

### 읽기 전용

기본 `readonly` 속성은 포커스, 값 선택·복사를 허용하며 폼과 함께 값을 제출합니다. 두 모양 모두 배경 없이 더 연한 테두리(`--sf-outline-variant`)로 표시합니다. 마우스를 올리거나 눌러도 모양이 바뀌지 않습니다.

:::example {id="components/inputs/state-readonly" label="읽기 전용"}
:::

### 오류

래퍼와 입력 요소에 `error` 클래스를 적용하면 테두리와 안내에 오류 색상이 나타납니다. `data-field-message="error"`가 있는 안내에 오류를 적으면 스크립트가 입력 요소에 `aria-invalid="true"`를 지정하고 `aria-errormessage`로 메시지를 연결합니다.

:::example {id="components/inputs/state-error" label="두 모양의 오류 입력란"}
:::

### 포커스

클릭하거나 Tab으로 이동하면 동일하게 안쪽 2px 테두리가 포커스 색상으로 바뀝니다. 바깥 링이 없어 스크롤 컨테이너에서 잘리지 않고 주변 요소도 밀리지 않습니다. 채우기형은 테두리형과 같은 표면 배경을 사용합니다. 예제에서 클릭하거나 Tab을 눌러 보세요.

:::example {id="components/inputs/state-focus" label="포커스된 입력란"}
:::

## 접근성

- 스크립트가 연결할 수 있도록 보이는 레이블을 제공하세요. 조밀한 패널에서 레이블을 표시하지 않는다면 입력 요소에 `aria-label`를 지정합니다.
- 프레임의 아이콘은 장식용이므로 `aria-hidden="true"`를 지정합니다. 의미는 레이블과 안내로 전달하세요.
- 색상 외에 텍스트로 오류를 설명하고 값을 고치는 방법을 알려 주세요.
- 누를 때 입력란으로 포커스를 옮기지 않아야 하는 버튼은 `<label>` 안에 넣지 마세요.
- 강제 색상 모드에서 포커스 링은 시스템 색상을 사용합니다. 앞 아이콘과 끝 텍스트는 마크업 순서를 따르므로 오른쪽에서 왼쪽으로 쓰는 언어에서는 위치가 바뀝니다.

## JavaScript

`SF.Input.setState(target, state)`로 입력 상태를 바꿉니다. `target`로 `label.sf-input` 래퍼나 내부 요소를 전달할 수 있지만 `div` 래퍼는 자체를 전달해야 합니다. 상태 필드는 `value`, `disabled`, `error`(또는 `invalid`), `errorMessage`입니다. `value`는 사용자가 수정할 수 없는 `readonly` 입력도 코드로 바꿉니다. 스크립트는 안내가 없으면 생성해 오류를 표시합니다. 빈 문자열은 안내를 비우므로 기존 안내의 복원은 앱에서 처리하세요. `value` 변경 후 입력 요소에서 버블링하는 `input` 이벤트가 발생합니다.

예제는 주소를 확인해 입력란 아래에 오류를 표시합니다. 두 번째 버튼으로 코드에서 값을 바꿀 수 있습니다.

:::example {id="components/inputs/set-state" label="코드에서 입력 상태 변경" preview=sandbox log="input" log_open=false}
:::

래퍼에 입력 요소가 없으면 함수가 `false`를 반환합니다.

컴포넌트는 `Inputs` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있으며 `SF.Loader.ready('Inputs', callback)`는 등록된 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', (Inputs) => {
  const field = new Inputs({
    param: {label: '업무용 이메일', name: 'email', inputType: 'email', autocomplete: 'email', required: false, placeholder: '', leftIcon: 'mail'},
  });
  document.querySelector('#form').append(field.render());
}));
```

매개변수는 `label`, `name`, `value`, `placeholder`, `hint`, `size`(`1/2`, `1`, `2`), `type`(`bordered` 또는 `filled`), `inputType`, `required`, `disabled`, `readonly`, `error`(또는 `invalid`)와 `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `pattern`, `leftIcon`, `rightText`, `hintIcon`, `mask` 및 `maskPattern` 또는 `maskOptions`입니다. 기본값은 필수 입력, 레이블 `Label`, 자리표시자 `placeholder`이므로 `label`, `required`, `placeholder`를 직접 지정하세요.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-input` |
| 구성 요소 | `sf-input-count`, `sf-input-count-said`, `sf-input-field`, `sf-input-hint`, `sf-input-hint-text-wrap`, `sf-input-label`, `sf-input-left`, `sf-input-message`, `sf-input-required`, `sf-input-right`, `sf-input-shortcut`, `sf-input-start`, `sf-input-text` |
| 수정자 | `sf-input--bordered`, `sf-input--filled`, `sf-input--over`, `sf-input--plain`, `sf-input--radius-rounded`, `sf-input--radius-square` |
| 크기 | `sf-input--size-1`, `sf-input--size-1/2`, `sf-input--size-1/3`, `sf-input--size-2`, `sf-input--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-input`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-input-background-color` | 기본 입력란 배경입니다. 포커스, 오류, 비활성 상태는 별도 색상을 사용합니다. | `var(--sf-transparent)`. 스타일에 따라 다릅니다. |
| `--sf-input-border-color` | 기본 입력란 테두리입니다. | `var(--sf-outline)`. 스타일에 따라 다릅니다. |
| `--sf-input-color` | 입력한 텍스트의 색상입니다. | `inherit` |
| `--sf-input-radius` | 입력란의 모서리 반경입니다. | `var(--sf-radius--ui)` |
| `--sf-input-padding-inline` | 콘텐츠 앞뒤의 인라인 방향 안쪽 여백입니다. | `calc(var(--sf-space-1) - var(--sf-px))`. 크기에 따라 다릅니다. |
| `--sf-input-padding-block` | 콘텐츠 위아래의 입력란 안쪽 여백입니다. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`. 크기에 따라 다릅니다. |
| `--sf-input-invalid-border-color` | 테두리형 입력란의 오류 테두리입니다. | `var(--sf-error)` |

```css
.sf-input {
  --sf-input-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-input`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-input--inset` | `var(--sf-space-1)` | `--sf-input--value-inset`, `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end`, `--sf-field-action--inset` |
| `--sf-input--line-radius` | `min(var(--sf-input--radius), var(--sf-ui-1--control-height) / 2)` | `--sf-input--value-inset` |
| `--sf-input--place-variant` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--filled`의 값은 `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))`입니다. | `--sf-input-placeholder--color` |
| `--sf-input--radius` | `var(--sf-input-radius, var(--sf-radius--ui))` | `--sf-input-field--border-end-end-radius`, `--sf-input-field--border-end-start-radius`, `--sf-input-field--border-start-end-radius`, `--sf-input-field--border-start-start-radius`, `--sf-input--line-radius` |
| `--sf-input--value-inset` | `calc(var(--sf-input--inset) + max(calc(var(--sf-px) * 0), var(--sf-input--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end` |
| `--sf-input-field--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.error.sf-input--bordered .sf-input-field`의 값은 `var(--sf-transparent-for-focus)`입니다. | `background-color` |
| `--sf-input-field--border` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-field`의 값은 `var(--sf-px) solid`입니다. | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.error.sf-input--bordered .sf-input-field`의 값은 `var(--sf-input-invalid-border-color, var(--sf-error))`입니다. | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-field`의 값은 `var(--sf-input--radius)`입니다. | `border-end-end-radius` |
| `--sf-input-field--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-field`의 값은 `var(--sf-input--radius)`입니다. | `border-end-start-radius` |
| `--sf-input-field--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-field`의 값은 `var(--sf-input--radius)`입니다. | `border-start-end-radius` |
| `--sf-input-field--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-field`의 값은 `var(--sf-input--radius)`입니다. | `border-start-start-radius` |
| `--sf-input-field--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input:has(input:not(:disabled):not(.disabled):focus) .sf-input-field`의 값은 `none`입니다. | `box-shadow` |
| `--sf-input-field--line-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input:not(.error).sf-input--filled:not(:has(input:disabled)) .sf-input-field`의 값은 `var(--sf-input-border-color, var(--sf-outline))`입니다. | `border-bottom-color`, `border-block-end-color` |
| `--sf-input-field--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-field`의 값은 `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))`입니다. | `padding-bottom` |
| `--sf-input-field--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-field`의 값은 `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))`입니다. | `padding-inline-end` |
| `--sf-input-field--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-field`의 값은 `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))`입니다. | `padding-inline-start` |
| `--sf-input-field--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-field`의 값은 `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))`입니다. | `padding-top` |
| `--sf-input-hint--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-hint`의 값은 `transparent`입니다. | `background-color` |
| `--sf-input-hint-text-wrap--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-hint-text-wrap`의 값은 `transparent`입니다. | `background-color` |
| `--sf-input-hint-text-wrap--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--bordered .sf-input-hint-text-wrap`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-input-hint-text-wrap--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-input-hint-text-wrap--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-input-hint-text-wrap--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-input-hint-text-wrap--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`의 값은 `var(--sf-text-height-1/3)`입니다. | `line-height` |
| `--sf-input-input--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-field input`의 값은 `transparent`입니다. | `background-color` |
| `--sf-input-input--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--bordered input`의 값은 `var(--sf-on-surface)`입니다. | `color`, `caret-color` |
| `--sf-input-input--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 input`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-input-input--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 input`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-input-input--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 input`의 값은 `var(--sf-text-height-1/3)`입니다. | `line-height` |
| `--sf-input-input--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-field input`의 값은 `var(--sf-ui-1/3--text-space-x)`입니다. | `padding-inline-end` |
| `--sf-input-input--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-field input`의 값은 `var(--sf-ui-1/3--text-space-x)`입니다. | `padding-inline-start` |
| `--sf-input-label--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-label`의 값은 `transparent`입니다. | `background-color` |
| `--sf-input-label--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-label`의 값은 `var(--sf-space-1/4)`입니다. | `margin-inline-start`, `gap` |
| `--sf-input-label--line` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-label`의 값은 `var(--sf-text-height-1/3)`입니다. | `height`, `block-size` |
| `--sf-input-left--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-left`의 값은 `transparent`입니다. | `background-color` |
| `--sf-input-placeholder--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-field input::-webkit-input-placeholder`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-input-placeholder--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-field input::-webkit-input-placeholder`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-input-placeholder--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-input-placeholder--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`의 값은 `var(--sf-text-height-1/3)`입니다. | `line-height` |
| `--sf-input-required--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-required`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-input-required--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-required`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-input-required--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-required`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-input-required--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-required`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-input-required--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-required`의 값은 `var(--sf-text-height-1/3)`입니다. | `line-height` |
| `--sf-input-right--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-right`의 값은 `transparent`입니다. | `background-color` |
| `--sf-input-right--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-right`의 값은 `var(--sf-ui-1/3--text-space-x)`입니다. | `padding-inline-end` |
| `--sf-input-right--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-right`의 값은 `var(--sf-ui-1/3--text-space-x)`입니다. | `padding-inline-start` |
| `--sf-input-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-text`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-input-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-input-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-input-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input .sf-input-text`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-input-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`의 값은 `var(--sf-text-height-1/3)`입니다. | `line-height` |

## 관련 문서

- [여러 줄 입력 필드](/ko/components/forms/textarea/)
- [수량](/ko/components/forms/quantity/)
- [스마트 텍스트 입력란 컴포넌트](/ko/smart/forms/inputs/)
