---
title: "수량"
description: "숫자를 직접 입력하거나 버튼으로 정해진 간격만큼 조정합니다."
profile: reference
---

# 수량

:badge[sf-quantity]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

수량 입력란은 키보드 입력과 감소·증가 버튼을 지원합니다. 상품 수량, 좌석 수, 참가자 수처럼 범위가 정해진 값에 사용하세요. 임의 텍스트에는 [텍스트 입력란](/ko/components/forms/inputs/)을 사용합니다. 버튼 없이 단위가 있는 숫자 입력란은 `sf-quantity--steppers-none` 클래스(`sf-quantity-row` 행, 숫자 뒤 `sf-quantity-unit` 단위)로 표시하고 [스마트 수량 입력란](/ko/smart/forms/quantity/)(`steppers="none"`)가 구성합니다. 장바구니 행 모드 `removable`에서는 최솟값일 때 감소 버튼 대신 삭제 아이콘을 표시하고 페이지에서 복구를 제공합니다.

## 예제

:::example {id="components/quantity/overview" label="좌석 수 입력란" preview=sandbox log="change" log_console=true log_open=false}
:::

## 마크업

위 예제처럼 `label.sf-quantity` 안에 레이블 `sf-quantity-label`와 `sf-quantity-wrap`를 넣고, 그 안에 감소 버튼, 기본 `<input>`, 증가 버튼을 차례로 둡니다.

- 래퍼는 크기 클래스와 `flex flex-col` 유틸리티를 지정한 `<label class="sf-quantity">`입니다. 스크립트는 `.sf-quantity`로 입력란을 찾습니다.
- `sf-quantity-label` 안에 레이블 `sf-quantity-text`를 넣고 필수 항목은 별표 `sf-quantity-required`로 표시합니다. 스크립트가 `aria-labelledby`로 레이블과 입력 요소를 연결합니다.
- `sf-quantity-count` 버튼 두 개 중 앞쪽은 감소, 뒤쪽은 증가입니다. 기본 배경이 없는 중립 아이콘 버튼 `sf-icon-button--icon sf-icon-button--ghost sf-icon-button--on-surface sf-icon-button--on-surface-variant`에 `type="button"`와 각각의 `aria-label`를 지정합니다. 배경은 마우스를 올릴 때 나타납니다. `sf-quantity`가 버튼 크기를 정하므로 마크업의 크기 클래스와 관계없이 입력란보다 한 단계 작습니다.
- `inputmode="numeric"` 또는 `"decimal"`를 가진 `<input type="text">`가 값과 `name`를 저장합니다. `min`, `max`, `step`은 범위와 단계를 정합니다. 페이지 언어에 맞게 숫자를 표시하기 위해 `text` 타입을 사용합니다.

## 변형

### 크기

`sf-quantity--size-1/3`, `sf-quantity--size-1/2`, `sf-quantity--size-1`, `sf-quantity--size-2`, `sf-quantity--size-3` • [참조](#클래스)

텍스트 입력란과 같은 다섯 단계로, 데스크톱에서 28, 32, 40, 48, 56px입니다. 같은 단계의 텍스트 입력란과 높이가 같으며 레이블, 입력란, 버튼의 크기가 함께 바뀝니다.

:::example {id="components/quantity/sizes" label="수량 입력란 크기"}
:::

### 너비

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [참조](#클래스)

입력할 값에 맞게 너비를 선택하세요. `short`는 너비 척도 20자(날짜, 숫자, 코드), `medium`는 28자(이름, 전화번호), `long`는 44자(경로, 이메일, 주소)입니다. 입력란 루트(`.sf-quantity`)에 클래스를 지정하면 해당 너비와 컨테이너 너비 중 작은 쪽을 넘지 않습니다. 16px 텍스트에서 각각 160, 224, 352px이며 조밀한 모드와 모바일에서는 140, 196, 308px입니다. 클래스가 없으면 컨테이너 전체 너비를 사용합니다. 스마트 컴포넌트 `sf-input-quantity`도 `width="short | medium | long"` 설정으로 같은 클래스를 출력하므로 처음부터 너비가 같습니다.

:::example {id="components/quantity/width" label="수량 입력란 너비"}
:::

### 보기

`sf-quantity--filled` • [참조](#클래스)

기본 입력란에는 얇은 테두리가 있습니다. `sf-quantity--filled`는 `sf-input--filled`처럼 테두리 대신 은은한 표면색과 밑줄을 사용해 조밀한 폼이나 패널에 적합합니다. 마우스를 올리면 한 단계 진해지고 입력 중에는 일반 테두리가 나타납니다. 오류와 비활성 상태는 별도 채우기를 사용합니다. 한 폼에서는 한 모양으로 통일하세요.

:::example {id="components/quantity/variants" label="테두리형 및 채우기형 입력란"}
:::

### 범위와 단계

입력 요소의 `min`, `max`, `step`로 범위와 버튼의 단계 간격을 지정합니다. 경곗값에 도달하면 해당 방향 버튼이 비활성화됩니다. 직접 입력한 값은 포커스를 잃을 때 범위 안으로 조정하지만 단계의 배수로 반올림하지 않습니다. 비어 있으면 빈 값으로 남습니다. 기본 소수 자릿수는 `step`에서 가져옵니다.

:::example {id="components/quantity/bounds" label="정수 및 소수 단계"}
:::

### 숫자 형식

숫자는 페이지 언어에 맞게 표시합니다. `data-locale`로 `Intl.NumberFormat` 형식의 다른 로캘을 지정하고 `data-precision`로 소수 자릿수를 정하거나 `data-grouping="false"`로 자릿수 구분을 끕니다.

:::example {id="components/quantity/formatting" label="러시아어와 영어 숫자 표기"}
:::

### 입력 모드

기본적으로 숫자에 사용할 수 없는 문자를 제거합니다. `data-input-mode="strict"`는 허용되지 않은 문자 입력과 붙여넣기를 차단합니다. `data-allow-negative="true"`는 음수를, `data-allow-decimal="true"`는 소수를 허용합니다. 후자를 생략하면 정밀도가 0보다 클 때 소수를 허용합니다. `data-mask="true"`는 프레임워크의 숫자 마스크를 연결해 `min`와 `max` 사이의 값과 지정한 소수 자릿수를 유지하며 자릿수 구분은 적용하지 않습니다.

:::example {id="components/quantity/input-modes" label="엄격한 입력과 숫자 마스크"}
:::

## 상태

상태는 기본 입력 속성이 관리하며 오류만 래퍼 클래스로 표시합니다. 스크립트는 입력 상태와 값에 맞춰 버튼의 활성 여부를 정합니다. 마우스 오버는 자동으로 표시됩니다.

### 경곗값

`min`에 도달하면 감소 버튼, `max`에 도달하면 증가 버튼이 비활성화됩니다.

:::example {id="components/quantity/state-boundary" label="경곗값"}
:::

### 읽기 전용

기본 `readonly` 속성을 지정하면 입력란에 포커스를 두거나 값을 복사할 수 있지만 두 버튼은 비활성화됩니다.

:::example {id="components/quantity/state-readonly" label="읽기 전용 입력란"}
:::

### 사용 불가

기본 `disabled` 속성은 입력란 전체를 흐리게 하고 두 버튼을 비활성화합니다. 값은 폼 제출에서 제외됩니다.

:::example {id="components/quantity/state-disabled" label="비활성 필드"}
:::

### 오류

래퍼의 `error` 클래스는 입력란 테두리에 오류 색상을 적용합니다. 감소·증가 버튼은 기존 색상을 유지합니다. 오류 문구는 입력란 아래 `data-field-message="error"`가 있는 `sf-quantity-hint-text-wrap` 행에 넣습니다. 문구가 오류 색상으로 표시되고 스크립트가 입력 요소에 `aria-invalid="true"`를 지정한 뒤 `aria-describedby` 및 `aria-errormessage`로 메시지를 연결합니다. 오류가 없을 때 같은 행에는 일반 설명을 표시합니다.

:::example {id="components/quantity/state-error" label="오류가 있는 입력란"}
:::

### 포커스

Tab으로 이동하거나 마우스로 클릭하면 입력란 테두리 또는 버튼에 같은 포커스 링이 나타납니다. 예제에서 직접 확인해 보세요.

:::example {id="components/quantity/state-focus" label="포커스된 입력란"}
:::

## 접근성

- 레이블에 입력란 이름을 적고 각 버튼에는 ‘좌석 수 줄이기’처럼 무엇이 바뀌는지 알려 주는 `aria-label`를 지정하세요.
- 버튼과 입력란 모두 탭 순서에 포함됩니다. 숫자를 직접 입력하거나 버튼에서 스페이스바 또는 Enter를 눌러 값을 변경합니다.
- 경계에 도달해 버튼이 비활성화되면 스크린 리더가 이를 안내합니다. 허용 범위는 레이블이나 안내에 적으세요.
- 색상과 함께 텍스트로 오류를 설명하세요. 서버에서 값을 검증하는 일은 애플리케이션이 담당합니다.
- 강제 색상 모드에서 포커스 링은 시스템 색상을 사용합니다.

## JavaScript

버튼을 누르면 값이 한 단계 바뀌고 입력 요소에서 버블링하는 `change` 이벤트가 발생합니다. 키보드 입력은 기본 `input` 및 `change` 이벤트를 발생시킵니다. 폼을 초기화하면 초기값으로 돌아갑니다. 핸들러에서 reset을 취소하면 값이 유지됩니다.

:::example {id="components/quantity/reset" label="폼 초기화"}
:::

예제에서는 `change` 이벤트가 발생하면 주문 합계를 다시 계산합니다.

:::example {id="components/quantity/total" label="수량별 합계" preview=sandbox log="change" log_open=false}
:::

컴포넌트는 `Quantity` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있으며 `SF.Loader.ready('Quantity', callback)`는 등록된 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Quantity', (Quantity) => {
  const field = new Quantity({
    param: {label: '좌석 수', name: 'places', value: 2, min: 1, max: 10, required: false,
      decrementLabel: '좌석 수 줄이기', incrementLabel: '좌석 수 늘리기'},
  });
  document.querySelector('#order').append(field.render());
}));
```

매개변수는 `label`, `name`, `value`, `placeholder`, `size`(`1/2`, `1`, `2`), `min`, `max`, `step`, `precision`, `grouping`, `locale`, `inputMode`(`soft` 또는 `strict`), `allowNegative`, `allowDecimal`, `mask`, `required`, `disabled`, `readonly`, `decrementLabel`, `incrementLabel`, `decrementIcon`, `incrementIcon`입니다. 매개변수를 생략하면 레이블이 없는 선택 입력란입니다. `label`를 지정하고 값이 필수일 때 `required`도 지정하세요. 버튼의 기본 이름은 페이지 언어의 ‘값 줄이기’와 ‘값 늘리기’이며 `decrementLabel` 및 `incrementLabel`로 무엇을 바꾸는지 명확히 할 수 있습니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-quantity` |
| 구성 요소 | `sf-quantity-count`, `sf-quantity-hint-text-wrap`, `sf-quantity-inherited`, `sf-quantity-label`, `sf-quantity-required`, `sf-quantity-row`, `sf-quantity-text`, `sf-quantity-unit`, `sf-quantity-wrap` |
| 수정자 | `sf-quantity--filled`, `sf-quantity--steppers-none` |
| 크기 | `sf-quantity--size-1`, `sf-quantity--size-1/2`, `sf-quantity--size-1/3`, `sf-quantity--size-2`, `sf-quantity--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-quantity`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-quantity-background-color` | 기본 입력란 배경입니다. 오류 상태는 별도 색상을 사용합니다. | `var(--sf-transparent)` |
| `--sf-quantity-border-color` | 기본 입력란 테두리입니다. 마우스 오버, 누름, 오류 및 비활성 상태에는 각각 별도 값이 있습니다. | `var(--sf-outline)` |
| `--sf-quantity-border-width` | 입력란 네 변의 테두리 두께입니다. | `var(--sf-px)` |
| `--sf-quantity-radius` | 입력란의 모서리 반경입니다. | `var(--sf-radius--ui)` |
| `--sf-quantity-color` | 숫자 색상입니다. 비활성 입력란은 별도 색상을 사용합니다. | `var(--sf-on-surface)` |
| `--sf-quantity-padding-inline` | 감소 버튼 앞과 증가 버튼 뒤의 안쪽 여백입니다. 기본값은 버튼 위아래 간격과 같아 모든 가장자리에서 같은 거리를 유지합니다. | `calc((var(--sf-ui-1--control-height) - var(--sf-ui-1\/2--control-height)) / 2 - var(--sf-px))`. 크기에 따라 다릅니다. |
| `--sf-quantity-padding-block` | 콘텐츠 위아래의 입력란 안쪽 여백입니다. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`. 크기에 따라 다릅니다. |
| `--sf-quantity-gap` | 버튼과 숫자 사이의 간격입니다. 클래스 기반 컴포넌트의 값이며 sf-input-quantity에서는 0이어서 버튼이 숫자 바로 옆에 놓입니다. | `var(--sf-space-2)` |
| `--sf-quantity-stepper-radius` | 감소·증가 버튼의 모서리 반경입니다. | `var(--sf-radius-1\/2)` |
| `--sf-quantity-invalid-border-color` | 오류 상태의 입력란 테두리입니다. | `var(--sf-error)` |

```css
.sf-quantity {
  --sf-quantity-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-quantity`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-quantity--inset` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`의 값은 `max(var(--sf-space-1/2), var(--sf-b2))`입니다. | `--sf-quantity--value-inset` |
| `--sf-quantity--line-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`의 값은 `min(var(--sf-quantity-radius, var(--sf-radius--ui)), var(--sf-ui-1/3--control-height) / 2)`입니다. | `--sf-quantity--value-inset` |
| `--sf-quantity--number-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1`의 값은 `calc(var(--sf-ui-1--control-height) - 2 * var(--sf-space-1/4))`입니다. | `--sf-quantity-wrap--padding-inline-end`, `--sf-quantity-wrap--padding-inline-start`, `--sf-icon-button--padding-bottom`, `--sf-icon-button--padding-inline-end`, `--sf-icon-button--padding-inline-start`, `--sf-icon-button--padding-top`, `height`, `block-size` |
| `--sf-quantity--place-variant` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--filled`의 값은 `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))`입니다. | `--sf-quantity-placeholder--color` |
| `--sf-quantity--value-inset` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--steppers-none:is(.sf-quantity--size-1/3, .sf-quantity--size-1/2, .sf-quantity--size-1, .sf-quantity--size-2, .sf-quantity--size-3) .sf-quantity-row > .sf-quantity-wrap`의 값은 `calc(var(--sf-quantity--inset) + max(calc(var(--sf-px) * 0), var(--sf-quantity--line-radius) - var(--sf-radius-1/2)) / 2)`입니다. | `--sf-quantity-wrap--padding-inline-start`, `--sf-quantity-wrap--padding-inline-end` |
| `--sf-quantity-hint-text-wrap--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-hint-text-wrap`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-quantity-hint-text-wrap--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-quantity-hint-text-wrap--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-quantity-input--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-wrap input`의 값은 `transparent`입니다. | `background-color` |
| `--sf-quantity-input--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity input`의 값은 `var(--sf-quantity-color, var(--sf-on-surface))`입니다. | `color` |
| `--sf-quantity-input--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-quantity-input--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-quantity-input--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-quantity-input--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-quantity-input--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 input`의 값은 `var(--sf-ui-1--text-space-x)`입니다. | `padding-inline-end`, `width`, `inline-size` |
| `--sf-quantity-input--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 input`의 값은 `var(--sf-ui-1--text-space-x)`입니다. | `padding-inline-start`, `width`, `inline-size` |
| `--sf-quantity-label--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-label`의 값은 `transparent`입니다. | `background-color` |
| `--sf-quantity-label--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-label`의 값은 `var(--sf-space-1/4)`입니다. | `gap` |
| `--sf-quantity-placeholder--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-quantity-placeholder--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-quantity-placeholder--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-quantity-placeholder--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-quantity-required--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-required`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-quantity-required--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-required`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-quantity-required--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-quantity-required--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-required`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-quantity-required--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-quantity-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-text`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-quantity-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-quantity-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-quantity-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-text`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-quantity-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-quantity-wrap--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-wrap`의 값은 `var(--sf-quantity-background-color, var(--sf-transparent))`입니다. | `background-color` |
| `--sf-quantity-wrap--block-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`의 값은 `var(--sf-ui-1--control-height)`입니다. | `height`, `block-size` |
| `--sf-quantity-wrap--border` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-wrap`의 값은 `var(--sf-quantity-border-width, var(--sf-px)) solid`입니다. | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-wrap`의 값은 `var(--sf-quantity-border-color, var(--sf-outline))`입니다. | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-wrap`의 값은 `var(--sf-quantity-radius, var(--sf-radius--ui))`입니다. | `border-end-end-radius` |
| `--sf-quantity-wrap--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-wrap`의 값은 `var(--sf-quantity-radius, var(--sf-radius--ui))`입니다. | `border-end-start-radius` |
| `--sf-quantity-wrap--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-wrap`의 값은 `var(--sf-quantity-radius, var(--sf-radius--ui))`입니다. | `border-start-end-radius` |
| `--sf-quantity-wrap--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-wrap`의 값은 `var(--sf-quantity-radius, var(--sf-radius--ui))`입니다. | `border-start-start-radius` |
| `--sf-quantity-wrap--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity:has(input:not(:disabled):not(.disabled):focus) .sf-quantity-wrap`의 값은 `none`입니다. | `box-shadow` |
| `--sf-quantity-wrap--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity .sf-quantity-wrap`의 값은 `var(--sf-quantity-gap, var(--sf-space-2))`입니다. | `gap` |
| `--sf-quantity-wrap--line-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--filled:not(.error):has(input:enabled:not(:-moz-read-only)) .sf-quantity-wrap`의 값은 `var(--sf-quantity-border-color, var(--sf-outline))`입니다. | `border-bottom-color`, `border-block-end-color` |
| `--sf-quantity-wrap--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`의 값은 `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))`입니다. | `padding-bottom` |
| `--sf-quantity-wrap--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`의 값은 `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))`입니다. | `padding-inline-end`, `inset-inline-end` |
| `--sf-quantity-wrap--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`의 값은 `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))`입니다. | `padding-inline-start`, `top`, `bottom`, `inset-block`, `inset-inline-start` |
| `--sf-quantity-wrap--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`의 값은 `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))`입니다. | `padding-top` |

## 관련 문서

- [텍스트 필드](/ko/components/forms/inputs/)
- [아이콘 버튼](/ko/components/actions/icon-buttons/)
