---
title: "텍스트 필드"
description: "이름, 이메일, 비밀번호, 전화번호 또는 URL을 한 줄에 입력합니다. 레이블, 안내, 오류, 입력 마스크를 지원합니다."
---

# 텍스트 필드

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

이름, 이메일, 비밀번호, 전화번호, 웹 주소, 검색어를 입력하는 한 줄 필드입니다. 레이블, 안내 문구와 오류 메시지가 있으며 일반 필드처럼 값을 폼으로 제출합니다.

JavaScript가 필요 없는 정적 마크업에서는 클래스 기반 [텍스트 필드](/ko/components/forms/inputs/)을 사용하세요.

## 예제

신청서를 작성하고 ‘신청’을 누르세요. 비어 있는 필수 필드나 불완전한 이메일에는 오류가 나타납니다. 수정하고 필드를 벗어나면 오류가 사라집니다. 아래 로그에서 이벤트와 제출값을 확인하세요.

:::example {id="smart-components/inputs/overview" label="요청" preview=sandbox log_console=true log_open=false}
:::

레이블과 폼 필드 이름을 지정합니다.

```html
<sf-input label="업무용 이메일" name="email" input-type="email" required></sf-input>
```

## 사용 시점

- **사용자가 직접 입력하는 한 줄 값.** 이름, 이메일, 비밀번호, 전화번호, 웹 주소, 검색어에 적합합니다.
- **금액, 무게, 치수처럼 한 번에 입력하는 숫자**는 `input-type="number"`을 사용합니다. [종류](#종류)를 참조하세요.

## 다른 컴포넌트를 사용할 때

- **여러 줄 텍스트**는 [여러 줄 텍스트 필드](/ko/smart/forms/textarea/)를 사용합니다.
- **상품 수량이나 방문객 수처럼 일정 단위로 조절하는 작은 정수**는 [수량](/ko/smart/forms/quantity/)를 사용합니다.
- **정해진 옵션**이 적으면 [라디오 버튼](/ko/smart/forms/radio/), 사람이나 개체의 목록이 길면 [검색으로 선택](/ko/smart/forms/lookup/)를 사용합니다.
- **날짜 또는 시간**은 [달력](/ko/smart/forms/datepicker/)를 사용합니다.
- **국가를 선택하는 전화번호 필드**는 [국가 코드](/ko/smart/forms/country-code/)를 사용합니다.

## 자주 하는 작업

### 서명과 안내

`label`, `hint`, `help`, `placeholder`, `required`, `aria-label` • [참조 문서](#속성)

레이블은 사용자와 화면 낭독기에 필드 이름을 제공합니다. 아래의 안내 문구는 항상 보입니다. `placeholder`은 빈 필드에 보이는 형식 예시이며 입력하면 사라지므로 레이블을 대체하지 않습니다. `required`는 레이블에 별표를 표시하고 빈 값 제출을 막습니다. `help`은 레이블 높이를 유지하면서 뒤에 선택적으로 열 수 있는 ‘?’ 설명을 추가합니다.

:::example {id="smart-components/inputs/label" label="서명 및 검색" preview=inline}
:::

페이지가 레이블을 직접 출력하거나 예제처럼 도구 모음에서 보이는 레이블 없이 검색을 제공하면 `aria-label`로 실제 필드의 접근 가능한 이름을 지정하세요. 보이는 레이블이 있으면 `aria-label`는 적용되지 않습니다. 문자열 대신 `hint`과 `error` 슬롯으로 도움말 및 오류 마크업을 전달할 수 있습니다.

레이블 행에는 ['?' 기호](/ko/smart/feedback/help-mark/)용 슬롯이 없습니다. 설명을 붙인 레이블을 클래스로 구성하는 방법은 [텍스트 필드 → 레이블에 도움말이 있는 필드](/ko/components/forms/inputs/#레이블에-설명을-연결한-입력란)를 참조하세요.

### 종류

`input-type`, `autocomplete`, `inputmode` • 기본값 `input-type="text"` • [참조 문서](#속성)

타입에 따라 브라우저가 이메일·URL을 검증하고 비밀번호를 가리거나 자동 완성 및 화면 키보드를 제공합니다. 제출 전 `minlength`, `maxlength`, `pattern`도 검사합니다.

:::example {id="smart-components/inputs/types" label="종류" preview=inline}
:::

| 값 | 사용 시점 |
|:---|:---|
| `text` | 이름, 제목, 어떤 텍스트를 입력하세요. |
| `email` | 이메일: 브라우저가 주소를 확인하고, 전화는 키보드에서 ’@’를 보여줍니다. |
| `password` | 비밀번호: 특수 문자가 사용되었습니다. |
| `tel` | 전화번호: 숫자 키보드를 열며 형식은 [마스크](#마스크)로 지정합니다. |
| `url` | 웹사이트 주소: 브라우저가 유효한지 확인합니다. |
| `search` | 페이지 또는 목록 검색 |
| `number` | 한 번에 입력하는 금액·무게 등의 숫자입니다. `min`, `max`, `step`로 범위와 간격을 정합니다. |

‘−’ 및 ‘+’ 버튼으로 바꾸는 작은 정수에는 [수량](/ko/smart/forms/quantity/)를 사용하세요.

### 아이콘과 텍스트가 필드에 표시됩니다.

`icon-start`, `text-start`, `text-end`, `hint-icon` • [참조 문서](#속성)

앞 아이콘은 입력할 내용을 안내합니다. 앞 텍스트는 값에 포함되지 않는 고정 접두사(https://,, +7 등), 뒤 텍스트는 단위나 통화이고 끝 아이콘은 도움말을 나타냅니다. 시작과 끝은 쓰기 방향을 따르므로 RTL에서도 같은 마크업을 사용합니다. 사용자 콘텐츠는 `start` 및 `end` 슬롯에 넣습니다.

:::example {id="smart-components/inputs/composition" label="아이콘과 텍스트" preview=inline}
:::

아이콘은 장식이므로 의미는 레이블이나 안내에도 포함하세요.

### 길이와 카운터

`maxlength`, `counter`, `minlength` • [참조 문서](#속성)

`maxlength`이 있으면 최대 길이의 80%부터 필드 아래 행 끝에 글자 수를 표시합니다. 초과하면 카운터와 테두리가 오류색이 됩니다. `counter`는 항상 표시하며 `minlength` 미만이면 제출할 수 없습니다.

:::example {id="smart-components/inputs/counter" label="글자 수" preview=inline}
:::

### 필드 내 행동 이모지

`clearable`, `input-type`, `shortcut` • [참조 문서](#속성)

작업 아이콘은 필드 테두리 안의 끝에 배경 없이 놓입니다. 기본은 안내 색, 호버 및 누름에서는 텍스트 색입니다. 클릭 영역은 필드 높이 전체이며 포커스 링은 아이콘만 감쌉니다.

- `clearable`은 값이 있을 때 ‘지우기’ 버튼을 표시합니다. 누르면 비운 뒤 `input`와 `change`를 보내고 포커스를 입력란으로 돌려줍니다. 검색 필드(`input-type="search"`)는 기본적으로 브라우저 아이콘 대신 이 버튼을 사용합니다.
- 비밀번호 필드(`input-type="password"`)에는 ‘비밀번호 표시’ 눈 아이콘이 있습니다. 누르면 빗금 표시로 전환되고 다시 눌러 숨길 수 있습니다.
- `shortcut`은 필드 끝에 ⌘K 같은 단축키 안내를 표시합니다. 키 입력 처리는 페이지가 담당합니다.

텍스트에서 가장자리 방향으로 지우기, 필드 작업(눈), 선택 필드의 화살표 또는 달력 순서입니다. 도구 모음, 표, 창 헤더처럼 필드 밖의 버튼에는 배경이 유지됩니다.

:::example {id="smart-components/inputs/actions" label="청소, 비밀번호 및 키보드 단축키"}
:::

### 마스크

`mask`, `mask-pattern`, `mask-options` • [참조 문서](#속성)

전화번호, 문서 번호, 코드의 입력 형식을 안내합니다. 예제에서 숫자 10개를 입력하면 괄호, 공백, 하이픈이 자동 삽입됩니다.

:::example {id="smart-components/inputs/mask" label="마스크가 달린 전화기" preview=sandbox log_console=true log_open=false}
:::

패턴에서 `0`은 숫자, `a`는 문자, `*`은 임의 문자, `{…}`는 고정 부분입니다(예제의 `+{7}`). `\`은 다음 문자를 이스케이프하고 나머지 문자는 화면에만 표시합니다. 필드는 형식을 포함한 번호 `+7 (900) 123-45-67`를 저장합니다. `mask-lazy="false"`은 전체 패턴을 처음부터 보여 주고 `mask-placeholder-char`은 빈 자리 문자, `mask-options`은 JSON 문자열로 된 전체 설정입니다(숫자 마스크 `{"mask": "Number"}` 등). 문법과 숫자 설정은 [텍스트 필드](/ko/components/forms/inputs/#마스크)를 참조하세요.

마스크는 형식에 맞는 입력을 도울 뿐이므로 값은 서버에서도 검증해야 합니다.

### 상속된 값

`inherited-value`, `inherited-text`, `reset-label` • [참조 문서](#속성)

필드 자체 값이 없으면 상위 섹션 값이나 사이트 설정의 이름을 상속합니다. 빈 필드에 흐린 색과 ‘상속됨’ 문구로 보이며 폼으로 제출하지 않습니다. 새 이름을 입력하고 끝의 재설정 버튼을 누르면 상속 상태로 돌아갑니다.

:::example {id="smart-components/inputs/inherited" label="발신자 이름" preview=sandbox log_console=true log_open=false}
:::

재설정 전 취소 가능한 `sf-field-reset`이 발생합니다. 코드에서는 `resetToInherited()`로 재설정합니다.

## 외형

### 모양

`appearance` • 기본값 `bordered` • [참조 문서](#속성)

테두리형이 모든 폼에서의 기본 모양입니다. 채움형은 흰 배경에서 표나 목록 위에 있는 검색·필터에만 사용하세요. 회색 영역이나 유색 배경에서는 구분하기 어렵습니다. 한 폼에서는 두 모양을 섞지 않습니다([폼 배경과 그룹화](/ko/guide/colour/forms/#필드-스타일-선택)).

:::example {id="smart-components/inputs/appearance" label="모양" preview=inline}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

같은 크기의 필드와 버튼은 높이가 같습니다. `1/3`은 도구 모음의 작은 검색창, `3`는 홈페이지의 큰 검색창에 적합합니다.

:::example {id="smart-components/inputs/sizes" label="크기" preview=inline}
:::

### 모서리 반경

`radius` • 기본값 `default` • [참조 문서](#속성)

인접 버튼과 모서리를 맞춥니다. `rounded`은 원형 버튼 옆의 검색, `square`는 인접 컨트롤과 맞붙는 필드에 사용합니다.

:::example {id="smart-components/inputs/radius" label="모서리 반경" preview=inline}
:::

## 상태

### 사용 불가

`disabled` • [참조 문서](#속성)

비활성 필드는 편집할 수 없으며 폼으로 제출되지 않습니다.

:::example {id="smart-components/inputs/state-disabled" label="비활성 필드"}
:::

### 읽기 전용

`readonly` • [참조 문서](#속성)

단순히 읽기용으로만 추출하고 복사할 수 있으며, 해당 형식으로 유지됩니다.

:::example {id="smart-components/inputs/state-readonly" label="읽기 전용"}
:::

### 오류

`invalid`, `error-message` • [참조 문서](#속성)

잘못된 값이면 안내 대신 오류를 표시하고 필드와 연결합니다. 페이지가 오류를 설정하거나 해제합니다. 예제의 주소를 완성하고 포커스를 옮겨 보세요.

:::example {id="smart-components/inputs/state-error" label="오류가 있는 편지" preview=sandbox log_console=true log_open=false}
:::

```js
email.addEventListener('change', () => {
  const valid = email.getInputElement().checkValidity();
  email.toggleAttribute('invalid', !valid);
});
```

오류 테두리, 메시지 및 `aria-invalid`가 모두 없어지며 기본 모양으로 돌아갑니다.

## 코드에서 사용하기

### 값과 이벤트

`value`, `default-value` • [참조 문서](#이벤트)

`<sf-input>` 내부의 네이티브 `<input>`에 `name`를 전달하므로 값이 `FormData`와 폼 제출에 포함됩니다. `value`는 페이지 제어값으로 다시 그릴 때 적용합니다. `default-value`는 초기값으로만 쓰고 이후에는 사용자 입력을 유지합니다. 요소의 `value` 속성으로 현재 값을 읽거나 설정합니다.

| 이벤트 | 발생 시점 |
|:---|:---|
| `input` | 입력 중 변경될 때마다 |
| `change` | 인용된 의미: 사람이 들판에서 떠났습니다. |
| `sf-field-reset` | 사용자가 상속된 값으로 재설정하는 버튼을 누름 |

`input`과 `change`는 실제 필드 이벤트로 `<sf-input>`을 통과해 버블링합니다. `detail`는 없으며 `event.target.value`에서 값을 읽으세요. [예제](#예제) 아래 로그에서 확인할 수 있습니다.

```js
const email = document.querySelector('sf-input[name="email"]');
email.addEventListener('change', (event) => {
  console.log(event.target.value);
});
email.focus();
```

`focus()`으로 필드에 포커스를 줍니다. `getInputElement()`는 `checkValidity()` 등 메서드가 필요할 때 사용할 실제 `<input>`를 반환합니다.

## 접근성

- `label`에 레이블을 지정하면 필드와 연결되어 이름이 됩니다. `placeholder`만으로는 이름이 되지 않습니다. 페이지가 레이블을 출력하면 `aria-label`를 전달하세요.
- `aria-describedby`로 도움말과 오류를 연결합니다. `invalid`이면 필드에 `aria-invalid`과 `aria-errormessage`가 설정되며 해제하면 `aria-invalid`를 제거합니다.
- 경계의 풍경에 장식으로 사용된 배지: 이 배지가 전달하는 의미를 설명이나 힌트에 반영하세요.
- 일반 `Tab` 정지점에서 텍스트를 편집하며 키보드 작업 시 포커스 표시를 유지합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 같은 크기의 sf-button 및 sf-button-icon 높이에 맞춘 컨트롤 크기입니다. sf-input 및 검색 선택, 수량, 날짜, 코드, 색, 전화번호, 여러 줄 텍스트, 서식 텍스트, 드롭다운, 파일, 이미지 필드 모두 다섯 단계를 지원합니다. |
| `width` | 문자열 | 비어 있음 | 비어 있음, `short`, `medium`, `long` | 입력할 값의 성격에 맞춰 너비를 지정합니다. `short`는 너비 척도의 20자(`--sf-field--width-short`: 날짜, 숫자, 코드), `medium`는 28자(이름, 전화번호), `long`는 44자(경로, 이메일, 주소)입니다. 필드는 이 너비나 컨테이너 너비를 초과하지 않습니다. 글자 너비는 글자 크기, 밀도, 휴대전화 환경에 따라 달라집니다. 16px 텍스트에서는 160 / 224 / 352px, 조밀한 화면과 휴대전화에서는 140 / 196 / 308px입니다. 기본값인 빈 값은 컨테이너 전체 너비입니다. |
| `radius` | 문자열 | 비어 있음 | 비어 있음, `default`, `square`, `rounded` | `radius` 버튼과 같은 모서리 반경입니다. 빈 값과 `default`는 둥근 사각형, `square`은 직각, `rounded`는 알약형(원형 버튼 옆 검색)에 사용합니다. `--sf-input-radius`가 우선합니다. |
| `appearance` | 문자열 | `bordered` | `bordered`, `filled`, `hidden`, `plain` | 테두리형, 채움형 또는 숨김형입니다. `plain`은 테두리, 채움, 둥근 모서리 없이 텍스트를 가장자리에 맞추고 포커스 시 `primary` 색 하단선을 표시합니다. 필터 조건 창의 값 행처럼 패널 검색 영역에 넣을 때 사용합니다. |
| `label` | 문자열 | 비어 있음 | — | 위에 보이는 레이블은 값보다 한 단계 작은 글자(값 16일 때 레이블 14, 휴대전화도 14)로 표시하며 기본 필드의 이름이 됩니다(C153(1)). 없으면 `aria-label`를 지정하세요. |
| `required` | 예/아니요 | 아니요 | — | 필수 입력입니다. 레이블 색의 별표를 붙이고(C153(2), 폼에 ‘*는 필수 입력’ 안내 한 번) 네이티브 필드에 `required` 제약을 설정합니다. |
| `placeholder` | 문자열 | 비어 있음 | — | 빈 필드에 흐린 색으로 보여 주는 입력 예시입니다. 첫 글자를 입력하면 사라지므로 레이블로 사용하지 마세요. |
| `input-type` | 문자열 | `text` | `text`, `email`, `password`, `search`, `tel`, `url`, `number` | 내장 `input`의 타입은 `text`, `email`, `password`, `search`, `tel`, `url`, `number`(`min`, `max`, `step` 사용)입니다. 숫자 필드는 브라우저 기본 화살표를 숨기고 고정폭 숫자를 씁니다(C153(7)). 단위나 증감 단위가 있는 정확한 숫자에는 sf-input-quantity(`steppers="none"`)를 사용합니다. |
| `autocomplete` | 문자열 | 비어 있음 | — | 브라우저 `autocomplete`와 같은 자동 완성 힌트입니다(email, tel, current-password, off). 비어 있으면 지정하지 않습니다. |
| `inputmode` | 문자열 | 비어 있음 | 빈 값, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | 브라우저의 `inputmode`처럼 휴대전화 키보드를 선택합니다(numeric, decimal, tel, email, url, search). 생략하면 필드 유형에 따릅니다. |
| `minlength` | 문자열 | 비어 있음 | — | 브라우저의 `minlength`처럼 최소 글자 수를 지정합니다. 더 짧으면 유효하지 않으며 비워 두면 제한이 없습니다. |
| `maxlength` | 문자열 | 비어 있음 | — | 최대 글자 수입니다(C153(10), C141(1)). 80%부터 메시지 행 끝에 카운터, 초과하면 오류색 테두리와 카운터 및 `too-long`을 표시하고 제출을 막습니다. 네이티브 `maxlength`와 달리 초과 텍스트를 자르지 않습니다. 마스크 필드는 네이티브 제한을 유지합니다. 비우면 제한과 카운터가 없습니다. |
| `counter` | 예/아니요 | 아니요 | — | `maxlength`을 쓸 때 80% 이전에도 카운터를 표시합니다(C153(10), C141(1)). |
| `pattern` | 문자열 | 비어 있음 | — | 전체 값이 일치해야 하는 정규식입니다. 브라우저의 `pattern`처럼 일치하지 않으면 검증 오류가 됩니다. |
| `min` | 문자열 | 비어 있음 | — | 숫자 필드(`input-type="number"`)의 최솟값입니다. 더 작으면 오류이며 다른 타입에는 적용되지 않습니다. |
| `max` | 문자열 | 비어 있음 | — | 숫자 필드(`input-type="number"`)의 최댓값입니다. 더 크면 오류이며 다른 타입에는 적용되지 않습니다. |
| `step` | 문자열 | 비어 있음 | — | 숫자 필드의 간격입니다. 기본값은 `1`, `any`는 모든 숫자를 허용합니다. 간격에 맞지 않으면 오류이며 다른 타입에는 적용되지 않습니다. |
| `hint` | 문자열 | 비어 있음 | — | 필드 아래 안내 문구입니다. 오류가 있으면 오류 메시지로 대체합니다. |
| `help` | 문자열 | 비어 있음 | — | 레이블 뒤 ‘?’의 설명입니다(sf-help-mark, C133, C153(8)). 레이블처럼 값보다 한 단계 작고 마지막 단어 다음 `--sf-space-1/4` 간격에 배치합니다. 행 높이를 유지하며 이름은 ‘자세히: &lt;레이블&gt;’입니다. 비어 있으면 표시하지 않습니다. |
| `default-value` | 문자열 | 비어 있음 | — | 폼을 시작하거나 재설정할 때의 값입니다. 이후 입력을 제어하지 않습니다. 비어 있으면 `value`을 사용합니다. |
| `name` | 문자열 | 비어 있음 | — | 브라우저의 `name`처럼 폼 제출에 사용할 이름입니다. |
| `icon-start` | 문자열 | 비어 있음 | — | 돋보기, 봉투 등 값 앞에 표시할 아이콘입니다. 비우면 표시하지 않습니다. |
| `text-start` | 문자열 | 비어 있음 | — | 값 앞의 짧은 접두사로 `text-end`과 쌍을 이룹니다(C153(9)). 예: https://,, @, +7. 필드 여백에 안내 색으로 표시하고 필드를 설명하지만 값에 포함되지 않습니다. 비우면 표시하지 않습니다. |
| `text-end` | 문자열 | 비어 있음 | — | 필드 하단 짧은 텍스트, 값 뒤에 단위 또는 통화(kg, ₽, %)가 있을 때. 비어 있으면 텍스트 없음. |
| `shortcut` | 문자열 | 비어 있음 | — | 필드 끝에 흐린 키 모양으로 표시할 단축키입니다. `+`로 나눠 `mod+k`(Mac ⌘K, 나머지 Ctrl K), `shift+mod+p`, `/` 또는 `escape`처럼 씁니다. `mod`은 Apple의 Cmd, 다른 환경의 Ctrl입니다. 값보다 한 단계 작고 `aria-keyshortcuts`에도 기록합니다. 표시 전용이며 입력은 페이지가 처리합니다. 비우면 생략합니다. |
| `hint-icon` | 문자열 | 비어 있음 | — | 화면 오른쪽 끝에 있는 도움/정보 아이콘. 아이콘이 없는 경우. |
| `disabled` | 예/아니요 | 아니요 | — | 입력과 포커스를 받지 않으며 폼으로 제출되지 않습니다. 비활성 상태로 표시합니다. |
| `readonly` | 예/아니요 | 아니요 | — | 값을 읽고 선택하거나 복사할 수 있지만 변경할 수 없습니다. 폼으로 제출되며 필드 테두리 대신 영역 경계선을 표시합니다. |
| `clearable` | 예/아니요 | 아니요 | — | 값이 있으면 끝에 ‘지우기’ ×를 표시합니다(C123). 누르면 값을 비우고 `input`와 `change`를 보낸 뒤 포커스를 돌려줍니다. 별도 Tab 정지점이 없으며 Escape로 지울 수 있습니다. 비어 있으면 Escape를 상위로 전달합니다. 검색(`input-type` `search`)은 브라우저 지우기 버튼 대신 이 기능을 기본 제공합니다. |
| `invalid` | 예/아니요 | 아니요 | — | 페이지에서 오류로 표시합니다. 오류 테두리, 기본 요소의 `aria-invalid`과 아래 `error-message`를 설정합니다. 별도 지정이 없으면 자체 검증(C153(3))을 사용합니다. 제출 실패 시 모든 오류를 표시하고 첫 필드에 포커스를 주며 이후에는 수정한 필드를 벗어날 때 검사합니다. 유효해지면 즉시 해제합니다. 브라우저 팝업 대신 컴포넌트 문구를 표시합니다. |
| `error-message` | 문자열 | 비어 있음 | — | 값이 잘못되면 안내 대신 필드 아래에 오류 색으로 표시할 메시지입니다. 보조 기술에도 필드의 오류 설명으로 전달합니다. |
| `mask` | 예/아니요 | 아니요 | — | 입력 마스크를 켭니다. `mask-pattern`(또는 `mask-options`)에 따라 입력하고 고정 문자는 마스크가 표시합니다. |
| `mask-pattern` | 문자열 | 비어 있음 | — | `mask`가 켜진 경우의 마스크입니다. `0`는 숫자, `a`는 문자, `*`는 임의 문자, `{...}`는 값에 남는 고정 부분, `[ ]`은 선택적 뒷부분, `\`은 다음 문자 이스케이프입니다. 나머지 문자는 화면에만 표시합니다. 예: `+{7} (000) 000-00-00`. |
| `mask-lazy` | 문자열 | 비어 있음 | — | 마스크의 `true`(또는 빈 값)은 입력에 따라 고정 문자를 표시하고 `false`는 빈 자리까지 시작부터 모두 표시합니다. |
| `mask-placeholder-char` | 문자열 | 비어 있음 | — | `mask-lazy` false인 마스크의 빈 자리 문자입니다. 생략하면 기본 마스크 문자 `_`를 사용합니다. |
| `mask-options` | 문자열 | 비어 있음 | — | `mask-pattern`로 표현할 수 없는 복잡한 마스크를 위한 JSON 설정입니다. `mask-pattern`보다 우선하며 잘못된 JSON은 무시합니다. |
| `value` | 문자열 | 비어 있음 | — | 현재 값입니다. 페이지에서 쓰면 필드를 제어하고 `value` 속성으로 입력값을 읽습니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 보이는 레이블이 없을 때 화면 낭독기에 제공할 이름입니다. |
| `inherited-value` | 문자열 | 비어 있음 | — | 고유 값이 없을 때 상위 설정, 브랜드 또는 테마의 기본값을 상속합니다. 흐린 색으로 표시하고 아래에 ‘상속됨’을 알리며 폼 값은 비어 있습니다. 입력 후 재설정하면 이 상태로 돌아갑니다. 숫자 필드도 numeric 또는 decimal inputmode의 sf-input이며 같은 속성을 받습니다. |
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
| `getInputElement()` | 객체 또는 비어 있음 | 태그 안의 입력 필드를 반환합니다. 아직 렌더링되지 않았다면 `null`을 반환합니다. |
| `onInput(handler: function, options?: object\|boolean)` | 객체 | 태그의 `input`를 구독합니다. 태그를 반환합니다. |
| `onChange(handler: function, options?: object\|boolean)` | 객체 | 태그의 `change`를 구독합니다. 태그를 반환합니다. |
| `onKeyUp(handler: function, options?: object\|boolean)` | 객체 | 태그의 `keyup`를 구독합니다. 태그를 반환합니다. |
| `onKeyDown(handler: function, options?: object\|boolean)` | 객체 | 태그의 `keydown`를 구독합니다. 태그를 반환합니다. |
| `onFocus(handler: function, options?: object\|boolean)` | 객체 | 태그의 `focusin`를 구독합니다. 태그를 반환합니다. |
| `onBlur(handler: function, options?: object\|boolean)` | 객체 | 태그의 `focusout`를 구독합니다. 태그를 반환합니다. |
| `resetToInherited()` | 예/아니요 | 재설정 버튼처럼 필드를 상속값으로 되돌립니다. 취소 가능한 `sf-field-reset`를 보낸 다음 자체 값을 지우고 필드로 포커스를 옮깁니다. 재설정할 값이 없거나 필드가 비활성 또는 읽기 전용이거나 이벤트를 취소하면 `false`를 반환합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `null` | 필드를 벗어나 값을 확정했습니다. `detail`은 없습니다. |
| `input` | `null` | 입력 중 값이 바뀌었습니다. `detail`은 없습니다. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 사용자가 ‘상속값으로 재설정’을 눌렀습니다. 이 이벤트는 해당 필드 전체에 공통이며 폼은 `detail.tag`로 필드를 구분합니다. 자체 값을 지우기 전에 발생하고 `preventDefault()`를 호출하면 기존 값을 유지합니다. 그 밖에는 필드를 비우고 일반 `change`를 보낸 뒤 상속값을 다시 표시하고 포커스를 받습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-input>`, 계약 `smart.input` 버전 `1.17.1` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 텍스트 필드로 읽습니다. 레이블 또는 `aria-label`가 필요합니다. `Tab`로 진입해 일반 텍스트처럼 편집합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input` |

## 함께 보기

- [여러 줄 텍스트 필드](/ko/smart/forms/textarea/) — 여러 줄 텍스트
- [달력](/ko/smart/forms/datepicker/) — 날짜 선택
- [클래스 내의 텍스트 필드](/ko/components/forms/inputs/) — 정적 마크업으로 구현한 같은 필드.
- 레시피: [‘복사’](/ko/recipes/notify/copy/), [‘양식이 있는 창’](/ko/recipes/edit/dialog-form/), [’목록 상의 패널’](/ko/recipes/find/list-toolbar/), [‘양식 저장과 오류 처리’](/ko/recipes/edit/save-and-errors/), [‘레코드 목록’](/ko/recipes/find/resource-list/), [‘삭제’](/ko/recipes/remove/delete/), [‘서랍 패널의 필터’](/ko/recipes/find/filter-drawer/), [‘설정 양식’](/ko/recipes/edit/settings-form/)
