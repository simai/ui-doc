---
title: "카드 선택"
description: "이름, 설명, 아이콘, 배지가 있는 카드에서 하나 또는 여러 옵션을 선택하는 폼 필드입니다."
---

# 카드 선택

:badge[sf-input-choice]{variant=outline scheme=on-surface size=1/2} :badge[1.12.3]{variant=outline scheme=on-surface size=1/2}

카드마다 이름과 설명을 표시하고 필요에 따라 가격, 기간, 이미지, 짧은 배지를 추가합니다. 배송·결제 방식, 요금제, 모듈, 사이트 템플릿처럼 옵션이 적고 각 항목의 차이를 설명해야 할 때 적합합니다. 모든 옵션을 한눈에 볼 수 있으며 휴대전화에서는 세로로 배치합니다.

옵션이 많거나 설명이 필요 없다면 [라디오 버튼](/ko/smart/forms/radio/), [체크박스](/ko/smart/forms/checkbox/) 또는 [드롭다운 목록](/ko/smart/navigation/dropdown/)을 사용하세요.

## 예제

:::example {id="smart-components/input-choice/overview" label="배송" preview=sandbox}
:::

## 마크업

옵션은 `items` 속성, 태그 안의 `<script type="application/json" data-sf-settings>` JSON 블록 또는 JSON 속성값으로 전달합니다.

```html
<sf-input-choice layout="list" label="배송" name="delivery" value="pickup">
  <script type="application/json" data-sf-settings>{"items": [
    {"value": "courier", "label": "택배 배송", "caption": "편하신 시간에 맞춰 가져다 드리겠습니다.", "price": "350 ₽", "term": "2–3 일"},
    {"value": "pickup", "label": "인증/배포 부서", "caption": "더 많이 2 000 전국에 걸쳐", "price": "150 ₽", "term": "1–2 일", "badge": "이득이 있습니다."}
  ]}</script>
</sf-input-choice>
```

가능한 변형:

| 필드 | | 값 |
|:---|:---|:---|
| `value` | 필수 | 폼으로 제출할 값입니다. 값이 없거나 이전 옵션과 중복되면 건너뜁니다. |
| `label` | | 카드 제목입니다. `title`도 사용할 수 있습니다. 생략하면 값을 표시합니다. |
| `caption` | | 설명 제목. |
| `price` | | 가격입니다. 목록에서는 제목 행 끝의 열에, 타일에서는 카드 아래 구분선 밑에 표시합니다. |
| `term` | | 가격 아래의 기한이나 기간입니다. 예: ‘2~3일’, ‘월별’. |
| `image` | | `picture` 배치에서 사용할 이미지 URL입니다. |
| `icon` | | 아이콘이 제목 앞에 있습니다. |
| `badge` | | ‘추천’, ‘신규’ 등 이름 옆에 표시할 짧은 배지입니다. |
| `disabled` | | 이 카드를 선택할 수 없습니다. |

`label`은 카드 위에 표시할 레이블이자 그룹 이름입니다. `hint`는 카드 아래의 문구입니다.

## 변형

### 레이아웃

`layout` • 기본값 `tile` • [참조 문서](#속성)

무엇을 비교하는지에 따라 배치를 선택하세요. 카드 전체를 눌러 선택할 수 있으며 제목 행에 네이티브 라디오 버튼이나 체크박스가 있습니다.

**행**(`list`)은 배송이나 결제에 적합합니다. 테두리 하나 안에서 행을 선으로 구분하고 시작에 선택 컨트롤, 끝의 한 열에 가격과 기한을 놓습니다. 여기에는 `columns`가 적용되지 않습니다.

:::example {id="smart-components/input-choice/layout-list" label="지불" preview=sandbox}
:::

**타일**(`tile`)은 요금제와 모듈에 적합합니다. 오른쪽 위에 선택 컨트롤을 두고 제목, 설명, 가격은 왼쪽을 맞춥니다. 가격은 아래 구분선 밑에 표시합니다.

:::example {id="smart-components/input-choice/layout-tile" label="타리프" preview=sandbox}
:::

**이미지 타일**(`picture`)은 템플릿과 디자인을 비교할 때 적합합니다. 이미지가 카드 너비를 채우고 아래 제목 줄 끝에 선택 컨트롤이 있습니다. 필드가 30rem보다 좁으면 타일이 가로 행이 되고 이미지가 앞에 옵니다.

:::example {id="smart-components/input-choice/layout-picture" label="이미지가 있는 타일: 웹사이트 템플릿" preview=sandbox}
:::

### 하나 또는 여러

`multiple` • 기본값 꺼짐 • [참조 문서](#속성)

`multiple`이 없으면 라디오 버튼처럼 하나만, `multiple`가 있으면 체크박스로 여러 개를 선택합니다. 선택 상태는 채워진 선택 표시, 기본색 테두리와 은은한 배경으로 구분해 색상만으로 전달하지 않습니다.

:::example {id="smart-components/input-choice/multiple" label="몇 가지: 모듈" preview=sandbox}
:::

### 아이콘 표시

옵션의 `icon` • [참조 문서](#속성)

가격이나 이미지가 없는 사이트 유형, 섹션, 로그인 방식 등에서 아이콘이 항목을 빠르게 구별하도록 돕습니다. 한 필드에서는 모든 옵션에 아이콘을 제공하거나 모두 생략하세요.

:::example {id="smart-components/input-choice/icons" label="아이콘: 웹사이트 유형" preview=sandbox}
:::

### 망치

`columns` • 기본값 `auto` • [참조 문서](#속성)

`auto`은 카드 너비를 최소 `--sf-choice-min-inline-size`(15rem)로 유지하며 남은 공간을 채웁니다. `1`~`4` 사이의 숫자는 최대 열 수입니다. 최소 너비를 확보할 수 없으면 열 수를 줄이므로 휴대전화에서는 자연스럽게 한 열이 됩니다.

:::example {id="smart-components/input-choice/columns" label="망치 auto, 2 및 1" preview=sandbox}
:::

## 상태

### 오류 및 접근 불가능

`invalid`, `error-message`, `disabled` • [참조 문서](#속성)

페이지가 `invalid`을 지정하면 선택하지 않은 카드는 오류색 테두리를 사용하고 아래에 `hint` 대신 `error-message`을 표시합니다. `disabled`는 모든 카드를 비활성화하고 값을 제출하지 않습니다. 옵션의 `disabled`는 위 예제처럼 해당 카드만 비활성화합니다.

:::example {id="smart-components/input-choice/states" label="오류 및 접근 불가능한 필드" preview=sandbox}
:::

## 동작

### 폼에서 전달되는 값

`name`, `value`, `required` • [참조 문서](#속성)

`value`은 선택값입니다. `multiple`에서는 `local,s3`처럼 원래 옵션 순서대로 쉼표로 구분합니다. 폼 재설정 시 `value` 속성값으로 돌아갑니다. 폼에는 `name` 이름으로 선택값을 제출하고 `multiple`에서는 선택한 값마다 한 필드를 보냅니다. 아무것도 선택하지 않으면 제출 데이터에 없으며 `required`이면 폼 제출이 막힙니다.

코드에서 `value`에 문자열이나 목록을 전달할 수 있습니다(`field.value = ['local', 's3']`). `selected`은 선택값을 목록으로 반환합니다.

유형을 선택하지 않고 제출해 본 다음 유형을 선택하고 다시 제출하세요. 로그에서 제출한 값을 확인할 수 있습니다.

:::example {id="smart-components/input-choice/form" label="두 개의 들판" preview=sandbox log_console=true log_open=false}
:::

### 이벤트

선택하거나 체크를 해제하면 클릭당 한 번씩 `input`, `change` 순서로 발생합니다. `detail`의 `value`는 새 값, `values`는 선택값 목록, `item`은 누른 옵션, `checked`은 현재 선택 여부입니다. 코드에서 `value` 설정, 폼 재설정, 복원은 이벤트를 보내지 않습니다.

:::example {id="smart-components/input-choice/events" label="이벤트" preview=sandbox log_console=true log_open=false}
:::

```js
const field = document.querySelector('sf-input-choice');
field.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
```

## 접근성

- 내부에 네이티브 라디오 버튼과 체크박스를 사용하므로 기본 키보드 동작을 따릅니다.
- 단일 선택에서는 `Tab`으로 선택한 카드(없으면 첫 카드)에 진입합니다. 방향키로 인접 카드에 이동해 선택하며 끝에서 처음으로 순환합니다.
- 다중 선택에서는 `Tab`으로 각 카드를 방문하고 `스페이스`로 체크를 전환합니다.
- 그룹 이름은 `label` 또는 요소의 `aria-label`, 설명은 도움말이나 오류 메시지입니다. 각 카드에는 제목을 이름으로, 부제목을 설명으로 제공합니다.
- 키보드로 이동할 때는 카드 주위에 포커스 링을 표시합니다. 마우스 클릭에서는 표시하지 않습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `searchable` | 예/아니요 | 아니요 | — | `appearance="list"`은 옵션 위에 검색창을 표시합니다. 공급자가 없으면 기존 옵션의 이름과 설명에서 대소문자와 발음 구별 기호를 무시하고 검색합니다. 있으면 검색어를 공급자에게 전달합니다. 검색창 자체의 `input`와 `change`는 내부에 머뭅니다. 검색 또는 공급자를 사용하면 목록을 열 때 선택돼 있던 항목을 앞에 놓습니다. 열려 있는 동안 새로 선택해도 행은 이동하지 않습니다. |
| `option-look` | 문자열 | 비어 있음 | `badge`, `dot` | 옵션 색상 표시입니다. `badge`은 표 셀처럼 이름 자체를 해당 색의 배지로 표시하고 `dot`는 이름 앞에 색상 원을 표시합니다. 생략하면 기존 옵션 키(`scheme`는 배지, `swatch`는 원)를 사용하며 그 외 기본은 배지입니다. 드롭다운, 버튼, 체크 목록, 보기, 셀에 같은 규칙이 적용됩니다. |
| `control-position` | 문자열 | `start` | `start`, `end` | `appearance="list"` 행의 체크박스나 라디오 버튼 위치입니다. `start`는 이름 앞, `end`은 행 끝에 둡니다(단일 필드 필터 창 등). 문서 순서에서는 선택 컨트롤이 항상 먼저입니다. |
| `panel` | 예/아니요 | 아니요 | — | 드롭다운 패널의 내용으로 사용하는 `appearance="list"`(필드 필터 창)입니다. 검색 행은 열린 `sf-dropdown` 목록처럼 전체 너비의 패널 헤더이며 위아래 여백과 아래 구분선이 있습니다(높이 48, 휴대전화 44). 아이콘은 행 이미지 위 또는 이미지가 없으면 행 끝에 정렬하고 텍스트는 옵션 이름과 맞춥니다. 행에는 패널 여백을 주며 이미지와 이름 사이는 행 여백만큼 띄웁니다. 다중 선택에서 검색 중이면 ‘검색 결과 선택(N)’을 첫 행에 표시해 아직 선택하지 않은 결과 N개를 선택합니다. |
| `multiple` | 예/아니요 | 아니요 | — | 여러 옵션을 선택하도록 체크박스를 사용합니다. 생략하면 라디오 버튼으로 하나를 선택합니다. |
| `appearance` | 문자열 | `cards` | `cards`, `list` | `cards`은 `tile`, `list` 또는 `picture` 배치의 카드입니다(C28). `list`(C165(1))는 체크박스 또는 라디오 그룹입니다. 중간 굵기의 `1` 텍스트 제목에 필수 표시와 도움말을 붙이고 그 아래 안내를 둡니다. 각 옵션은 sf-checkbox 및 sf-radio와 같은 클래스형 컨트롤 행입니다(`1` 크기에서 높이 40, 설명이 있으면 60). 컨트롤과 문구만 누를 수 있습니다. 오류는 마지막 행 아래에 아이콘과 표시합니다. 옵션 아이콘, 배지, 가격, 기간, 이미지는 생략합니다. 값, 폼 연동, 키보드, 이벤트는 두 모양에서 같습니다. |
| `layout` | 문자열 | `tile` | `tile`, `list`, `picture` | 카드 배치(C28)입니다. tile은 그리드형이며 제목 끝에 컨트롤, 아래 구분선 밑에 가격을 둡니다. 제목, 설명, 가격을 왼쪽 정렬합니다(요금제, 모듈). list는 테두리 하나 안의 행 목록입니다. 시작에 컨트롤, 제목 끝의 열에 가격과 기간을 두고 행을 선으로 구분합니다(배송, 결제). columns는 적용되지 않습니다. picture는 카드 너비의 이미지 아래 제목과 컨트롤을 두며 필드가 30rem 미만이면 시작에 이미지가 오는 가로 행으로 바뀝니다. |
| `flow` | 문자열 | `auto` | `auto`, `row`, `column` | `list`에서 선택지를 배치하는 방식을 설정합니다. 카드에는 기존대로 `layout`을 사용합니다. `auto`는 이름이 20자 이하이고 설명이 없는 짧은 선택지가 세 개 이하이면 옆으로 나열하고 그 외에는 세로로 배치합니다. `row`는 선택지를 `--sf-space-1` 간격으로 나란히 놓고 공간이 부족할 때만 줄을 바꿉니다. 휴대전화에서도 같은 규칙을 적용합니다. `column`은 항상 세로로 배치합니다. |
| `columns` | 문자열 | `auto` | `auto`, `1`, `2`, `3`, `4` | tile과 picture의 그리드입니다. auto는 --sf-choice-min-inline-size(15rem) 이상인 카드로 너비를 채웁니다. 숫자는 최대 열 수이며 카드가 너무 좁아지면 열을 줄입니다. list는 항상 한 열입니다. |
| `label` | 문자열 | 비어 있음 | — | 카드 위 레이블이자 그룹 이름입니다. 생략하면 요소의 `aria-label`을 사용합니다. |
| `hint` | 문자열 | 비어 있음 | — | 카드 아래 문구로 그룹의 설명을 제공합니다. |
| `help` | 문자열 | 비어 있음 | — | 레이블 뒤 ‘?’ 도움말입니다(sf-help-mark, C133, C153(8), C165(1)). 크기 `1/3`와 간격 `--sf-space-1/4`으로 같은 줄 높이를 유지합니다. 접근 가능한 이름에는 주제를 포함합니다(‘자세히: &lt;레이블&gt;’, `lang` 런타임 `help`). 비어 있으면 표시하지 않습니다. |
| `name` | 문자열 | 비어 있음 | — | 폼 필드 이름입니다. 선택값을 제출하고 `multiple`이면 값마다 한 필드를 보냅니다. |
| `required` | 예/아니요 | 아니요 | — | 아무것도 선택하지 않으면 폼을 제출할 수 없습니다(value-missing). |
| `disabled` | 예/아니요 | 아니요 | — | 모든 카드의 선택과 포커스를 막고 값은 제출하지 않습니다. 비활성 `fieldset`도 같은 효과입니다. 옵션의 `disabled`는 해당 카드만 비활성화합니다. |
| `invalid` | 예/아니요 | 아니요 | — | 페이지에서 값이 잘못됐다고 지정했을 때 선택하지 않은 카드에 오류 테두리를 적용하고 아래에 `error-message`을 표시합니다. |
| `error-message` | 문자열 | 비어 있음 | — | 오류 상태에서 안내 문구 대신 표시합니다. |
| `value` | 문자열 | 비어 있음 | — | 선택값입니다. `multiple`에서는 옵션 순서대로 쉼표로 구분하며 선택이 없으면 비어 있습니다. 폼 재설정 시 `value` 속성값으로 돌아갑니다. 코드에서 문자열 또는 목록을 설정해도 이벤트는 발생하지 않습니다. `selected`은 목록을 반환합니다. |
| `aria-label` | 문자열 | 비어 있음 | — | — |
| `items` | 목록 | `[]` | 예: `[{"value":"courier","label":"택배 배송","caption":"편하신 시간에 맞춰 가져다 드리겠습니다.","price":"350 ₽","term":"2–3 일"},{"value":"pickup","label":"인증/배포 부서","caption":"더 많이 2 000 전국에 걸쳐","price":"150 ₽","term":"1–2 일","badge":"이득이 있습니다."}]` | 옵션 목록 [{value, label, caption?, icon?, badge?, price?, term?, image?, disabled?}]입니다. label 또는 title이 이름입니다. sf-dropdown의 기존 text는 2027-01-01까지 읽고 SF.deprecations에 기록합니다. caption은 설명, icon은 이름 앞 아이콘, badge는 이름 옆 짧은 배지(sf-badge)입니다. 가격과 기간은 list에서 제목 끝의 열에, tile 및 picture에서 아래 구분선 뒤에 둡니다. picture 이미지는 카드 너비를 채웁니다. 속성, JSON 블록, JSON 속성값으로 전달할 수 있습니다. value가 없거나 중복되면 생략합니다. 모든 배치에서 avatar는 URL 또는 {image, text}로 이름 앞(행의 sf-avatar)에, icon도 이름 앞에 표시합니다. color는 색상 스킴, 팔레트 색조, 16진 색상으로 option-look에 따라 표시합니다. 기존 swatch(원) 및 scheme(배지)는 2027-01-01까지 지원합니다. |
| `provider` | 객체 | `null` | — | `appearance="list"`은 옵션을 나누어 가져옵니다. `sf-input-lookup` 공급자와 같은 비동기 함수 `(query, {cursor, limit, signal})`가 `{items, nextCursor?}`을 반환합니다. 함수 설정 시 첫 페이지를 요청하고 검색 마지막 입력 후 200ms에 다시 요청합니다. 목록 끝에서는 `nextCursor`로 다음 묶음을 요청합니다. 키보드용 ‘더 보기’가 마지막 행에 남습니다. 예외나 Promise 거부 시 오류와 ‘다시 시도’를 표시합니다. `signal`으로 이전 호출을 중단하고 오래된 응답은 무시합니다. 기존 옵션(`items`)을 앞에 유지하므로 아직 로드되지 않은 선택값도 행이 남습니다. DOM 속성 전용입니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

공개 메서드가 없습니다.

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `input` | `{ value: string, values: array, item: object, checked: boolean }` | 옵션을 선택하거나 `multiple`에서 체크를 해제했습니다. 같은 데이터의 `change` 전에 발생하며 내부 필드 이벤트는 외부로 전파되지 않습니다. |
| `change` | `{ value: string, values: array, item: object, checked: boolean }` | 클릭마다 발생하는 사용자 변경입니다. `detail.value`은 새 값, `detail.values`는 선택값 목록, `detail.item`은 누른 옵션, `detail.checked`는 현재 선택 여부입니다. 코드에서 값 설정, 폼 재설정 및 복원은 이벤트를 보내지 않습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-input-choice>`, 계약 `smart.input-choice` 버전 `1.12.3` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 선택 그룹으로 읽습니다. 레이블 또는 `aria-label`가 필요합니다. 단일 선택은 `Tab`로 선택 카드(없으면 첫 카드)에 진입하고 방향키로 다음 카드를 선택하며 끝에서 처음으로 돌아갑니다. 다중 선택은 `Tab`으로 이동하고 `스페이스`로 체크를 전환합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-choice` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-choice` |

## 함께 보기

- [라디오 버튼](/ko/smart/forms/radio/) — 설명 없는 짧은 목록에서 하나 선택
- [체크박스](/ko/smart/forms/checkbox/) — 예/아니요 설정 하나
- 레시피: [‘카드로 선택하기’](/ko/recipes/find/choice-cards/), [‘주문하기’](/ko/recipes/edit/checkout/)
