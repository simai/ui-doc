---
title: "컨텍스트 메뉴"
description: "키보드 기반 메뉴 모델을 사용하여 객체에 대한 간단한 작업 목록을 보여줍니다."
---

# 컨텍스트 메뉴

:badge[sf-menu-context]{value=1.29.1 variant=outline scheme=on-surface size=1/2}

컨텍스트 메뉴는 객체(페이지, 표 행, 파일, 프로필) 위에서 간단한 작업 목록이 있는 패널입니다. 이 항목들은 키보드로 제어할 수 있습니다. 항목들은 데이터로 설정되며, `openFor` 메서드는 버튼에서 메뉴를 열고, 이후 자체적으로 관리합니다. 양식에서 값을 선택하려면 [드롭다운 목록](/ko/smart/navigation/dropdown/)를 사용하고, 설정 패널의 경우 [설정](/ko/smart/navigation/settings/)를 사용합니다.

동일하게 클래스에서도 – [컨텍스트 메뉴](/ko/components/navigation/context-menu/): 메뉴는 이 컴포넌트와 동일하게 디자인되며, JavaScript 없이 정적 레이아웃에 사용됩니다.

## 예제

:::example {id="smart-components/context-menu/overview" label="파일 작업 메뉴"}
:::

## 마크업

메뉴에는 명확한 이름과 항목이 필요합니다. 팝업 메뉴는 해당 속성 `popup`을 숨깁니다.

```html
<sf-menu-context popup aria-label="페이지 관련 작업"></sf-menu-context>
```

작업 메뉴는 `entries` 프로퍼티로 항목 데이터를 받습니다. `popup` 속성으로 열기 전까지 숨기고 `toggleFor({anchor: 버튼})`으로 버튼 옆에 열거나 같은 버튼에서 이미 열려 있으면 닫습니다. 항목을 선택하면 `sf-menu-context-select` 이벤트가 발생합니다.

:::example {id="smart-components/context-menu/standard" label="작업 메뉴"}
:::

### 데이터 포인트

`entries` — 레코드 배열; 이는 속성 또는 속성에 포함된 JSON을 통해 정의됩니다. `entries`가 정의되면 `items`와 마크업의 항목들을 대체합니다. `type`가 없는 레코드는 메뉴 항목입니다.

- `id`은 선택 이벤트로 반환되는 값이며 `text`는 레이블입니다.
- `icon`은 레이블 앞에 표시할 Material Symbols 아이콘 이름이고 `caption`는 레이블 아래의 보조 텍스트입니다.
- 마지막 줄에는 `value` – 현재 값 (예: 선택된 언어)과 `shortcut` – 키보드 조합이 표시됩니다. 이 둘은 모두 표시만 합니다.
- `kind: 'check'` 또는 `kind: 'radio'`이 항목을 강조 표시하게 하고, `checked`은 그 강조 표시를 나타내는 것은 체크 표시 `check`가 왼쪽의 아이콘 열에 표시되고, 선택된 `radio`은 행의 채색으로 표시됩니다.
- `submenu`은 해당 항목 옆에 열리는 하위 메뉴의 레코드 배열입니다.
- `danger`은 위험한 행동을, `disabled`는 불가능한 것을, `current`는 사람이 있는 장소를 나타냅니다.
- `href`는 링크의 내용을 나타내고, `lang`는 설명의 작성 언어를 나타냅니다.
- `avatar` — 이미지 주소는 행의 시작에 입력하여 아이콘 대신 사용합니다. 예를 들어, 웹사이트 로고나 사람의 사진과 같이. `initials`.

다른 항목들은 다음과 같이 정의됩니다: `type`: `{type: 'separator'}` – 구분자, `{type: 'heading', text}` – 그룹 항목의 제목. 만약 항목 중 하나에 아이콘이 있다면, 모든 항목에 아이콘을 위한 공간이 유지되고, 텍스트가 한 줄로 시작됩니다.

### 마크 내의 항목

다음 메뉴 (`entries`)는 `slot="content"`에서 전달된 항목을 보여줍니다: `<sf-button>`, 기본 `<button>` 및 `<a href>`. 일반적으로 `<sf-button>` 유형의 항목 (예: `ghost`)를 사용하여, `on-surface`의 디자인과 `1/2`의 크기로 구성합니다. 메뉴는 항목의 레이블을 줄의 시작 부분으로 정렬합니다.

`items` 프로퍼티에 데이터를 전달할 수도 있습니다. 배열의 각 요소는 `{component, props}`입니다. `component: 'sf-button'`의 경우 `props`에서 `text`, `type`(버튼 모양), `scheme`, `size`, `iconLeft`, `iconRight`, `ariaLabel`, `disabled` 및 `'@click'` 핸들러를 읽습니다. `text`에 항목이 없으면 메뉴에 일반 텍스트를 표시합니다.

## 변형

### 항목 크기

메뉴에는 `size="1/2"`(기본값)과 `size="1"` 두 크기가 있습니다. 행은 같은 크기의 입력 필드만큼 높습니다. 크기는 텍스트, 아이콘, 여백, 검색 필드와 하단 영역에도 적용됩니다. 하위 메뉴는 상위 메뉴의 크기를 따릅니다.

:::example {id="smart-components/context-menu/sizes" label="크기 메뉴 1/2 및 1"}
:::

### 밀도

`data-sf-density` • [밀도](/ko/guide/size-and-type/density/)

조밀한 밀도(화면 또는 패널의 루트에 `data-sf-density="compact"`)에서는 메뉴 행이 버튼, 필드와 함께 한 단계 내려갑니다. 별도의 밀도 속성은 없으며, 명시한 `size`가 밀도보다 우선합니다. 휴대전화에서는 밀도가 적용되지 않으므로 두 예시가 같습니다.

:::example {id="smart-components/context-menu/density" label="기본과 조밀" preview=inline}
:::

## 상태

### 사용 불가

레코드의 `disabled`은 항목을 비활성화합니다. 화살표 키로 이동할 때 건너뛰고 선택할 수 없습니다. `danger`는 위험한 작업을, `current`는 현재 위치를 표시합니다.

:::example {id="smart-components/context-menu/state-disabled" label="사용 불가"}
:::

### 선택됨

`kind: 'check'` 항목을 선택하면: 여러 항목을 선택할 수 있으며, `checked`는 선택 표시입니다. 체크 표시가 아이콘 열에 왼쪽에서, 동일한 너비로 표시됩니다. 모든 행의 아이콘 열은 선택 가능한 항목이 하나라도 있으면 유지됩니다. 따라서 레이블은 한 줄로 시작됩니다. 선택되지 않은 행은 해당 아이콘을 표시합니다 (있는 경우). 선택된 항목은 앱에서 저장됩니다 – [선택 항목](#선택-항목) 참조.

:::example {id="smart-components/context-menu/state-checked" label="선택됨"}
:::

### 선택한 행

`kind: 'radio'`이나 단계별 패널의 옵션처럼 하나만 선택하는 목록에서는 선택한 행에 연한 배경을 적용합니다. 체크 표시를 위한 공간을 남기지 않아 행은 전체 너비를 차지하고 `value` 값은 패널의 오른쪽 여백에서 끝납니다. 다른 행에 포인터를 올리면 중립색 배경을, 키보드로 포커스를 주면 테두리를 표시하여 선택 상태와 구분합니다. 선택 배경에는 `.sf-context-menu-item--chosen` 클래스를 사용합니다.

:::example {id="smart-components/context-menu/state-chosen" label="선택한 행"}
:::

## 동작

### 버튼 근처에서 발견

`openFor({anchor: 버튼, options})`은 페이지 최상위 레이어에서 메뉴를 열어 스크롤 영역에 잘리거나 표에 가려지지 않게 합니다. 메뉴는 버튼 아래 시작점에 맞춰 열리며 창 가장자리에서 위로 열리거나 옆으로 이동합니다. 메뉴가 창보다 높으면 행이 스크롤됩니다. 하위 메뉴는 옆에 열리고 첫 항목이 상위 메뉴를 연 항목과 정렬됩니다. 너비는 `--sf-e8`에서 `--sf-g2` 사이에서 가장 긴 항목에 맞춥니다. 더 넓은 메뉴는 `--sf-context-menu--min-inline-size` 변수를 설정하세요.

`options`은 여는 방식을 지정합니다. `side`는 버튼을 기준으로 한 방향(`block-end`이 기본값, `block-start`, `inline-start`, `inline-end`), `align`은 정렬(`start`이 기본값, `center`, `end`)입니다. `focus`은 포커스를 첫 항목(`first`, 기본값), 마지막 항목(`last`)으로 보내거나 이동하지 않도록(`none`) 설정합니다. `toggleFor({anchor: 버튼, options})`는 이 버튼에서 연 메뉴를 닫고 그 외에는 엽니다. `close()`은 하위 메뉴까지 닫습니다.

`openFor`으로 연 메뉴는 자체적으로 동작합니다. `Escape`는 현재 단계만 닫습니다. `Tab`, 메뉴 밖 클릭 또는 항목 선택은 메뉴 전체를 닫고 열기 전 포커스를 복원합니다. 포커스가 없었으면 메뉴를 연 버튼으로 돌려줍니다. 열기와 닫기는 `sf-menu-context-open` 및 `sf-menu-context-close` 이벤트로 알립니다. `openFor`과 `toggleFor`은 결과를 담은 Promise를 반환합니다. `{outcome: 'applied', value}`에서 `value`은 호출 후 열림 상태입니다. `refused`의 사유는 `prevented`(이벤트 핸들러가 열기를 취소함) 또는 `invalid`(요소가 아닌 값)입니다. 열 공간이 없으면 `unavailable`입니다. 다음 동작이 열림 여부에 의존하면 결과를 기다리세요.

각 예시 버튼은 각각 동일한 메뉴를 표시하지만, 로그는 열림과 닫힘을 기록합니다.

:::example {id="smart-components/context-menu/open-side" label="네 가지 방향으로 버튼이 있는 메뉴" preview=sandbox log="sf-menu-context-open sf-menu-context-close" log_console=true log_open=false}
:::

### 선택 항목

하위 메뉴를 포함한 모든 단계의 선택을 메뉴 자체의 `sf-menu-context-select` 이벤트 하나로 받습니다. `event.detail`에는 `id`과 `entry` 레코드가 있습니다. 체크 가능한 항목에서 `checked`는 요청된 체크 상태이며 일반 항목에서는 `null`입니다. 선택 후 메뉴는 닫힙니다. 여러 항목을 체크하는 목록처럼 메뉴를 유지하려면 `preventDefault()`로 이벤트를 취소하거나 항목에 `keepOpen: true`을 설정하세요.

`check`과 `radio`의 상태는 앱이 저장합니다. 이벤트를 받으면 위 예제처럼 `entries`에 새 `checked`과 `value` 값을 기록합니다.

표시된 열들이 메뉴를 가리지 않습니다. `keepOpen: true` 항목과 같이 한 번에 여러 열을 활성화할 수 있습니다.

:::example {id="smart-components/context-menu/select" label="표의 열 머리글" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### 폭과 지하층

폭기는 `width` 또는 매개변수 `openFor({anchor: 버튼, options: {width}})`로 정의됩니다.

- `content` (기본값) – 가장 긴 문자열 내에서, `--sf-context-menu--min-inline-size` 및 `--sf-context-menu--max-inline-size`의 범위 내에서;
- `trigger` — 정확히 버튼을 눌러 메뉴를 열 때, 웹사이트 메뉴나 프로필 메뉴와 같은 방식으로; 긴 문장은 점으로 잘립니다.
- CSS의 길이, 예를 들어 `16rem` 입니다.

사용자 정의 콘텐츠 창(`slot="content"`)도 같은 부분으로 구성됩니다. 검색이나 제목은 `.sf-context-menu-top`, 스크롤 목록은 `.sf-context-menu-body`, ‘초기화’나 ‘적용’ 같은 버튼은 하단의 `slot="footer"`에 둡니다. 목록을 스크롤해도 하단은 고정되며 버튼은 너비를 균등하게 나눕니다.

```html
<sf-menu-context popup size="1/2" aria-label="설정">
  <div slot="content" class="sf-context-menu-body">…</div>
  <sf-button slot="footer" size="1/2" appearance="outline" scheme="on-surface" text="초기화"></sf-button>
  <sf-button slot="footer" size="1/2" text="적용"></sf-button>
</sf-menu-context>
```

웹사이트 메뉴는 정확히 버튼과 함께 표시되며, 긴 줄은 잘립니다. 필터는 바닥이 있는 창으로, 버튼들이 균등하게 너비를 나눕니다.

:::example {id="smart-components/context-menu/width-footer" label="버튼으로 조절 가능한 폭과 버튼이 있는 지하층"}
:::

### 이 페이지에서 관리되는 메뉴

`popup`이 없는 메뉴는 마크업 위치에 렌더링되며 스스로 열거나 닫지 않습니다. 페이지에서 버튼 클릭이나 오른쪽 클릭으로 표시한 뒤 렌더링을 기다려 `focus()`로 포커스를 이동하세요. `Escape` 또는 항목 선택 시 페이지가 메뉴를 숨기고 메뉴를 연 버튼으로 포커스를 돌려줍니다. 항목 동작은 버튼의 일반 `click`으로 처리합니다. `<sf-menu-context>` 자체는 레이아웃 공간을 차지하지 않아 `hidden` 속성이 적용되지 않으므로 메뉴를 감싼 요소를 숨기세요.

```js
const layer = document.querySelector('#file-menu-layer');
const menu = layer.querySelector('sf-menu-context');
const opener = document.querySelector('#file-menu-button');

opener.addEventListener('click', async () => {
  layer.hidden = false;
  opener.setAttribute('aria-expanded', 'true');
  await menu.whenRendered();
  menu.focus();
});

layer.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  layer.hidden = true;
  opener.setAttribute('aria-expanded', 'false');
  opener.focus();
});
```

파일 메뉴가 자동으로 나타나고 숨기도록 설계되었습니다. `Escape` 버튼을 선택하면 메뉴가 숨겨지고, 다시 선택하면 버튼에 다시 포커스가 돌아갑니다.

:::example {id="smart-components/context-menu/page-owned" label="화면에 표시되는 메뉴"}
:::

### 페이지 메뉴

`SF.menu.open()`은 자체 마크업 없이 버튼 옆 또는 지정한 창 좌표에 페이지의 표준 작업 메뉴를 엽니다. 페이지에는 메뉴가 하나뿐입니다. 첫 호출 시 Loader가 `<sf-menu-context>`를 로드하며 모달 창 안에서 호출하면 그 안에 엽니다. 반환된 Promise는 선택한 행 `{id, entry}` 또는 선택 없이 닫았을 때 `null`로 완료되며 거부되지 않습니다.

```js
const choice = await SF.menu.open({
  anchor: button,                       // 또는 x 및 y — 창문에 있는 점
  label: '파일 작업',            // 화면 낭독기에 제공할 메뉴 이름
  entries: [{id: 'rename', text: '이름 바꾸기'}, {id: 'delete', text: '삭제', danger: true}],
  returnTo: row,                        // 초점은 어디로 돌려야 하나요?
});
if (choice?.id === 'delete') remove(row);
```

동일한 버튼을 다시 누르면 열려 있는 메뉴가 닫힙니다. 새로운 창을 열면 이전 메뉴가 닫히고, 이전 메뉴는 `null`에 해당합니다. `entries`는 `<sf-menu-context>`와 동일한 항목을 나타내며, `size`는 메뉴의 크기를 설정하며, 이 경우 메뉴는 열기 방식에 따라 크기를 적용합니다. 마우스 커서를 `returnTo`로 이동하거나, ’⋯’ 줄, 작업 패널의 ’더 보기’, 마우스 오른쪽 버튼, 메뉴 키를 사용하면 동일한 메뉴와 동일한 항목으로 다시 열 수 있습니다.

:::example {id="smart-components/context-menu/page-menu" label="행동 메뉴" preview=sandbox log_console=true log_open=false}
:::

### 동일 패널 내의 하메뉴

기본적으로 하위 메뉴는 옆으로 열립니다(`submenu="flyout"`). `submenu="drill"` 속성을 지정하면 하나의 패널 안에서 기존 행을 하위 메뉴로 교체하고 헤더에 뒤로 가기 화살표와 선택한 항목 이름을 표시합니다. 단계가 깊어져도 패널 너비는 그대로입니다.

```html
<sf-menu-context id="menu" popup submenu="drill" width="280px" aria-label="모양"></sf-menu-context>
```

이 경우 하위 메뉴가 있는 항목의 `value` 값은 제목 아래에 표시합니다. 긴 값은 말줄임표로 줄이고 전체 값은 툴팁으로 제공하므로 화살표가 밀리지 않습니다. 긴 제목은 고정된 패널 너비에 맞춰 다음 줄로 넘어갑니다.

`Escape`과 `←`는 먼저 상위 레벨로 되돌아가—들어온 행에 집중이 쏠리고, 메뉴는 상위 레벨에서만 닫힙니다. `→`과 `Enter`는 아래 레벨로 이동합니다. 화면은 새로운 레벨로 이동하며, 마우스 클릭 시 프레임 없이 작동합니다. 다음으로 메뉴는 상위 레벨에서 다시 열립니다. 동일한 방법: `drillInto(길)`, `drillBack()`.

페이지(`popup`이 없는 페이지)가 표시되는 패널도 상위 레벨로 돌아갑니다 (`Escape` 및 `←`). 중첩된 레벨 (`Escape`)에서는 페이지에 도달하지 못합니다: 페이지는 상위 레벨에서만 메뉴를 숨깁니다.

’정렬’ 옵션을 열면, 해당 메뉴가 동일 패널에 나타나고, 긴 값은 이름 아래로 잘립니다.

:::example {id="smart-components/context-menu/drill" label="하나의 패널에 있는 하위 메뉴" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### 프로필 메뉴

프로필 메뉴는 동일한 항목들뿐 아니라 세 가지 추가적인 유형의 항목으로 구성됩니다. `{type: 'header'}`에는 메뉴의 주제 (이름), `text` 아래의 항목들 (개별 문자열 또는 문자열 배열), 그리고 `caption`의 사진이 표시됩니다. 사진이 없는 경우, 이름에서 초기 또는 `avatar`에서 초기 표시됩니다. `initials`에는 여러 가지 옵션이 함께 제시되며, 선택된 옵션은 즉시 표시되고, 메뉴는 열린 상태를 유지하며, 이벤트는 `{type: 'choice'}` 옵션과 `options` 옵션을 제공합니다. `id` 및 `group`. 선택된 항목은 `id`의 문자열을 사용합니다. `keepOpen: false` 선택된 항목을 통해 메뉴가 닫힙니다. `{type: 'note'}`는 작은 글자로 설명되어 있습니다.

`search: {placeholder, empty}`이 있는 항목은 검색 필드가 있는 하위 메뉴를 엽니다. 레이블, 보조 텍스트, `keywords` 키워드로 항목을 거르며 검색 결과가 없으면 `empty`을 표시합니다. 마우스나 키보드로 열면 처음부터 검색 필드에 포커스가 있습니다.

:::example {id="smart-components/context-menu/profile" label="프로필 메뉴"}
:::

### 의미 있는 문구

`type`, `switch`, `choice`, `range` 필드를 사용하는 그림은 명령어를 사용하지 않고, 메뉴의 프로필 상단에서 선택하는 것과 유사하게 값을 표시하고 변경하는 단일 줄로 표시됩니다. 이러한 줄은, 작업 옆에 한두 개의 설정을 배치해야 하는 혼합 메뉴에 필요합니다. 이러한 줄은 이벤트 `sf-menu-context-change` (취소 전, 기록 후) 및 `sf-menu-context-changed`, 그리고 방법 `setValue`, `setAll`, `show` 및 `reset`의 값을 변경합니다. 한 줄에 여러 설정을 배치하는 패널은 별도의 구성 요소 [설정](/ko/smart/navigation/settings/) (`<sf-settings>`)입니다: 세 가지 레이아웃 유형, 버튼 또는 페이지 흐름 내의 위치, 선택 사항 저장.

다음 예시에는 두 개의 명령과 두 가지 설정이 있습니다: 스위치와 스크롤 조정. 로그에는 `sf-menu-context-changed`의 새 값과 이전 값을 보여줍니다.

:::example {id="smart-components/context-menu/value-rows" label="설정 메뉴에서 팀 및 설정 관리" preview=sandbox log="sf-menu-context-changed" log_console=true log_open=false}
:::

### 검색

`search: {placeholder, empty}` 프로퍼티는 행 위에 검색 필드를 추가합니다. 항목 레코드에 지정하면 검색 가능한 하위 메뉴가 열립니다. 필드는 레이블, 보조 텍스트, `keywords` 키워드로 검색하고 결과가 없으면 `empty`을 표시합니다. 메뉴를 열면 필드에 포커스가 놓이며 `↓`로 행으로 이동합니다.

필드는 동일한 위치에서 움직입니다. 필드 내 영역에서만 줄이 스크롤되고, 스크롤 막대는 필드 아래에서 시작됩니다. 필드 주변에는 8px의 여백이 있으며, 메뉴의 모든 크기와 동일합니다. 검색 기능이 없는 경우와 동일한 위치에 줄이 배치됩니다. 따라서 검색 기능이 있는 모든 메뉴는 상위 레벨, 하위 메뉴, 그리고 패널 레벨로 구성됩니다.

:::example {id="smart-components/context-menu/search" label="검색" preview=sandbox log_console=true log_open=false}
:::

### 호스트 내에서의 검색

메뉴의 항목이 너무 많아서 모두 전달하기 어려울 경우, 호스트가 검색 기능을 담당합니다. 메뉴의 `search` 속성은 항목 위에 필드를 추가하고, `search: {remote: true}`는 메뉴 내 검색 기능을 비활성화합니다. 메뉴가 각 요청 시 `sf-menu-context-search`와 `detail.query`를 사용하여 이벤트 발생을 생성하고, 호스트는 `entries`에 발견된 항목을 기록합니다. 하위 메뉴의 경우에도 동일하게 `search: {remote: true}`를 항목 기록에 적용합니다. 메뉴 요청 종료 시 이벤트 발생이 일어나지 않습니다.

```js
menu.search = {placeholder: '웹사이트를 찾으세요.', empty: '검색 결과가 없습니다', remote: true};
menu.addEventListener('sf-menu-context-search', async (event) => {
  menu.entries = await findSites(event.detail.query);
});
```

호스트는 스스로 어떤 양의 데이터를 반환하고, 오래된 요청에 대해 어떻게 처리할지 결정합니다. 예를 들어, 서버는 지연 후 응답하여 처음 6개의 웹사이트를 제공하며, 새로운 요청이 이전 요청보다 늦게 도착했을 때, 이전 요청은 무시됩니다.

:::example {id="smart-components/context-menu/host-search" label="사이트 검색" preview=sandbox log_console=true log_open=false}
:::

### 목록 설정 패널

목록 보기 설정, 열, 필터처럼 섹션이나 탭이 있는 패널은 [설정](/ko/smart/navigation/settings/)과 `look="panel"`를 조합해 만듭니다.

## 적용

### 캡바 디자인에서 언어 선택

`translate` 아이콘 버튼은 언어 메뉴를 엽니다. 각 항목에는 해당 언어로 쓴 이름과 `lang`가 있습니다. 선택한 언어는 `radio`으로 표시하고 배경을 강조합니다. 페이지가 `SF.language.use(code)`를 호출한 후 문서에 `lang`와 `dir`을 설정합니다. 예제에서 아랍어는 오른쪽에서 왼쪽으로 표시됩니다. 버튼의 접근 가능한 이름은 현재 언어를 알려 주며(예: ‘언어: 한국어’) 아이콘은 바뀌지 않습니다. 컴포넌트 문구에 대해서는 [인터페이스 언어](/ko/guide/size-and-type/language/)을 참고하세요.

:::example {id="smart-components/context-menu/language" label="언어 메뉴"}
:::

## 접근성

- 터치스크린에서 메뉴의 각 줄은 44px 이상으로 표시되어 손가락이 닿도록 해야 합니다. 마우스 사용 시에는 메뉴 줄들이 다양한 크기 단계로 나타납니다.
- 메뉴에는 접근 가능한 이름이 필요합니다: `aria-label` 에서 `<sf-menu-context>`. 하위 메뉴는 해당 항목을 열었을 때 이름을 얻습니다.
- `entries`의 항목에는 `menuitem`, `menuitemcheckbox` 또는 `aria-checked`을 가진 `menuitemradio` 역할이 적용됩니다. 하위 메뉴 항목에는 `aria-haspopup` 및 `aria-expanded`이 적용됩니다. 프로필 제목과 설명은 일반 텍스트이며 선택 행의 옵션들은 그룹 안의 `menuitemradio`입니다.
- 순서대로 `Tab`, 남은 항목은 1개입니다. 위/아래 화살표는 항목을 순환하며, `Home`와 `End`는 첫 번째와 마지막 항목으로 이동하고, `Enter`와 `Space`는 항목을 선택합니다. 사용 불가능하거나 숨겨진 항목은 무시합니다.
- 메뉴를 `openFor`, `→`를 통해 열면 하위 메뉴가 나타나고, `←`와 `Escape`는 현재 레벨을 닫습니다. `Tab`는 전체 메뉴를 닫습니다. 선택 항목의 문자는 다음 항목으로 포커스를 이동하며, 해당 문자로 시작하는 설명이 표시됩니다. 선택 옵션의 항목은 화살표를 사용하여 왼쪽과 오른쪽으로 이동합니다.
- 검색 가능한 메뉴나 하위 메뉴는 검색 필드에 포커스를 둡니다. 문자 입력과 좌우 화살표는 필드에서 처리하며 `↓`로 항목으로 이동합니다.
- 선택된 문자 `radio`은 `aria-checked="true"`을 통해 선택되었으며, 단순히 채우는 방식이 아닙니다.
- 메뉴를 연 버튼에는 `aria-haspopup="menu"`과 `aria-expanded`가 지정됩니다. 페이지가 제어하는 메뉴는 페이지에서 버튼의 `aria-expanded`으로 상태를 알려야 합니다.
- `role`의 값과 `menu`의 다른 값을 가진 속성은 키보드 메뉴 모델을 비활성화합니다. 이 속성을 설정할 때는 메뉴 항목이 명령이 아닐 경우에만 적용합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `text` | 문자열 | 비어 있음 | — | — |
| `content-class` | 문자열 | 비어 있음 | — | — |
| `popup` | 예/아니요 | 아니요 | — | `openFor()`으로 열기 전에는 렌더링하지 않습니다. 이 설정이 없으면 메뉴는 현재 위치에 렌더링되고 `openFor()`로 닫아도 그대로 남습니다. 이 경우 `openFor()`을 호출하면 콘솔에 경고가 한 번 표시됩니다. |
| `submenu` | 문자열 | `flyout` | `flyout`, `drill` | 다음과 같이 하위 메뉴가 표시되는 방식은 다음과 같습니다: `flyout` (라인 바로 옆의 두 번째 패널, 기본 설정) 또는 `drill` (동일한 패널은 자체 줄 대신 하위 메뉴를 표시하며, 부모 줄의 반환 및 제목에 표시됩니다). 전환이 있는 패널의 너비는 깊이가 증가함에 따라 증가하지 않습니다. |
| `size` | 문자열 | `1/2` | `1/2`, `1` | 메뉴 크기는 영역 내의 구성 요소들을 나타내는 단계입니다: 이 크기의 줄과 텍스트, 여백, 검색 및 푸터. 기본적으로 32px의 줄과 14px의 텍스트를 사용하며, 컴팩트 영역에서는 32px/14px입니다. 모바일 화면에서는 줄의 높이가 최소 44px 이상이어야 합니다. 1단계는 (40/16)으로, 컴팩트 영역에서는 (32/14)입니다. 메뉴를 열어주는 요소 또는 메뉴가 위치한 요소의 밀도를 사용합니다. 하위 메뉴는 부모 요소의 크기를 따릅니다. |
| `width` | 문자열 | `content` | — | `openFor()`으로 열 때 콘텐츠별 너비를 지정합니다. 크기 단계는 Core 변수 `--sf-popup-*-width`를 사용하며 밀도가 조밀하면 글자 크기와 함께 줄어듭니다. `content`은 가장 긴 행에 맞춰 `--sf-popup-menu-min-width`에서 `--sf-popup-menu-max-width` 사이(10~18rem, 조밀할 때 9~16rem)를 사용합니다. `list`은 필드 옵션 목록을 버튼 이상으로 넓히고 최댓값으로 `--sf-popup-list-max-width`과 버튼 너비 중 큰 값을 사용합니다. `panel`은 검색과 작업이 있는 패널로 `--sf-popup-panel-width`와 버튼 너비 중 큰 값에 고정합니다. `form`과 `form-wide`은 너비 `--sf-popup-form-width` 또는 `--sf-popup-form-wide-width`의 폼입니다. 44rem 미만에서는 배경을 어둡게 하고 전체 너비 하단 시트를 열어 첫 필드에 포커스를 주며 Escape로 닫습니다. `trigger`는 메뉴를 연 요소 너비에 맞추고 긴 행을 말줄임표로 줄입니다. CSS 길이도 지정할 수 있습니다. 항상 화면 안에 표시되며 메뉴가 열리면 `--sf-context-menu-trigger-inline-size`에 연 요소의 너비를 제공합니다. `openFor(anchor, {width})`으로 덮어쓸 수 있습니다. |
| `active-tab` | 문자열 | 비어 있음 | — | 선택된 탭의 ID 또는 번호; 이 앱은 콘텐츠 슬롯에 해당 탭의 내용을 출력합니다. |
| `closable` | 예/아니요 | 아니요 | — | 패널 상단의 닫기 버튼. |
| `for` | 문자열 또는 리스트 | 비어 있음 | — | 목록, 표, 트리 등 오른쪽 클릭, 메뉴 키(Shift+F10) 또는 터치 길게 누르기로 이 메뉴를 여는 영역의 ID입니다. 여러 ID는 공백으로 구분합니다. 대상 객체는 이벤트가 발생한 행(표 본문의 행, `row`, `option`, `treeitem` 또는 `listitem` 역할의 요소, 목록 항목)이거나 해당 영역입니다. `openFor()`로 여는 ‘⋯’도 같은 객체를 사용하므로 `open` 핸들러 하나로 모든 열기 방식에 같은 목록을 제공합니다. 이미 선택된 행(`aria-selected="true"`)이면 선택한 모든 행에 적용하고 ‘N개 선택됨’을 표시합니다. 선택할 수 있지만 선택되지 않은 행이면 먼저 그 행 하나만 선택합니다. 링크, 텍스트 필드(텍스트 `input`, `textarea`, 편집 가능한 텍스트, 텍스트를 입력하는 `textbox`, `searchbox` 또는 `combobox`), 선택된 텍스트, Shift+오른쪽 클릭에서는 브라우저 메뉴가 열립니다. 체크박스, 스위치, 라디오 버튼, `select` 및 버튼은 예외이며 행 선택 체크박스에서 메뉴 키를 누르면 행 메뉴가 열립니다. 휴대전화에서는 하단 시트를 엽니다. 영역이 목록의 내부 표처럼 섀도 루트 안에 있어도 됩니다. ID는 메뉴의 루트, 대상 요소의 루트, 문서 순서로 찾습니다. ID로 찾을 수 없는 영역은 요소 자체의 목록(`menu.for = [table, ...]`, ID도 허용)을 프로퍼티로 지정하세요. 문자열로 다시 지정할 때까지 유지됩니다. 섀도 루트 안의 이벤트는 문서에서 보이는 호스트 대신 합성 경로의 첫 요소에서 읽습니다. |
| `aria-label` | 문자열 | 비어 있음 | — | — |
| `role` | 문자열 | `menu` | — | — |
| `items` | 목록: 객체 | `[]` | — | — |
| `entries` | 목록: 객체 | `[]` | — | 다음 메뉴 데이터(속성 또는 JSON의 속성). item_contract 참조. 설정된 경우, 아이템과 콘텐츠 슬롯을 대체합니다. |
| `search` | 객체 | — | — | `{placeholder, empty, remote}`: 검색 필드 내에서 텍스트 검색 (속성으로 설정). 기본적으로는 로컬 검색; `remote: true` 메뉴를 통해 `sf-menu-context-search` `{query}`로 이동하고, 호스트가 설정한 항목을 표시합니다. 하위 메뉴 항목은 `search`를 통해 전달됩니다. |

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
| `openFor(args: object)` | `Promise<object>` | 화면 위에 나타나는 메뉴를 표시합니다. 공간이 부족하면 메뉴를 회전하거나 이동합니다. 첫 번째 항목에 초점을 맞춥니다 (또는 `'last'`, 또는 `'none'`). 메뉴를 닫고 포커스를 원래 위치로 되돌립니다 (Escape, Tab 키 또는 화면 밖 클릭으로). |
| `toggleFor(args: object)` | `Promise<object>` | 이 요소의 메뉴가 이미 열려 있다면 메뉴를 닫고, 그렇지 않으면 openFor() 함수를 호출합니다. |
| `openAt(args: object)` | `Promise<object>` | 메뉴의 모서리를 포인터가 있는 화면 좌표에 간격 없이 맞추고 화면 가장자리에서 방향과 위치를 조정합니다(C164). 이후에는 `openFor()`으로 열 때와 같이 메뉴가 자체적으로 동작하고 전달한 대상이나 이전 위치로 포커스를 돌려줍니다. |
| `close(args: object)` | 예/아니요 | 이 메뉴와 모든 하메뉴를 닫습니다. |
| `chooseTab(args: object)` | 객체 | 번호를 기준으로 탭을 선택하고 `sf-menu-context-tab`을 보냅니다. |
| `requestClose()` | 예/아니요 | 호스트가 자신의 메뉴를 닫도록 합니다. 호스트가 설정한 메뉴의 경우, `sf-menu-context-close`을 보내어 호스트가 해당 메뉴를 닫도록 합니다. |
| `setValue(args: object)` | 객체 | 설정 값을 해당 항목에 기록합니다: 앱의 `change`에 대한 응답 또는 로드 시 복구된 값입니다. 이 값은 해당 항목에 저장되며 다른 곳에서는 사용되지 않으므로, 이 값과 충돌할 수 있는 두 번째 카드가 없습니다. 만약 해당 `id`가 전혀 없는 경우에만 오류가 발생합니다. |
| `setAll(args: object)` | 객체 | 설정 맵 `{id: value}` 전체를 해당 `id`가 있는 항목에 기록합니다. 저장한 패널을 복원할 때 각 행마다 `set-value`을 호출하는 대신 한 번에 적용합니다. 메뉴는 핸들러를 호출하지 않습니다. 맵의 `id`와 일치하는 항목이 하나도 없으면 실패합니다. |
| `show(args: object\|string)` | 객체 | 바로 해당 설정으로 이동합니다: 메뉴의 이동 옵션에서, 해당 요소는 자신의 하위 메뉴(있는 경우) 또는 해당 요소에 위치한 레벨을 열고, 포커스는 해당 레벨로 이동합니다. 만약 어떤 `id`이 아무 요소에도 없는 경우 거부합니다. 팝업 메뉴에서는 해당 레벨로 이동할 수 없습니다. |
| `reset()` | 객체 | 알려진 값을 반환합니다 – 즉, 앱이 설정했을 때의 값 – 그리고 `reset`을 호출합니다. `reset`을 취소한 리스너는 현재 값을 유지합니다. |
| `focus(options?: object)` | 비어 있음 | 현재 사용 가능한 항목에 집중합니다. 이 앱은 메뉴를 스스로 생성하고, 그 렌더링을 기다렸다가 스스로 열고 닫는 기능을 갖습니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-menu-context-select` | `{ id: string\|null, entry: object, checked: boolean\|null, group: string\|null }` | 어떤 레벨에서든 항목이 선택되었습니다. 이벤트를 취소하면 메뉴가 계속 열려 있습니다. |
| `sf-menu-context-change` | `{ id: string\|null, value: any, previous: any, entry: object }` | 사용자가 다음과 같은 설정을 변경하는 요청을 합니다: ’이것은 요청이며, 값 기록 전에 옵니다.’ `select` 이후에 발생하며, `select`가 취소되지 않는 경우에만 발생합니다. 명령줄은 `select`만 호출합니다. 취소하면 아무 변화가 없고, 앱이 수용한 값은 표시되지 않습니다. |
| `sf-menu-context-changed` | `{ id: string\|null, value: any, previous: any, entry: object }` | 변경 사항: 해당 값은 특정 항목에 기록되어 있으며, 해당 항목에 표시됩니다. 이 앱은 사용자가 한 작업을 저장하는 것 외에는 아무것도 수행하지 않습니다. `reset`은 각 이동하는 줄마다 호출되며, `set-value` 및 `set-all`은 호출되지 않습니다. 외부에서 설정된 값은 반환되지 않습니다. |
| `sf-menu-context-reset` | 빈 객체 | 사용자가 선언된 값을 되돌리기를 요청했습니다. 이는 요청입니다. 취소하면 현재 값은 유지되지만, 그렇지 않으면 선언된 값을 한 번씩 이동하는 각 줄마다 `changed`을 표시하고, 앱이 값을 저장할 때까지 기다립니다. (`sf-tabs-settings-reset`과 유사하게). |
| `sf-menu-context-open` | `{ target: object\|null, targets: array }` | `openFor()` 또는 `openAt()` 또는 `for`에 명시된 영역 객체를 통해 접근, 취소 가능한 요청. 화면에 나타났다가 그림자 영역을 지나가며, 메뉴에 의해 적용되는 객체와 그 객체에 적용되는 항목을 호스트가 자신의 처리기에 설정합니다. |
| `sf-menu-context-opened` | 빈 객체 | — |
| `sf-menu-context-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | 오픈For()을 통해 열린 메뉴는 닫혀 있습니다. ’팝업’으로 나타나고, ’composed: true’이며, 세부 정보는 전달되지 않습니다. |
| `sf-menu-context-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-menu-context-search` | `{ query: string }` | (search.remote) 앱에서 처리하는 검색 요청 |
| `sf-menu-context-tab` | `{ id: string, index: number }` | 선택된 탭이 표시됩니다. 앱은 해당 항목을 보여줍니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-menu-context>`, 계약 `smart.menu-context` 버전 `1.29.1` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 이것은 메뉴처럼 읽히는 텍스트입니다. 설명을 추가하거나 `aria-label`, `↓`, `↑`, `Home`, `End`, `→`, `←`, `Enter`, `스페이스`, `Esc`, `Tab` 와 같은 설명을 추가할 수 있습니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu-context` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu-context` |

## 함께 보기

- [팝오버](/ko/smart/overlays/popover/) — 버튼 옆에서 열고 닫으며 포커스를 복원하는 표면입니다.
- [드롭다운 목록](/ko/smart/navigation/dropdown/) — 목록에서 값을 선택합니다.
- [클래스 기반의 컨텍스트 메뉴](/ko/components/navigation/context-menu/) — 이전 메뉴 디자인 (정적 레이아웃).
- 레시피: [‘게시물 카드’](/ko/recipes/edit/record-card/)
