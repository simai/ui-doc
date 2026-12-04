---
title: "스위치"
description: "누르는 즉시 설정을 켜거나 끕니다. 별도의 확인 단계가 없습니다."
---

# 스위치

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.10.3]{variant=outline scheme=on-surface size=1/2}

스위치는 누르는 즉시 설정을 켜거나 끕니다. 위치가 켜짐과 꺼짐을 나타내므로 레이블에는 ‘켜기’, ‘끄기’ 같은 동작 대신 ‘알림’, ‘조밀한 모드’처럼 설정이나 기능의 이름을 쓰세요. 확인 후 폼으로 제출하는 값에는 [체크박스](/ko/smart/forms/checkbox/)를 사용하세요.

클래스 기반 구현은 [스위치](/ko/components/forms/switch/)를 참고하세요. `<sf-switch>`가 속성에서 마크업을 구성합니다.

## 예제

:::example {id="smart-components/switch/overview" label="결과" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## 마크업

스위치에는 레이블이 필요합니다. 폼으로 제출하려면 name과 value도 지정하세요.

```html
<sf-switch name="compact" value="on" label="축소 모드"></sf-switch>
```

- 이름은 필수입니다. `label`에 보이는 레이블을 지정하거나 페이지에서 레이블을 표시한다면 `aria-label`에 지정합니다. `description`는 설명입니다. 문자열 대신 `label` 및 `description` 슬롯에 마크업을 넣을 수 있습니다.
- 레코드 패널처럼 페이지에서 스위치 옆에 레이블을 표시한다면 `label`를 생략하고 `aria-label`를 전달하세요. 이름은 기본 input으로 전달되고 레이블이 중복되지 않습니다. 보이는 레이블이 있으면 `aria-label`는 적용되지 않습니다.
- 폼 제출에 포함하려면 `name`와 `value`를 설정하세요. `value`가 없으면 켜진 스위치는 `on`를 보냅니다.
- 내부에는 지정한 `name`와 `value`를 가진 기본 `<input type="checkbox" role="switch">`가 있고 트랙과 손잡이는 그 표시 방식입니다.

## 변형

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`로 `1/2`, `1`, `2` 중 하나의 크기 단계를 선택합니다. 같은 폼의 필드와 버튼에 맞추세요.

:::example {id="smart-components/switch/sizes" label="크기 1/2, 1 및 2"}
:::

### 트랙 길이

`short` • 기본값: 없음 • [참조 문서](#속성)

조밀한 설정 목록에서는 길이가 높이의 2배가 아닌 1.5배인 짧은 트랙을 사용해 공간을 절약할 수 있습니다.

:::example {id="smart-components/switch/track" label="일반 트랙과 짧은 트랙"}
:::

### 구성

`label`, `description`, `help` • [참조 문서](#속성)

`label`는 설정 이름이고 `description`는 설정의 효과를 설명합니다. `help`는 이름 뒤에 선택적 도움말 버튼 ‘?’를 표시합니다. 누르면 추가 설명이 열리고 버튼 이름은 레이블을 따릅니다(‘자세히 보기: …’).

:::example {id="smart-components/switch/labels" label="구성"}
:::

## 상태

### 켜짐

`checked` • [참조 문서](#속성)

`checked`는 스위치를 켭니다. 버튼을 누르면 상태에 따라 이 속성이 추가되거나 제거됩니다.

:::example {id="smart-components/switch/state-checked" label="꺼짐과 켜짐"}
:::

### 사용 불가

`disabled` • [참조 문서](#속성)

`disabled`는 상태 변경을 막습니다. 비활성 스위치는 폼으로 제출하지 않습니다.

:::example {id="smart-components/switch/state-disabled" label="사용 불가"}
:::

## 동작

### 폼에서 전달되는 값

켜진 스위치만 `FormData`와 폼 제출에 포함됩니다. 폼을 재설정하면 마크업의 `checked` 속성으로 지정한 상태로 돌아갑니다.

### 설정 적용과 이벤트

누르면 내부 input의 기본 `change` 이벤트가 발생하고 `<sf-switch>`를 통해 버블링합니다. `detail`는 없습니다. `event.target.checked`에서 새 상태를 읽고 설정을 즉시 적용하세요.

`setChecked()`와 `setDisabled()`는 코드에서 위치와 활성 여부를 바꿉니다. `change` 이벤트는 발생하지 않습니다. 저장에 실패하면 스위치를 원래 위치로 되돌리세요.

```js
const compact = document.querySelector('sf-switch[name="compact"]');
compact.addEventListener('change', async (event) => {
  const enabled = event.target.checked;
  try {
    await saveSetting('compact', enabled);
  } catch {
    compact.setChecked(!enabled);
  }
});
```

예제에서 조밀한 모드를 켜면 즉시 목록이 조밀해집니다. ‘서버 응답 없음’을 켜면 저장이 실패하고 스위치와 목록이 원래 상태로 돌아갑니다.

:::example {id="smart-components/switch/apply" label="실패 시 되돌리는 설정" preview=sandbox}
:::

## 접근성

- `label`에 보이는 이름을 제공하세요. 페이지가 레이블을 표시한다면 내부 input에 전달되는 `aria-label`를 사용합니다.
- 내부 input의 `role="switch"`는 스크린 리더에 스위치 역할과 ‘켜짐’ 또는 ‘꺼짐’ 상태를 알립니다.
- 각 스위치는 별도의 `Tab` 정지점이며 `Space`로 상태를 전환합니다.
- 보조 기술에서는 손잡이를 숨깁니다. 상태는 input으로 전달합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/2`, `1`, `2` | 스위치 크기입니다. 숫자가 클수록 커집니다. |
| `short` | 예/아니요 | 아니요 | — | 조밀한 행에서 트랙 길이를 높이의 2배에서 1.5배로 줄입니다. 클래스 기반 마크업의 `sf-switch--short`와 같습니다. |
| `label` | 문자열 | 비어 있음 | — | — |
| `description` | 문자열 | 비어 있음 | — | — |
| `help` | 문자열 | 비어 있음 | — | 레이블 뒤 물음표 버튼(sf-help-mark)에 제공할 설명입니다. 마지막 단어와 버튼 간격은 --sf-space-1/4이며 레이블이 줄바꿈되면 마지막 줄에 표시됩니다. 눌러도 항목 값은 바뀌지 않고 설명만 열립니다. help 슬롯에 직접 sf-help-mark를 넣을 수 있습니다. |
| `position` | 문자열 | `start` | `start`, `end` | sf-checkbox와 마찬가지로 텍스트를 기준으로 한 표시기의 논리적 위치입니다(C251). `end`는 텍스트 열 뒤, 줄 끝에 놓습니다. 오른쪽에서 왼쪽으로 쓰는 문서에서는 문서 방향을 따릅니다. |
| `icon` | 문자열 | 비어 있음 | — | 손잡이의 장식용 아이콘으로 클래스 기반 마크업의 `.sf-switch-inner .sf-icon`에 해당합니다(C251). 하나만 지정하면 두 상태에서 같은 아이콘을 유지합니다. `icon-on`와 함께 지정하면 이 아이콘이 꺼짐 상태를 나타내고 손잡이가 끝에 도달할 때 두 아이콘이 바뀝니다. 설정 이름은 여전히 레이블로 제공합니다. |
| `icon-on` | 문자열 | 비어 있음 | — | 켜진 상태의 손잡이 아이콘으로 클래스 기반 마크업의 `.sf-switch-icon--on`에 해당합니다(C251). 이때 `icon`는 꺼진 상태의 아이콘(`.sf-switch-icon--off`)입니다. |
| `disabled` | 예/아니요 | 아니요 | — | — |
| `name` | 문자열 | 비어 있음 | — | — |
| `value` | 문자열 | `on` | — | 켜진 스위치가 제출하는 값입니다. 값이 없으면 기본 체크박스처럼 on을 보냅니다(simai/ui-source#38). |
| `invalid` | 예/아니요 | 아니요 | — | 표시 중인 오류 상태입니다. 트랙 테두리에 오류 색을 적용하고 기본 스위치에 `aria-invalid`를 설정합니다. |
| `error-message` | 문자열 | 비어 있음 | — | 오류 상태일 때 컨트롤 아래에 오류색으로 표시하는 설명입니다. 같은 계열 필드(`sf-input`, `sf-input-choice`)처럼 무엇이 잘못되었는지 기본 컨트롤에 연결해 알려 줍니다. `invalid`가 없으면 표시하지 않습니다. |
| `checked` | 예/아니요 | 아니요 | — | — |
| `aria-label` | 문자열 | 비어 있음 | — | 보이는 레이블이 없는 스위치의 접근 가능한 이름입니다. 예를 들어 레코드 패널이 자체 레이블을 표시할 때 사용합니다. |
| `inherited-value` | 문자열 | 비어 있음 | — | 자체 값이 없을 때 상속할 상태입니다(true/on 또는 false/off). 손잡이는 지정한 위치에 옅게 표시되고 ‘상속됨’ 레이블이 붙으며 폼 값은 제출하지 않습니다. 이 속성을 지정한 상태에서 사용자가 직접 끄면 checked=false를 자체 값으로 저장합니다. `checked`가 없으면 상속 상태이며 재설정 버튼으로 이 상태로 돌아갑니다. |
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
| `getInputElement()` | 객체 또는 비어 있음 | 태그 내부의 스위치를 반환합니다. 렌더링 전에는 `null`를 반환합니다. |
| `setChecked(nextValue?: boolean)` | 객체 | 내부 input의 checked 프로퍼티와 상태를 설정하며 change를 발생시키지 않습니다. |
| `setDisabled(nextValue?: boolean)` | 객체 | 태그와 내부 input에 disabled를 설정하거나 해제합니다. |
| `setState(nextState: object)` | 객체 | `checked`와 `disabled`를 설정합니다. |
| `onChange(handler: function, options?: object\|boolean)` | 객체 | 라디오 버튼의 `change` 이벤트를 구독합니다. |
| `onFocus(handler: function, options?: object\|boolean)` | 객체 | 태그의 `focusin`에 핸들러를 등록합니다. |
| `onBlur(handler: function, options?: object\|boolean)` | 객체 | 태그의 `focusout`에 핸들러를 등록합니다. |
| `resetToInherited()` | 예/아니요 | 재설정 버튼처럼 필드를 상속값으로 되돌립니다. 취소 가능한 `sf-field-reset`를 보낸 다음 자체 값을 지우고 필드로 포커스를 옮깁니다. 재설정할 값이 없거나 필드가 비활성 또는 읽기 전용이거나 이벤트를 취소하면 `false`를 반환합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `null` | 스위치가 켜졌거나 꺼졌습니다. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 사용자가 ‘상속값으로 재설정’을 눌렀습니다. 이 이벤트는 해당 필드 전체에 공통이며 폼은 `detail.tag`로 필드를 구분합니다. 자체 값을 지우기 전에 발생하고 `preventDefault()`를 호출하면 기존 값을 유지합니다. 그 밖에는 필드를 비우고 일반 `change`를 보낸 뒤 상속값을 다시 표시하고 포커스를 받습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-switch>`, 계약 `smart.switch` 버전 `1.10.3` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 스위치로 읽습니다. 레이블 또는 `aria-label`가 필요하며 키보드 조작은 `Tab`, `스페이스`입니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/switch` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-switch` |

## 함께 보기

- [체크박스](/ko/smart/forms/checkbox/) — 확인 후 폼으로 제출할 값.
- [클래스 기반 스위치](/ko/components/forms/switch/) — 정적 마크업으로 구현한 같은 스위치.
- 레시피: [‘설정 양식’](/ko/recipes/edit/settings-form/)
