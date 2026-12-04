---
title: "폼"
description: "필드 설명을 바탕으로 레이블, 필수 표시, 도움말, 오류, 그룹, 배치, 작업 버튼, 보기 및 응답 상태를 한 폼에 구성합니다."
---

# 폼

:badge[sf-form]{variant=outline scheme=on-surface size=1/2} :badge[1.16.0]{variant=outline scheme=on-surface size=1/2}

페이지가 필드와 값을 지정하면 폼이 레이블, 필수 표시, 도움말, 오류, 그룹, 배치, 오류 요약과 버튼을 렌더링합니다. 실제 필드는 레코드 카드, 표, 필터와 같은 SIMAI Framework 공통 필드 모듈이 표시합니다. 레코드 편집, 설정, 블록 매개변수, 사이트 신청서에 사용하세요. 설정 메뉴의 행은 [설정](/ko/smart/navigation/settings/), 직접 필드를 배치하는 폼은 [폼 필드](/ko/guide/components/form-fields/)를 참조하세요.

## 예제

‘텍스트’와 ‘링크’를 비운 뒤 ‘저장’을 눌러 보세요. 각 필드에 오류가 표시되고 폼 위에는 해당 필드로 가는 링크가 있는 요약이 나타납니다. 코드는 JavaScript 탭에 있습니다.

:::example {id="smart-components/form/overview" label="이메일 내의 버튼" preview=sandbox log="sf-form-submit sf-form-invalid sf-form-cancel" log_console=true log_open=false}
:::

## 마크업

`<script type="application/json" data-sf-settings>` 설정 블록이나 스크립트 속성으로 필드, 그룹, 값을 지정합니다. `label`는 화면 낭독기에 제공할 폼 이름입니다.

```html
<sf-form label="버튼">
  <script type="application/json" data-sf-settings>
    {"fields": [{"key": "text", "label": "텍스트", "propertyType": "string", "required": true}],
     "value": {"text": "자세히 보기"}}
  </script>
</sf-form>
```

필드 설명에는 레지스트리의 타입 및 매개변수(`propertyType`, `template`, `templateParams`, `required`, `readonly`, `placeholder`, `options`, `min`, `max`, `step`, `unit`, `decimals`, 금액은 `currency`, `currencies`, `currencyDisplay`)와 다음 폼 키를 사용합니다.

| 열쇠 | 지정하는 내용 |
|:---|:---|
| `key` | `value`에서 사용할 값 이름입니다. |
| `label` | 필드 위의 레이블이자 컨트롤의 이름입니다. |
| `hint` | 필드 아래 도움말입니다. 오류가 있으면 메시지로 대체하며 화면 낭독기가 필드와 함께 읽습니다. |
| `help` | 레이블 뒤 ‘?’ 버튼을 누르면 열리는 설명입니다. |
| `width` | `short`은 최대 20자 너비, `medium`는 28자 너비, `full`은 한 행 전체입니다. 생략하면 인접 필드와 한 행에 배치합니다. |
| `group` | `groups`의 그룹 키입니다. |
| `when` | 표시, 필수, 사용 가능 조건은 [필드 조건](#필드-조건)를 참조하세요. |

`groups`은 순서대로 배치할 `{key, label}` 그룹입니다. 둘 이상이면 각 그룹에 제목을 붙이고 사이에 선을 표시합니다. 선택지가 5개 이하면 라디오나 체크박스 그룹, 더 많으면 드롭다운을 사용합니다. `readonly: true`은 비활성 필드 대신 읽기용 텍스트를 표시합니다. 필드 모듈이 지원하지 않는 유형은 생략합니다.

## 변형

### 레이블

`labels` • 기본값 `top` • [참조 문서](#속성)

| 값 | 사용 시점 |
|:---|:---|
| `top` | 필드 상단의 캡션: 신청, 기록 수정, 창 내의 양식 |
| `start` | 관리자 설정이나 카드에서 창 너비가 44rem 이상이고 폼 자체가 20rem보다 넓으면 레이블을 필드 옆의 별도 열에 정렬합니다. 그 밖에는 필드 위에 둡니다. |

폼 너비가 44rem 이상이면 `width` 없는 필드를 행당 두 개, 좁으면 한 개씩 배치합니다. 창 너비와 별개입니다.

:::example {id="smart-components/form/labels" label="필드 상단에 표시하고, 왼쪽에도 표시"}
:::

## 상태

### 미리보기

`mode` • 기본값 `edit` • [참조 문서](#속성)

`mode="view"`은 레코드 카드처럼 값을 텍스트로 표시하고 아래에 ‘편집’을 둡니다. ‘편집’으로 필드를 열고 ‘저장’ 또는 ‘취소’로 보기 모드에 돌아갑니다. 빈 값은 흐린 ‘미지정’으로 표시합니다.

:::example {id="smart-components/form/view" label="연락처: 확인 및 수정" preview=sandbox log="sf-form-submit sf-form-cancel" log_console=true log_open=false}
:::

### 답변이 전송되었습니다.

`apply="answer"`, `state` • [참조 문서](#속성)

채팅 메시지나 피드 글 등 한 번만 응답하는 폼입니다. ‘제출’과 ‘취소’가 있습니다. 누르면 검증 후 `pending`로 전환해 필드를 잠그고 ‘보내는 중…’을 표시하며 `sf-form-answer`를 보냅니다. 페이지가 `state` 속성으로 결과를 지정합니다. `accepted`는 제출값과 ‘제출됨’, `declined`는 아무 표시 없음, `expired`은 ‘응답 시간 만료’, `open`은 전송 실패 후 다시 편집입니다. `size="1/2"`은 메시지용 필드와 버튼을 한 단계 줄입니다.

:::example {id="smart-components/form/answer" label="채팅 답변 평가" preview=sandbox log="sf-form-answer" log_console=true log_open=false}
:::

## 동작

### 저장 및 오류

‘저장’은 항상 활성 상태입니다. 클릭하거나 한 줄 필드에서 `Enter`를 누르면 검증합니다. 모두 유효하면 표시된 필드 값을 `{value}`에 담은 `sf-form-submit`가 발생합니다. 취소하지 않으면 저장된 상태가 되고, 취소하면 서버 응답까지 그대로 유지합니다. 서버가 반환한 필드별 오류는 `setErrors`로 적용합니다.

```js
form.addEventListener('sf-form-submit', async (event) => {
  event.preventDefault();               // 서버의 답변을 기다리고 있습니다.
  const answer = await save(event.detail.value);
  if (answer.errors) form.setErrors({errors: answer.errors});
  else form.value = answer.value;       // 새롭게 저장된 상태
});
```

저장 시 잘못된 필드에 오류를 표시하고 이후에는 수정한 필드를 벗어날 때 검사합니다. 값이 유효해지면 오류가 사라집니다. 오류가 둘 이상이면 ‘필드 2개를 수정하세요’ 같은 요약과 각 필드 링크가 위에 나타나고 요약으로 포커스가 이동합니다. 하나이면 필드로 바로 이동합니다. 첫 변경 후 버튼 아래에 ‘저장되지 않은 변경 사항’이 표시됩니다. ‘취소’는 저장된 값을 복원하고 `sf-form-cancel`를 보냅니다.

### 즉시 변경

`apply="instant"`은 변경을 즉시 적용하며 버튼을 표시하지 않습니다. 설정 패널이나 편집기의 블록 매개변수에 적합합니다. 필드를 변경하면 `{key, value}`을 담은 `sf-form-change`가 발생하고 예/아니요 필드는 기본적으로 스위치를 사용합니다.

:::example {id="smart-components/form/instant" label="블록의 매개변수" log="sf-form-change" log_console=true log_open=false}
:::

### 필드 조건

필드 설명의 `when`은 표시(`visible`), 필수(`required`), 사용 가능(`enabled`) 조건입니다. 다른 필드의 현재 화면 값을 기준으로 평가합니다.

| 조건 | 정확할 때 |
|:---|:---|
| `{"field": "k", "op": "eq", "value": v}` | `k` 필드 값이 `v`와 같음. `ne`은 다름 |
| `{"field": "k", "op": "in", "value": [v1, v2]}` | 열거한 값 중 하나. `not_in`은 어느 것에도 해당하지 않음 |
| `{"field": "k", "op": "empty"}` | 필드가 비어 있음. `not_empty`은 값이 있음 |
| `{"field": "k", "op": "gt", "value": 1000}` | 숫자 또는 날짜가 큼. `gte`, `lt`, `lte`은 각각 이상, 미만, 이하 |
| `{"all": […]}`, `{"any": […]}`, `{"not": {…}}` | 모든 조건이 하나라도 잘못되면 |

숨은 필드는 검증하거나 제출하지 않지만 값을 보관하므로 다시 표시되면 복원됩니다. 비활성 필드는 `readonly`처럼 텍스트로 표시됩니다.

:::example {id="smart-components/form/conditions" label="배달용으로만 사용" preview=sandbox log="sf-form-submit sf-form-invalid" log_console=true log_open=false}
:::

### 스크립트에서 추출된 값들

- `value`은 필드 키별 값입니다. 코드에서 쓰면 저장 상태로 간주해 오류와 변경 표시를 지웁니다. 읽으면 현재 입력값을 반환합니다.
- 읽기 전용 `valid`은 모든 필드가 유효한지, `dirty`는 저장되지 않은 변경이 있는지 나타냅니다.
- `checkValidity()`은 제출하지 않고 오류를 표시합니다. `reset()`는 이벤트 없이 저장된 값을 복원합니다.
- `fieldHost`은 레코드 옵션의 페이지 이동과 파일 업로드를 처리하는 레코드용 속성입니다. 레코드 카드가 그룹을 편집할 때 폼에 전달합니다.

### 외형

공개 변수는 `--sf-form-field-gap`, `--sf-form-group-gap`, `--sf-form-label-color`, `--sf-form-summary-background-color`, `--sf-form-footer-background-color`입니다. `footer="sticky"`는 긴 설정 페이지 등에서 폼이 스크롤 영역보다 길면 아래에 작업 바를 고정합니다.

## 접근성

- 폼은 `label`을 이름으로 하는 폼 랜드마크입니다. 바로 위 제목을 이름으로 쓰는 것이 좋습니다.
- 레이블은 필드 이름이 되며 도움말과 오류는 필드에 연결되어 함께 읽힙니다. 그룹은 제목이 있는 필드 집합입니다.
- `Tab`은 필드 순서대로 이동한 뒤 ‘저장’, ‘취소’에 도달합니다(보기 모드에서는 ‘편집’).
- 제출 시 오류 하나면 해당 필드로, 둘 이상이면 요약(`role="alert"`)으로 포커스를 옮깁니다. 요약의 링크는 해당 필드로 이동합니다.
- ’변경’은 첫 번째 필드로의 집중을 의미하며, 다시 보기로 돌아갈 때는 ’변경’을 사용합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `apply` | 문자열 | `submit` | `submit`, `instant`, `answer` | `submit` 모드는 ‘저장’과 ‘취소’를 표시합니다. 필수 예/아니요는 체크박스이며 변경하면 아래에 미저장 상태를 알립니다. `instant`는 필드마다 즉시 적용해 버튼 없이 변경 이벤트를 보냅니다. 예/아니요는 스위치입니다. `answer`은 메시지나 피드에서 한 번만 응답하는 폼입니다. ‘제출’과 ‘취소’ 후 `pending` 및 ‘보내는 중…’을 표시하고 앱이 결과를 설정합니다. `accepted`는 제출값과 ‘제출됨’을 표시하며 다시 편집할 수 없습니다. `mode`는 사용하지 않습니다. |
| `size` | 문자열 | `1` | `1`, `1/2` | 필드와 버튼의 크기입니다. `1` 또는 메시지 안의 폼에 쓰는 `1/2`입니다. 두 경우 모두 레이블, 도움말, 오류는 `1/2` 텍스트 단계를 사용합니다. |
| `state` | 문자열 | `open` | `open`, `pending`, `accepted`, `declined`, `expired` | `apply="answer"`에서만 사용합니다. 응답 상태는 확인 UI(`sf-confirm`)의 용어를 따릅니다. `open`은 필드와 제출·취소, `pending`는 전송 중으로 입력을 잠그고 누른 버튼에서 ‘보내는 중…’ 또는 ‘취소하는 중…’을 표시합니다. `accepted`는 값과 ‘제출됨’, `declined`는 표시 없음, `expired`은 ‘응답 시간 만료’만 보여 줍니다. 앱이 결과를 지정하며 실패하면 `open`로 복구합니다(수정할 필드는 `setErrors`). |
| `labels` | 문자열 | `top` | `top`, `start` | `top`은 상단 레이블(기본값), `start`는 옆 레이블입니다. 한 그룹의 레이블을 가장 긴 레이블에 맞춘 한 열로 배치하되 행 너비의 40%를 넘지 않습니다. 설정 행, 관리자 카드, 제자리 편집 그룹에 적합합니다. `sf-list-description`의 `layout="auto"`처럼 폼이 20rem보다 넓으면 옆에 놓고, 좁거나 휴대전화(`md` 미만)면 위에 놓습니다. |
| `footer` | 문자열 | `static` | `static`, `sticky` | `static`은 마지막 필드 아래 행 시작에 기본 버튼을 먼저 배치합니다. `sticky`는 같은 버튼을 고정 바에 넣어 긴 폼을 스크롤해도 아래에 보이게 합니다. |
| `label` | 문자열 | 비어 있음 | — | 폼 랜드마크의 접근 가능한 이름(`aria-label`)입니다. 폼 바로 위 제목을 사용하세요. |
| `guard` | 예/아니요 | 아니요 | — | 미저장 변경이 있는 탭을 닫거나 새로 고치면 브라우저가 확인합니다. 페이지 밖이나 자체 라우트(문서 내 요소를 가리키지 않는 주소)로 가는 링크는 클릭을 보류하고 취소 가능한 `leave`을 보냅니다. ‘저장하지 않고 나갈까요?’에서 빨간 첫 버튼 ‘저장 안 함’은 값을 복원한 뒤 링크를 다시 실행합니다. 기본 포커스가 있는 ‘계속 편집’은 페이지와 메뉴를 유지합니다. 폼 안의 링크, 새 탭 링크, 다운로드, 보조 키를 누른 클릭은 확인 없이 진행합니다. |
| `readonly` | 예/아니요 | 아니요 | — | 읽기 전용 폼입니다. `view`처럼 값을 텍스트로 표시하되 ‘편집’과 ‘저장’ 없이 버튼 자리에 사유(`readonly-reason`)를 표시합니다. `apply="answer"`에서는 사용하지 않습니다. |
| `readonly-reason` | 문자열 | 비어 있음 | — | `readonly`에서 수정할 수 없는 이유를 버튼 자리에 표시합니다(예: ‘사이트 관리자만 설정을 변경할 수 있습니다’). 기본값은 ‘읽기 전용’입니다. |
| `mode` | 문자열 | `edit` | `edit`, `view` | `edit`은 필드, `view`는 레코드 카드와 같은 읽기용 값과 ‘편집’을 표시합니다. ‘편집’으로 필드를 열고 ‘저장’과 ‘취소’로 보기 모드에 돌아갑니다. |
| `busy` | 예/아니요 | 아니요 | — | 저장 중 상태입니다. ‘저장’에 자체 색상의 진행 표시를 적용하고 ‘취소’는 대기하며 모든 필드는 읽기 전용입니다. 중복 클릭과 Enter를 무시하고 폼에 `aria-busy`를 설정합니다. `submit`를 취소해 직접 저장하는 앱이 이 상태를 설정하고 `saved`, `set-errors`, 새 값 또는 `busy` false로 해제합니다. |
| `saved-at` | 문자열 | 비어 있음 | — | 마지막 저장 시각(ISO)입니다. 작업 아래에 독자 시간대의 ‘14:35에 저장됨’을 표시합니다. 다음 변경 시 이를 지우고 미저장 상태를 알립니다. 취소되지 않은 `submit` 및 `saved`가 기록하고 앱에서도 설정할 수 있습니다. |
| `fields` | 목록 | `[]` | — | 순서대로 나열한 SIMAI Framework 필드 설명입니다. `sf-view-properties`와 같은 레지스트리 타입, 템플릿 및 매개변수(`propertyType`, `template`, `templateParams`, `required`, `readonly`, `placeholder`, `options`, `min`, `max`, `step`, `unit`, `decimals`, `currency`, `currencies`, `currencyDisplay`, `holder` — 러시아 납세자 번호는 `any`, `organization`(10자리), `person`(12자리), `defaultCountry` — 빈 전화 필드의 초기 ISO 3166 alpha-2 국가, 생략하면 페이지 국가. 전체는 `SF.fieldRenderers.registry` 참조)와 폼 키 `key`, `label`, `hint`, `help`, `width`, `group`을 사용합니다. `width`은 `short`(20자, 16px 글자에서 160px), `medium`(28자, 224px), `full`입니다. 생략하면 폼 너비 44rem부터 필드를 쌍으로 배치합니다. 지원하지 않는 유형은 표시하지 않습니다. |
| `groups` | 목록 | `[]` | — | 필드의 `group` 키에 대응하는 정렬된 그룹 `{key, label}`입니다. 둘 이상이면 제목이 있는 fieldset으로 표시하고 사이에 24 간격과 선을 둡니다. 그룹이 없거나 목록에 없으면 나열된 그룹 뒤에 배치합니다. |
| `field-host` | 객체 | `null` | — | 레코드가 제공하는 필드 호스트 인터페이스이며 DOM 속성 전용입니다. `getFieldOptionsPage`, `getFieldOptionSearch`, `setFieldOptionSearch`, `loadFieldOptions`는 레코드·관계·직원 선택(`reference_picker`)의 검색과 페이지 이동을 담당합니다. `getFieldUploads`, `startFieldUpload`, `retryFieldUpload`은 파일 전송(`upload`)이며 업로드 필드가 자체 오류를 표시합니다. `getFieldText`와 `formatFieldValue`은 호스트의 문구와 서식입니다. `renderField(field, value, host, {editing, size})`는 컴포넌트 세트의 타입(`items`, `complex`, `ru.requisites`)을 렌더링합니다. 각 호출은 필드 모듈 인수 뒤에 해당 필드의 폼 호스트를 받습니다. 호스트의 `setFieldValue`은 저장한 파일 등 폼 값을 기록합니다. 값 관리, 검증과 제출은 폼이 맡습니다. 이 속성이 없으면 옵션은 필드 자체 `options`을 사용하고 파일은 값에 보관합니다(`{name, size, mime, file}`: 앱이 값과 함께 `File` 전송). |
| `origin` | 객체 | `{}` | — | 값의 출처를 설명하는 문구입니다. `own`은 직접 설정한 값(기본 ‘직접 설정한 값’), `above`는 상위 값 앞의 출처(기본 ‘공통’), `inherited`은 상속값 설명(기본 생략), `locked`는 상위 수준의 잠금 사유입니다. 개별 필드에 지정한 문구가 우선합니다. |
| `value` | 객체 | `{}` | — | 키별 필드 값(`{text: "자세히 보기", tone: "accent"}`)입니다. 코드에서 지정하면 저장된 상태로 처리하고 오류와 미저장 상태를 지웁니다. 읽으면 현재 화면에 표시되어 제출할 값이 반환됩니다. 조건(`when.visible`)으로 숨긴 필드는 제외되지만 폼이 값을 보관해 다시 표시할 때 복원합니다. 사용자가 지정하지 않은 값은 포함하지 않습니다. |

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
| `checkValidity()` | 객체 | 제출하지 않고 ‘저장’처럼 보이는 필드를 모두 검증합니다. 모두 유효하면 `applied`, 아니면 `{reason: invalid}`로 거부합니다. 포커스는 이동하지 않습니다. |
| `reset()` | 객체 | 이벤트 없이 저장된 값으로 돌아가고 오류와 요약을 해제합니다. |
| `refreshFields()` | 객체 | 옵션 페이지, 업로드 진행률, 저장된 파일 등 필드 호스트 응답이 바뀌면 최신 값으로 다시 그립니다. Promise를 반환한 호스트 호출은 완료될 때 자동으로 다시 그립니다. |
| `setErrors(args: object)` | 객체 | `{키: 메시지}` 형식으로 앱의 제출 응답을 적용합니다. 사용자가 값을 바꿀 때까지 각 필드에 오류를 표시합니다. 오류가 둘 이상이면 요약에 포커스를 두고, 빈 객체면 오류를 지웁니다. 보기 모드이면 편집을 엽니다. 어떤 키도 표시된 필드를 가리키지 않으면 `{reason: missing}`로 거부합니다. |
| `saved(args?: object)` | 객체 | `submit`을 취소해 저장을 맡은 앱의 완료 응답입니다. 현재 필드 값을 저장된 상태로 만들고 `dirty` false, `busy` false, `saved-at`는 지정한 ISO 시각 또는 현재 시각으로 설정합니다. ‘HH:MM에 저장됨’을 표시하고 보기에서 시작한 폼은 보기로 돌아갑니다. 보기 상태나 `apply="instant"` 및 `apply="answer"`에서는 `{reason: mode}`로 거부합니다. |
| `confirmLeave()` | 객체 | 앱 자체의 이동을 처리합니다. 미저장 변경이 없으면 즉시 이동합니다. 있으면 ‘저장하지 않고 나갈까요?’를 묻고 ‘저장 안 함’이면 저장값을 복원한 뒤 이동합니다. ‘계속 편집’은 `{reason: stayed}`로 거부합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-form-input` | `{ key: string, value: any }` | 사용자가 값을 바꾸면 키와 새 값을 보냅니다(미완성 입력을 거부하면 `undefined`). `input`이 아닌 `sf-form-input`로 발생하며 내부 필드의 `input` 이벤트는 그대로 폼을 통과합니다. |
| `sf-form-change` | `{ key: string, value: any }` | `apply="instant"` 전용입니다. 마지막 적용값과 다른 값을 확정할 때마다 한 번 발생합니다. 텍스트는 컨트롤의 `change`(포커스 이동 또는 Enter)나 필드 이탈 시에, 옵션·체크박스·파일은 즉시 적용합니다. `change` 대신 `sf-form-change`로 보내며 필드의 네이티브 `change`은 그대로 버블링합니다. |
| `sf-form-submit` | `{ value: object, inherited: array }` | `apply="submit"`에서는 ‘저장’ 또는 한 줄 필드의 Enter로 모든 필드가 유효하면 `value`에 보이는 필드의 키별 값을 전달합니다. 숨은 필드는 제외합니다. 취소하지 않으면 저장 상태(`dirty` false)가 되고 보기에서 시작했으면 돌아갑니다. 취소하면 상태를 유지하고 앱이 `set-errors` 또는 새 `value`로 응답합니다. 기본 처리에서는 `saved-at`에 따라 ‘HH:MM에 저장됨’을 표시합니다. 직접 저장하는 앱은 `busy`을 설정한 뒤 `saved`로 응답합니다. |
| `sf-form-answer` | `{ accepted: boolean, value?: object }` | `apply="answer"`에서 유효한 폼의 ‘제출’은 `accepted` true와 값을, ‘취소’는 `accepted` false를 보냅니다. 이벤트 시점의 상태는 `pending`입니다. 앱이 즉시 또는 나중에 `accepted`, `declined` 또는 다시 `open`을 설정합니다. 이벤트가 취소되면 응답이 수락되지 않은 것으로 처리하고 다시 입력할 수 있게 엽니다. |
| `sf-form-invalid` | `{ fields: array }` | 제출 또는 `checkValidity()`가 발견한 잘못된 필드의 키를 순서대로 제공합니다. 필드마다 오류를 표시하고 둘 이상이면 링크가 있는 요약으로 포커스를 옮깁니다. 앱의 `setErrors` 오류가 숨은 필드를 가리키면 레이블만 링크 없이 요약에 표시하고 다음 제출을 막지 않습니다. |
| `sf-form-cancel` | `{ value: object }` | ‘취소’로 저장값(`value`)을 복원하고 오류를 지웁니다. 보기에서 편집을 열었으면 보기로 돌아갑니다. |
| `sf-form-reset-field` | `{ key: string, value: any }` | 직접 설정한 필드에서 ‘공통값 복원’을 누르면 필드 키와 상위 값을 전달합니다. 취소하지 않으면 사용자 변경으로 처리해 저장 전 `dirty`을 보내고 `apply="instant"` 폼에서는 즉시 적용(`change`)한 뒤 필드에 포커스를 줍니다. 취소하면 변경하지 않습니다. |
| `sf-form-leave` | `{ href: string }` | `guard`에서 미저장 변경이 있는 동안 페이지를 떠나는 링크를 누르면 목적지를 `href`로 전달합니다. 다른 리스너가 처리하기 전에 원래 클릭을 보류합니다. 취소하지 않으면 확인 질문 후 ‘저장 안 함’에서 링크를 다시 실행합니다. 취소하면 앱이 자체 확인이나 `reset` 동작과 탐색을 처리합니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-form>`, 계약 `smart.form` 버전 `1.16.0` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 역할은 `form`이며 레이블 또는 `aria-label`를 권장합니다. Tab으로 필드와 저장·취소(보기는 편집)를 방문하고 한 줄 필드에서 Enter로 제출합니다. 오류가 둘 이상이면 요약에서 Tab으로 링크에 이동하고 Enter로 해당 필드에 포커스를 줍니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/form` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-form` |

## 함께 보기

- [설정](/ko/smart/navigation/settings/) — 폼 대신 사용하는 설정 메뉴 행
- [폼 필드](/ko/guide/components/form-fields/) — 개별 필드를 배치해 만드는 폼
- [텍스트 필드](/ko/smart/forms/inputs/) — 한 줄 값을 표시하는 필드
- [확인](/ko/smart/actions/confirm/) — 필드 없이 그 자리에서 응답하는 확인 질문
