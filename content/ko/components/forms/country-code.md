---
title: "국가 번호"
description: "선택한 국가의 전화번호를 국기, 국제전화 코드, 입력 마스크와 함께 표시합니다."
profile: reference
---

# 국가 번호

:badge[sf-country-code]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

국가 코드 입력란은 국제전화 코드와 전화번호를 받습니다. 국기로 국가를 확인하고 목록에서 변경할 수 있습니다. 마스크는 선택한 국가의 규칙에 맞게 번호를 표시합니다. 한 국가의 번호만 받는다면 마스크를 지정한 [텍스트 입력란](/ko/components/forms/inputs/)으로 충분합니다.

## 예제

:::example {id="components/country-code/overview" label="국가 선택이 있는 전화번호 입력란"}
:::

## 마크업

위 예제처럼 `label.sf-country-code` 안에 레이블 `sf-country-code-label`, 국가 선택 버튼 `sf-country-code-left`와 `<input type="tel">`를 담은 프레임 `sf-country-code-field`, 안내 `sf-country-code-hint`를 넣습니다.

- 크기 클래스와 `flex flex-col` 유틸리티를 가진 `<label class="sf-country-code">`를 래퍼로 사용하고 `data-*` 속성으로 설정합니다. 스크립트는 `.sf-country-code`로 입력란을 찾습니다.
- 빈 `sf-country-code-flag-icon`와 화살표 `<i class="sf-icon sf-country-code-caret">arrow_drop_down</i>`를 담은 `sf-country-code-left`가 국가 선택 버튼입니다. 스크립트가 국기를 그리고 버튼에 `button` 역할과 접근 가능한 이름을 지정합니다.
- 기본 `<input type="tel">`가 국제전화 코드가 포함된 번호와 `name`, `required`를 보유하며 `FormData`, 유효성 검사, 폼 초기화에 참여합니다. 스크립트는 입력 중에도 값 시작 부분의 국가 코드를 유지합니다.
- 스크립트가 243개 국가 데이터로 `sf-country-code-list` 목록을 구성합니다. 국가 이름은 `data-locale` 또는 페이지의 언어로 표시합니다.
- `data-iso2`로 초기 국가(ISO 3166-1 코드, 예: `RU`)를, `data-max-items`로 목록에 표시할 국가 수를 지정합니다.

## 변형

### 국가 선택

`sf-country-code--fixed-dial-code` • [참조](#클래스)

`data-multi-country="true"`(기본값)는 국기를 누르면 목록을 엽니다. `data-multi-country="false"`는 `data-iso2` 또는 `data-dial-code`의 국가로 고정합니다. 스크립트가 화살표를 제거하고 래퍼에 `sf-country-code--fixed-dial-code` 클래스를 추가하며 국기는 버튼 역할을 잃습니다. 특정 국가 번호만 허용할 때 사용하세요.

:::example {id="components/country-code/modes" label="국가 선택"}
:::

입력한 코드로 국가를 찾지 못하면 스크립트가 래퍼에 `sf-country-code--unknown`를 추가합니다. 국기 위치에는 빈 테두리가 남고 버튼의 접근 가능한 이름은 알 수 없는 코드임을 안내합니다.

### 크기

`sf-country-code--size-1/3`, `sf-country-code--size-1/2`, `sf-country-code--size-1`, `sf-country-code--size-2`, `sf-country-code--size-3` • [참조](#클래스)

텍스트 입력란처럼 `sf-country-code--size-1/3`부터 `sf-country-code--size-3`까지 다섯 단계가 있습니다. 같은 단계의 버튼과 높이가 같고 레이블, 프레임, 국기, 목록의 크기가 함께 바뀝니다.

:::example {id="components/country-code/sizes" label="국가 코드 입력란 크기"}
:::

### 마스크

마스크가 없으면 입력한 형식을 그대로 둡니다. `data-use-mask="true"`는 선택한 국가의 마스크를 적용합니다. 국가를 바꾸면 마스크가 바뀌지만 이미 입력한 번호는 유지됩니다. `data-mask-style="brackets"`는 통신사·지역 번호를 괄호로 감쌉니다. 모든 국가에 공통 마스크를 적용하려면 `data-use-country-masks="false"`와 함께 `data-mask-pattern`에 지정하세요.

:::example {id="components/country-code/masks" label="마스크가 없는 입력란과 국가 마스크가 있는 입력란"}
:::

### 사용자 지정 국가 목록

선택을 제한하려면 래퍼에 `sf-country-code-list` → `sf-country-code-items` → `sf-country-code-item` 순으로 목록을 구성하고 각 항목에 `data-iso2`, `data-code`, 선택 사항인 `data-mask-pattern` 마스크를 지정하세요. 항목의 텍스트가 접근 가능한 이름이 됩니다. 마스크에서 `0`는 숫자 한 자리를 뜻합니다. 국가 코드도 기본 목록처럼 0으로 적습니다. 마스크가 순서대로 실제 숫자를 채웁니다. 목록은 선택지만 제한하므로 허용 국가와 번호는 서버에서 확인하세요.

:::example {id="components/country-code/countries" label="두 국가만 있는 목록"}
:::

## 상태

포커스와 비활성 상태는 기본 입력 요소가 처리하고 오류는 래퍼의 `error`로 표시합니다. 스크립트가 열린 목록에 `open`를 적용합니다. 마우스 오버는 자동으로 표시됩니다.

### 열린 목록

국기를 클릭하거나 국가 버튼에서 Enter, 스페이스바, 방향키를 누르면 목록이 열리고 래퍼에 `open`가 적용됩니다. 국가 선택, Escape, 입력란 밖 클릭 또는 포커스 이탈 시 닫힙니다. 예제 스크립트는 사용자의 동작처럼 국가 버튼을 눌러 목록을 엽니다.

:::example {id="components/country-code/state-open" label="열린 국가 목록"}
:::

### 사용 불가

입력 요소에 기본 `disabled`를 지정하면 프레임, 국기, 텍스트가 흐려집니다. 스크립트가 래퍼에 `disabled` 클래스를 추가하고 국가 버튼을 비활성화합니다.

:::example {id="components/country-code/state-disabled" label="비활성 필드"}
:::

### 오류

래퍼의 `error` 클래스는 입력란 테두리와 아래의 `sf-country-code-hint` 행에 오류 색상을 적용합니다. 안내 행을 오류 메시지로 사용하고 `aria-describedby`로 입력란에 연결한 뒤 입력 요소에 `aria-invalid="true"`를 지정하세요.

:::example {id="components/country-code/state-error" label="잘못된 전화번호"}
:::

### 포커스

클릭하거나 Tab으로 이동하면 텍스트 입력란처럼 테두리가 안쪽 2px 포커스 색상으로 바뀝니다. 국가 버튼과 목록 행은 키보드로 이동할 때 각각 포커스 테두리를 표시합니다. 예제에서 클릭하거나 Tab을 눌러 확인하세요.

:::example {id="components/country-code/state-focus" label="포커스된 입력란"}
:::

## 접근성

- 국가 버튼은 `aria-haspopup="listbox"`와 `aria-expanded`를 가진 `role="button"`이며 이름은 ‘국가: 선택한 국가’입니다. 목록은 `role="listbox"`, 항목은 `aria-selected`를 가진 `role="option"`입니다.
- 방향키, Home, End로 목록을 탐색하고 글자를 입력해 국가 이름을 찾습니다. Enter나 스페이스바로 선택하고 Escape로 목록을 닫으면 국가 버튼으로 포커스가 돌아옵니다.
- 보이는 레이블에 입력란 이름을 적으세요. 스크립트가 레이블과 안내를 입력 요소에 연결합니다.
- 필수 입력란에서 국가 코드만 입력한 상태는 미완성입니다. 코드 뒤에 숫자를 입력할 때까지 스크립트가 유효성 검사 메시지를 설정합니다.
- 별표와 화살표는 보조 기술에서 숨깁니다.

## JavaScript

국가를 선택하면 입력값이 바뀌고 입력 요소에서 `input` 및 `change` 이벤트가 버블링합니다. 폼을 초기화하면 원래 번호와 국가로 돌아가고 추가 이벤트 없이 목록을 닫습니다.

:::example {id="components/country-code/form" label="폼 안에서 사용" preview=sandbox log="input change" log_console=true log_open=false}
:::

`SF.CountryCode.setState(target, state)`로 입력란을 갱신합니다. `target`에는 래퍼 또는 내부 요소를 전달합니다. 상태 필드는 `value`, `disabled`, `open`, `iso2` 또는 `dialCode`(국가 선택)입니다. `value`나 국가를 변경하면 `input`와 `change`가 발생합니다.

:::example {id="components/country-code/set-state" label="코드로 국가 설정" preview=sandbox log="change" log_open=true}
:::

컴포넌트는 `CountryCode` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있으며 `SF.Loader.ready('CountryCode', callback)`는 등록된 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', (CountryCode) => {
  const field = new CountryCode({
    param: {label: '전화', name: 'phone', iso2: 'RU', useMask: true, placeholder: ''},
  });
  document.querySelector('#contacts').append(field.render());
}));
```

매개변수는 `label`, `name`, `value`, `placeholder`, `hint`, `size`(`1/2`, `1`, `2`), `required`, `disabled`, `open`, `locale`, `iso2`, `dialCode`, `multiCountry`, `useMask`, `useCountryMasks`, `maskPattern`, `maskStyle`(`native` 또는 `brackets`), `showCode`, `maxItems`, `countries`(사용자 지정 목록: `iso2`, `dialCode`, `maskPattern`, `label`), `flagBase`입니다. 클래스 기본값은 `Label` 레이블과 러시아 전화번호 자리표시자이므로 페이지에 맞게 직접 지정하세요.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-country-code` |
| 구성 요소 | `sf-country-code-caret`, `sf-country-code-empty`, `sf-country-code-field`, `sf-country-code-flag`, `sf-country-code-flag-icon`, `sf-country-code-group`, `sf-country-code-hint`, `sf-country-code-item`, `sf-country-code-items`, `sf-country-code-label`, `sf-country-code-left`, `sf-country-code-list`, `sf-country-code-required`, `sf-country-code-search`, `sf-country-code-text` |
| 수정자 | `sf-country-code--fixed-dial-code`, `sf-country-code--unknown` |
| 크기 | `sf-country-code--size-1`, `sf-country-code--size-1/2`, `sf-country-code--size-1/3`, `sf-country-code--size-2`, `sf-country-code--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-country-code`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-country-code-background-color` | 기본 입력란 배경입니다. | `var(--sf-transparent)` |
| `--sf-country-code-border-color` | 기본 입력란 테두리입니다. 마우스 오버, 포커스, 오류, 비활성 상태는 각각 별도 색상을 사용합니다. | `var(--sf-outline)` |
| `--sf-country-code-radius` | 입력란의 모서리 반경입니다. | `var(--sf-ui-radius-default)` |
| `--sf-country-code-color` | 기본 전화번호 텍스트 색상입니다. 비활성 상태에는 별도 색상을 사용합니다. | `var(--sf-on-surface)` |
| `--sf-country-code-list-background-color` | 열린 국가 목록의 배경입니다. | `var(--sf-surface-popup)` |

```css
.sf-country-code {
  --sf-country-code-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-country-code`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-country-code--flag-height` | `var(--sf-space-1)` | `--sf-country-code-flag-icon--height`, `--sf-country-code-flag-icon--width`, `--sf-icon--width`, `--sf-country-code-flag--height`, `--sf-country-code-flag--width` |
| `--sf-country-code--inset` | `var(--sf-space-1)` | `--sf-country-code-field--padding-inline-end`, `--sf-country-code-field--padding-inline-start`, `--sf-country-code--flag-height`, `padding-inline`, `--sf-country-code-item--padding-inline-start`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-field--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-field`의 값은 `var(--sf-country-code-background-color, var(--sf-transparent))`입니다. | `background-color` |
| `--sf-country-code-field--border` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-field`의 값은 `var(--sf-px) solid`입니다. | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-country-code-field--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-field`의 값은 `var(--sf-country-code-border-color, var(--sf-outline))`입니다. | `border-color` |
| `--sf-country-code-field--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-field`의 값은 `var(--sf-country-code-radius, var(--sf-ui-radius-default))`입니다. | `border-end-end-radius` |
| `--sf-country-code-field--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-field`의 값은 `var(--sf-country-code-radius, var(--sf-ui-radius-default))`입니다. | `border-end-start-radius` |
| `--sf-country-code-field--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-field`의 값은 `var(--sf-country-code-radius, var(--sf-ui-radius-default))`입니다. | `border-start-end-radius` |
| `--sf-country-code-field--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-field`의 값은 `var(--sf-country-code-radius, var(--sf-ui-radius-default))`입니다. | `border-start-start-radius` |
| `--sf-country-code-field--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`의 값은 `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`입니다. | `padding-bottom` |
| `--sf-country-code-field--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`의 값은 `calc(var(--sf-country-code--inset) - var(--sf-px))`입니다. | `padding-inline-end` |
| `--sf-country-code-field--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`의 값은 `calc(var(--sf-country-code--inset) - var(--sf-px))`입니다. | `padding-inline-start` |
| `--sf-country-code-field--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`의 값은 `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`입니다. | `padding-top` |
| `--sf-country-code-flag--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-flag`의 값은 `transparent`입니다. | `background-color` |
| `--sf-country-code-flag--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code--size-1 .sf-country-code-flag`의 값은 `var(--sf-text-size-3)`입니다. | `font-size` |
| `--sf-country-code-flag--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code--size-1 .sf-country-code-flag`의 값은 `var(--sf-text-height-1/3)`입니다. | `height` |
| `--sf-country-code-flag--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code--size-1 .sf-country-code-flag`의 값은 `var(--sf-text-size-3)`입니다. | `width` |
| `--sf-country-code-flag-icon--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-flag-icon`의 값은 `transparent`입니다. | `background-color` |
| `--sf-country-code-flag-icon--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`의 값은 `var(--sf-text-size-6)`입니다. | `font-size` |
| `--sf-country-code-flag-icon--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`의 값은 `var(--sf-country-code--flag-height)`입니다. | `height` |
| `--sf-country-code-flag-icon--opacity` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code:has(input:disabled) .sf-country-code-flag-icon`의 값은 `var(--sf-opacity-60)`입니다. | `opacity` |
| `--sf-country-code-flag-icon--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`의 값은 `calc(var(--sf-country-code--flag-height) * 1.4)`입니다. | `width` |
| `--sf-country-code-hint--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-hint`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-country-code-hint--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-hint`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-country-code-hint--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-country-code-hint--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-hint`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-country-code-hint--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-country-code-input--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-field input`의 값은 `transparent`입니다. | `background-color` |
| `--sf-country-code-input--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code input`의 값은 `var(--sf-country-code-color, var(--sf-on-surface))`입니다. | `color`, `caret-color` |
| `--sf-country-code-input--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 input`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-country-code-input--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 input`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-country-code-input--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 input`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-country-code-input--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 input`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-country-code-input--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 input`의 값은 `calc(var(--sf-px) * 0)`입니다. | `padding-inline-end` |
| `--sf-country-code-input--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 input`의 값은 `var(--sf-space-1/4)`입니다. | `padding-inline-start` |
| `--sf-country-code-item--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-item`의 값은 `transparent`입니다. | `background-color`, `--sf-surface-place-fill` |
| `--sf-country-code-item--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-item`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-country-code-item--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-country-code-item--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-country-code-item--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-country-code-item--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-item`의 값은 `var(--sf-space-1/3)`입니다. | `gap` |
| `--sf-country-code-item--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`의 값은 `var(--sf-text-height-1)`입니다. | `line-height`, `--sf-icon--font-size`, `--sf-icon--height` |
| `--sf-country-code-item--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code--size-1 .sf-country-code-item`의 값은 `var(--sf-ui-1/2--space-y)`입니다. | `padding-bottom` |
| `--sf-country-code-item--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code--size-1 .sf-country-code-item`의 값은 `var(--sf-ui-1/2--space-y)`입니다. | `padding-inline-end` |
| `--sf-country-code-item--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code--size-1 .sf-country-code-item`의 값은 `var(--sf-ui-1/2--space-y)`입니다. | `padding-inline-start` |
| `--sf-country-code-item--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code--size-1 .sf-country-code-item`의 값은 `var(--sf-ui-1/2--space-y)`입니다. | `padding-top` |
| `--sf-country-code-label--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-label`의 값은 `transparent`입니다. | `background-color` |
| `--sf-country-code-label--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-label`의 값은 `var(--sf-space-1/4)`입니다. | `gap` |
| `--sf-country-code-left--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-left`의 값은 `transparent`입니다. | `background-color` |
| `--sf-country-code-list--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.open .sf-country-code-list`의 값은 `var(--sf-country-code-list-background-color, var(--sf-surface-popup))`입니다. | `background-color` |
| `--sf-country-code-list--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.open .sf-country-code-list`의 값은 `var(--sf-shadow-overlay)`입니다. | `box-shadow` |
| `--sf-country-code-list--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.open .sf-country-code-list`의 값은 `var(--sf-space-1/3)`입니다. | `padding-bottom` |
| `--sf-country-code-list--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.open .sf-country-code-list`의 값은 `var(--sf-space-1/3)`입니다. | `padding-inline-end`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-list--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.open .sf-country-code-list`의 값은 `var(--sf-space-1/3)`입니다. | `padding-inline-start`, `padding-inline`, `--sf-country-code-item--padding-inline-start` |
| `--sf-country-code-list--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.open .sf-country-code-list`의 값은 `var(--sf-space-1/3)`입니다. | `padding-top` |
| `--sf-country-code-placeholder--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-country-code-placeholder--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-country-code-placeholder--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-country-code-placeholder--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-country-code-required--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-required`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-country-code-required--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-required`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-country-code-required--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-country-code-required--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-required`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-country-code-required--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-country-code-row--block-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1/2`의 값은 `var(--sf-ui-1/2--control-height)`입니다. | `height`, `block-size`, `max-height`, `max-block-size` |
| `--sf-country-code-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-text`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-country-code-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-country-code-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-country-code-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code .sf-country-code-text`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-country-code-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |

## 관련 문서

- [텍스트 필드](/ko/components/forms/inputs/)
- [국기](/ko/components/content/flag/)
- [스마트 국가 코드 컴포넌트](/ko/smart/forms/country-code/)
