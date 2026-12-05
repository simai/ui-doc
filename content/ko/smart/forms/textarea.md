---
title: "여러 줄 텍스트 필드"
description: "레이블, 안내 문구, 오류 메시지와 함께 댓글, 설명, 후기 등 여러 줄 텍스트를 입력받습니다."
---

# 여러 줄 텍스트 필드

:badge[sf-input-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.14.0]{variant=outline scheme=on-surface size=1/2}

여러 줄 텍스트 필드는 댓글, 작업 설명, 후기, 메시지 등 자유 형식 텍스트를 받습니다. 레이블과 도움말, 오류 메시지는 [텍스트 입력란](/ko/smart/forms/inputs/)와 같은 방식입니다.

JavaScript가 필요 없는 정적 마크업에서는 클래스 기반 [여러 줄 텍스트 필드](/ko/components/forms/textarea/)을 사용하세요.

## 예제

문의를 작성하고 ‘보내기’를 누르세요. 설명이 너무 짧으면 오류가 나타납니다. 텍스트를 추가하고 필드를 벗어나면 오류가 사라집니다. 아래 로그에서 이벤트와 제출한 값을 확인할 수 있습니다.

:::example {id="smart-components/textarea/overview" label="문의" preview=sandbox log_console=true log_open=false}
:::

레이블과 폼 필드 이름을 지정합니다.

```html
<sf-input-textarea label="무슨 일이 일어났나요?" name="details" rows="4"></sf-input-textarea>
```

## 사용 시점

- **한 줄보다 긴 자유 형식 텍스트.** 댓글, 설명, 후기, 자기소개서 등에 사용합니다.
- **내용에 따라 자라는 메시지 입력란**은 별도 블록 안에서 `flush` 모양을 사용합니다. [메시지 입력 상자](#메시지-입력-상자)를 참조하세요.

## 다른 컴포넌트를 사용할 때

- **이름, 이메일, 제목처럼 한 줄인 값**은 [텍스트 필드](/ko/smart/forms/inputs/)를 사용합니다.
- **제목, 목록, 링크가 있는 글**에는 [서식 있는 텍스트](/ko/smart/forms/rich-text/)를 사용합니다.

## 자주 하는 작업

### 레이블 도움말

`help` • [참조 문서](#속성)

`help`은 레이블 뒤에 ‘?’ 버튼을 표시합니다. 누르면 설명이 열리고 레이블 높이는 유지됩니다. 버튼 이름은 ‘자세히: 배송 요청 사항’처럼 레이블을 사용합니다. `hint`는 필드 아래에 항상 표시하는 안내입니다.

:::example {id="smart-components/textarea/help" label="레이블 옆 물음표"}
:::

### 텍스트 길이

`maxlength`, `counter`, `minlength` • [참조 문서](#속성)

`maxlength`이 있으면 최대 길이의 80%부터 글자 수를 표시합니다. 한도를 넘으면 카운터와 테두리가 오류 색으로 바뀌고 제출할 수 없습니다. 텍스트는 잘리지 않으므로 사용자가 줄일 부분을 정할 수 있습니다. `counter`는 카운터를 항상 표시합니다. `minlength`보다 짧아도 제출할 수 없습니다. [예시](#예제)처럼 오류가 나기 전에 길이 제한을 안내하세요.

:::example {id="smart-components/textarea/counter" label="글자 수"}
:::

### 내용에 따른 높이

`auto-grow`, `min-rows`, `max-rows` • 기본 `3`~`10`줄 • [참조 문서](#속성)

텍스트를 입력하면 3줄에서 10줄까지 늘고 이후에는 내부에서 스크롤됩니다. 텍스트를 지우면 줄어듭니다. 다른 범위는 `min-rows`과 `max-rows`로 지정하세요. 첫 번째 필드에 여러 줄을 입력해 보세요.

:::example {id="smart-components/textarea/auto-grow" label="내용에 따른 높이" preview=inline}
:::

한 줄의 높이는 같은 크기의 텍스트 필드 및 버튼과 같습니다. `Enter`는 줄바꿈합니다. `Enter`로 보내기는 필드 자체가 아닌 채팅 창의 동작입니다.

### 코드 및 부가 정보

`spell-check`, `wrap` • [참조 문서](#속성)

코드, 주소, 설정 파일에는 `spell-check="false"`로 맞춤법 검사를 끄세요. `wrap="hard"`는 필드 너비에 따라 화면에서 줄바꿈된 부분까지 포함해 제출합니다.

:::example {id="smart-components/textarea/code" label="오류 검사 없이 작성된 파일"}
:::

### 메시지 입력 상자

`appearance="flush"` • [참조 문서](#속성)

자체 테두리 없는 필드를 보내기 버튼과 한 블록에 배치할 수 있습니다. 블록이 테두리, 배경, 포커스를 표시하고 필드는 남은 너비 전체를 채우며 텍스트에 따라 자랍니다.

:::example {id="smart-components/textarea/flush" label="메시지 한 줄"}
:::

예제 블록은 남는 너비를 채우는 래퍼 안의 필드와 인접 버튼으로 구성한 페이지 마크업입니다. 자식에 포커스가 있으면 블록이 포커스를 표시하며 필드는 자체 링을 표시하지 않습니다. `label` 또는 `aria-label`로 필드 이름을 지정하세요.

### 상속된 값

`inherited-value`, `inherited-text`, `reset-label` • [참조 문서](#속성)

필드 자체 값이 없으면 사이트 설정의 서명이나 상위 섹션 문구 등 상속 텍스트가 적용됩니다. 빈 필드에 흐린 색과 ‘상속됨’ 표시로 나타나며 폼으로 제출되지 않습니다. 서명을 입력한 뒤 재설정 버튼을 누르면 다시 상속값을 표시합니다.

:::example {id="smart-components/textarea/inherited" label="레이블" preview=sandbox log_console=true log_open=false}
:::

## 외형

### 모양

`appearance` • 기본값 `bordered` • [참조 문서](#속성)

기본값은 테두리형입니다. 채움형은 표 위의 검색이나 필터에 사용합니다. 선택 기준은 [폼 배경과 그룹화](/ko/guide/colour/forms/#필드-스타일-선택)를 참조하세요.

:::example {id="smart-components/textarea/appearance" label="모양" preview=inline}
:::

| 값 | 사용 시점 |
|:---|:---|
| `bordered` | 모든 위치의 일반 폼에 쓰는 기본 모양 |
| `filled` | 흰 배경의 표나 목록 위 검색·필터에만 사용합니다. 같은 폼에서 테두리형과 섞지 않습니다. |
| `flush` | 자체 블록 안에 놓는 필드(예: [입력 메시지 필드](#메시지-입력-상자)) |

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

폼의 다른 필드와 같은 크기를 사용하세요. 여백과 글자 크기는 같은 크기의 한 줄 입력 필드와 일치합니다.

:::example {id="smart-components/textarea/sizes" label="크기" preview=inline}
:::

### 높이

`rows` • 기본값 `3` • [참조 문서](#속성)

`auto-grow` 없이 `rows`을 지정하면 높이가 고정됩니다. 짧은 내용은 두 줄, 상세 내용은 여섯 줄 등으로 지정하고 더 긴 글은 내부에서 스크롤합니다. `resize`으로 높이를 직접 바꾸는 손잡이를 표시할 수 있습니다.

:::example {id="smart-components/textarea/rows" label="두 줄과 여섯 줄" preview=inline}
:::

## 상태

### 사용 불가

`disabled` • [참조 문서](#속성)

비활성 필드는 편집할 수 없으며 폼으로 제출되지 않습니다.

:::example {id="smart-components/textarea/state-disabled" label="비활성 필드"}
:::

### 읽기 전용

`readonly` • [참조 문서](#속성)

이 텍스트는 읽기 전용으로 지정되어 있으며, 복사하여 사용할 수 있습니다.

:::example {id="smart-components/textarea/state-readonly" label="읽기 전용"}
:::

### 오류

`invalid`, `error-message` • [참조 문서](#속성)

오류 메시지는 텍스트를 수정해야 함을 나타냅니다. 메시지가 안내를 대체하고 필드와 연결됩니다. 페이지가 오류를 표시하고 제거합니다 ([예시](#예제) 참조).

:::example {id="smart-components/textarea/state-error" label="오류가 있는 입력란"}
:::

## 코드에서 사용하기

### 값과 이벤트

`value` • [참조 문서](#이벤트)

`<sf-input-textarea>` 안에는 전달된 `name`를 사용하는 네이티브 `<textarea>`가 있습니다. 텍스트는 `FormData`와 폼 제출에 포함되고 브라우저가 제출 전에 `required`와 길이를 검증합니다. 요소의 `value` 속성으로 현재 텍스트를 읽거나 설정합니다.

| 이벤트 | 발생 시점 |
|:---|:---|
| `input` | 텍스트가 변경될 때마다 |
| `change` | 텍스트 수락: 사람은 변한 장에서 떠났습니다. |
| `sf-field-reset` | 사람이 저장된 텍스트로 되돌렸습니다. |

`input`과 `change`는 실제 필드에서 발생해 `<sf-input-textarea>`을 통해 버블링합니다. `detail`가 없으므로 `event.target.value`에서 텍스트를 읽으세요. [예제](#예제) 아래 로그에서 확인할 수 있습니다.

```js
const details = document.querySelector('sf-input-textarea[name="details"]');
details.addEventListener('change', (event) => {
  saveDraft(event.target.value);
});
details.focus();
```

`<sf-input-textarea>` 자체의 `focus()`으로 입력 필드에 포커스를 줄 수 있어 내부 `<textarea>`을 찾을 필요가 없습니다.

## 접근성

- `label`에 보이는 레이블을 지정하면 필드에 연결되어 이름이 됩니다. `placeholder`만으로는 이름이 생기지 않습니다. 보이는 레이블이 없으면 `aria-label`을 사용하세요.
- 안내 문구와 오류 메시지는 `aria-describedby`로 필드와 연결됩니다. `invalid`이면 필드에 `aria-invalid`과 `aria-errormessage`를 지정합니다.
- `Tab`으로 필드에 진입합니다. `Enter`는 폼을 제출하지 않고 줄바꿈합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input의 필드 크기 단계(1/3, 1/2, 1, 2, 3)입니다. 텍스트 크기, 좌우 여백, 한 줄 높이가 같은 크기의 sf-input와 일치합니다. |
| `width` | 문자열 | 비어 있음 | 비어 있음, `short`, `medium`, `long` | 입력할 값의 성격에 맞춰 너비를 지정합니다. `short`는 너비 척도의 20자(`--sf-field--width-short`: 날짜, 숫자, 코드), `medium`는 28자(이름, 전화번호), `long`는 44자(경로, 이메일, 주소)입니다. 필드는 이 너비나 컨테이너 너비를 초과하지 않습니다. 글자 너비는 글자 크기, 밀도, 휴대전화 환경에 따라 달라집니다. 16px 텍스트에서는 160 / 224 / 352px, 조밀한 화면과 휴대전화에서는 140 / 196 / 308px입니다. 기본값인 빈 값은 컨테이너 전체 너비입니다. |
| `appearance` | 문자열 | `bordered` | `bordered`, `filled`, `flush` | 테두리형, 채움형 또는 `flush`입니다. 마지막 모드는 자체 블록 없이 배치되며 상위 복합 요소가 배경과 포커스를 표시합니다. |
| `label` | 문자열 | 비어 있음 | — | 필드 위에 표시할 레이블이자 필드 이름입니다. 생략하면 `aria-label`를 지정하세요. |
| `required` | 예/아니요 | 아니요 | — | 필수 필드입니다. 레이블에 필수 표시를 붙이고 필드에 `required` 제약을 설정합니다. |
| `placeholder` | 문자열 | 비어 있음 | — | 빈 필드에 흐린 색으로 보여 주는 입력 예시입니다. 첫 글자를 입력하면 사라지므로 레이블로 사용하지 마세요. |
| `autocomplete` | 문자열 | 비어 있음 | — | 브라우저 `autocomplete`와 같은 자동 완성 힌트입니다(email, tel, current-password, off). 비어 있으면 지정하지 않습니다. |
| `inputmode` | 문자열 | 비어 있음 | 빈 값, `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search` | 브라우저의 `inputmode`처럼 휴대전화 키보드를 선택합니다(numeric, decimal, tel, email, url, search). 생략하면 필드 유형에 따릅니다. |
| `minlength` | 숫자 | — | — | 브라우저의 `minlength`처럼 최소 글자 수를 지정합니다. 더 짧은 텍스트는 유효하지 않습니다. 생략하면 제한이 없습니다. |
| `maxlength` | 숫자 | — | — | 최대 글자 수입니다. 80%부터 카운터를 표시합니다. 초과하면 카운터와 테두리 색이 바뀌고 too-long 오류로 제출을 막습니다. 네이티브 maxlength와 달리 초과 텍스트를 자르지 않습니다. 생략하면 제한과 카운터가 없습니다. |
| `counter` | 예/아니요 | 아니요 | — | maxlength를 사용하면 80%에 도달하기 전에도 카운터를 표시합니다. |
| `spell-check` | 예/아니요 | 예 | — | 브라우저 `spellcheck`처럼 맞춤법 검사 여부를 설정합니다. 기본값은 켜짐입니다. 코드와 식별자에서는 끄세요. |
| `wrap` | 문자열 | `soft` | `soft`, `hard` | `soft`은 입력한 텍스트 그대로, `hard`는 너비 때문에 생긴 줄바꿈까지 제출합니다. 브라우저의 `wrap`와 같습니다. |
| `text` | 문자열 | `plain` | `plain`, `code` | plain은 일반 텍스트, code는 스크립트, robots.txt, JSON 등의 코드·설정용입니다. code는 시스템 고정폭 글꼴과 원래 줄바꿈을 사용하고 맞춤법 검사 및 자동 수정을 끄며 내부에서 가로로 스크롤합니다. 구문 강조와 자동 완성은 제공하지 않습니다. |
| `hint` | 문자열 | 비어 있음 | — | 필드 아래 안내 문구입니다. 오류가 있으면 오류 메시지로 대체합니다. |
| `help` | 문자열 | 비어 있음 | — | 레이블 뒤 물음표(sf-help-mark, 형태 C133)의 도움말입니다(C153 (8)). 레이블처럼 값보다 한 단계 작고 레이블 줄 높이를 유지합니다. 버튼 이름은 ‘자세히 보기: &lt;레이블&gt;’처럼 주제를 포함합니다. 비우면 버튼을 숨깁니다. |
| `name` | 문자열 | 비어 있음 | — | 브라우저의 `name`처럼 폼 제출에 사용할 이름입니다. |
| `rows` | 숫자 | `3` | — | 고정 높이 필드의 표시 줄 수입니다. 초과하면 내부 스크롤을 사용합니다. auto-grow 없이 지정하면 높이가 고정되고, auto-grow와 함께 지정하면 min-rows가 없을 때 최소 줄 수로 사용합니다. |
| `auto-grow` | 예/아니요 | 예 | — | min-rows와 max-rows 사이에서 내용에 따라 자라고 이후에는 내부에서 스크롤합니다(일반 폼 기본 3~10줄). auto-grow=’false’이거나 auto-grow 없이 rows를 지정하면 고정됩니다. 테두리 없는 결합형에서는 상위 컴포넌트가 크기를 정하며 명시적 auto-grow로만 자랍니다. 이때 기본은 1줄부터 제한 없음이며 min-rows, max-rows로 바꿀 수 있습니다. 지원 브라우저에서는 CSS field-sizing을 사용하고 그 밖에는 스크립트를 사용합니다. |
| `min-rows` | 숫자 | `3` | — | 자동 성장 필드의 최소 줄 수입니다. 미지정 시 rows가 있으면 그 값, 없으면 3이며 결합형은 1입니다. 한 줄은 같은 크기의 한 줄 입력 필드 높이와 같습니다. |
| `max-rows` | 숫자 | `10` | — | 내부 스크롤을 시작하기 전 최대 줄 수입니다. 기본 10이며 결합형은 제한이 없습니다. min-rows보다 작으면 min-rows로 처리합니다. |
| `resize` | 예/아니요 | 아니요 | — | 고정 높이(rows 또는 auto-grow=’false’)에서 높이를 조절하는 브라우저 손잡이를 표시합니다. 기본값은 꺼짐이며 터치 화면이나 자동 성장 필드에는 표시하지 않습니다. |
| `disabled` | 예/아니요 | 아니요 | — | 입력과 포커스를 받지 않으며 폼으로 제출되지 않습니다. 비활성 상태로 표시합니다. |
| `readonly` | 예/아니요 | 아니요 | — | 값을 읽고 선택하거나 복사할 수 있지만 변경할 수 없습니다. 폼으로 제출되며 필드 테두리 대신 영역 경계선을 표시합니다. |
| `invalid` | 예/아니요 | 아니요 | — | 값을 오류로 표시합니다. 오류 테두리와 필드의 `aria-invalid`, 아래쪽 `error-message`를 사용합니다. |
| `error-message` | 문자열 | 비어 있음 | — | 값이 잘못되면 안내 대신 필드 아래에 오류 색으로 표시할 메시지입니다. 보조 기술에도 필드의 오류 설명으로 전달합니다. |
| `mask` | 예/아니요 | 아니요 | — | 입력 마스크를 켭니다. `mask-pattern`(또는 `mask-options`)에 따라 입력하고 고정 문자는 마스크가 표시합니다. |
| `mask-pattern` | 문자열 | 비어 있음 | — | `mask`가 켜진 경우의 마스크입니다. `0`는 숫자, `a`는 문자, `*`는 임의 문자, `{...}`는 값에 남는 고정 부분, `[ ]`은 선택적 뒷부분, `\`은 다음 문자 이스케이프입니다. 나머지 문자는 화면에만 표시합니다. 예: `+{7} (000) 000-00-00`. |
| `mask-options` | 문자열 | 비어 있음 | — | `mask-pattern`로 표현할 수 없는 복잡한 마스크를 위한 JSON 설정입니다. `mask-pattern`보다 우선하며 잘못된 JSON은 무시합니다. |
| `value` | 문자열 | 비어 있음 | — | 현재 텍스트입니다. 페이지가 이 값을 쓰면 필드를 제어합니다. `value` 속성으로 입력한 문구를 읽습니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 보이는 레이블이 없을 때 실제 필드에 지정하는 접근 가능한 이름입니다. 보이는 레이블이 우선합니다. |
| `aria-labelledby` | 문자열 | 비어 있음 | — | 필드 이름을 제공하는 요소의 `id`입니다. 실제 필드에 지정합니다. |
| `inherited-value` | 문자열 | 비어 있음 | — | 고유 값이 없을 때 돌아갈 값입니다. 흐린 색과 필드 아래 ‘상속됨’ 표시로 보이고 폼 값은 여전히 비어 있습니다. 사용자가 값을 입력한 뒤 재설정 버튼을 누르면 이 상태로 돌아갑니다. |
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
| `setState(nextState: object)` | 예/아니요 | 내부 textarea에 disabled, error 또는 invalid, errorMessage, value를 적용하고 필드의 접근성 속성을 동기화합니다. value를 설정하면 input을 보냅니다. textarea가 아직 렌더링되지 않으면 false를 반환합니다. |
| `resetToInherited()` | 예/아니요 | 재설정 버튼처럼 필드를 상속값으로 되돌립니다. 취소 가능한 `sf-field-reset`를 보낸 다음 자체 값을 지우고 필드로 포커스를 옮깁니다. 재설정할 값이 없거나 필드가 비활성 또는 읽기 전용이거나 이벤트를 취소하면 `false`를 반환합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `null` | 변경된 필드에서 포커스가 벗어나 값을 확정했습니다. |
| `input` | `null` | 입력하면서 값이 변경됩니다. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 사용자가 ‘상속값으로 재설정’을 눌렀습니다. 이 이벤트는 해당 필드 전체에 공통이며 폼은 `detail.tag`로 필드를 구분합니다. 자체 값을 지우기 전에 발생하고 `preventDefault()`를 호출하면 기존 값을 유지합니다. 그 밖에는 필드를 비우고 일반 `change`를 보낸 뒤 상속값을 다시 표시하고 포커스를 받습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-input-textarea>`, 계약 `smart.input-textarea` 버전 `1.14.0` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 텍스트 필드로 읽습니다. 레이블 또는 `aria-label`가 필요합니다. `Tab`로 진입해 일반 여러 줄 텍스트처럼 편집합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-textarea` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-textarea` |

## 함께 보기

- [텍스트 필드](/ko/smart/forms/inputs/) — 한 줄의 짧은 값
- [서식 있는 텍스트](/ko/smart/forms/rich-text/) — 제목, 목록, 링크가 있는 글
- [클래스 기반 여러 줄 텍스트 필드](/ko/components/forms/textarea/) — 정적 마크업으로 구현한 같은 필드.
- 레시피: [‘설정 양식’](/ko/recipes/edit/settings-form/)
