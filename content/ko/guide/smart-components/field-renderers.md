---
title: "속성 타입별 필드"
description: "SF.fieldRenderers는 속성 타입에 맞춰 상세 보기, 편집, 표 셀 및 필터에 값을 표시하고 변경 사항을 호스트로 전달합니다."
---

# 속성 타입별 필드

문자열, 숫자, 날짜, 목록 선택, 레코드 참조, 파일, 색상 같은 레코드 속성은 카드와 표의 행, 필터 창 어디에서든 일관되게 표시됩니다. 이를 담당하는 것이 속성 타입별 렌더링 함수 모음 `SF.fieldRenderers`입니다. 이 모음은 데이터를 저장하거나 서버에 접근하지 않습니다. 호출하는 컴포넌트나 페이지, 즉 호스트가 값과 요청 응답을 제공합니다.

> 이 설명은 사이트 빌드에 사용한 릴리스의 구현을 기준으로 합니다. 표준에서 값을 표시하기만 하는 셀은 클래스 기반 마크업을 사용합니다. 편집할 때만 스마트 요소를 생성하며 셀에 쓰는 작업은 `settle`을 기다립니다. [셀에 쓰기](/ko/guide/smart-components/entries/#셀에서-값-수정하기)를 참조하세요.

## 모음의 구성

각 속성 타입은 최대 네 가지 모드를 지원합니다.

- **보기** — 편집하지 않고 레코드 카드에 값을 표시합니다.
- **편집** — 폼 컨트롤로 값을 변경합니다.
- **셀** — 표의 행에 값을 표시합니다.
- **필터** — 이 속성으로 필터링할 컨트롤을 필터 창에 표시합니다.

표 `<sf-view-table>`은 셀과 필터를, 레코드 카드 `<sf-view-properties>`는 보기와 편집 모드를 사용합니다. 두 컴포넌트 모두 `view` 세트에 포함됩니다([데이터 뷰](/ko/sets/view/table/), [속성 뷰](/ko/sets/view/properties/)). 이 컴포넌트 없이 필드를 그리는 페이지도 같은 함수를 직접 호출할 수 있습니다.

모음은 `window.SF.fieldRenderers`에 등록됩니다.

| 항목 | 내용 |
|:---|:---|
| `renderViewField(field, value, host, options)` | 보기 템플릿 |
| `renderEditField(field, value, host, options)` | 편집 템플릿 |
| `renderCellField(field, value, host)` | 표 셀의 콘텐츠 |
| `renderFilterField(field, host)` | 필터 컨트롤 템플릿 |
| `FILTER_RENDERERS` | 속성 타입 또는 필터 컨트롤 이름으로 찾는 필터 함수 |
| `dateTime` | 날짜·시간 및 시각의 읽기와 쓰기: `split`, `compose`, `normalizeTime`, `splitTime`, `composeTime` |
| `registry` | 템플릿, 매개변수 및 모드를 포함하는 속성 타입 목록 |

## 모음을 사용할 수 있는 시점

이 모음에는 태그가 없으므로 페이지 마크업만으로는 로드되지 않습니다. 자체 사본을 포함한 `view` 세트의 `<sf-view-table>`, `<sf-view>` 및 `<sf-view-properties>` 파일과 스마트 컴포넌트 기본 경로 `SF.Loader.smartPath`의 별도 릴리스 파일 `smart/field-renderers/js/field-renderers.js`가 모음을 등록합니다.

`SF.whenFieldRenderers()`은 이 모음으로 이행되는 Promise를 반환합니다. 페이지에 모음이 없으면 스마트 컴포넌트 기본 경로에서 파일을 한 번 로드합니다. `SF.Loader.minified`이면 `.min.js` 접미사가 붙은 파일을 사용합니다. 어느 파일에서든 모음을 등록하면 `document`에 `sf-field-renderers-ready` 이벤트를 보내고 Promise가 해당 모음으로 이행됩니다. 스크립트를 직접 연결하거나 타이머로 등록 여부를 확인할 필요가 없습니다.

```js
const set = await SF.whenFieldRenderers();
```

Loader가 시작되면 `SF.whenFieldRenderers`을 사용할 수 있습니다. 먼저 실행되는 스크립트는 `await SF.ready`를 기다립니다.

Promise는 페이지 언어의 어휘가 준비되면 이행되지만, 기다리는 시간은 최대 `SF_BOOT_CONFIG.languageWait`밀리초(기본 800)입니다. 어휘 도착 전에는 `registry`의 타입·템플릿 이름(`label.ru`)이 영어로 반환됩니다. 이 이름을 자체 마크업에 쓰는 페이지는 `await SF.whenFieldRenderers()` 이후 그리며, 어휘가 나중에 도착하면 다시 그립니다. `SF.language.onChange(listener)`는 페이지 어휘가 변경될 때마다 알립니다.

## 필드 설명

모든 함수의 첫 인수는 일반 객체인 필드 설명 `field`입니다. 타입은 `propertyType`, `type`, `dataType` 순으로 처음 지정된 키에서 가져옵니다. 필터는 먼저 `filter.control`를 확인하며 타입이 없으면 텍스트 검색을 표시합니다. 나머지 키는 다음과 같이 사용합니다.

| 키 | 기능 |
|:---|:---|
| `key` | 필드 이름. 폼 요소는 `sf_field_<key>` 형식의 `name`을, 필터는 `sf_filter_<key>`을 받습니다. |
| `label` | 레이블. 편집 요소의 `aria-label` 또는 `label` 및 색상 레이블에 사용합니다. |
| `template` | 타입 템플릿. 숫자에는 `stepper`, `scale`, `meter`, 단일 선택에는 `buttons`, 다중 값에는 `checklist` 및 `badges`, 파일에는 `image`, `image_card`, `image_list`를 사용합니다. 생략하면 타입의 기본 템플릿을 적용합니다([속성 타입](#속성-타입) 표 참조). |
| `templateParams` | 템플릿 매개변수. `size`, `swatches`, `trueText` 및 `falseText`, `badge`, `language`은 아래 각 행에서 설명합니다. |
| `options` | 선택지(`{value, label}`). 레이블 색상은 `color`(Framework 색상 스킴 또는 16진 색상)입니다. `options`이 없으면 `filter.options`, 그다음 `constraints.options`를 사용합니다. |
| `required` | 문자열, 텍스트, 숫자, 날짜, 목록 선택, 레코드 선택 및 코드 편집 요소의 `required` 속성입니다. 불리언 필드는 ‘저장’ 버튼이 있는 폼에서 두 버튼 대신 체크박스를 사용하고, 즉시 적용 방식(`apply: 'instant'`)에서는 스위치를 사용합니다. 색상 필드에서는 지우기를 금지합니다. |
| `readonly` | 모든 타입의 `true`. `renderEditField`는 비활성 폼 요소 대신 보기 모드와 같은 결과를 반환합니다. |
| `unit` | 보기 모드에서 숫자 뒤에 붙일 단위 |
| `placeholder` | 빈 문자열·텍스트·레코드 선택 필드 및 단일·다중 선택 드롭다운에 표시할 안내 문구 |
| `mask` | 기본 문자열의 입력 마스크(레코드 뷰 포트 1.16.0). [입력 필드](/ko/smart/forms/inputs/)의 `mask-pattern` 패턴을 사용합니다. `phone` 및 `password` 타입은 마스크를 사용하지 않습니다. |
| `nullable` | 마스크가 있는 문자열의 `false`. 지운 필드는 `null` 대신 `""`를 전달합니다. |
| `templateParams.size` | `buttons` 템플릿 선택 컨트롤의 크기 단계(`1/2`, `1` 또는 `2`). 생략하면 패널 크기를 따릅니다. |
| `searchPlaceholder` | 레코드 선택에서 검색 안내 문구 |
| `multiple` | 파일 필드에서 여러 파일 허용 |
| `accept`, `formats`, `uploadText`, `uploadHint`, `uploadSupportingText` | 파일 업로드 영역의 제한과 문구 |
| `templateParams.swatches` | 색상 팔레트. 편집 시 색상 견본 및 필터 선택지를 제공합니다. |
| `inheritedValue` | 자체 색상을 선택하기 전까지 테마에서 상속하는 색상 |
| `templateParams.trueText`, `templateParams.falseText` | 불리언 필드의 ‘예’와 ‘아니요’ 문구. `labels.true` 및 `labels.false`도 지원합니다. |
| `templateParams.badge` | 보기와 셀에서 값 레이블의 모양. 기본값은 `tonal`입니다. 선택지에서 `true`는 레이블, `false`은 색상 원입니다. |
| `templateParams.language` | `include` 타입에서 사용할 코드 언어 및 `data-language` 속성 |
| `filter` | 필터 설정: `control`, `operators`, `defaultOperator`, `options`, `searchable` |

`constraints`에서는 `constraints.options`만 읽습니다.

## 타입별 값

두 번째 인수는 필드 값입니다. 단순 값은 `{value, text}` 형태로 전달할 수 있습니다. `value`는 데이터이고 `text`은 호스트가 이미 서식화한 표현입니다. 보기 모드에는 `text`를 표시합니다. 눈금을 그릴 때는 실제 `value` 값이 필요합니다.

| 타입 | 값 |
|:---|:---|
| `string`, `text`, `include` | 문자열 |
| `email` | 이메일 주소 문자열(예: `name@example.com`). 보기와 셀에서 주소를 `mailto:` 링크로 표시합니다. |
| `password` | `{set: true}` 또는 `{set: false}`. 호스트는 실제 비밀번호를 전달하지 않습니다. |
| `number` | 숫자 또는 십진 문자열(`"1500.50"`). `scale` 템플릿은 0~100 범위를 사용하며 범위를 벗어나면 텍스트로 표시합니다. |
| `date` | `YYYY-MM-DD` 날짜 문자열 또는 날짜·시간 문자열. 편집 시 날짜만 바꾸고 시간을 보존합니다. |
| `datetime` | ISO 8601 날짜·시간(`2026-11-15T10:30:00`). 초, 소수 초 및 시간대를 포함하거나 생략할 수 있습니다. 날짜만 있는 `YYYY-MM-DD`도 읽습니다. |
| `time` | 시각 `HH:mm`. 호스트가 초를 저장하면 소수 초가 포함된 `HH:mm:ss`입니다. |
| `boolean` | `true` 또는 `false`. 값이 없으면 ‘미설정’입니다. |
| `choice` | `options` 중 하나의 값 |
| `choices` | `options`에 포함된 값의 배열. `badges` 템플릿의 셀에서는 항목이 `{value, text}`일 수 있습니다. |
| `user` | `{value, label, avatarText, href}` |
| `record`, `relation` | `{value, label, href}`. 레코드를 열 수 있을 때만 `href`를 포함합니다. |
| `lookup` | `{value, label}`. `multiple`이면 이런 객체의 배열입니다. 값에서 바로 열리는 대상은 없습니다. |
| `file` | `{label, mime, href, size}` 또는 이러한 객체의 배열. `label` 대신 `name`, `mime` 대신 `mimeType`를 사용할 수 있습니다. 셀에는 `label`이 필요합니다. |
| `color` | 색상 문자열(예: `#1d4ed8`) |

사람이나 레코드의 이름은 호스트가 완성된 텍스트로 전달합니다. 렌더러가 식별자를 이름으로 변환하지 않습니다.

`money`, `percent`, `items`, `complex` 및 `ru.requisites`의 보기와 편집은 `view` 세트(`sf-view-properties`, `sf-view-flow`)가 담당합니다. 필드 렌더러는 이 타입에서 셀과 필터만 그립니다. 금액은 `{amount, currency}` 또는 `currency`을 지정한 단일 금액(예: ‘1,500.50 ₽’), 백분율은 십진 문자열(예: ‘12.5%’), 행은 행 수(예: ‘3행’)입니다. 숫자는 부동소수점 수 대신 십진 문자열로 전달합니다.

## 함수의 반환값

`renderViewField(field, value, host, options)`은 Lit 템플릿을 반환합니다. 표시할 내용이 없으면 `SF.nothing`, 해당 타입에 보기 기능이 없으면 `null`을 반환합니다. `host` 인수는 선택 사항입니다.

`renderEditField(field, value, host, options)`은 Lit 템플릿을 반환합니다. 해당 타입에 편집 기능이 없거나 호스트에 `setFieldValue`이 없으면 `null`를 반환합니다. `readonly: true`인 필드는 보기 템플릿을 반환합니다. 레코드 선택(`user`, `record`, `relation`)은 호스트가 후보를 제공하는 기능(`getFieldOptionsPage` 및 `loadFieldOptions`)을 지원하지 않거나 제공하지 않는다고 응답하면(`status: 'unsupported'`) `null`을 반환합니다.

페이지 컨테이너에 템플릿을 그릴 때는 `SF.render(template, container)` 함수를 사용합니다. `options.size`는 요소의 크기 단계로 `'1/2'` 또는 기본값 `'1'`입니다. 보기 모드에서는 레이블, 링크 및 아바타의 행(`line`)을 지정합니다.

`choices` 필드의 보기 모드에서 각 값은 텍스트 전체 너비를 차지하는 `<sf-tag>` 레이블입니다. 한 줄에 들어가지 않으면 줄바꿈하고 너비를 억지로 줄이지 않으므로 값이 백 개여도 좁은 열에서 읽을 수 있습니다. 긴 목록을 접는 기능은 없습니다. 레코드 카드에서 보기 필드 자체가 그룹 편집을 여는 버튼이므로 그 안에 또 다른 컨트롤을 둘 수 없기 때문입니다.

`choices` 필드의 편집 방식은 목록 길이에 따라 다릅니다. 12개 이하는 여러 항목을 선택하는 드롭다운을 사용합니다. 13개부터는 체크박스 목록을 사용하며, 너비가 충분하면 두 열, 좁으면 한 열로 배치합니다. 선택값을 모두 볼 수 있고 긴 목록 때문에 중첩 스크롤이 생기지 않습니다. 템플릿을 명시하면 길이에 상관없이 `template: 'checklist'`는 체크박스, `template: 'dropdown'`은 드롭다운을 사용합니다.

날짜·시간(`datetime`)은 [달력](/ko/smart/forms/datepicker/) `<sf-input-date mode="datetime">` 필드 하나로 편집합니다. 달력 아래에 시간 입력 행이 있고 ‘15.11.2026 10:30’과 같은 값을 입력합니다. 다른 필드와 같은 크기를 사용하며 접근 가능한 이름은 필드 레이블입니다. 시각(`time`)은 같은 요소에 `mode="time"`를 지정해 시간 행만 표시하며 ‘10:30’처럼 입력합니다. `min` 및 `max`은 경계값을 정합니다. 날짜·시간에는 ISO 날짜 또는 날짜·시간, 시각에는 `HH:mm`을 사용합니다. `step`는 1~60 범위의 분 단위 간격입니다.

- 사용자가 건드리지 않은 필드는 아무 값도 전달하지 않습니다.
- 날짜를 바꿔도 기존 시간의 초와 시간대까지 유지합니다. 시간을 바꾸면 기존 시간대를 보존합니다. 새 값에는 시간대가 없으며 호스트의 로컬 시간입니다. 시각 필드에서 같은 분을 선택하면 원래 문자열을 그대로 쓰고 다른 분을 선택하면 저장 형식을 유지합니다(호스트가 초를 저장하면 `HH:mm:00`).
- 필드를 지우면 `null`을 전달하고 원래 값으로 돌아가면 변경이 없음을 뜻하는 `undefined`를 전달합니다.
- 요소는 완전한 값만 허용합니다. 날짜에는 항상 시간이 있으며, 텍스트를 유효한 값으로 읽을 수 없으면 이전 값을 복원합니다. 미완성 값은 호스트로 전달하지 않습니다.

필드를 직접 그리는 호스트도 같은 `SF.fieldRenderers.dateTime` 함수로 값을 읽고 씁니다.

| 함수 | 기능 |
|:---|:---|
| `split(value)` | 값을 `{date, time, rest, zone, known}`로 파싱합니다. `known: false`는 날짜·시간 값이 아님을 뜻합니다. |
| `compose(stored, {date, time})` | 저장할 값을 구성합니다. `{value}` 또는 `{error}`이며 결과는 `dateMissing`, `dateInvalid`, `timeMissing`, `timeInvalid`입니다. |
| `normalizeTime(text)` | `HH:mm` 형식의 시각, 빈 입력에 대한 빈 문자열 또는 시각이 아닐 때 `null`를 반환합니다. |
| `splitTime(value)` | `split`이 날짜·시간을 파싱하는 방식으로 시각을 파싱합니다. |
| `composeTime(stored, text)` | 저장할 시각을 구성합니다. `{value}`(`null`는 지우기) 또는 `{error: 'timeInvalid'}`입니다. |

```js
const {split, compose} = SF.fieldRenderers.dateTime;
const stored = split('2026-11-15T10:30:00+03:00');
compose(stored, {date: '2026-11-16', time: '10:30'});
// {value: '2026-11-16T10:30:00+03:00'}
compose(stored, {date: '2026-11-16', time: ''});
// {error: 'timeMissing'}
```

`password`은 비밀번호 타입이며 렌더러가 저장된 비밀번호를 표시하는 일은 없습니다. 호스트는 실제 비밀번호 대신 `{set: true}` 또는 `{set: false}` 플래그를 전달합니다. `null` 및 누락된 값은 ‘미설정’으로 읽습니다. 보기, 셀 및 `readonly: true` 필드에는 페이지 언어로 ‘설정됨’ 또는 ‘미설정’만 표시합니다. 편집 시 빈 비밀번호 필드(`autocomplete="new-password"`)와 ‘비밀번호 표시’ 버튼을 제공합니다. 버튼은 입력 중인 텍스트의 가시성을 전환하고 다음 동작에 맞게 ‘비밀번호 표시’ 또는 ‘비밀번호 숨기기’로 이름이 바뀝니다. 기존 비밀번호가 있으면 새 비밀번호 입력 시 대체됨을 안내하고 `required`은 적용하지 않습니다. 필드를 비워 두면 기존 비밀번호가 유지됩니다. 사용자가 입력할 때만 `setFieldValue`을 호출하며 손대지 않은 필드는 아무것도 보내지 않습니다. 따라서 저장 시 기존 비밀번호를 지우거나 다시 보내지 않습니다. 이 필드로 기존 비밀번호를 삭제할 수는 없습니다.

```js
const set = await SF.whenFieldRenderers();
const changes = {};
const host = {
  setFieldValue(field, value) {
    // undefined: 사용자가 입력을 지우면 저장 대상에서 키를 제외합니다.
    if (value === undefined) delete changes[field.key];
    else changes[field.key] = value;
  },
};
const field = {key: 'secret', label: '저장소 비밀번호', propertyType: 'password'};
SF.render(set.renderEditField(field, {set: true}, host), document.querySelector('#secret'));
```

**마스크가 있는 문자열.** `mask` 키가 있는 기본 문자열은 해당 패턴을 적용한 [입력 필드](/ko/smart/forms/inputs/)로 편집합니다. 호스트는 마스크의 고정 기호를 포함해 사용자가 보는 그대로의 텍스트를 받습니다. 빈 필드는 `null`을 전달하며 `nullable: false`이면 빈 문자열을 전달합니다. 미완성 입력은 값으로 확정하지 않습니다. 렌더러가 호스트에 `setFieldError(field, “필드를 모두 입력하세요”)`를 알리고 입력한 텍스트를 전달하며 포커스가 떠나면 필드 자체에 오류를 표시합니다. `setFieldError`이 없는 호스트에는 `undefined`을 전달해 저장 키를 제외합니다. 입력을 마치면 오류를 해제합니다.

**`buttons` 템플릿으로 선택하기.** 뷰, 수준, ‘예/아니요/미정’처럼 짧은 목록은 선택지마다 버튼이 하나인 [세그먼트 컨트롤](/ko/smart/actions/segmented/) 하나로 편집합니다. Tab으로 진입하고 방향키로 이동하며 선택합니다. 스페이스와 Enter로도 선택할 수 있습니다. 스크린 리더에는 라디오 그룹입니다. 너비가 부족하면 줄을 바꾸며 드롭다운으로 교체하지 않습니다. 창 너비에 따라 컨트롤을 바꾸면 서로 다른 필드가 되기 때문입니다. 크기 단계는 `size`(`1/2`, `1`, `2`)으로 지정하며 생략 시 패널 크기를 따릅니다. 그룹 트랙은 같은 크기의 버튼과 높이가 정확히 같아 이웃 필드와 한 줄에 맞습니다. 값은 원래 타입으로 반환합니다. 선택지의 값이 숫자였다면 ‘2’를 선택해도 호스트에 숫자 `2`을 보냅니다. 선택한 버튼을 다시 누르면 선택 필드는 값을 비우고(`null`) 필수 필드는 선택을 유지합니다. `readonly: true` 필드는 선택 상태를 표시하되 다른 버튼을 누를 수 없고, 비활성 필드는 그룹 전체가 비활성화됩니다.

`renderCellField(field, value, host)`은 호스트가 표에 전달하는 것과 같은 형식의 셀 콘텐츠를 반환합니다. 문자열, `{component: {type, props}}` 객체 또는 이러한 값의 배열이며 색상과 코드는 Lit 템플릿으로 반환합니다. `null`은 ‘값을 그대로 표시’를 뜻합니다. 셀 요소는 표 행 높이가 커지지 않도록 크기 대신 `1/2` 행을 사용합니다.

`renderFilterField(field, host)`은 필터 컨트롤의 템플릿을 반환합니다. `FILTER_RENDERERS`에는 같은 함수가 속성 타입 및 필터 컨트롤 이름(`range`, `date-range`, `multi-select`, `single-select`, `entity-multi-select`, `entity-single-select`)을 키로 등록되어 있습니다.

## 호스트와 변경 사항

렌더러 모음은 자체 이벤트를 내보내지 않습니다. 편집 요소가 해당 폼 컨트롤의 `change` 이벤트(문자열, 텍스트, 숫자, 코드에는 `input`도 해당)를 수신해 `host.setFieldValue(field, value)`을 호출합니다. 호스트는 값을 저장하고 언제 다시 그릴지 결정합니다.

| 타입 | `setFieldValue`이 받는 값 |
|:---|:---|
| `string`, `text`, `include` | 문자열. 마스크가 있으면 고정 기호를 포함해 화면에 보이는 문자열 |
| `email` | 양끝의 공백을 제거한 이메일 주소 문자열. 이메일 주소 형식이 아니면 ‘이메일 주소를 입력하세요’ 오류를 표시합니다. `setFieldError`이 있는 호스트에는 주소와 오류를 함께 전달하고 없으면 `undefined`를 전달합니다. |
| `password` | 입력한 비밀번호 또는 입력을 지우면 `undefined` |
| `number` | 숫자 또는 필드를 비우면 `null`. 문자열로 받았거나 `precision`를 선언한 숫자는 부동소수점 수 대신 십진 문자열(`"1500.50"`)로 전달하며, 허용된 소수 자릿수를 넘는 입력은 받지 않습니다. `stepper` 템플릿은 [수량 필드](/ko/smart/forms/quantity/)의 숫자를 사용합니다. 간격은 `step`, 경계는 `min`과 `max`입니다. 소수 자릿수는 `precision`, 없으면 `step`, 둘 다 없으면 두 자리입니다. 정수에는 소수부가 없습니다. |
| `date` | 날짜 문자열. 날짜·시간 값에는 기존 시간을 유지합니다. |
| `datetime` | ISO 8601 날짜·시간 문자열. 필드를 지우면 `null`, 원래 값으로 되돌아가면 `undefined` |
| `time` | 시각 문자열. 필드를 지우면 `null`, 원래 값으로 되돌아가면 `undefined` |
| `boolean` | `true` 또는 `false`. 선택 필드이면 `null`도 가능 |
| `choice` | 선택지의 값. `buttons` 템플릿에서 선택한 버튼을 다시 누르면 `null`도 가능 |
| `choices` | 값 배열 |
| `user`, `record`, `relation` | 선택한 레코드의 `{value, label}` 또는 `null` |
| `lookup` | 선택한 항목의 `{value, label}` 또는 `null`. `multiple`이면 배열 |
| `file` | 제거 후 남은 파일: 배열, 파일 하나 또는 `null`. 단일 파일의 `image` 템플릿은 [이미지 필드](/ko/smart/forms/image-field/)로 편집합니다. `file`에 `File`를 담은 파일과 `href`의 주소를 전달하거나 ‘제거’ 후 `null`을 전달합니다. |
| `color` | 색상 문자열 |

그 밖의 호스트 메서드는 선택 사항입니다. 각 메서드가 다음 기능을 활성화합니다.

| 호스트 메서드 | 용도 |
|:---|:---|
| `formatFieldValue(field, value)` | 보기 모드 및 날짜·숫자 셀에서 값을 자체 형식으로 표시합니다. 문자열 또는 아무것도 반환하지 않습니다. |
| `getFieldText(key)` | ‘예’, ‘다시 시도’, ‘더 불러오기’ 등 렌더러의 문구를 재정의합니다. |
| `setFieldError(field, message)` | 렌더러가 직접 표시한 필드 오류 메시지(마스크가 있는 문자열). `null`은 오류가 해소되었음을 뜻합니다. |
| `getFieldOptionsPage(field)` | 레코드 선택 후보 한 페이지: `{items, status, nextCursor}` |
| `loadFieldOptions(field, {cursor, search})` | 다음 페이지 또는 검색 요청 |
| `getFieldOptionSearch(field)`, `setFieldOptionSearch(field, text)` | 레코드 선택의 검색어 |
| `startFieldUpload(field, items)`, `getFieldUploads(field)` | 파일 전송. 두 메서드가 모두 없으면 업로드 영역을 제공하지 않습니다. |
| `retryFieldUpload(field, index)` | 파일 업로드 재시도 |

필터의 호스트는 표 필터 창의 상태를 관리합니다. 값을 읽고 갱신할 때는 `getFilterControlValue(key)`와 `patchTempFilterValue(key, {value, values, operator, currency})`를 사용합니다. `values`는 `in` 조건에 붙여 넣은 값의 목록입니다. 여러 통화를 지원하는 금액 필드에서는 `currency`가 통화를 지정합니다. 연산자 식별자는 `not_empty`, `last_days`, `next_days`처럼 `snake_case`로 작성합니다. 연산자 레이블은 `getFilterOperatorLabel(operator)`로 가져옵니다. 선택지 목록에는 `getVisibleFilterOptions(field)`와 `renderFilterOption(field, option)`, 선택지 검색에는 `getFilterOptionSearch(key)`와 `patchTempFilterOptionSearch(key, search)`, 서버에서 가져오는 선택지에는 `getEndpointFilterPage(field)`와 `loadEndpointFilterPage(field, cursor, search)`를 사용합니다. `host.size`는 필터 컨트롤의 크기 단계를 설정합니다.

## 호출 방법

### 읽기용 값

```js
const set = await SF.whenFieldRenderers();
const field = {key: 'weight', label: '무게', propertyType: 'number', unit: 'kg'};
SF.render(set.renderViewField(field, 2.5), document.querySelector('#weight'));
```

### 편집 필드

```js
const values = {title: 'SIMAI 결제'};
const host = {
  setFieldValue(field, value) {
    values[field.key] = value;
  },
};
const field = {key: 'title', label: '이름', propertyType: 'string', required: true};
SF.render(set.renderEditField(field, values.title, host, {size: '1/2'}), document.querySelector('#title'));
```

### 셀

```js
const status = {key: 'status', propertyType: 'choice', options: [
  {value: 'live', label: '게시됨', color: 'success'},
]};
set.renderCellField(status, 'live');
// {component: {type: 'badge', props: {line: '1/2', text: '게시됨', appearance: 'tonal', scheme: 'success'}}}
```

### 예제: 보기, 편집 및 셀

페이지는 `SF.whenFieldRenderers()`로 렌더러 모음을 받아 보기 필드 네 개와 편집 필드 두 개를 그립니다. 그 아래에서 호스트가 받은 값과 셀 콘텐츠를 확인할 수 있습니다.

:::example {id="guide/field-renderers/overview" label="보기"}
:::

각 타입과 템플릿의 보기 및 편집 모드는 [속성 타입 갤러리](/ko/guide/smart-components/property-types/)에서 확인할 수 있습니다.

## 속성 타입

이 표는 릴리스 레지스트리, 즉 페이지가 `SF.fieldRenderers.registry`에서 받는 목록 `node scripts/build-property-types-reference.mjs`로 생성합니다. 표를 직접 수정하면 다음 검사에서 릴리스와 불일치하게 됩니다.

모드 열의 ‘보기’와 ‘편집’은 해당 타입 전용 표시 방식과 편집 컨트롤의 유무를 뜻합니다. ‘셀’과 ‘필터’에서 ‘전용’은 해당 타입 전용 함수가 있음을, ‘텍스트’는 전용 함수가 없음을 뜻합니다. 후자의 경우 셀은 값을 그대로 표시하고 필터는 텍스트를 검색합니다.

| 타입 | 이름 | 템플릿 | 매개변수 | 보기 | 편집 | 셀 | 필터 |
|:---|:---|:---|:---|:---|:---|:---|:---|
| `string` | 문자열 | `input` — 입력 필드(기본값) | `placeholder`, `mask`, `nullable`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `phone` | 전화번호 | `phone_input` — 국가 코드가 있는 전화번호(기본값) | `defaultCountry`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `password` | 비밀번호 | `input` — 숨김 입력 필드(기본값) | `placeholder`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `url` | 웹 주소 | `input` — 주소 필드(기본값) | `placeholder`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `email` | 이메일 | `input` — 이메일 주소 필드(기본값) | `placeholder`, `autocomplete`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `link` | 텍스트가 있는 링크 | `link` — 링크(기본값) | `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `ru.inn` | 납세자 식별번호 | `input` — 숫자 입력 필드(기본값) | `holder`, `placeholder`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `text` | 텍스트 | `textarea` — 여러 줄 입력 필드(기본값) | `placeholder`, `required`, `readonly` | 있음 | 있음 | 텍스트 | 전용 |
| `html` | 서식 있는 텍스트 | `editor` — 편집기(기본값) | `placeholder`, `required`, `readonly` | 있음 | 있음 | 전용 | 텍스트 |
| `number` | 숫자 | `input` — 숫자 입력 필드(기본값), `stepper` — ‘−’ 및 ‘+’ 버튼, `scale` — 수준 눈금, `meter` — 한도 대비 비율 | `decimals`, `unit`, `min`, `max`, `step`, `precision`, `low`, `high`, `optimum`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `date` | 날짜 | `datepicker` — 달력 날짜 필드(기본값) | `min`, `max`, `format`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `datetime` | 날짜 및 시간 | `datepicker` — 날짜·시간 필드(기본값) | `min`, `max`, `step`, `format`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `time` | 시각 | `timepicker` — 시각 필드(기본값) | `min`, `max`, `step`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `boolean` | 예 또는 아니요 | `switch` — 스위치(기본값), `checkbox` — 체크박스, `buttons` — ‘예/아니요’ 버튼 | `trueText`, `falseText`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `choice` | 단일 선택 | `dropdown` — 드롭다운(기본값), `buttons` — 버튼 | `options`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `choices` | 다중 선택 | `dropdown` — 드롭다운(기본값), `checklist` — 체크박스, `badges` — 아이콘 | `options`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `user` | 사용자 | `reference_picker` — 직원 선택(기본값) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `record` | 레코드 | `reference_picker` — 레코드 선택(기본값) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `relation` | 관계 | `reference_picker` — 레코드 선택(기본값) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `lookup` | 참조 목록 | `source_picker` — 참조 목록에서 선택(기본값) | `options`, `multiple`, `placeholder`, `searchPlaceholder`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `file` | 파일 | `upload` — 파일 업로드(기본값), `image` — 이미지, `image_card` — 이미지 카드, `image_list` — 이미지 목록 | `accept`, `multiple`, `formats`, `uploadText`, `uploadSupportingText`, `uploadHint`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `color` | 색상 | `color_picker` — 색상 선택(기본값) | `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `include` | 코드 | `script` — 코드(기본값) | `required`, `readonly` | 있음 | 있음 | 전용 | 텍스트 |
| `money` | 금액 | `money_input` — 통화 포함 금액(기본값) | `currency`, `currencies`, `currencyDisplay`, `min`, `max`, `placeholder`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `percent` | 백분율 | `input` — 숫자 입력 필드(기본값), `stepper` — ‘−’ 및 ‘+’ 버튼, `scale` — 수준 눈금, `meter` — 한도 대비 비율 | `decimals`, `min`, `max`, `step`, `precision`, `placeholder`, `required`, `readonly` | 있음 | 있음 | 전용 | 전용 |
| `items` | 행 | `rows` — 행 테이블(기본값) | `columns`, `minRows`, `maxRows`, `required`, `readonly` | 없음 | 없음 | 전용 | 전용 |
| `complex` | 복합 값 | `parts` — 구성 요소(기본값) | `parts`, `required`, `readonly` | 없음 | 없음 | 텍스트 | 텍스트 |
| `ru.requisites` | 사업자 정보 | `requisites` — 사업자 정보 블록(기본값) | `parts`, `required`, `readonly` | 없음 | 없음 | 텍스트 | 텍스트 |