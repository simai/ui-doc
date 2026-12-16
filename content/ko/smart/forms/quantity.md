---
title: "수량"
description: "숫자를 입력하거나 ‘−’와 ‘+’ 버튼으로 지정한 범위 안에서 일정한 간격으로 조절합니다."
---

# 수량

:badge[sf-input-quantity]{value=1.13.2 variant=outline scheme=on-surface size=1/2}

수량 필드는 장바구니의 상품 수, 방문객 수, 페이지당 항목 수처럼 조금씩 조절하는 작은 숫자에 적합합니다. 직접 입력하거나 ‘−’와 ‘+’ 버튼으로 설정한 범위 안에서 조절할 수 있습니다.

JavaScript가 필요 없는 정적 마크업에서는 클래스 기반 [수량](/ko/components/forms/quantity/)을 사용하세요.

## 예제

장바구니 수량을 바꾸면 해당 상품 금액과 총액이 다시 계산됩니다. 펜의 최대 수량은 남은 재고이며, 최대에 도달하면 ‘+’가 비활성화됩니다. 최소값에서는 ‘−’가 휴지통(`removable`)으로 바뀝니다. 누르면 행이 장바구니에서 빠지고 메시지가 ‘되돌리기’를 제안합니다. 예제 아래 로그에서 이벤트를 확인하세요.

:::example {id="smart-components/quantity/overview" label="장바구니" preview=sandbox log_console=true log_open=false}
:::

레이블, 폼에서 쓸 이름, 최솟값과 최댓값을 지정합니다.

```html
<sf-input-quantity label="방문객 수" name="guests" value="2" min="1" max="8"></sf-input-quantity>
```

## 사용 시점

- **일정한 간격으로 조절하는 작은 정수.** 상품 수량, 방문객 수, 좌석 수, 페이지당 항목 수 등이 해당합니다.
- **허용 범위가 정해진 숫자.** 예를 들어 1부터 재고 수량까지 또는 5부터 100까지입니다.

## 다른 컴포넌트를 사용할 때

- **금액, 길이, 체중**은 값을 한 번에 입력하므로 증감 버튼이 불필요합니다. [텍스트 필드](/ko/smart/forms/inputs/#종류)에 `input-type="number"`를 지정하세요.
- **숫자 입력보다 눈금 위의 위치를 보는 것이 중요한 값**에는 [범위 슬라이더](/ko/smart/forms/range-slider/)를 사용하세요. 볼륨이나 가격 범위가 예입니다.
- **미리 정한 몇 가지 값 중 하나를 고를 때**는 [라디오 버튼](/ko/smart/forms/radio/)를 사용하세요.

## 자주 하는 작업

### 레이블 도움말

`help` • [참조 문서](#속성)

`help`는 레이블 뒤에 ‘?’ 버튼을 추가합니다. 필요한 사용자만 눌러 설명을 읽을 수 있으며 버튼은 레이블 높이에 영향을 주지 않습니다. 접근 가능한 이름은 ‘자세히: 포장당 수량’처럼 레이블에서 가져옵니다. `hint`는 필드 아래에 항상 표시되는 도움말입니다.

:::example {id="smart-components/quantity/help" label="레이블 옆 물음표"}
:::

### 범위와 단계

`min`, `max`, `step`, `page-step` • 기본값 `step="1"` • [참조 문서](#속성)

범위는 입력 가능한 값을 제한합니다. 범위를 벗어난 수를 어떻게 처리하는지는 아래 속성 표를 참조하세요. 증감 단위는 ‘−’, ‘+’, 방향키에 적용됩니다. `page-step`는 `PageUp` 및 `PageDown`의 증감 폭으로, 기본값은 증감 단위의 열 배입니다.

:::example {id="smart-components/quantity/bounds" label="증감 단위와 연도"}
:::

`grouping="false"`는 두 번째 필드의 연도나 코드처럼 천 단위 구분 없이 숫자를 표시합니다.

### 소수

`step`, `precision` • [참조 문서](#속성)

소수 자릿수는 증감 단위에서 가져옵니다. 예를 들어 `0.25`이면 두 자리입니다. `precision`로 직접 지정할 수도 있습니다. 소수 자릿수가 0이면 소수점을 입력할 수 없습니다.

:::example {id="smart-components/quantity/decimals" label="무게와 배율"}
:::

`value` 값에는 마침표를 씁니다(`2.5`). 필드의 숫자는 페이지 언어에 맞춰 표시합니다. 예를 들어 한국어는 소수점에 마침표, 천 단위 구분에 쉼표를 씁니다. 폼은 표시 형식에 관계없이 마침표를 소수점으로 사용하고 천 단위 구분을 생략한 값을 받습니다.

### 상속된 값

`inherited-value`, `inherited-text`, `reset-label` • [참조 문서](#속성)

고유 값이 없을 때는 상위 섹션 설정 등의 상속값을 사용합니다. 빈 필드에 흐린 색과 ‘상속됨’ 표시로 나타나며 폼 값으로 전송되지 않습니다. 숫자를 입력한 뒤 재설정 버튼을 누르면 상속값 표시로 돌아갑니다.

:::example {id="smart-components/quantity/inherited" label="페이지당 항목 수"}
:::

## 외형

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

같은 크기의 입력 필드와 버튼은 높이가 같으므로 한 줄에 맞춰 배치할 수 있습니다.

:::example {id="smart-components/quantity/sizes" label="크기"}
:::

필드 너비는 페이지가 정합니다. 여기서는 열 전체를 채우지 않고 숫자 길이에 맞춥니다.

## 상태

### 경곗값

`min`, `max` • [참조 문서](#속성)

경계에 도달하면 그 방향의 버튼이 비활성화됩니다.

:::example {id="smart-components/quantity/state-bound" label="최솟값과 최댓값"}
:::

### 읽기 전용

`readonly` • [참조 문서](#속성)

값은 표시되고 폼에 포함되지만 버튼이나 키보드로 변경할 수 없습니다.

:::example {id="smart-components/quantity/state-readonly" label="읽기 전용"}
:::

### 사용 불가

`disabled` • [참조 문서](#속성)

값은 표시되지만 변경하거나 폼으로 전송할 수 없습니다.

:::example {id="smart-components/quantity/state-disabled" label="비활성 필드"}
:::

### 오류

`invalid`, `error-message` • [참조 문서](#속성)

필드 범위 안이라도 요청한 수량이 재고를 넘는 등 조건에 맞지 않으면 오류를 표시합니다. 오류 메시지가 안내 문구를 대체하고 필드에 `aria-invalid`가 설정됩니다.

:::example {id="smart-components/quantity/state-error" label="재고 초과"}
:::

## 코드에서 사용하기

### 값과 이벤트

`value` • [참조 문서](#이벤트)

`value` 속성은 숫자 또는 `null`을 반환합니다.

| 이벤트 | 발생 시점 |
|:---|:---|
| `input` | 값 변경: 입력 텍스트가 이전과 다른 숫자로 해석될 때마다, 또는 버튼이나 키로 한 단계씩 바꿀 때마다 발생합니다. |
| `change` | 값 확정: `Enter` 또는 포커스 이동으로 입력을 확정할 때, 버튼을 길게 누르는 동안 한 번, 또는 키를 누를 때마다 발생합니다. |
| `sf-field-reset` | 사용자가 상속된 값으로 재설정하는 버튼을 누름 |

`input` 및 `change` 이벤트의 `detail`에는 `value`, `text`, `name`, 변경 경로인 `source`가 포함됩니다. [예제](#예제) 아래 로그에서 확인할 수 있습니다.

```js
const guests = document.querySelector('sf-input-quantity[name="guests"]');
guests.addEventListener('change', (event) => {
  updateTotal(event.detail.value);
});
```

`setValue()`, `clear()`, `stepUp()`, `stepDown()`는 이벤트 없이 코드에서 숫자를 변경합니다. `setError()`는 오류를 표시하거나 해제합니다.

## 접근성

- 필드는 `spinbutton`이며 `aria-valuenow`, `aria-valuemin`, `aria-valuemax` 및 페이지 언어로 서식화한 `aria-valuetext`를 갖습니다. `label` 또는 `aria-label`로 이름을 지정합니다. 장바구니 예제에서는 보이는 레이블이 없어 `aria-label`로 각 상품 이름을 전달합니다.
- `↑`와 `↓`는 한 단계, `PageUp`와 `PageDown`는 열 단계씩 바꿉니다. `Home`와 `End`는 범위 끝으로 이동하고, `Enter`는 입력을 확정하고 `Escape`는 취소합니다.
- ‘−’와 ‘+’는 접근 가능한 이름이 각각 ‘값 줄이기’와 ‘값 늘리기’인 버튼입니다. `decrement-label` 및 `increment-label`로 이름을 변경합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `name` | 문자열 | 비어 있음 | — | 폼 필드 이름입니다. 숨은 input이 화면 표시와 관계없이 마침표를 쓰고 천 단위 구분을 생략한 값(`2567.50`)을 제출합니다. 보이는 필드에는 name이 없습니다. |
| `label` | 문자열 | 비어 있음 | — | 필드 위 레이블이며 spinbutton의 이름으로도 쓰입니다. `label` 슬롯은 문자열 대신 마크업을 받습니다. |
| `hint` | 문자열 | 비어 있음 | — | 필드 아래에 표시할 안내 문구입니다. `hint` 슬롯을 사용하면 문자열 대신 마크업을 넣을 수 있습니다. |
| `help` | 문자열 | 비어 있음 | — | 레이블 뒤 물음표(sf-help-mark, 형태 C133)의 도움말입니다(C153 (8)). 레이블처럼 값보다 한 단계 작고 레이블 줄 높이를 유지합니다. 버튼 이름은 ‘자세히 보기: &lt;레이블&gt;’처럼 주제를 포함합니다. 비우면 버튼을 숨깁니다. |
| `placeholder` | 문자열 | 비어 있음 | — | 빈 필드에 표시합니다. |
| `min` | 숫자 | — | — | 최솟값입니다. 여기에 도달하면 ‘−’가 비활성화됩니다. Home은 이 값으로 이동합니다. 더 작은 값을 입력해 확정하면 그 값이 유지되며 필드 오류가 표시됩니다. 비워 두면 하한이 없습니다. 하한이 없거나 음수이면 마이너스 기호를 입력할 수 있습니다. |
| `max` | 숫자 | — | — | 최댓값입니다. 여기에 도달하면 ‘+’가 비활성화됩니다. End는 이 값으로 이동합니다. 더 큰 값을 확정하면 최댓값으로 낮춥니다. 비워 두면 상한이 없습니다. |
| `step` | 숫자 | `1` | — | ‘−’, ‘+’, ArrowUp, ArrowDown의 증감 단위입니다. 양수만 허용하며 그 밖의 값은 1로 처리합니다. `precision`를 지정하지 않으면 이 값의 소수 자릿수를 필드에 적용합니다. |
| `page-step` | 숫자 | — | — | PageUp 및 PageDown의 증감 폭입니다. 생략하면 기본 단위의 열 배입니다. |
| `precision` | 정수 | — | 0~20 | 표시하고 저장할 소수 자릿수입니다. 생략하면 `step`에서 가져옵니다(0.25이면 두 자리). 0이면 소수점을 입력할 수 없습니다. |
| `grouping` | 예/아니요 | 예 | — | 페이지 언어에 맞춰 천 단위를 구분합니다(예: 2,567). `grouping="false"`은 연도나 코드처럼 숫자를 붙여 표시합니다. |
| `appearance` | 문자열 | `bordered` | `bordered`, `filled` | sf-input의 `appearance`와 같은 필드 모양입니다(C283). 기본값 `bordered`은 테두리형입니다. `filled`는 sf-input--filled 및 클래스 기반 sf-quantity--filled처럼 배경을 채우고 아래쪽에만 선을 표시합니다. |
| `steppers` | 문자열 | `sides` | `sides`, `none` | 모양(C53)입니다. `sides`은 숫자 양옆에 ‘−’와 ‘+’를 놓습니다. 장바구니, 방문객 수, 페이지당 항목 수처럼 몇 단계씩 조절할 때 적합합니다. `none`는 연도, 무게, 가격 등 정확한 값을 입력하는 숫자 필드입니다. 방향키, PageUp/PageDown, Home/End는 계속 사용할 수 있습니다. |
| `unit` | 문자열 | 비어 있음 | — | 숫자 뒤에 흐린 색으로 표시할 단위입니다(kg, %, 원 등). 화면 낭독기는 spinbutton 값과 단위를 함께 읽습니다(예: 2.5kg). |
| `digits` | 정수 | — | 1~20 | 숫자 영역에 들어갈 글자 수입니다. 생략하면 min, max, 현재 값, 상속값을 지정된 소수 자릿수로 표시했을 때 가장 긴 길이를 취합니다. 최소 2칸이며 max가 없으면 6칸입니다. 한 열의 필드에는 같은 너비를 지정해 정렬하세요. |
| `locale` | 문자열 | 비어 있음 | — | 숫자 표기와 읽기에 사용할 언어입니다. 생략하면 페이지 언어(`lang`)를 사용합니다. 한국어 페이지에서는 마침표가 소수점입니다. |
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input와 같은 크기 단계(1/3, 1/2, 1, 2, 3)입니다. 테두리, ‘−’와 ‘+’ 버튼, 숫자가 함께 바뀝니다. |
| `width` | 문자열 | 비어 있음 | 비어 있음, `short`, `medium`, `long` | 입력할 값의 성격에 맞춰 너비를 지정합니다. `short`는 너비 척도의 20자(`--sf-field--width-short`: 날짜, 숫자, 코드), `medium`는 28자(이름, 전화번호), `long`는 44자(경로, 이메일, 주소)입니다. 필드는 이 너비나 컨테이너 너비를 초과하지 않습니다. 글자 너비는 글자 크기, 밀도, 휴대전화 환경에 따라 달라집니다. 16px 텍스트에서는 160 / 224 / 352px, 조밀한 화면과 휴대전화에서는 140 / 196 / 308px입니다. 기본값인 빈 값은 컨테이너 전체 너비입니다. |
| `required` | 예/아니요 | 아니요 | — | 숫자를 반드시 입력해야 합니다. 필드가 비어 있으면 폼을 제출할 수 없습니다. |
| `disabled` | 예/아니요 | 아니요 | — | 값은 보이지만 필드와 두 버튼은 비활성화되며 숨은 input도 제출되지 않습니다. |
| `readonly` | 예/아니요 | 아니요 | — | 읽기 전용입니다. 값은 보이지만 버튼과 키보드로 변경할 수 없습니다. |
| `invalid` | 예/아니요 | 아니요 | — | 오류 상태입니다. 테두리와 메시지에 오류 색상을 적용하고 필드에 aria-invalid를 설정합니다. |
| `error-message` | 문자열 | 비어 있음 | — | 오류 상태에서 안내 문구 대신 표시하는 메시지입니다. `error` 슬롯에 마크업을 넣을 수 있습니다. |
| `decrement-label` | 문자열 | — | — | ‘−’의 접근 가능한 이름입니다. 생략하면 페이지 언어의 기본 이름을 사용합니다(영어: Decrease value). |
| `increment-label` | 문자열 | — | — | ‘+’의 접근 가능한 이름입니다. 생략하면 페이지 언어의 기본 이름을 사용합니다(영어: Increase value). |
| `removable` | 예/아니요 | 아니요 | — | 장바구니 행의 삭제 모드입니다. 최솟값에서 ‘−’가 같은 회색 버튼 안의 휴지통으로 바뀌고 Tab 순서에 남습니다. 휴지통을 누르거나 0이 `min`보다 작을 때 0을 입력한 뒤 Enter를 누르면 취소 가능한 `sf-input-quantity-remove` 이벤트가 발생합니다(`detail`에 `{value, name, source}` 포함, ‘이벤트’ 참조). 길게 누른 ‘−’는 최솟값에서 멈추고 삭제하려면 다시 눌러야 합니다. 행 삭제와 ‘복원’ 제공은 페이지의 역할입니다. 하한이 필요하며 기본값은 꺼짐입니다. |
| `remove-label` | 문자열 | — | — | 삭제 모드에서 휴지통의 접근 가능한 이름입니다(C122). 기본값은 페이지 언어의 ‘삭제’(영어: Remove)입니다. 쇼핑몰에서는 ‘장바구니에서 삭제’로 지정할 수 있습니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 필드 자체에 레이블을 표시하지 않을 때 사용할 spinbutton의 접근 가능한 이름입니다. Framework 필드 렌더러처럼 폼이 별도 레이블을 표시하는 경우 레이블이 중복되지 않습니다. |
| `value` | 문자열 | 비어 있음 | — | 마침표를 쓴 숫자 값(`2567.5`)입니다. 비어 있으면 숫자가 없습니다. 속성은 숫자 또는 null을 반환하며 숫자, 숫자 문자열, null을 받습니다. 지정된 소수 자릿수로 반올림합니다. 코드에서 설정해도 이벤트는 발생하지 않습니다. |
| `inherited-value` | 문자열 | 비어 있음 | — | 고유 값이 없을 때 보여 줄 상위 설정의 기본값입니다. 빈 필드에 흐린 색과 ‘상속됨’ 표기로 나타나며 실제 폼 값은 비어 있습니다. 고유 값을 입력한 뒤 재설정하면 이 표시로 돌아갑니다. |
| `inherited-text` | 문자열 | 비어 있음 | — | 상속값이 적용될 때 표시하는 레이블입니다. 지정하지 않으면 페이지 언어의 기본 문구(‘상속됨’, 영어 inherited)를 사용합니다. |
| `reset-label` | 문자열 | 비어 있음 | — | 필드를 상속값으로 되돌리는 버튼의 접근 가능한 이름입니다. 생략하면 페이지 언어의 기본 문구(‘상속값으로 재설정’, 영어 Reset to inherited)를 사용합니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `clear()` | 객체 | 코드에서 필드를 비웁니다. setValue(null)과 같으며 요소를 반환합니다. |
| `stepUp(args?: object)` | 객체 | 범위를 넘지 않고 `count`단계(기본 1) 증가시킵니다. 이벤트를 보내지 않으며 요소를 반환합니다. |
| `stepDown(args?: object)` | 객체 | 범위 안에서 `count`단계(기본 1) 감소시킵니다. 이벤트를 보내지 않으며 요소를 반환합니다. |
| `setError(args: object)` | 객체 | 오류 메시지와 오류 상태를 설정합니다. 빈 메시지를 전달하면 둘 다 해제합니다. error-message와 invalid를 갱신하고 요소를 반환합니다. |
| `setValue(value: number\|string\|null)` | 객체 | 코드에서 숫자, 마침표를 쓴 숫자 문자열, 값이 없음을 나타내는 null을 설정합니다. 소수 자릿수에 맞춰 반올림하지만 범위 끝으로 보정하지 않습니다. 이벤트 없이 요소를 반환합니다. |
| `resetToInherited()` | 예/아니요 | 재설정 버튼처럼 상속값으로 되돌립니다. 먼저 취소 가능한 sf-field-reset을 보내고 이어서 input과 change를 보냅니다. 실제로 재설정했는지를 반환합니다. |
| `getInputElement()` | 객체 또는 비어 있음 | spinbutton 텍스트 필드를 반환합니다. 렌더링 전에는 null입니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | 사람이 변경한 값을 확정할 때마다 한 번 발생합니다. Enter 또는 포커스 이동, 버튼 누름(길게 누른 경우 전체에 한 번), 키 입력, 재설정에 적용됩니다. 요소의 CustomEvent이며 내부 필드의 네이티브 change는 밖으로 전파되지 않습니다. 텍스트 표기만 바꾸는 확정은 이벤트를 보내지 않습니다. |
| `input` | `{ value: number\|null, text: string, name: string, source: "typing" \| "commit" \| "button" \| "keyboard" \| "reset" }` | 입력이 이전과 다른 숫자로 해석될 때, 버튼이나 키로 한 단계씩 조절할 때, 아직 보고하지 않은 값의 change 직전에 발생합니다. detail은 change와 같습니다. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 사용자가 ‘상속값으로 재설정’을 눌렀습니다. 이 이벤트는 해당 필드 전체에 공통이며 폼은 `detail.tag`로 필드를 구분합니다. 자체 값을 지우기 전에 발생하고 `preventDefault()`를 호출하면 기존 값을 유지합니다. 그 밖에는 필드를 비우고 일반 `change`를 보낸 뒤 상속값을 다시 표시하고 포커스를 받습니다. |
| `sf-input-quantity-remove` | `{ value: number, name: string, source: "button" \| "typing" }` | C122. 삭제 모드에서 휴지통을 누르거나 0을 입력한 뒤 Enter로 확정하면 행 삭제를 요청합니다. 행은 페이지가 제거합니다. 0 입력 후 요청을 취소하지 않으면 입력을 되돌립니다. 취소하면 다른 범위 밖 숫자처럼 0을 유지하고 오류를 표시합니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-input-quantity>`, 계약 `smart.input-quantity` 버전 `1.13.2` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 숫자 필드로 읽힙니다. 레이블 또는 `aria-label`가 필요합니다. 키보드: `Tab`, `↑`, `↓`, `PageUp`, `PageDown`, `Home`, `End`, `Enter`, `Esc`. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/input-quantity` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-input-quantity` |

## 함께 보기

- [범위 슬라이더](/ko/smart/forms/range-slider/) — 눈금에서 값 선택
- [텍스트 필드](/ko/smart/forms/inputs/) — 증감 버튼 없이 숫자 입력
- [클래스로 만드는 수량 필드](/ko/components/forms/quantity/) — 정적 마크업으로 구현한 같은 필드.
- 레시피: [‘주문하기’](/ko/recipes/edit/checkout/)
