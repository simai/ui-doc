---
title: "라디오 버튼"
description: "화면에 보이는 그룹에서 한 항목만 선택하고 그 값을 폼으로 제출합니다."
---

# 라디오 버튼

:badge[sf-radio]{variant=outline scheme=on-surface size=1/2} :badge[1.4.6]{variant=outline scheme=on-surface size=1/2}

라디오 버튼은 서로 배타적인 선택지를 한눈에 보여 주고 그중 하나를 선택하게 합니다. 독립적으로 선택할 항목에는 [체크박스](/ko/smart/forms/checkbox/)를, 긴 목록에는 [드롭다운 목록](/ko/smart/navigation/dropdown/)를 사용하세요.

클래스를 사용하는 방식은 [라디오 버튼](/ko/components/forms/radio/)을 참고하세요. `<sf-radio>`는 속성을 기반으로 라디오 버튼 마크업을 구성합니다.

## 예제

:::example {id="smart-components/radio/overview" label="결과" preview=sandbox log="change" log_console=true log_open=false}
:::

## 마크업

그룹 공통 이름, 각 항목의 값과 레이블을 지정하세요.

```html
<sf-radio name="publish" value="now" label="지금"></sf-radio>
```

`label`는 보이는 항목 이름입니다. 텍스트를 클릭해도 항목이 선택됩니다. `label` 및 `description` 문자열 대신 같은 이름의 슬롯에 마크업을 전달할 수 있습니다.

## 변형

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`로 `1/2`, `1` 또는 `2` 크기 단계를 선택합니다.

:::example {id="smart-components/radio/sizes" label="라디오 버튼 크기"}
:::

### 구성

`description`, `help` • [참조 문서](#속성)

`description`는 이름 아래에 설명을 표시합니다. `help`는 추가 설명이 필요한 사람을 위해 이름 뒤에 물음표 버튼을 둡니다. 누르면 열리고 버튼 이름은 레이블에서 가져옵니다(‘자세히 보기: …’).

:::example {id="smart-components/radio/composition" label="이름, 설명 및 도움말 아이콘 (?)"}
:::

## 상태

### 선택됨

`checked`, `name` • [참조 문서](#속성)

`checked`는 항목을 선택합니다. 하나를 선택하면 `name`가 같은 다른 항목이 해제됩니다. 그룹 안의 모든 라디오 버튼에서 `checked` 속성이 현재 선택 상태를 따릅니다.

:::example {id="smart-components/radio/state-checked" label="선택하지 않은 항목과 선택한 항목"}
:::

### 비활성

`disabled` • [참조 문서](#속성)

`disabled`는 해당 항목을 비활성화합니다.

:::example {id="smart-components/radio/state-disabled" label="비활성 라디오 버튼"}
:::

### 오류

`invalid` • [참조 문서](#속성)

`invalid`는 색으로만 유효하지 않은 상태를 표시하고 내부 라디오 버튼에 `aria-invalid`를 설정합니다. 그룹 옆에 오류 문구를 표시하세요.

:::example {id="smart-components/radio/state-error" label="오류가 있는 그룹"}
:::

## 동작

### 그룹과 값

같은 폼 안에서 `name`가 같은 라디오 버튼끼리 한 그룹을 이룹니다. 하나를 선택하면 다른 선택은 해제됩니다. `value`는 항목의 식별값입니다. 폼을 제출하면 선택된 값이 전달되며 `value`가 없으면 기본 라디오 버튼처럼 `on`를 전달합니다. 같은 질문의 선택지에는 동일한 이름을, 다른 질문에는 다른 이름을 지정하세요.

그룹을 `<fieldset>` 안에 배치하고 공통 질문은 `<legend>`에 한 번만 적으세요. 각 선택지 이름에 반복할 필요가 없습니다. 합리적인 기본 답이 있으면 한 항목에 `checked`를 지정해 미리 선택하세요.

### 폼에서 전달되는 값

`<sf-radio>` 내부에는 기본 `<input type="radio">`가 있으므로 선택한 값은 `FormData` 및 폼 제출 데이터에 포함됩니다. 폼을 재설정하면 마크업에 지정한 선택 상태로 돌아갑니다.

### 코드에서 선택하기와 이벤트

사용자가 선택하면 내부 라디오 버튼의 기본 `change` 이벤트가 발생합니다. 이벤트는 `<sf-radio>`를 통해 버블링하며 `detail`는 없습니다. `<fieldset>` 또는 폼에 리스너를 등록하고 `event.target.value`를 읽으세요.

코드에서 `setChecked(true)`로 항목을 선택하고 `setDisabled()`로 비활성화합니다. 이때 `change` 이벤트는 발생하지 않습니다.

```js
const publish = document.querySelector('fieldset');
publish.addEventListener('change', (event) => {
  showSchedule(event.target.value === 'later');
});
document.querySelector('sf-radio[value="draft"]').setChecked(true);
```

예제에서 ‘예약 게시’를 선택하면 날짜 필드가 나타납니다. 그룹 아래의 버튼은 코드로 초안을 선택합니다. 이때는 `change`가 발생하지 않으므로 페이지에서 필드를 숨깁니다.

:::example {id="smart-components/radio/schedule" label="선택에 따라 표시하는 필드" preview=sandbox log="change" log_open=false}
:::

## 접근성

- 각 라디오 버튼의 `label`에 보이는 이름을 지정하세요. 별도의 `aria-label`는 없습니다.
- 그룹에는 공통 이름이 필요합니다. `<fieldset>` 안에 `<legend>`를 넣으세요.
- `Tab` 키로 그룹에 한 번 접근하면 선택한 항목으로 포커스가 이동합니다. 선택이 없으면 첫 항목으로 갑니다. 방향키로 다른 항목으로 이동하는 동시에 선택하고 `Space`로 포커스된 항목을 선택합니다.
- 오류가 색으로만 표시되므로 `aria-describedby`로 오류 문구를 그룹에 연결하세요.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/2`, `1`, `2` | 라디오 버튼의 크기입니다. 숫자가 클수록 커집니다. |
| `label` | 문자열 | 비어 있음 | — | — |
| `description` | 문자열 | 비어 있음 | — | — |
| `help` | 문자열 | 비어 있음 | — | 레이블 뒤 물음표 버튼(sf-help-mark)에 제공할 설명입니다. 마지막 단어와 버튼 간격은 --sf-space-1/4이며 레이블이 줄바꿈되면 마지막 줄에 표시됩니다. 눌러도 항목 값은 바뀌지 않고 설명만 열립니다. help 슬롯에 직접 sf-help-mark를 넣을 수 있습니다. |
| `position` | 문자열 | `start` | `start`, `end` | sf-checkbox와 마찬가지로 텍스트를 기준으로 한 표시기의 논리적 위치입니다(C251). `end`는 텍스트 열 뒤, 줄 끝에 놓습니다. 오른쪽에서 왼쪽으로 쓰는 문서에서는 문서 방향을 따릅니다. |
| `disabled` | 예/아니요 | 아니요 | — | — |
| `name` | 문자열 | 비어 있음 | — | — |
| `value` | 문자열 | `on` | — | 선택한 라디오 버튼이 제출하는 값입니다. 값이 없으면 기본 라디오 버튼처럼 on을 전달합니다. |
| `invalid` | 예/아니요 | 아니요 | — | 표시 중인 오류 상태입니다. 오류 모양을 적용하고 기본 입력 필드에 `aria-invalid`를 지정합니다. |
| `checked` | 예/아니요 | 아니요 | — | — |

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
| `getInputElement()` | 객체 또는 비어 있음 | 태그 안의 라디오 버튼을 반환합니다. 렌더링 전이면 `null`를 반환합니다. |
| `setChecked(nextValue?: boolean)` | 객체 | 내부 input의 checked 프로퍼티와 상태를 설정하며 change를 발생시키지 않습니다. |
| `setDisabled(nextValue?: boolean)` | 객체 | 태그와 내부 input에 disabled를 설정하거나 해제합니다. |
| `setState(nextState: object)` | 객체 | `checked` 및 `disabled`를 설정합니다. 선택하면 그룹의 다른 라디오 버튼은 선택 해제됩니다. |
| `onChange(handler: function, options?: object\|boolean)` | 객체 | 라디오 버튼의 `change` 이벤트를 구독합니다. |
| `onFocus(handler: function, options?: object\|boolean)` | 객체 | 태그의 `focusin`에 핸들러를 등록합니다. |
| `onBlur(handler: function, options?: object\|boolean)` | 객체 | 태그의 `focusout`에 핸들러를 등록합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `null` | 선택이 바뀌었습니다. 변경을 감지하려면 이 이벤트를 구독하세요. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-radio>`, 계약 `smart.radio` 버전 `1.4.6` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 라디오 버튼으로 읽습니다. 레이블 또는 `aria-label`가 필요합니다. 키보드 조작은 `Tab`, 방향키, `스페이스`를 지원합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/radio` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-radio` |

## 함께 보기

- [체크박스](/ko/smart/forms/checkbox/) — 개별적으로 선택하는 항목.
- [드롭다운 목록](/ko/smart/navigation/dropdown/) — 긴 목록에서 하나 선택.
- [클래스 기반 라디오 버튼](/ko/components/forms/radio/) — 정적 마크업으로 구현한 같은 라디오 버튼.
- 레시피: [‘서랍 패널의 필터’](/ko/recipes/find/filter-drawer/), [‘설정 양식’](/ko/recipes/edit/settings-form/)
