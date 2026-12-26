---
title: "드롭다운 목록"
description: "검색, 그룹, 항목 그리드를 지원하는 목록에서 하나 또는 여러 값을 선택합니다."
---

# 드롭다운 목록

:badge[sf-dropdown]{value=1.25.3 variant=outline scheme=on-surface size=1/2}

드롭다운은 검색 가능한 목록에서 하나 또는 여러 값을 선택하는 필드입니다. [라디오 버튼](/ko/smart/forms/radio/) 또는 [(이 단어의 의미를 파악하기 어려워요. 어떤 맥락에서 사용되었는지 알려주시면 더 정확한](/ko/smart/forms/checkbox/)로 모두 표시하기에는 옵션이 많거나 선택값을 태그로 표시할 때 사용하세요.

JavaScript가 필요 없는 정적 마크업에서는 클래스 기반 [드롭다운 목록](/ko/components/navigation/dropdown/)을 사용하세요.

## 예제

:::example {id="smart-components/dropdown/overview" label="선택" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## 마크업

필드 이름, 레이블과 자식 [항목 목록](/ko/smart/content/list-item/) 항목을 지정합니다.

```html
<sf-dropdown name="status" label="상태" placeholder="상태를 선택하세요.">
  <sf-list-item value="open" text="열림"></sf-list-item>
  <sf-list-item value="done" text="준비되었습니다."></sf-list-item>
</sf-dropdown>
```

`name`은 제출값의 필드 이름이고 `label`는 화면에 보이는 레이블입니다. `placeholder`은 선택을 유도하는 안내이므로 레이블을 대체하지 않습니다. `search-placeholder`는 열린 목록 안의 검색창에만 적용합니다. 생략하면 페이지 언어의 ‘검색’(영어: Search)을 사용합니다.

`<sf-dropdown>`의 `aria-label`은 접근 가능한 이름에서 보이는 레이블을 대체합니다. 어댑터에 별도 이름이 필요한 경우에만 `label`와 같은 뜻으로 현지화하세요. 좁은 도구 모음에서 레이블을 시각적으로 숨기는 것은 도구 모음 배치에서 처리합니다.

자식 `sf-list-item` 대신 `options` 배열을 속성으로 전달해 항목을 구성할 수도 있습니다.

`help`은 레이블 뒤에 ‘?’ 도움말 버튼을 놓습니다. 버튼은 행 높이에 영향을 주지 않으며 이름은 ‘자세히: 배송 지역’처럼 레이블에서 가져옵니다. `hint`는 필드 아래의 안내 문구입니다.

## 변형

### 들판의 모습

`appearance` • 기본값 `bordered` • [참조 문서](#속성)

`appearance`은 필드 모양입니다. `bordered`(기본값)는 테두리형, `filled`은 채움형, `band`는 전체 너비의 테두리 없는 회색 바입니다.

:::example {id="smart-components/dropdown/appearance" label="프레임이 있는 필드"}
:::

### 선택 표시

`multiple`, `mode` • [참조 문서](#속성)

`multiple`은 다중 선택을 허용합니다. `mode="tag"`는 선택값을 태그로, `select`(기본값)은 한 줄의 레이블로 표시합니다.

`multiple`에서는 각 항목에 체크박스가 있어 선택 여부를 색상에만 의존하지 않습니다. 아이콘, 색상 또는 아바타가 있는 항목은 체크박스 자리에 이를 표시합니다.

:::example {id="smart-components/dropdown/mode" label="선택 표시"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`은 일반 폼과 같은 크기 단계 `1/2`, `1`(기본값) 또는 `2`입니다.

:::example {id="smart-components/dropdown/sizes" label="크기 1/2, 1 및 2"}
:::

### 밀도

`data-sf-density` • [밀도](/ko/guide/size-and-type/density/)

조밀한 밀도(화면 또는 패널의 루트에 `data-sf-density="compact"`)에서는 필드와 목록 항목이 버튼, 필드와 함께 한 단계 내려갑니다. 별도의 밀도 속성은 없으며, 명시한 `size`가 밀도보다 우선합니다. 휴대전화에서는 밀도가 적용되지 않으므로 두 예시가 같습니다.

:::example {id="smart-components/dropdown/density" label="기본과 조밀" preview=inline}
:::

### 네트워크 지점

`layout`, `columns` • [참조 문서](#속성)

`layout="grid"`은 한 행에 여러 옵션을 배치하며 `columns`로 열 수를 정합니다. 일정 높이를 넘으면 내부에서 스크롤하고 높이는 `--sf-dropdown--grid-height`으로 조정합니다. 셀 높이는 같은 크기의 필드 높이입니다. 외부 트리거로 열면 열에 맞는 너비를 사용합니다. 셀은 이미지를 표시하고 레이블은 검색 이름과 호버 툴팁으로 남습니다. 아이콘 수백 개를 선택할 때 유용합니다.

:::example {id="smart-components/dropdown/grid" label="네트워크 지점"}
:::

### 그룹

`options` • [참조 문서](#속성)

`options` 데이터의 `group` 또는 `sf-list-item`의 `group` 속성으로 항목 출처를 지정합니다. 연속된 항목의 `group` 값이 같으면 공통 제목 아래에 묶어 긴 목록에서 출처를 반복하지 않습니다.

:::example {id="components/dropdown/groups" label="그룹별 항목"}
:::

### 나만의 트리거

기본 트리거는 테두리, 선택한 텍스트, 펼침 아이콘이 있는 필드입니다. 그룹 헤더의 ‘+’나 아이콘 버튼 등 다른 요소에서 열려면 `slot="trigger"` 슬롯에 넣으세요. 컴포넌트는 클릭 동작만 연결하며 트리거 모양은 페이지가 정합니다. 이 경우 목록 너비는 버튼 너비와 별개입니다.

:::example {id="components/dropdown/trigger" label="버튼 옆의 아이콘 목록"}
:::

## 상태

### 선택됨

`value` • [참조 문서](#속성)

`value`은 내부 선택값을 지정합니다. 필드에는 해당 옵션의 레이블을 표시합니다.

:::example {id="smart-components/dropdown/state-selected" label="선택된 값의 필드"}
:::

### 사용 불가

`disabled` • [참조 문서](#속성)

`disabled`은 필드를 비활성화해 목록을 열지 못하게 합니다.

:::example {id="smart-components/dropdown/state-disabled" label="비활성 필드"}
:::

### 필수

`required` • [참조 문서](#속성)

`required`은 폼을 제출하기 전에 옵션을 선택하도록 요구합니다.

:::example {id="smart-components/dropdown/state-required" label="필수 입력 항목 (형식)"}
:::

### 레이블 도움말

`help` • [참조 문서](#속성)

선택적으로 필요한 설명은 레이블 뒤의 ‘?’ 버튼을 눌러 엽니다.

:::example {id="smart-components/dropdown/help" label="레이블 옆 물음표"}
:::

### 오류

`invalid`, `error-message` • [참조 문서](#속성)

[입력 필드](/ko/smart/forms/inputs/#오류)과 같은 오류 표시를 사용합니다. 테두리형은 오류색 테두리, 채움형은 오류색 배경을 쓰고 아래에 메시지를 표시합니다. 오류 아이콘은 없습니다. 페이지가 `invalid`와 `error-message` 또는 `setError({message})`로 오류를 지정하고 빈 메시지로 해제합니다. 상태를 선택하지 않고 ‘저장’을 누른 뒤 상태를 선택해 보세요.

:::example {id="smart-components/dropdown/state-error" label="오류 발생 상태" preview=sandbox log_console=true log_open=false}
:::

## 동작

### 값과 이벤트

`value`은 내부 선택값을 문자열로 반환합니다. `multiple`이면 쉼표로 구분하며 선택이 없으면 빈 문자열입니다. `value`에 문자열이나 문자열 배열을 대입하면 일치하는 항목을 선택합니다. 지우기 버튼은 없으며 코드에서 `value = ''`를 대입해 비웁니다. 이때 `change`은 발생하지 않습니다. `options`에 배열을 대입하면 목록을 다시 그리며 기존 선택값이 있으면 유지합니다.

항목을 선택하거나 태그를 제거하면 버블링하는 `change`을 보냅니다. `event.detail`의 필드는 다음과 같습니다.

| 필드 | 콘텐츠 |
|:---|:---|
| `value` | 누른 항목의 값. 태그 제거 시 빈 문자열 |
| `label` | 누른 항목의 레이블. 태그 제거 시 빈 문자열 |
| `values` | 변경 후 선택한 모든 값의 배열 |
| `item` | 누른 항목의 데이터. 태그 제거 시 `null` |
| `root` | `<sf-dropdown>` 요소 |
| `multiple` | 다중 선택이 허용되면 `true` |

`root`은 실제 DOM 요소이므로 `detail`를 JSON으로 직렬화할 수 없습니다. `JSON.stringify(event.detail)`은 순환 참조 오류를 냅니다. 필요한 `value`, `label`, `values`만 추출해 저장하거나 전송하세요.

```js
field.addEventListener('change', (event) => {
  const {value, label, values, multiple} = event.detail;
  save(multiple ? values : value);
});
```

변경 후 전체 선택값은 `event.detail.values` 및 `event.target.value`에서 가져옵니다. 이미 선택한 항목을 다시 선택하면 `change`을 보내지 않습니다. `multiple`에서는 선택을 해제하고 `change`를 보냅니다.

요소에서 `change`를 보내는 주체는 컴포넌트입니다. 내부 검색창의 네이티브 `change`는 전파를 막습니다. 폼 등 상위 요소 리스너에는 다른 필드의 `change`도 오므로 `event.target`를 확인하세요.

`selectedOptions`은 `event.detail.item`와 같은 선택 항목 데이터를 반환합니다. `triggerText`은 필드에 표시하는 레이블들을 쉼표로 구분해 반환합니다. `mode="tag"`이면 태그로 표시하므로 빈 값입니다.

```js
const view = document.querySelector('sf-dropdown[name="view"]');
view.addEventListener('change', (event) => {
  applyView(event.detail.values);
});
view.value = 'archived';
```

### 패널 또는 창 내의 목록

열린 목록이 `Escape`를 먼저 처리합니다. 열린 동안 페이지 루트에 공통 표시 `data-sf-popover-open`가 있어 측면 패널, 모달, 레코드 패널은 해당 `Escape`을 무시합니다. 첫 번째 누름은 목록만, 두 번째는 뒤의 창을 닫습니다.

## 적용

### 프로필 설정의 언어

현재 언어를 읽을 수 없어도 찾을 수 있도록 ‘영어’ 대신 ‘English’처럼 언어의 자체 이름을 표시합니다. `change` 이벤트에서 페이지가 `SF.language.use(value)`를 호출하고 선택을 저장합니다. 이 드롭다운은 언어를 자동 저장하지 않습니다.

`mode="field"`를 사용하는 [언어 선택](/ko/smart/navigation/language/)을 쓰면 별도 페이지 코드 없이 `SF.language.use()`를 호출하며 `remember="site"`로 선택을 저장할 수 있습니다.

:::example {id="smart-components/dropdown/language" label="언어"}
:::

## 접근성

- 모든 드롭다운에는 보이는 `label` 또는 `aria-label`가 필요합니다. `placeholder`만으로 접근 가능한 이름이 생기지 않습니다.
- 트리거는 `Tab`의 한 정지점입니다. 방향키로 열고 항목을 이동하며 `Home`와 `End`는 처음과 끝으로 이동합니다. `Enter` 또는 `Space`로 선택하고 `Escape`으로 닫으면 트리거에 포커스가 돌아갑니다. 패널이나 모달 안에서는 열린 목록만 닫힙니다.
- 검색창에서 텍스트 편집 시 `Home`와 `End`는 기본 동작을 유지합니다.
- `slot="trigger"`에 넣는 사용자 지정 트리거는 접근 가능한 이름이 있는 버튼이어야 합니다. 아이콘 버튼에는 `aria-label`를 지정하세요.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `appearance` | 문자열 | `bordered` | `filled`, `bordered`, `band` | 필드 모양은 `bordered`(기본값) 또는 `filled`입니다. `band`은 전체 너비의 회색 바입니다. 테두리와 모서리 반경 없이 하단 구분선을 쓰며 검색 패널 머리글과 높이가 같습니다(48, 휴대전화 44). 텍스트와 펼침 아이콘을 목록 행에 맞추고 호버, 열림, 선택 상태에서는 진한 회색으로 표시합니다. `--sf-dropdown-background-color`로 색을 지정하고 `--sf-dropdown-band-edge`로 패널 여백까지 확장합니다. `outlined`은 `bordered`의 이전 이름으로 2027-01-01까지 같은 모양을 표시하며 `SF.deprecations` 및 페이지당 한 번 콘솔에 기록합니다. |
| `columns` | 숫자 | `6` | — | 그리드 한 행의 옵션 수입니다. 목록 배치에서는 무시합니다. |
| `disabled` | 예/아니요 | 아니요 | — | — |
| `error-message` | 문자열 | 비어 있음 | — | 오류 상태에서 아래에 표시할 메시지입니다. 트리거의 aria-describedby 및 aria-errormessage로 연결하고 오류색을 사용합니다. |
| `invalid` | 예/아니요 | 아니요 | — | 오류 테두리(채움형은 오류 배경)를 적용하고 트리거에 aria-invalid, 필드 아래에 error-message를 표시합니다. 별도 오류 아이콘은 없습니다. |
| `label` | 문자열 | 비어 있음 | — | — |
| `hint` | 문자열 | 비어 있음 | — | sf-input의 `hint`과 같은 필드 아래 안내입니다. 값보다 한 단계 작고 안내 색을 사용하며 트리거의 설명(`aria-describedby`)이 됩니다. 오류가 있으면 메시지로 대체합니다. |
| `help` | 문자열 | 비어 있음 | — | 레이블 뒤 물음표(sf-help-mark, 형태 C133)의 도움말입니다(C153 (8)). 레이블처럼 값보다 한 단계 작고 레이블 줄 높이를 유지합니다. 버튼 이름은 ‘자세히 보기: &lt;레이블&gt;’처럼 주제를 포함합니다. 비우면 버튼을 숨깁니다. |
| `layout` | 문자열 | `list` | `list`, `grid` | 옵션 배치입니다. 목록은 행당 하나, 그리드는 여러 개입니다. 아이콘이 많으면 그리드에서 이미지를 표시하고 텍스트는 검색 이름과 호버 안내로 유지합니다. |
| `list-width` | 문자열 | `field` | `field`, `list`, `trigger` | 열린 목록 너비입니다. `field`은 필드 너비 이상으로 가장 긴 옵션에 맞춰 목록 크기 단계까지 늘립니다. `list`는 좁은 필터 버튼 같은 트리거에서 목록 크기 단계(`--sf-popup-list-max-width`)를 사용하며 필드보다 좁거나 화면보다 넓어지지 않습니다. `trigger`는 기본 또는 외부 트리거와 너비를 정확히 맞춥니다. 필터 조건 바처럼 전체 너비인 트리거에 적합합니다. |
| `mode` | 문자열 | `select` | `tag`, `select` | — |
| `multiple` | 예/아니요 | 아니요 | — | 여러 값을 허용하며 직렬화 시 선택 순서를 유지합니다. 태그 모드에서는 다중 선택이 기본입니다. |
| `name` | 문자열 | 비어 있음 | — | 폼으로 선택값을 제출할 필드 이름입니다. |
| `placeholder` | 문자열 | — | — | 아무것도 선택하지 않았을 때 표시하는 문구입니다. 비우면 페이지 언어의 기본값을 사용합니다(영어: Not selected). 사용자가 직접 고를 때까지 값은 비어 있습니다. |
| `portal` | 예/아니요 | 예 | — | 목록은 페이지 위에 뜨고 화면을 벗어나면 방향을 뒤집습니다. `portal="false"`은 페이지 흐름 안에 목록을 둡니다. |
| `required` | 예/아니요 | 아니요 | — | — |
| `search` | 예/아니요 | 예 | — | — |
| `search-placeholder` | 문자열 | — | — | 텅— 웹 페이지의 언어 (영어: ’Search’) |
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input의 필드 크기 단계(`1/3`, `1/2`, `1`, `2`, `3`)입니다. 필드는 같은 크기의 sf-input, sf-button, sf-button-icon와 높이가 같습니다(데스크톱 28/32/40/48/56). 값의 텍스트는 해당 크기를 따르고 레이블·도움말·메시지는 한 단계 작습니다. 목록 행은 같은 단계의 컨트롤 높이입니다. |
| `width` | 문자열 | 비어 있음 | 비어 있음, `short`, `medium`, `long` | 입력할 값의 성격에 맞춰 너비를 지정합니다. `short`는 너비 척도의 20자(`--sf-field--width-short`: 날짜, 숫자, 코드), `medium`는 28자(이름, 전화번호), `long`는 44자(경로, 이메일, 주소)입니다. 필드는 이 너비나 컨테이너 너비를 초과하지 않습니다. 글자 너비는 글자 크기, 밀도, 휴대전화 환경에 따라 달라집니다. 16px 텍스트에서는 160 / 224 / 352px, 조밀한 화면과 휴대전화에서는 140 / 196 / 308px입니다. 기본값인 빈 값은 컨테이너 전체 너비입니다. |
| `value` | 문자열 | 비어 있음 | — | 내부 선택값입니다. 다중 선택에서는 값을 쉼표로 구분합니다. |
| `aria-label` | 문자열 | 비어 있음 | — | — |
| `options` | 목록 | `[]` | — | 자식 `sf-list-item` 대신 전달하는 옵션 데이터입니다(`[{value, label, type?, size?, icon?, selected?, disabled?, colorClass?, avatarImageUrl?, avatarTitle?, ariaLabel?, group?, color?, dot?, ink?}]`). `dot`은 상태색 `primary`, `tertiary`, `info`, `success`, `warning`, `error`, `neutral`을 지정해 이름 앞에 8px `sf-dot` 원을 표시합니다. `ink`는 이름 색상 `error`를 지정합니다(필터 창의 제외 조건). 문자열이나 숫자는 값과 레이블에 함께 쓰입니다. `label`는 `sf-input-choice` 및 `sf-input-lookup`와 같은 옵션 이름이며 이전 이름 `text`은 2027-01-01까지 읽고 `SF.deprecations`에 표시합니다. 템플릿에서 드롭다운을 그리는 부모는 이 데이터 인터페이스를 사용하세요. 자식 요소가 수집되면 DOM에서 제거되어 부모가 변경된 목록을 다시 제공할 수 없기 때문입니다. 동일한 `group`가 연속된 옵션은 공통 제목 아래에 묶습니다. |
| `inherited-value` | 문자열 | 비어 있음 | — | 직접 선택한 값이 없을 때의 상속값입니다. 다중 선택이면 쉼표로 구분합니다. 레이블은 흐린 색과 ‘상속됨’ 표시로 보이지만 실제 선택이나 제출값은 아닙니다. 선택 후 재설정 버튼으로 되돌립니다. 선택 모드 전용이며 태그 모드에는 표시하지 않습니다. |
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
| `openDropdown()` | 객체 | 필드가 활성 상태이고 목록이 닫혀 있으면 엽니다. 요소를 반환합니다. |
| `closeDropdown()` | 객체 | 옵션 목록을 닫고 검색어를 비웁니다. 요소를 반환합니다. |
| `toggleDropdown()` | 객체 | 목록이 열려 있으면 닫고 아니면 엽니다. 요소를 반환합니다. |
| `setError(args: object)` | 객체 | 오류 메시지와 상태를 설정하거나 빈 메시지로 해제합니다. error-message, invalid와 폼 제출을 막는 사용자 지정 오류를 설정합니다. 요소를 반환합니다. |
| `resetToInherited()` | 예/아니요 | 재설정 버튼처럼 필드를 상속값으로 되돌립니다. 취소 가능한 `sf-field-reset`를 보낸 다음 자체 값을 지우고 필드로 포커스를 옮깁니다. 재설정할 값이 없거나 필드가 비활성 또는 읽기 전용이거나 이벤트를 취소하면 `false`를 반환합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `{ value: string, label: string, values: array, item: object, multiple: boolean }` | 선택이 변경되어 요소에서 발생합니다. 이벤트 연결에 사용할 이름입니다. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 사용자가 ‘상속값으로 재설정’을 눌렀습니다. 이 이벤트는 해당 필드 전체에 공통이며 폼은 `detail.tag`로 필드를 구분합니다. 자체 값을 지우기 전에 발생하고 `preventDefault()`를 호출하면 기존 값을 유지합니다. 그 밖에는 필드를 비우고 일반 `change`를 보낸 뒤 상속값을 다시 표시하고 포커스를 받습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-dropdown>`, 계약 `smart.dropdown` 버전 `1.25.3` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 콤보 상자로 읽습니다. 레이블 또는 `aria-label`가 필요합니다. 키보드: `Tab`, `↓`, `↑`, `Home`, `End`, `PageDown`, `PageUp`, `Enter`, `스페이스`, `Esc`. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/dropdown` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-dropdown` |

## 함께 보기

- [컨텍스트 메뉴](/ko/smart/navigation/context-menu/) — 항목의 작업 메뉴
- [목록 행](/ko/smart/content/list-item/) — 옵션 목록의 항목
- [드롭다운 목록 (클래스 내에서)](/ko/components/navigation/dropdown/) — 정적 마크업으로 구현한 같은 필드.
- 레시피: [‘양식이 있는 창’](/ko/recipes/edit/dialog-form/)
