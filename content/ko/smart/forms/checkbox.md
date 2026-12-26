---
title: "체크박스"
description: "독립적인 항목을 하나 이상 선택하고 선택한 값을 폼으로 제출합니다."
---

# 체크박스

:badge[sf-checkbox]{value=1.6.2 variant=outline scheme=on-surface size=1/2}

체크박스는 다른 항목과 관계없이 각 항목을 선택하거나 해제할 수 있습니다. 여러 항목 중 하나만 선택할 때는 [라디오 버튼](/ko/smart/forms/radio/)를, 변경 즉시 반영되는 설정에는 [스위치](/ko/smart/forms/switch/)를 사용하세요.

클래스 기반 구현은 [체크박스](/ko/components/forms/checkbox/)를 참고하세요. `<sf-checkbox>`가 속성에서 체크박스 마크업을 구성합니다.

## 예제

:::example {id="smart-components/checkbox/overview" label="결과" preview=sandbox log="change" log_console=true log_open=false}
:::

## 마크업

항목 이름이 필요하며 폼에 사용할 때는 name과 value도 지정합니다.

```html
<sf-checkbox name="terms" value="accepted" label="약관에 동의합니다"></sf-checkbox>
```

`label`는 화면에 보이는 항목 이름입니다. 표 행 선택용 체크박스처럼 레이블을 보이지 않을 때는 `aria-label`로 이름을 제공합니다. `label`와 `description` 문자열 대신 같은 이름의 슬롯에 마크업을 전달할 수 있습니다.

## 변형

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`로 `1/2`, `1` 또는 `2` 크기 단계를 선택합니다.

:::example {id="smart-components/checkbox/sizes" label="체크박스 크기"}
:::

### 구성

`description`, `help` • [참조 문서](#속성)

`description`는 이름 아래의 설명입니다. 이름과 설명은 체크박스와 같은 `<label>` 안에 있으므로 텍스트를 클릭해도 선택이 전환됩니다. `help`는 이름 뒤에 선택적 도움말 버튼 ‘?’를 추가합니다. 누르면 열리고 이름은 레이블을 따릅니다(‘자세히 보기: …’).

:::example {id="smart-components/checkbox/composition" label="이름, 설명 및 도움말 아이콘 (?)"}
:::

### 표시기 위치

`position` • 기본값 `start` • [참조 문서](#속성)

`position="end"`를 지정하면 체크박스가 텍스트 뒤인 줄 끝에 배치됩니다. 기본값(`start`)에서는 줄 시작에 놓입니다.

:::example {id="smart-components/checkbox/position" label="표시기 위치"}
:::

## 상태

### 선택됨

`checked`, `indeterminate` • [참조 문서](#속성)

`checked`는 체크박스를 선택합니다. 요소의 `checked`와 `indeterminate` 속성은 체크박스 상태를 따릅니다.

:::example {id="smart-components/checkbox/state-checked" label="선택하지 않은 항목과 선택한 항목"}
:::

### 일부 선택

`controls`, `indeterminate` • [참조 문서](#속성)

그룹 전체를 나타내는 상위 체크박스의 `controls`에 하위 체크박스 ID를 공백으로 구분해 지정합니다. 전체가 선택되면 선택됨, 일부만 선택되면 일부 선택, 하나도 없으면 선택 해제가 됩니다. 누르면 모두 선택하고 이미 모두 선택한 경우 모두 해제합니다. 값이 변경된 각 체크박스는 `change`를 발생시킵니다. 이를 위해 페이지에 별도 코드를 작성할 필요가 없습니다.

`controls`가 없는 체크박스의 `indeterminate`는 일부 선택 모양만 나타냅니다. 값은 바뀌지 않고 클릭하면 이 상태가 해제됩니다.

:::example {id="smart-components/checkbox/select-all" label="일부 선택"}
:::

### 사용 불가

`disabled` • [참조 문서](#속성)

`disabled`는 선택 상태에 관계없이 체크박스를 비활성화합니다.

:::example {id="smart-components/checkbox/state-disabled" label="비활성 체크박스"}
:::

### 오류

`invalid` • [참조 문서](#속성)

`invalid`는 유효하지 않은 상태를 표시하고 내부 체크박스에 `aria-invalid`를 설정합니다. 컴포넌트는 오류 문구를 출력하지 않으므로 그룹 옆에 배치하고 `aria-describedby`로 연결하세요.

:::example {id="smart-components/checkbox/state-error" label="오류가 있는 체크박스"}
:::

## 동작

### 선택지 그룹

관련된 체크박스는 `<fieldset>`으로 묶으세요. 공통 질문은 `<legend>`에 쓰고 각 체크박스는 자신의 레이블을 유지합니다. 그룹의 체크박스에 같은 `name`(예제의 `notifications[]`)을 지정하면 폼을 제출할 때 선택한 값이 하나의 목록으로 모입니다. 항목을 선택하고 ‘저장’을 누르면 폼과 함께 전송될 목록이 로그에 표시됩니다.

:::example {id="smart-components/checkbox/group" label="폼 안의 그룹" preview=sandbox log_console=true log_open=false}
:::

### 폼에서 전달되는 값

`<sf-checkbox>` 안에 전달받은 `name`와 `value`가 지정된 기본 `<input type="checkbox">`가 있습니다. 따라서 별도 코드 없이 선택값이 `FormData` 및 폼 제출에 포함됩니다. 선택된 상태에서 `value`가 없으면 기본 체크박스와 같이 `on`를 보냅니다. 폼을 재설정하면 마크업의 `checked` 속성으로 지정한 상태로 돌아갑니다.

### 코드로 상태 바꾸기와 이벤트

사용자가 선택을 바꾸면 내부 체크박스의 기본 `change` 이벤트가 발생해 `<sf-checkbox>`를 통해 버블링합니다. `detail`는 없습니다. `event.target.checked` 또는 `isChecked()` 메서드에서 상태를 읽으세요.

코드에서 `setChecked()`, `setIndeterminate()`, `setDisabled()`로 상태를 변경하면 `change` 이벤트가 발생하지 않습니다. `SF.createAsync`로 만든 요소는 페이지에 삽입하고 `whenRendered()`가 끝난 후에 이러한 호출을 받을 수 있습니다.

```js
const terms = await SF.createAsync('checkbox', {
  name: 'terms',
  value: 'accepted',
  label: '약관에 동의합니다',
  onChange: (event) => submit.toggleAttribute('disabled', !event.target.checked),
});
form.append(terms);
await terms.whenRendered();
terms.setChecked(false);
```

예제에서는 스크립트로 체크박스를 만듭니다. 사용자가 선택하면 `change` 이벤트로 ‘계속’ 버튼을 활성화합니다. 코드로 선택을 해제하면 이벤트가 없으므로 페이지가 직접 버튼을 비활성화합니다.

:::example {id="smart-components/checkbox/from-code" label="스크립트로 만든 체크박스" preview=sandbox log="change" log_open=false}
:::

## 접근성

- 각 체크박스에 접근 가능한 이름을 지정하세요. 보이는 `label`를 사용하거나 표의 행 선택용 체크박스처럼 레이블이 없으면 `aria-label`를 사용합니다. 이름은 내부 체크박스에 적용됩니다.
- 각 체크박스는 별도의 `Tab` 정지점입니다. `Space`로 선택하거나 해제합니다. 포커스는 체크박스 자체에 표시됩니다.
- 그룹의 공통 질문은 `<legend>`에 지정합니다. 스크린 리더는 첫 번째 선택지 앞에서 이를 읽습니다.
- 스크린 리더는 혼합 상태를 ‘일부 선택됨’으로 읽습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/2`, `1`, `2` | 체크박스 크기입니다. 숫자가 클수록 커집니다. |
| `label` | 문자열 | 비어 있음 | — | — |
| `description` | 문자열 | 비어 있음 | — | — |
| `help` | 문자열 | 비어 있음 | — | 레이블 뒤의 물음표 버튼(sf-help-mark)이 제공하는 설명입니다. 마지막 단어 뒤에 --sf-space-1/4만큼 간격을 두며 레이블이 줄바꿈되면 마지막 줄에 표시합니다(position end에서도 동일). 버튼을 눌러도 값이 바뀌지 않고 설명만 열립니다. help 슬롯에 직접 sf-help-mark를 넣을 수 있습니다. |
| `position` | 문자열 | `start` | `start`, `end` | 텍스트를 기준으로 한 표시기의 논리적 위치입니다. |
| `controls` | 문자열 | 비어 있음 | — | 상위 체크박스(C165 (2))가 관리할 체크박스 ID를 `aria-controls`처럼 공백으로 구분해 지정합니다. 모든 하위 항목이 선택되면 선택, 일부만 선택되면 일부 선택, 모두 해제되면 선택 해제 상태가 되며 하위 상태 변화를 반영합니다. 누르면 변경 가능한 항목을 모두 선택하거나 이미 모두 선택된 경우 해제합니다. 변경된 각 항목은 클릭했을 때처럼 `change`를 보냅니다. 비활성 항목도 상태 계산에는 포함되지만 값은 바뀌지 않습니다. 내부 `input`에는 `aria-controls`가 설정됩니다. 비워 두면 일반 체크박스입니다. |
| `disabled` | 예/아니요 | 아니요 | — | — |
| `name` | 문자열 | 비어 있음 | — | — |
| `value` | 문자열 | `on` | — | 선택한 체크박스가 제출하는 값입니다. 값이 없으면 기본 체크박스처럼 on을 보냅니다. |
| `invalid` | 예/아니요 | 아니요 | — | 표시 중인 오류 상태입니다. 오류 모양을 적용하고 기본 입력 필드에 `aria-invalid`를 지정합니다. |
| `error-message` | 문자열 | 비어 있음 | — | 오류 상태일 때 컨트롤 아래에 오류색으로 표시하는 설명입니다. 같은 계열 필드(`sf-input`, `sf-input-choice`)처럼 무엇이 잘못되었는지 기본 컨트롤에 연결해 알려 줍니다. `invalid`가 없으면 표시하지 않습니다. |
| `checked` | 예/아니요 | 아니요 | — | — |
| `indeterminate` | 예/아니요 | 아니요 | — | 관련 선택지를 요약하는 체크박스의 일부 선택 표시 상태입니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 보이는 레이블이 없는 체크박스의 접근 가능한 이름입니다. |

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
| `getInputElement()` | 객체 또는 비어 있음 | 태그 안의 체크박스를 반환하며 렌더링 전에는 `null`를 반환합니다. |
| `isChecked()` | 예/아니요 | 체크박스가 선택되었는지 반환합니다. |
| `setChecked(nextValue?: boolean\|string)` | 객체 | 체크박스를 선택하거나 해제합니다. 태그를 반환합니다. |
| `setIndeterminate(nextValue?: boolean\|string)` | 객체 | 중간 상태인 ‘일부 선택됨’을 설정하거나 해제합니다. 태그를 반환합니다. |
| `setDisabled(nextValue?: boolean\|string)` | 객체 | 체크박스를 비활성화하거나 다시 활성화합니다. 태그를 반환합니다. |
| `setBooleanStateAttribute(name: string, value: boolean)` | 비어 있음 | value가 참이면 태그에 지정한 속성을 빈 값으로 추가하고 그 밖에는 제거합니다. |
| `setState(nextState?: object)` | 객체 | `checked`, `indeterminate`, `disabled`를 한 번에 설정합니다. 다른 키는 태그의 속성이 됩니다. 태그를 반환합니다. |
| `onChange(handler: function, options?: object\|boolean)` | 객체 | 태그의 `change`를 구독합니다. 태그를 반환합니다. |
| `onFocus(handler: function, options?: object\|boolean)` | 객체 | 태그의 `focusin`를 구독합니다. 태그를 반환합니다. |
| `onBlur(handler: function, options?: object\|boolean)` | 객체 | 태그의 `focusout`를 구독합니다. 태그를 반환합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `null` | 체크박스가 선택되거나 해제되었습니다. `detail`는 없습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-checkbox>`, 계약 `smart.checkbox` 버전 `1.6.2` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 체크박스로 읽습니다. 레이블 또는 `aria-label`가 필요하며 키보드 조작은 `Tab`, `스페이스`입니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/checkbox` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-checkbox` |

## 함께 보기

- [라디오 버튼](/ko/smart/forms/radio/) — 여러 항목 중 하나 선택.
- [스위치](/ko/smart/forms/switch/) — 즉시 반영되는 설정.
- [클래스 기반 체크박스](/ko/components/forms/checkbox/) — 정적 마크업으로 구현한 같은 체크박스.
- 레시피: [‘양식이 있는 창’](/ko/recipes/edit/dialog-form/), [‘주문하기’](/ko/recipes/edit/checkout/), [‘서랍 패널의 필터’](/ko/recipes/find/filter-drawer/)
