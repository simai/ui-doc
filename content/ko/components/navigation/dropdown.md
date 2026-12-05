---
title: "드롭다운"
description: "접힌 목록에서 값 하나 또는 여러 개를 선택합니다."
profile: reference
---

# 드롭다운

:badge[sf-dropdown]{variant=outline scheme=on-surface size=1/2} :badge[1.18.5]{variant=outline scheme=on-surface size=1/2}

드롭다운 목록은 공간을 절약하면서 하나 이상의 옵션을 선택하게 합니다. 보이는 레이블과 제출할 값은 별개입니다. 모든 옵션을 화면에 표시할 수 있다면 [라디오 버튼](/ko/components/forms/radio/) 또는 [체크박스](/ko/components/forms/checkbox/)가 편리합니다.

## 예제

:::example {id="components/dropdown/overview" label="도시 선택"}
:::

## 마크업

위 예제처럼 `sf-dropdown` 안에 레이블 `sf-dropdown-label`, 필드 `sf-dropdown-field`, 목록 `sf-list`를 넣습니다.

- `sf-dropdown` 루트에 크기 `sf-dropdown--size-{크기}`, 필드 모양(`sf-dropdown--outlined` 또는 `sf-dropdown--filled`), 선택 표시 방식(`sf-dropdown--text` 또는 `sf-dropdown--tag`), `flex flex-col` 유틸리티를 지정합니다. `value`에 제출용 값을 쉼표로 구분해 초기 선택을 설정합니다.
- 레이블 `sf-dropdown-label` 안의 `sf-dropdown-text`에 필드 이름을 적습니다.
- `cursor-pointer items-cross-center transition flex relative` 유틸리티를 가진 `sf-dropdown-field` 안에 숨겨진 `input`(유형 `hidden`, 클래스 `sf-dropdown-hidden-input`, 속성 `name`)를 두어 선택을 제출합니다. `placeholder`를 가진 텍스트 `input`와 화살표 `keyboard_arrow_down`가 있는 열기 버튼 `sf-icon-button … absolute`도 넣습니다.
- 목록은 `sf-list` → `sf-list-container-wrap` → `sf-list-container` → 항목 `sf-list-item` 순으로 구성합니다. `data-value`는 제출용 값, `sf-list-item-container`는 보이는 레이블입니다.
- 스크립트가 버튼과 목록을 연결하고 역할과 상태를 설정하며 선택값 표시와 이벤트 전송을 처리합니다. 별도 호출은 필요 없습니다.

## 변형

### 필드 모양

`sf-dropdown--outlined`, `sf-dropdown--filled` • [참조](#클래스)

`sf-dropdown--outlined`는 테두리형, `sf-dropdown--filled`는 채우기형입니다. 필드는 컨트롤 반경 `--sf-radius--ui`을, 목록 패널은 큰 표면 반경 `--sf-radius--surface`를 사용합니다. 채우기형 목록이 열려 있거나 포커스를 받으면 테두리형처럼 보입니다. 폼의 다른 입력란과 모양을 맞추세요.

:::example {id="components/dropdown/variants" label="테두리형 및 채우기형"}
:::

### 선택 결과 표시

`sf-dropdown--text`, `sf-dropdown--tag` • [참조](#클래스)

`sf-dropdown--text`는 선택한 이름을 한 줄로, `sf-dropdown--tag`는 개별 태그로 표시합니다. `multiple` 속성으로 복수 선택을 켭니다(`sf-dropdown--tag`에서는 기본). 숨겨진 입력란은 선택값들을 쉼표로 구분한 문자열로 제출합니다.

태그의 닫기 버튼이나 목록의 같은 항목을 다시 눌러 선택을 해제할 수 있습니다. 긴 이름은 말줄임표로 줄이며 태그들은 줄바꿈되므로 열기 버튼을 덮지 않습니다.

:::example {id="components/dropdown/tags" label="한 줄 텍스트와 태그"}
:::

### 크기

`sf-dropdown--size-1/2`, `sf-dropdown--size-1`, `sf-dropdown--size-2` • [참조](#클래스)

폼 입력란과 같은 크기 `sf-dropdown--size-1/2`, `sf-dropdown--size-1`, `sf-dropdown--size-2`를 지원합니다. 높이, 여백, 글자, 항목, 열기 버튼이 함께 바뀝니다. 항목에는 같은 단계의 목록 크기 `sf-list-item--size-…`를 지정하세요. 이 버전은 `1/3`와 `3`를 각각 `1/2`와 `2`로 해석하고 콘솔에 경고를 남깁니다.

:::example {id="components/dropdown/sizes" label="크기 1/2, 1 및 2"}
:::

### 너비

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [참조](#클래스)

입력할 값에 맞게 너비를 선택하세요. `short`는 너비 척도 20자(날짜, 숫자, 코드), `medium`는 28자(이름, 전화번호), `long`는 44자(경로, 이메일, 주소)입니다. 입력란 루트(`.sf-dropdown`)에 클래스를 지정하면 해당 너비와 컨테이너 너비 중 작은 쪽을 넘지 않습니다. 16px 텍스트에서 각각 160, 224, 352px이며 조밀한 모드와 모바일에서는 140, 196, 308px입니다. 클래스가 없으면 컨테이너 전체 너비를 사용합니다. 스마트 컴포넌트 `sf-dropdown`도 `width="short | medium | long"` 설정으로 같은 클래스를 출력하므로 처음부터 너비가 같습니다.

:::example {id="components/dropdown/width" label="드롭다운 너비"}
:::

### 밀도

영역이나 `<html>`에 `data-sf-density="compact"`를 적용한 조밀한 모드에서는 필드와 행, 글자가 한 단계 작아집니다. 크기 1 필드는 40px에서 32px로 줄어듭니다.

:::example {id="components/dropdown/density" label="기본 및 조밀한 밀도"}
:::

### 목록 항목

텍스트(`sf-list-item--text`), 아이콘(`sf-list-item--icon`), 체크 표시(`sf-list-item--checkbox`), 아바타(`sf-list-item--avatar`), 색상 표식(`sf-list-item--color`)을 넣을 수 있습니다. 내부 그림은 장식이며 포커스와 선택은 항목 전체에 적용됩니다. 항목 자체에 별도 버튼이나 체크박스 동작을 구현하지 마세요. 드롭다운이 역할과 키보드 조작, `aria-selected`를 관리합니다.

:::example {id="components/dropdown/options" label="항목 유형"}
:::

### 항목의 국기

`sf-list-item--icon` 항목의 아이콘 위치에 [국기](/ko/components/content/flag/)를 넣습니다. `sf-flag sf-flag--rect` 요소에 `data-country`로 국가 코드를 지정하고 `aria-hidden="true"`를 적용합니다. 선택한 국기는 필드에도 표시됩니다. 언어 이름은 해당 언어로 적고 `lang` 속성을 지정하세요. 국기는 국가를 나타내므로 같은 언어를 쓰는 국가가 여러 곳이면 ‘English (UK)’처럼 구분하세요.

:::example {id="components/dropdown/language" label="언어 선택"}
:::

사이트 언어 선택에는 스마트 컴포넌트 [언어 선택](/ko/smart/navigation/language/)(`sf-language`)가 있습니다. 각 언어의 이름을 해당 언어로 표시하고 언어별 주소로 이동해 페이지 언어를 전환합니다. 국기는 사용하지 않습니다.

### 검색

검색 영역은 테두리 없는 목록 머리글 `sf-list-search`입니다. 아이콘과 텍스트를 행의 같은 열에 맞추고 아래에 전체 너비의 선을 둡니다. 머리글은 고정되고 행만 스크롤됩니다. 검색은 보이는 이름으로 필터링하며 제출용 값은 바꾸지 않습니다. 항목이 10개 이상이면 검색을 제공하고 짧은 목록에서는 생략하세요. `<sf-dropdown>`에도 같은 기준을 적용합니다.

```html
<div class="sf-list sf-list--size-1 flex flex-col">
  <label class="sf-list-search">
    <i class="sf-icon sf-list-search-icon" aria-hidden="true">search</i>
    <input class="sf-list-search-input" type="text" aria-label="목록 검색" placeholder="검색">
  </label>
  <div class="sf-list-container-wrap">…</div>
</div>
```

:::example {id="components/dropdown/search" label="검색 가능한 목록"}
:::

### 그룹

`sf-list-heading-container` 텍스트를 가진 `sf-list-heading` 행으로 그룹을 시작합니다. 아래 항목들을 함께 읽으므로 각 이름에 그룹명을 반복하지 않습니다. 그룹 제목은 선택되거나 포커스를 받지 않습니다.

:::example {id="components/dropdown/groups" label="그룹별 항목"}
:::

### 사용자 지정 열기 버튼

그룹 머리글의 아이콘 버튼이나 도구 모음의 ‘+’로 목록을 열 수도 있습니다. `sf-dropdown-field` 대신 `sf-dropdown-trigger`에 요소를 넣으면 컴포넌트는 클릭만 처리하고 기존 모양을 유지합니다. `sf-list--free-width`로 목록 너비를 버튼과 독립적으로 정합니다.

예제의 `sf-list-container--grid`는 한 줄에 여섯 항목을 표시하는 그리드입니다. 열 수는 `--sf-list-container--columns`, 스크롤 높이는 `--sf-dropdown--grid-height`로 정합니다. 각 칸에는 그림을 표시하고 이름은 검색 및 `title` 도구 설명에 사용합니다.

:::example {id="components/dropdown/trigger" label="사용자 지정 열기 버튼"}
:::

### 목록 배치

열린 목록은 네이티브 Popover로 페이지 최상위 레이어에 배치되므로 모달이나 컨테이너의 잘림을 피합니다. 보통 필드 아래에 열리며 공간이 부족하면 위로 열고, 화면 가장자리에서는 안쪽으로 이동하며 가시 영역에 맞게 높이를 제한합니다. `portal="false"`는 목록을 페이지의 일반 흐름에 둡니다.

:::example {id="components/dropdown/portal" label="목록 배치"}
:::

## 상태

### 선택, 비활성 및 필수 상태

스크립트가 `value` 또는 사용자 선택에 따라 항목에 `selected` 클래스와 `aria-selected="true"`를 설정합니다. 루트의 `disabled` 속성이나 `disabled` 클래스는 목록 전체를, 항목의 `disabled` 클래스는 해당 항목만 비활성화합니다. `required`로 필수 필드를 표시하고 레이블 별표에는 `sf-dropdown-required`를 사용합니다. 폼을 초기화하면 처음 연결할 때의 선택으로 돌아갑니다.

:::example {id="components/dropdown/states" label="필수"}
:::

### 오류

루트의 `error` 클래스는 [텍스트 입력란](/ko/components/forms/inputs/)과 같은 오류 표시를 적용합니다. 테두리와 레이블은 오류 색상으로 표시하고, 필드 아래 `sf-dropdown-message` 안내는 아이콘 없이 한 단계 작은 글자로 표시합니다. `aria-describedby`로 안내를 연결하고 필드에 `aria-invalid="true"`를 지정하세요. 마우스 오버, 포커스, 목록 열림 상태에서도 오류가 유지됩니다.

:::example {id="components/dropdown/error" label="선택 오류"}
:::

## 접근성

- 보이는 레이블 `sf-dropdown-label`가 필드 이름입니다. 스크립트가 버튼과 목록을 레이블에 연결합니다. `placeholder`는 선택을 유도하는 문구이며 레이블을 대체하지 않습니다.
- 열기 버튼에는 `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls`가, 목록에는 `role="listbox"`와 `aria-multiselectable`가, 항목에는 `role="option"`, `aria-selected`, `aria-disabled`가 지정됩니다.
- Tab으로 열기 버튼에 이동합니다. 위·아래 방향키, Enter, 스페이스바로 목록을 엽니다. 목록 안에서는 방향키로 이동하고 Home과 End로 첫 항목과 마지막 항목에 이동합니다. Enter와 스페이스바는 항목을 선택하고 Escape는 닫습니다. Tab은 닫고 다음 페이지 요소로 이동합니다.
- 항목 안의 아이콘, 국기, 체크 표시는 `aria-hidden="true"`로 숨깁니다.

## JavaScript

스크립트는 나중에 추가된 요소까지 모든 `.sf-dropdown`에 자동으로 연결합니다. 스마트 컴포넌트 `<sf-dropdown>`가 생성한 루트는 건너뜁니다.

선택하면 루트에서 `change` 이벤트가 버블링합니다. `detail`에는 선택 항목의 `value`와 `label`, 모든 선택값 `values`, `item`, `root`, `multiple`가 들어갑니다. 태그의 닫기 버튼으로 해제하면 같은 이벤트가 발생하고 `value`, `label`, `item: null`는 비어 있습니다.

:::example {id="components/dropdown/change" label="도시별 배송 일정" preview=sandbox log="change" log_open=true}
:::

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-dropdown` |
| 구성 요소 | `sf-dropdown-field`, `sf-dropdown-field-visual`, `sf-dropdown-label`, `sf-dropdown-message`, `sf-dropdown-option-dot`, `sf-dropdown-option-ink--error`, `sf-dropdown-placeholder`, `sf-dropdown-required`, `sf-dropdown-tag-container`, `sf-dropdown-text`, `sf-dropdown-trigger`, `sf-dropdown-value` |
| 수정자 | `sf-dropdown--band`, `sf-dropdown--filled`, `sf-dropdown--outlined`, `sf-dropdown--tag`, `sf-dropdown--text` |
| 크기 | `sf-dropdown--size-1`, `sf-dropdown--size-1/2`, `sf-dropdown--size-1/3`, `sf-dropdown--size-2`, `sf-dropdown--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-dropdown`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-dropdown--band-edge` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--band`의 값은 `var(--sf-dropdown-band-edge, calc(var(--sf-px) * 0))`입니다. | `--sf-dropdown--band-inset`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-dropdown--band-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--band`의 값은 `var(--sf-dropdown-band-end, calc(var(--sf-px) * 0))`입니다. | `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-inset` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--band`의 값은 `calc(var(--sf-space-1/4) + var(--sf-space-1/2) + var(--sf-dropdown--band-edge))`입니다. | `--sf-dropdown-field--padding-inline-start`, `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--band`의 값은 `var(--sf-dropdown-band-radius, calc(var(--sf-px) * 0))`입니다. | `--sf-dropdown-field--border-start-start-radius`, `--sf-dropdown-field--border-start-end-radius` |
| `--sf-dropdown--band-row` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--band`의 값은 `var(--sf-ui-1--control-height)`입니다. | `min-height`, `min-block-size` |
| `--sf-dropdown--inset` | `var(--sf-space-1)` | `--sf-field-action--inset`, `--sf-dropdown--value-inset`, `--sf-dropdown-field--padding-inline-end`, `--sf-dropdown-field--padding-inline-start`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--line-radius` | `min(var(--sf-dropdown-radius, var(--sf-dropdown--radius, var(--sf-radius--ui))), var(--sf-ui-1--control-height) / 2)` | `--sf-dropdown--value-inset`, `--sf-dropdown--tag-radius`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--search-padding` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown .sf-list > .sf-list-search`의 값은 `calc(var(--sf-dropdown--inset, var(--sf-space-1)) - var(--sf-space-1/4) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius, var(--sf-radius-1/2)) - var(--sf-radius-1/2)) / 2)`입니다. | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-dropdown--tag-picture` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container .sf-tag.sf-tag--inline.sf-tag--inline > .sf-avatar`의 값은 `max(var(--sf-b6), calc(var(--sf-dropdown-tag-line--box) - 2 * var(--sf-space-1/4)))`입니다. | `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height` |
| `--sf-dropdown--tag-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown .sf-dropdown-tag-container`의 값은 `var(--sf-tag-radius, max(var(--sf-radius-1/2), var(--sf-dropdown--line-radius) - var(--sf-space-1/4)))`입니다. | `--sf-tag--border-top-left-radius`, `--sf-tag--border-top-right-radius`, `--sf-tag--border-bottom-left-radius`, `--sf-tag--border-bottom-right-radius` |
| `--sf-dropdown--value-inset` | `calc(var(--sf-dropdown--inset) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-dropdown-field--padding-inline-start` |
| `--sf-dropdown-field--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`의 값은 `var(--sf-dropdown-background-color, var(--sf-transparent))`입니다. | `background-color` |
| `--sf-dropdown-field--border` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown .sf-dropdown-field`의 값은 `var(--sf-px) solid`입니다. | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`의 값은 `var(--sf-dropdown-border-color, var(--sf-outline))`입니다. | `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`의 값은 `0`입니다. | `border-end-end-radius` |
| `--sf-dropdown-field--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`의 값은 `0`입니다. | `border-end-start-radius` |
| `--sf-dropdown-field--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`의 값은 `var(--sf-dropdown--band-radius)`입니다. | `border-start-end-radius` |
| `--sf-dropdown-field--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`의 값은 `var(--sf-dropdown--band-radius)`입니다. | `border-start-start-radius` |
| `--sf-dropdown-field--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`의 값은 `var(--sf-space-1/4)`입니다. | `gap` |
| `--sf-dropdown-field--line-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--filled.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`의 값은 `var(--sf-dropdown-border-color, var(--sf-outline))`입니다. | `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`의 값은 `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))`입니다. | `padding-bottom` |
| `--sf-dropdown-field--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`의 값은 `var(--sf-ui-1/2--space-x)`입니다. | `padding-inline-end`, `inset-inline-end` |
| `--sf-dropdown-field--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`의 값은 `var(--sf-ui-1/2--space-x)`입니다. | `padding-inline-start` |
| `--sf-dropdown-field--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`의 값은 `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))`입니다. | `padding-top` |
| `--sf-dropdown-input--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text input`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-dropdown-input--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-dropdown-input--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`의 값은 `var(--sf-text-size-1)`입니다. | `font-size`, `--sf-dropdown-placeholder--font-size` |
| `--sf-dropdown-input--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-dropdown-input--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`의 값은 `var(--sf-text-height-1)`입니다. | `line-height`, `--sf-dropdown-placeholder--line-height` |
| `--sf-dropdown-input--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`의 값은 `var(--sf-text-size-4)`입니다. | `padding-inline-end` |
| `--sf-dropdown-input--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`의 값은 `var(--sf-ui-1--text-space-x)`입니다. | `padding-inline-start` |
| `--sf-dropdown-label--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown .sf-dropdown-label`의 값은 `transparent`입니다. | `background-color` |
| `--sf-dropdown-label--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown .sf-dropdown-label`의 값은 `var(--sf-space-1/4)`입니다. | `gap` |
| `--sf-dropdown-message--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.error .sf-dropdown-message`의 값은 `var(--sf-error)`입니다. | `color` |
| `--sf-dropdown-message--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-dropdown-message--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`의 값은 `var(--sf-text-height-1/3)`입니다. | `line-height` |
| `--sf-dropdown-placeholder--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown .sf-dropdown-field input::-webkit-input-placeholder`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-dropdown-placeholder--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-dropdown-placeholder--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-dropdown-placeholder--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-dropdown-required--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown .sf-dropdown-required`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-dropdown-required--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown .sf-dropdown-required`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-dropdown-required--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-dropdown-required--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown .sf-dropdown-required`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-dropdown-required--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-dropdown-tag-container--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container`의 값은 `var(--sf-gap--tags)`입니다. | `gap` |
| `--sf-dropdown-tag-line--box` | `var(--sf-dropdown-tag-line--height)` | `--sf-tag--line`, `--sf-dropdown--tag-picture`, `height`, `block-size`, `width`, `inline-size`, `margin-top`, `margin-bottom`, `margin-block`, `max-height`, `max-block-size`, `--sf-flag--size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-dropdown-tag-line--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1/2`의 값은 `var(--sf-text-height-1/2)`입니다. | `--sf-dropdown-tag-line--box` |
| `--sf-dropdown-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown .sf-dropdown-text`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-dropdown-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown .sf-dropdown-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-dropdown-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-dropdown-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown .sf-dropdown-text`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-dropdown-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |

## 관련 문서

- [컨텍스트 메뉴](/ko/components/navigation/context-menu/)
- [스마트 드롭다운 컴포넌트](/ko/smart/navigation/dropdown/)
- [스마트 언어 선택 컴포넌트](/ko/smart/navigation/language/)
