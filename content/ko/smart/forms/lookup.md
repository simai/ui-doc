---
title: "검색으로 선택"
description: "사이트가 제공하는 검색에서 이름으로 사람이나 항목을 찾고 선택합니다. 선택값은 칩으로 표시합니다."
---

# 검색으로 선택

:badge[sf-input-lookup]{variant=outline scheme=on-surface size=1/2} :badge[1.19.0]{variant=outline scheme=on-surface size=1/2}

이름을 입력하면 아바타, 이름, 설명이 있는 결과 행이 나타납니다. 하나 또는 여러 항목을 선택하고 각 칩을 개별적으로 제거할 수 있습니다. 검색은 사이트가 처리하므로 목록 크기에 제한이 없습니다.

## 예제

그룹 구성원을 추가해 보세요. 이름을 입력해 사람을 선택하고 칩을 제거합니다. 최대 3명까지 추가할 수 있습니다. 아래 로그에 이벤트가 표시됩니다.

:::example {id="smart-components/lookup/overview" label="참여자" preview=sandbox log_console=true log_open=false}
:::

필드 레이블과 폼 이름을 지정합니다. 옵션은 사이트가 제공합니다.

```html
<sf-input-lookup label="참여자" name="members" multiple></sf-input-lookup>
```

## 사용 시점

- **긴 목록에서 사람이나 항목을 찾을 때.** 구성원, 담당자, 고객, 상품 등 스크롤보다 이름 검색이 빠른 경우입니다.
- **목록이 서버에 있을 때.** 페이지에 전체 목록을 두지 않고 서버에 검색을 요청합니다.

## 다른 컴포넌트를 사용할 때

- **이미 정해진 옵션이 7개 이하**이면 [라디오 버튼](/ko/smart/forms/radio/) 또는 [드롭다운 목록](/ko/smart/navigation/dropdown/)로 바로 보여 줄 수 있습니다.
- **기존 옵션이 아닌 자유 텍스트 입력**에는 [텍스트 필드](/ko/smart/forms/inputs/)를 사용합니다.
- **독립적으로 체크하는 항목**에는 [체크박스](/ko/smart/forms/checkbox/)를 사용합니다.

## 자주 하는 작업

### 레이블 도움말

`help` • [참조 문서](#속성)

`help`은 레이블 뒤에 ‘?’ 도움말 버튼을 둡니다. 눌러야 설명이 열리며 레이블 높이를 바꾸지 않습니다. 이름은 ‘자세히: 참조자’처럼 레이블에서 가져옵니다. `hint`는 필드 아래 항상 보이는 안내입니다.

:::example {id="smart-components/lookup/help" label="레이블 옆 물음표"}
:::

### 하나의 의미 또는 여러 의미

`multiple`, `max-items` • [참조 문서](#속성)

`multiple`이 없으면 선택한 항목이 즉시 값이 되고 목록이 닫힙니다. 필드에는 선택한 이름과 지우기 버튼이 나타납니다. 예제에서 담당자를 선택하세요.

:::example {id="smart-components/lookup/single" label="담당자"}
:::

`multiple`이면 선택 순서대로 칩이 표시되고 [예시](#예제)처럼 선택 후에도 목록이 열려 있습니다. `max-items`은 최대 선택 수입니다. 초과 선택은 거부하고 ‘최대 3명’처럼 필드 아래에 안내합니다.

### 사이트 내 검색

`provider`, `min-length`, `max-results`, `exclude` • 기본값 `min-length="2"` • [참조 문서](#속성)

사이트는 `provider` 함수로 검색에 응답합니다. 예제는 서버처럼 잠시 뒤 결과를 반환합니다. ‘안’은 5명 넘게 찾아 ‘더 보기’를 표시하고 ‘없는이름’은 결과가 없습니다. ‘오류’는 재시도 버튼, ‘오프라인’은 검색 불가 상태를 표시합니다. 현재 사용자는 자신을 초대할 수 없도록 `exclude`에서 제외합니다.

:::example {id="smart-components/lookup/provider" label="사이트에서 검색" preview=sandbox log_console=true log_open=false}
:::

```js
const lookup = document.querySelector('sf-input-lookup[name="invitees"]');
lookup.provider = async (query, {cursor, limit, signal}) => {
  const response = await fetch(`/api/people?q=${encodeURIComponent(query)}&cursor=${cursor ?? ''}&limit=${limit}`, {signal});
  return response.json(); // {items, nextCursor} 또는 {status: 'unavailable'}
};
```

| `provider` 응답 | 사람이 무엇을 보는가 |
|:---|:---|
| `{items}` | 찾은 항목 없음; 빈 목록 – “찾는 항목 없음” |
| `{items, nextCursor}` | 검색 결과와 ‘더 보기’를 표시합니다. 다음 호출에 `cursor`를 전달합니다. |
| `{status: 'unavailable'}` | 중립적인 메시지 ’검색 기능 사용 불가’ |
| 오류 | 오류 메시지와 ’다시 시도’ 버튼 |

- `min-length`자 미만이면 필요한 글자 수만 안내하고 요청을 보내지 않습니다.
- `debounce`(120ms) 동안 입력이 없으면 `provider`를 호출합니다. `signal`로 이전 호출을 취소하고 늦은 응답은 버립니다.
- `max-results`은 요청당 행 수입니다. 그만큼 결과가 왔다고 다음 페이지가 있는 것은 아닙니다. `nextCursor`가 이를 나타냅니다.
- `exclude`에 현재 사용자나 기존 구성원 등 제외할 값을 넣습니다. 컴포넌트가 모든 응답에서 해당 값을 걸러냅니다.

짧은 고정 목록은 `options`에 전달하면 `provider` 없이 검색합니다. 이 페이지의 다른 예제는 이 방식입니다. `options`과 `exclude`는 DOM 속성이나 자식 `<script type="application/json" data-sf-settings>`의 JSON, `provider`은 DOM 속성으로만 지정합니다.

### 최근의 (특정 상황에 대한)

`suggest` • [참조 문서](#속성)

`suggest`을 켜면 빈 필드에 포커스가 올 때 빈 검색어로 사이트에 요청해 최근 또는 자주 선택한 항목을 표시합니다. `suggest`가 없으면 필요한 최소 글자 수를 안내합니다.

검색 중에는 이전 행을 흐리게 유지합니다. 1초가 지나면 아래에 ‘검색 중…’과 표시기가 나타납니다. 이름·설명에서 일치한 부분을 중간 굵기로 표시합니다.

:::example {id="smart-components/lookup/suggest" label="최근의 (특정 상황에 대한)" preview=sandbox log_console=true log_open=false}
:::

### 기록 생성

`create` • [참조 문서](#속성)

`create`이면 검색 결과와 선택값에 정확히 일치하는 항목이 없을 때 끝에 ‘… 만들기’를 표시합니다. 이 행을 선택하면 텍스트를 담은 `sf-input-lookup-create`를 보냅니다. 앱이 항목을 생성해 `detail.respond()`으로 응답합니다. 성공하면 해당 항목을 일반 결과처럼 선택하고 실패하면 목록 아래에 오류를 표시합니다. `create="email"`는 이메일 주소에만 ‘주소 추가’를 제공합니다.

예제에 ‘긴급’을 입력해 생성 행을 선택하세요. ‘긴’처럼 두 글자보다 짧으면 앱이 거부합니다.

:::example {id="smart-components/lookup/create" label="생성 시 레이블" preview=sandbox log="input change sf-input-lookup-create" log_console=true log_open=false}
:::

```js
tags.addEventListener('sf-input-lookup-create', (event) => {
  event.detail.respond(api.createTag(event.detail.text)); // {value, label} 또는 {error}
});
```

### 전화기에 있습니다.

`lg` 분기점 미만에서는 페이지 위에 패널로 엽니다. 상단 검색창 아래에 결과가 있으며 ‘완료’로 닫습니다. 예제 프레임의 반응형 보기로 [예제](#예제)를 휴대전화 너비에서 확인하세요.

## 외형

### 모양

`appearance` • 기본값 `bordered` • [참조 문서](#속성)

[텍스트 입력란](/ko/smart/forms/inputs/#모양)처럼 배경에 맞는 필드 모양을 선택합니다.

:::example {id="smart-components/lookup/appearance" label="모양"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

다른 폼 필드와 같은 크기를 쓰면 텍스트 필드, 버튼과 높이가 맞습니다.

:::example {id="smart-components/lookup/sizes" label="크기"}
:::

## 상태

### 오류

`required`, `invalid`, `error-message` • [참조 문서](#속성)

`required`은 선택 없이 제출하지 못하게 하며 필드 아래에 무엇을 선택해야 하는지 알립니다.

:::example {id="smart-components/lookup/state-error" label="오류가 있는 입력란"}
:::

### 읽기 전용

`readonly` • [참조 문서](#속성)

선택값은 표시되고 폼으로 제출되지만 검색이나 제거 버튼은 없습니다.

:::example {id="smart-components/lookup/state-readonly" label="읽기 전용"}
:::

### 사용 불가

`disabled` • [참조 문서](#속성)

비활성 필드는 검색, 변경, 폼 제출에 참여하지 않습니다.

:::example {id="smart-components/lookup/state-disabled" label="비활성 필드"}
:::

## 코드에서 사용하기

### 값과 이벤트

`value` • [참조 문서](#이벤트)

- 단일 값은 `{value, label}` 또는 `null`입니다.
- 다중 선택(`multiple`)에서는 선택 순서의 `{value, label}` 목록이며 선택이 없으면 빈 배열입니다.
- 항목에 `caption`(설명)과 `avatar`(`{src}` 또는 `{initials}`)를 포함할 수 있습니다. 선택 항목이 값을 보관하므로 칩을 표시하려고 다시 요청하지 않습니다.
- 형식으로만 값이 전달됩니다: 하나 또는 기록 단위로. 서명은 전송되지 않습니다.

[속성 정보 카드](/ko/sets/view/properties/)의 참조 필드에서 쓰는 값 형식과 같습니다.

| 이벤트 | 발생 시점 |
|:---|:---|
| `input`, 그리고 `change` | 사용자가 선택하거나 칩을 삭제하거나 빈 검색창에서 `Backspace`를 눌러 값을 변경함 |
| `sf-input-lookup-create` | 사용자가 생성 행을 선택함. `detail.respond()`로 응답 |

`detail`은 `{value, item, action}`이며 `action`은 `added`, `removed` 또는 `replaced`입니다. 검색어 입력은 값 변경으로 보지 않습니다. 코드 설정, 폼 재설정, 브라우저 복원은 이벤트를 보내지 않습니다. [예제](#예제) 아래 로그에서 확인하세요.

```js
const members = document.querySelector('sf-input-lookup[name="members"]');
members.addEventListener('change', (event) => {
  console.log(event.detail.action, event.detail.value);
});
```

## 접근성

- 검색창은 `aria-expanded`, `aria-controls`, `aria-activedescendant`가 있는 `combobox`이고 목록은 `listbox`, 행은 `aria-selected`이 있는 `option`입니다.
- 방향키로 행을 이동하고 `Home`과 `End`로 처음·끝으로 갑니다. `Enter`는 선택, 첫 `Escape`는 닫기, 두 번째는 검색어 지우기입니다. 빈 검색창에서 `Backspace`를 누르면 마지막 칩을 제거합니다.
- 필드는 `Tab`의 한 정지점입니다. `←`와 `→`로 칩을 이동하고 `Delete` 또는 `Backspace`로 제거합니다. 화면 낭독기는 예를 들어 ‘김민지, 3개 중 1번째, Delete로 제거’라고 읽습니다.
- 검색, 결과 없음, 오류, 선택 한도 등 상태를 정중하게 알립니다(`role="status"`).
- 테두리, 높이, 텍스트는 같은 크기의 [텍스트 필드](/ko/smart/forms/inputs/)와 일치합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input과 같은 크기 단계(1/3, 1/2, 1, 2, 3)입니다. 테두리·여백·글자가 함께 바뀌고 칩은 필드 텍스트 줄에 정렬합니다. 결과 행의 이미지는 한 단계 작습니다. |
| `width` | 문자열 | 비어 있음 | 비어 있음, `short`, `medium`, `long` | 입력할 값의 성격에 맞춰 너비를 지정합니다. `short`는 너비 척도의 20자(`--sf-field--width-short`: 날짜, 숫자, 코드), `medium`는 28자(이름, 전화번호), `long`는 44자(경로, 이메일, 주소)입니다. 필드는 이 너비나 컨테이너 너비를 초과하지 않습니다. 글자 너비는 글자 크기, 밀도, 휴대전화 환경에 따라 달라집니다. 16px 텍스트에서는 160 / 224 / 352px, 조밀한 화면과 휴대전화에서는 140 / 196 / 308px입니다. 기본값인 빈 값은 컨테이너 전체 너비입니다. |
| `appearance` | 문자열 | `bordered` | `bordered`, `filled` | sf-input와 같은 테두리형 또는 채움형입니다. |
| `label` | 문자열 | 비어 있음 | — | 보이는 레이블이며 검색창과 목록 이름이 됩니다. 없으면 호스트의 aria-label을 사용합니다. |
| `placeholder` | 문자열 | 비어 있음 | — | 검색 상자가 비어 있을 때 나타납니다. |
| `hint` | 문자열 | 비어 있음 | — | 검색 필드 아래의 텍스트입니다. 이는 검색 필드를 설명합니다. |
| `help` | 문자열 | 비어 있음 | — | 레이블 뒤 물음표(sf-help-mark, 형태 C133)의 도움말입니다(C153 (8)). 레이블처럼 값보다 한 단계 작고 레이블 줄 높이를 유지합니다. 버튼 이름은 ‘자세히 보기: &lt;레이블&gt;’처럼 주제를 포함합니다. 비우면 버튼을 숨깁니다. |
| `name` | 문자열 | 비어 있음 | — | 폼 필드 이름입니다. 단일 선택은 한 항목, multiple은 선택값마다 한 항목을 제출합니다. 레이블은 보내지 않습니다. |
| `multiple` | 예/아니요 | 아니요 | — | 다중 선택 시 선택 순서의 칩을 표시하고 목록을 유지합니다. 없으면 선택 즉시 값이 되고 목록을 닫습니다. |
| `chips` | 문자열 | `wrap` | `wrap`, `row` | 다중 선택에서 `wrap`은 필요한 만큼 줄을 늘려 전체 칩을 표시합니다(폼). `row`는 한 줄과 나머지 ‘+N’을 표시합니다(필터, 표, 카드, C58). ‘+N’을 누르거나 필드에 포커스를 두면 모두 펼치고 필드를 벗어나면 접습니다. |
| `max-items` | 숫자 | `0` | — | `multiple`의 최대 선택 수입니다. 초과하면 안내하고 거부합니다. 0은 제한 없음입니다. |
| `min-length` | 숫자 | `2` | — | provider를 호출하는 최소 글자 수입니다. 미만이면 안내만 표시합니다. options는 길이와 관계없이 검색합니다. |
| `suggest` | 예/아니요 | 아니요 | — | 빈 필드에 포커스가 오면 provider에 빈 문자열을 보내 최근 또는 자주 쓰는 옵션을 받습니다. min-length 0도 같습니다. 둘 다 없으면 빈 필드에서 최소 길이 안내를 표시합니다. |
| `max-results` | 숫자 | `20` | — | provider에 전달할 한도와 응답당 최대 행 수입니다. |
| `debounce` | 숫자 | `120` | — | 마지막 키 입력 후, 공급업체에 문의하기 전에 몇 밀리초 동안 대기하는 시간을 나타냅니다. |
| `maxlength` | 숫자 | `0` | — | 검색 필드의 최대 문자 수는 얼마입니까; 0은 제한 없음. |
| `create` | 문자열 | 비어 있음 | — | 임시 옵션을 생성할 수 있습니다. 빈 속성 또는 item이면 기존 결과와 선택값에 정확히 일치하지 않을 때 ‘텍스트 만들기’를 마지막에 추가합니다. email은 이메일 주소에만 ‘주소 추가’를 표시합니다. 선택 시 sf-input-lookup-create에 텍스트를 전달합니다. 앱은 detail.respond()로 선택할 새 항목이나 정중하게 알릴 오류를 반환합니다. 속성이 없거나 false이면 생성 행이 없습니다. |
| `required` | 예/아니요 | 아니요 | — | 아무것도 선택하지 않으면 폼을 제출할 수 없습니다(value-missing). |
| `disabled` | 예/아니요 | 아니요 | — | 비활성 상태에서는 검색, 변경, 포커스, 폼 제출을 막습니다. 비활성 fieldset도 같습니다. |
| `readonly` | 예/아니요 | 아니요 | — | 읽기 전용에서는 선택값을 표시하고 제출하지만 검색과 제거는 제공하지 않습니다. |
| `invalid` | 예/아니요 | 아니요 | — | 페이지가 오류 상태와 aria-invalid를 설정하며 필드 아래에 error-message를 표시합니다. |
| `error-message` | 문자열 | 비어 있음 | — | 오류 상태에서 안내 문구 대신 표시합니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 보이는 레이블이 없을 때 사용할 검색창과 목록의 접근 가능한 이름입니다. |
| `options` | 목록 | `[]` | — | 짧은 전체 목록 `[{value, label, caption?, avatar?, icon?}]`입니다. 이 목록에서 검색하며 provider를 호출하지 않습니다. DOM 속성이나 페이지 JSON(data-sf-settings)으로 전달합니다. 이름과 설명에서 일치한 부분을 중간 굵기로 표시합니다. |
| `exclude` | 목록 | `[]` | — | 응답과 `options`에서 제외할 값입니다. 현재 사용자나 기존 구성원 등을 DOM 속성이나 JSON으로 지정합니다. |
| `provider` | 객체 | `null` | — | 검색용 비동기 함수 (query, {cursor, limit, signal})입니다. {items: [{value, label, caption?, avatar?: {src} \| {initials}, icon?, match?: {label?, caption?: [[start, end]]}}], nextCursor?, notice?} 또는 {status: 'unavailable'}를 반환합니다. notice는 ‘처음 20개 표시, 검색어를 구체화하세요’ 같은 추가 안내입니다. 예외나 Promise 거부 시 오류를 표시합니다. signal로 이전 호출을 취소하고 늦은 응답은 버립니다. DOM 속성 전용입니다. match가 있으면 일치 부분을 강조하고 options의 범위는 필드가 계산합니다. |
| `value` | 객체 | `null` | — | 단일 선택값은 {value, label} 또는 null이며 다중 선택은 선택 순서대로 {value, label} 목록 또는 []입니다. 항목에는 설명과 아바타를 유지합니다. 코드에서 설정하거나 value에 JSON을 지정해도 이벤트는 발생하지 않습니다. 단일 값은 options에서 찾습니다. |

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
| `search(query: string)` | 예/아니요 | 검색어를 설정하고 입력한 것처럼 지연 없이 검색하면서 목록을 엽니다. 비활성 또는 읽기 전용이면 false입니다. |
| `retry()` | 예/아니요 | 마지막 provider 호출의 검색어와 커서로 ‘다시 시도’처럼 요청합니다. 재시도할 요청이 없으면 false입니다. |
| `close()` | 예/아니요 | 목록을 닫고 진행 중 검색을 중단합니다. 검색어는 유지합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `input` | `{ value: object, item: object, action: string }` | 선택, 칩 제거 또는 빈 검색창의 Backspace로 값이 바뀌었습니다. change 직전에 같은 detail로 보냅니다. 내부 검색창의 네이티브 input은 외부로 전파하지 않습니다. |
| `change` | `{ value: object, item: object, action: string }` | 사용자 선택이나 제거마다 한 번 발생합니다. detail.value는 새 값, detail.item은 선택·제거된 항목, detail.action은 added, removed 또는 replaced입니다. 코드 설정과 폼 재설정·복원에서는 발생하지 않습니다. 생성 항목은 created: true를 추가합니다. |
| `sf-input-lookup-create` | `{ text: string, kind: "item" \| "email", respond: string }` | 생성 행이 선택되었습니다. detail.text는 앞뒤 공백을 제거한 텍스트, detail.kind는 item 또는 email입니다. detail.respond(answer)에 값이나 Promise를 전달해 즉시 또는 나중에 응답합니다. {value, label, caption?, avatar?, icon?}이면 행처럼 선택하고 input과 change(action added 또는 replaced, created true)를 보냅니다. {error: message}, Error 또는 문자열이면 오류를 정중하게 표시하며 문구가 없으면 ‘만들지 못했습니다’를 사용합니다. 응답 대기 중에는 중복 생성을 막습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-input-lookup>`, 계약 `smart.input-lookup` 버전 `1.19.0` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 콤보 상자로 읽습니다. 레이블 또는 `aria-label`가 필요합니다. 입력하면 검색하고 `↓`로 열거나 아래로, `↑`으로 위로 이동합니다. `Home`와 `End`는 처음·끝, `Enter`은 선택(단일이면 닫기)입니다. `Esc`은 닫기, 두 번째 `Esc`은 검색어 지우기, 빈 검색창에서 `Backspace`는 마지막 칩 제거입니다. `Tab`으로 제거 버튼을 방문하고 필드를 벗어납니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-lookup` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-lookup` |

## 함께 보기

- [드롭다운 목록](/ko/smart/navigation/dropdown/) — 검색 없는 짧은 고정 목록
- [텍스트 필드](/ko/smart/forms/inputs/) — 같은 크기와 모양의 입력 필드
