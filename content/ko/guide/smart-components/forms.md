---
title: "폼 필드"
description: "스마트 필드의 폼 연결, 제출 형식, 초기화, 유효성 검사, 복합 컴포넌트의 폼 값과 상속값 처리 방식을 설명합니다."
---

# 폼 필드

스마트 필드는 HTML 폼에서 일반 필드처럼 동작합니다. 폼은 필드를 인식하고 값을 제출하며 초기화와 유효성 검사를 수행합니다. 이 글에서는 매니페스트의 `form` 항목, 필드의 동작 계약, 여러 필드를 폼으로 묶는 방법, 상속값을 제공하는 공통 기능을 다룹니다.

## form 항목

```json
"form": {"value": "value", "name": "name", "default": "value", "required": "required",
         "disabled": "disabled", "readonly": "readonly", "submits": "value", "reset": "default"}
```

이 항목은 컴포넌트의 어떤 값이 필드 값인지 지정합니다. 또한 이름, 기본값, 필수 여부, 비활성 상태, 읽기 전용 상태의 출처와 폼에 제출할 값, 초기화할 때 복원할 값을 정의합니다.

## 필드가 보장하는 동작

1. **폼 연결.** 필드는 `static formAssociated`와 `ElementInternals`를 통해 폼에 연결되는 요소입니다. `form.elements`, `FormData`, `fieldset[disabled]`, `form.reset()`, `:invalid`는 필드 요소 자체를 대상으로 동작합니다.
2. **제출 형식.** 값은 페이지 언어와 관계없이 같은 형식으로 제출합니다. 예를 들어 한국어 화면에 `2,567.50`으로 표시한 수도 천 단위 구분 기호 없이 소수점으로 구분한 `2567.50`으로 제출합니다. 켜진 스위치에 `value`가 없으면 일반 체크박스처럼 `on`을 제출합니다.
3. **제출 대상.** 비활성 필드와 이름이 없는 필드는 값을 제출하지 않습니다. 읽기 전용 필드는 값을 제출합니다.
4. **초기화와 복원.** `form.reset()`을 호출하면 이벤트 없이 기본값으로 돌아갑니다. 브라우저가 `formStateRestoreCallback`을 호출하면 필드 상태를 복원합니다.
5. **유효성 검사 API.** 필드는 `validity`, `validationMessage`, `willValidate`, `checkValidity()`, `reportValidity()`, `setCustomValidity()`, `form`, `labels`를 제공합니다.
6. **내부 필드의 중복 제출 방지.** 컴포넌트는 라이트 DOM에 렌더링됩니다. 내부의 `<input>`, `<select>` 또는 스위치에 `name`이 있으면 페이지 폼이 해당 요소도 제출합니다. 내부 필드에는 `name`을 지정하지 않아 컴포넌트 자체만 제출되도록 합니다.

표준이 지향하는 제출 방식은 `ElementInternals`입니다. 현재 일부 필드는 숨겨진 `input`으로 값을 제출합니다.

## 값 검증

- 필드는 보고할 수 있는 오류 유형을 선언합니다. 이 유형은 브라우저의 `ValidityState`에 대응합니다.

  ```json
  "validity": ["value-missing", "type-mismatch", "pattern-mismatch",
               "too-short", "too-long", "range-underflow", "range-overflow",
               "step-mismatch", "bad-input", "custom-error"]
  ```

- `invalid`는 사용자에게 **표시되는** 상태입니다. 사용자가 필드를 조작한 뒤 검증이 실패하면 켜집니다.
- `set-error {message}` 동작은 `custom-error`를 설정해 폼 제출을 막습니다. 필드의 색만 바뀌고 제출이 가능하다면 표준을 위반한 것입니다. 현재 `sf-input-quantity`와 `sf-input-image`가 이 동작을 제공합니다.
- `error-message`에는 직접 작성한 오류 메시지를 지정합니다.

```js
// #amount — 수량 필드 <sf-input-quantity id="amount">
const amount = document.querySelector('#amount');
await amount.setError({ message: '재고 수량을 초과했습니다.' });
amount.form.reportValidity(); // false: 폼을 제출할 수 없습니다.
```

## 여러 필드를 폼으로 묶기

구성 요소가 폼 필드인 복합 컴포넌트는 `"form": {"aggregates": true}`를 선언할 수 있습니다. 빌드가 다음 값과 동작을 제공합니다.

| 종류 | 이름 | 동작 |
|:---|:---|:---|
| 값 | `valid` | 현재 포함된 모든 필드가 검증을 통과하면 참입니다. |
| 값 | `value` | 역할별 필드 값을 담은 객체입니다. 예: `{"inn": "7701234567", "contact[c1]": {"name": "…", "phone": "…"}}`. |
| 동작 | `check-validity` | 모두 유효하면 `applied`를 반환합니다. 그렇지 않으면 `refused {reason: invalid}`를 반환하고 각 필드의 오류를 표시합니다. |
| 동작 | `reset` | 각 필드를 기본값으로 되돌립니다. |

- `if` 조건으로 표시되지 않는 필드와 숨겨진 컨테이너(`hidden`) 안의 필드는 `valid`와 `value`에 포함하지 않습니다. [구성 요소 표시 및 숨기기](/ko/guide/smart-components/assemblies/#구성-요소-표시와-숨기기)를 참고하세요.
- `valid`와 `value`는 빌드가 추가하는 파생 키입니다. 규칙과 다른 파생 키가 읽을 수 있지만 직접 쓸 수는 없습니다. 상위 컴포넌트에서는 다른 값처럼 바인딩합니다.
- 각 구성 요소가 개별적으로 폼에 연결되므로 복합 컴포넌트를 일반 `<form>`으로 감싸도 정상적으로 작동합니다.

유효하지 않은 폼에서 제출 버튼을 비활성화하려면 파생 키를 다음과 같이 사용합니다.

```json
"keys":  {"cannot-submit": {"type": "boolean", "writer": "derived",
                            "from": {"left": {"key": "valid"}, "op": "no"}}},
"roles": {"submit": {"part": "sf-button", "bind": {"settings.disabled": "cannot-submit"}}}
```

## input 및 change 이벤트

두 이벤트는 사용자가 직접 값을 바꿀 때 발생합니다. `change`는 Enter를 누르거나 필드를 벗어나거나 증감 버튼을 눌러 값을 확정할 때 한 번 발생합니다. 증감 버튼을 계속 누르면 일련의 변경 전체에 대해 `change`가 한 번 발생합니다. 사용자가 상속값으로 되돌릴 때는 `source: reset`으로 변경을 알립니다.

## 공통 기능

공통 기능(trait)은 여러 컴포넌트가 공유하는 인터페이스의 일부입니다. 한 번 정의한 뒤 매니페스트에서 참조합니다.

```json
"traits": ["field-inherit@1"]
```

- 공통 기능 폴더에는 설정, 값, 이벤트, 동작을 정의한 `trait.json`, `<x-include>`로 삽입하는 템플릿 조각, `lang/` 폴더가 있습니다.
- 빌드는 공통 기능을 컴포넌트 인터페이스에 병합합니다. 공통 기능과 컴포넌트가 같은 이름을 선언하면 검증 오류입니다.
- 문서와 스튜디오에서는 공통 기능을 한 번만 설명하고 참조 링크를 제공합니다.
- 공통 기능에서 추가하는 이벤트 이름은 `sf-<공통 기능>-<동사>`이며 `detail`에 `tag`를 담습니다. 따라서 폼은 하나의 리스너로 모든 필드의 이벤트를 수신할 수 있습니다. 컴포넌트는 자체 `<태그>-<동사>` 이벤트를 별칭으로 추가할 수 있습니다.

## field-inherit로 상속값 표시하기

필드는 섹션, 템플릿, 공통 설정 등 상위 수준에서 상속된 값을 표시할 수 있습니다. `sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-color`, `sf-switch`, `sf-input-quantity`는 다음 인터페이스를 제공하는 `field-inherit`를 사용합니다.

| 종류 | 이름 |
|:---|:---|
| 설정 | `inherited-value`(선택), `inherited-text`(안내 문구), `reset-label` |
| 값 | `is-inherited` |
| 동작 | `reset-to-inherited`. 결과는 `applied` 또는 `refused`입니다. |
| 이벤트 | `sf-field-reset {tag, value, inherited-value, name}`. 취소할 수 있습니다. |

필드 자체에 명시적으로 지정한 값이 없으면 다음 규칙을 적용합니다.

- 상속값은 입력값이 아니라 힌트로 표시합니다. 강제 색상 모드에서는 시스템 힌트 색상 대신 페이지 본문 색상을 사용해 상속 상태를 나타냅니다.
- 폼에는 빈 값을 제출하고 호스트에는 `data-inherited`를 설정합니다.
- 상속값만 있으면 **필수 입력 조건(`required`)을 충족하지 않습니다**. 사용자가 필드에 직접 값을 입력해야 합니다.

```html
<sf-input name="title" label="제목" inherited-value="회사 소식"
          inherited-text="섹션 설정에서 상속" required></sf-input>
```

## 함께 보기

- [컴포넌트 모델](/ko/guide/smart-components/model/)에서 기본값과 현재 값의 차이를 확인하세요.
- [페이지에서 사용하기](/ko/guide/smart-components/page/)에서 `change` 이벤트와 취소 가능한 요청을 살펴보세요.
- [검증](/ko/guide/smart-components/quality/)에서 폼 필드의 검증 항목을 확인하세요.
