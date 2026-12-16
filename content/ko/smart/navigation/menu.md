---
title: "메뉴"
description: "사이트 내의 데이터 또는 링크를 탐색하기 위한 방법: 확장 가능한 분기나 패널이 있는 열."
---

# 메뉴

:badge[sf-menu]{value=1.18.0 variant=outline scheme=on-surface size=1/2}

메뉴는 사이트, 섹션 또는 계정 내에서 이동하며, 중첩된 섹션, 현재 페이지, 열리고 닫히는 경로를 안내합니다. 메뉴는 데이터 또는 중첩된 링크 목록을 사용하여 구성됩니다. 이는 탐색 기능을 제공하며, 사이트의 상단, 사이드바 또는 목차에서 사용됩니다. 선택된 객체에 대한 작업은 [컨텍스트 메뉴](/ko/smart/navigation/context-menu/)을 참조하고, 관리 애플리케이션의 탐색은 [관리자 메뉴](/ko/sets/admin/admin-menu/)을 참조하십시오.

JavaScript가 필요 없는 정적 마크업에서는 클래스 기반 [메뉴](/ko/components/navigation/menu/)을 사용하세요.

## 예제

:::example {id="smart-components/menu/overview" label="웹사이트 섹션: 현재 페이지가 선으로 표시되고, 불필요한 내용은 ’더 보기’에 있습니다."}
:::

메뉴는 현재 페이지를 표시하며, 마지막 클릭을 기록하는 것이 아닙니다. 웹사이트에서 클릭하면 새로운 페이지가 열리고, 메뉴는 해당 페이지를 기록합니다. 예를 들어, 이동이 취소되었지만, 메뉴는 예시 자체에서 이동을 옮겨, [전환과 사건들](#전환과-사건들)과 같은 방식으로 기록합니다.

## 마크업

`items`은 `{id, label, href, icon, badge, current, disabled, open, children}` 배열로 메뉴 항목을 정의합니다. 속성 프로퍼티에는 배열을, HTML 속성에는 같은 배열을 JSON으로 전달합니다. `children`은 하위 항목이며 이를 가진 항목은 가지가 됩니다. `label`는 탐색 영역의 이름을 지정합니다(`<nav>`에 해당하는 `aria-label`).

```html
<sf-menu label="섹션" items='[{"id":"about","label":"회사 소개","href":"/about/"}]'></sf-menu>
```

`items`이 없으면 메뉴는 내부의 중첩 목록 `<ul><li><a>`를 읽습니다. `<sf-menu>` 안의 중첩 링크 목록은 스크립트 없이도 작동하며 컴포넌트가 가지 펼치기와 키보드 탐색을 추가합니다. 현재 페이지 링크는 `aria-current="page"`로 표시합니다.

:::example {id="smart-components/menu/markup" label="링크 목록 메뉴, 현재 페이지 “연락처”"}
:::

## 변형

### 행

`orientation="horizontal"` 첫 번째 줄을 표시하고, 그 아래에 패널 형태로 메뉴를 생성합니다 (더 깊이 들어가면 옆으로). 줄이 너무 넓게 표시될 경우, ’메뉴’ 버튼으로 변경되어 동일한 링크를 열게 됩니다. `collapse` 이 기능을 제어하는 것은 `auto`, `always`, `narrow` 또는 `none`입니다. `overflow="more"` 너무 길게 표시되는 항목들은 줄의 끝으로 이동하여 ’더 보기’ 메뉴로 이동합니다. 이 메뉴는 마우스를 올리면 (`open-on="hover"`, 기본) 또는 클릭하면 (`open-on="click"`) 열립니다. 터치 및 키보드 역시 화살표를 사용하여 열립니다.

휴대전화에서 가로 메뉴는 [사이트의 캡션](/ko/smart/composite/site-header/) `sf-header-site` 안에 있습니다. 헤더가 섹션을 슬라이드 패널로 옮기면 그 안의 메뉴는 트리가 됩니다([전화](#전화) 참고). 아래 예제에서 헤더에는 `collapse="md"`, 메뉴 자체에는 `collapse="none"`를 지정한 이유는 헤더가 접기를 담당하기 때문입니다. 좁은 화면에서도 가로 행을 그대로 유지하는 모드는 아직 지원하지 않습니다.

두 번째 레벨은 해당 섹션 아래에 있는 패널이고, 세 번째와 네 번째 레벨은 측면에 있는 패널입니다. 창의 가장자리에 있는 경우, 이 패널들은 반대 방향으로 열립니다. 패널 내에는 현재 페이지 경로가, 주요 색상의 2px 선으로 패널 왼쪽 가장자리에 표시되고, 굵은 텍스트로 된 레이블과 함께 표시됩니다. “›” 기호는 “하위 항목이 있음”을 나타냅니다. 예시에서, 이 패널들이 즉시 보이도록 코드의 `open(id)` 방법을 사용하여 경로를 열었습니다.

:::example {id="smart-components/menu/horizontal" label="패널 레이아웃: ’카탈로그’를 첫 번째 항목으로 배치하고, 그 아래에는 옆에 배치"}
:::

### 메가 메뉴

`region` 첫 번째 레인의 항목 • [참조 문서](#속성)

큰 섹션은 작은 패널 대신 헤더 전체 너비를 사용하는 메가 메뉴를 열 수 있습니다. `region: "이름"` 항목은 메뉴 안에 작성한 `<template slot="region-이름">`의 콘텐츠를 엽니다. 해당 템플릿이 없으면 하위 섹션을 열 단위로 표시합니다. 각 열에는 하위 섹션 제목과 페이지 목록이 있으며, 하위 페이지가 없는 섹션은 아래쪽에 한 줄로 표시됩니다. 펼침 화살표로 열거나 마우스 포인터를 0.5초 동안 올려 열 수 있습니다.

:::example {id="smart-components/menu/mega" label="메가 메뉴 “카탈로그”: 하위 항목의 스피커"}
:::

### 사이트의 열(열기)

`bordered`, `search` • [참조 문서](#속성)

그것은 `appearance="navigation"`, `orientation="horizontal"` 없이 – 사이트의 4단계 섹션 내의 열은, 각 레벨은 한 칸씩 들여쓰기되며, 현재 페이지로의 경로가 열려 있고, 페이지 자체는 패널 형태로 표시됩니다. `bordered`은 열에 프레임을 제공합니다. 현재 페이지의 분기가 축소되면, 프레임의 2px 기본 색상 선이 표시되어 위치를 나타냅니다. `search`은 열 위에 검색 필드를 배치합니다.

:::example {id="smart-components/menu/column" label="사이트 내의 프레임 안에 검색 기능이 있는, 4단계 검색"}
:::

### 간단한 관리자 인터페이스

관리자 인터페이스와 개인 계정에서도, 첫 번째 및 두 번째 레벨의 메뉴에 아이콘이 있는 동일한 열이 있으며, 밀도가 “간결하게” 설정되어 있습니다 (`data-sf-density="compact"` 포장지에 명시된 대로). 두 번째 레벨은 첫 번째 레벨의 레이블과 동일한 위치에서 시작하며, 그룹 제목은 동일한 크기로, 부드러운 색상으로 표시됩니다.

:::example {id="smart-components/menu/admin" label="간단한 관리자 인터페이스: 첫 번째 레벨의 아이콘, 두 번째 레벨, 간결하게"}
:::

### 전화

전화에 메뉴가 없습니다: [사이트 상단의 모자](/ko/smart/composite/site-header/) `sf-header-site`는 섹션을 슬라이드아웃으로 숨기고, 그 안의 메뉴를 트리 형태로 만들어 현재 페이지로 이동하는 경로를 표시합니다. ’메뉴’를 클릭하여 확인해 보세요.

패널의 줄들은 44px 높이로, 한눈에 보이며, 현재 페이지로 향하는 경로의 줄들은 자동으로 나타납니다.

:::example {id="smart-components/menu/phone" label="웹사이트 상단 메뉴: 모바일 화면에서 펼쳐지는 메뉴"}
:::

### 문서 자료

`appearance="documentation-tree"` — 문서 목차처럼 단계별로 들여쓴 테두리 없는 트리입니다.

:::example {id="smart-components/menu/documentation-tree" label="문서 자료"}
:::

### 아이콘 줄

`appearance="rail"` — 첫 번째 단계 아이콘만 표시하는 막대입니다. 레이블은 링크의 접근 가능한 이름에 남고 가지는 열리지 않습니다.

:::example {id="smart-components/menu/rail" label="아이콘 줄"}
:::

### 위쪽 탐색

`appearance="navigation"` — 사이트의 특정 섹션으로, 위에 제시된 모든 예시들이 여기에 구성되어 있습니다. 이 섹션에는 테두리나 배경이 없고, 호버 시에 약간의 상태 배경이 나타납니다. 현재 페이지는 두껍고 굵은 글씨로 된 기본 색상의 패널입니다. 높이, 간격, 글꼴 및 모서리 둥글게 처리 – 일반 메뉴 줄, 포커스 – 전체 포커스 원. `default`와 마찬가지로, 이 유형은 줄 또는 열 형태로 존재합니다 – `orientation`에 따라; 가지, 패널, ’메뉴’ 버튼 및 키보드는 동일합니다.

현재 페이지의 섹션은 헤드의 하단에 2px 선으로 표시되며, 기본적으로 굵은 문구 (`indicator="line"`)가 표시됩니다. 헤드에 하단 경계가 없는 경우, 사진이나 투명한 배경 위에 `indicator="fill"`를 사용하여 플래시를 표시합니다. 열린 섹션은 기본 색이 아닌 회색 플래시를 갖습니다.

:::example {id="smart-components/menu/navigation" label="모자 윗부분과 색 부분의 경계선"}
:::

| 상태 | 채우기 |
|:---|:---|
| 평안 | 투명한 |
| 유도 | `--sf-surface-state-hover` (4 %) |
| 눌림 | `--sf-surface-state-active` (12 %) |
| 열린 가지, 줄에서 | `--sf-surface-state-select` (8 %) |
| 현재 페이지 | `--sf-primary-container-active`(밝은 테마에서는 기본색 20%, 어두운 테마에서는 32%) |

현재 페이지의 래퍼는 변경되지 않습니다. 강제 색상 모드에서는 현재 페이지가 테두리로 둘러싸입니다. 줄들은 `--sf-space-1/4` 간격을 두고 표시되며, `--sf-menu-gap`가 다른 값을 지정하지 않는 경우에 해당합니다.

### 분할 그룹

`group`, `collapsible`, `open`은 `items`의 항목 • [참조 문서](#속성)

카드 내의 섹션 – 웹사이트, 기록, 설정 –은 제목과 해당 항목들로 구성된 그룹으로 나뉩니다. 첫 번째 레벨의 항목은 `group: true`으로 시작하는 그룹으로, `items` 또는 `children`에 있는 항목들입니다. 그룹 내의 항목들은 일반적인 첫 번째 레벨의 줄과 동일하게 표시되며, 제목의 단어들은 줄과 같은 줄에 위치합니다. 제목은 줄의 높이로 표시되며, 같은 글꼴이지만 약간 흐려진 색상입니다.

그룹은 `open: false`을 지정하지 않으면 열려 있습니다. `collapsible: true`가 있는 그룹은 접을 수 있습니다. 제목이 버튼이 되고 `Enter`와 `스페이스`로 접거나 펼치면 그룹의 `id`을 포함한 `sf-menu-toggle` 이벤트가 발생합니다. `collapsible`이 없는 그룹은 접을 수 없습니다. 현재 섹션이 들어 있는 그룹은 자동으로 열립니다. 마크업에서는 `<li>`에 `data-group`을 지정해 그룹을 만들고 `data-collapsible`으로 접기를 허용합니다.

가로 행(`orientation="horizontal"`)과 아이콘 막대에서는 그룹 제목을 생략하고 그룹의 자리에 해당 항목들을 표시합니다.

:::example {id="smart-components/menu/groups" label="두 그룹" preview=sandbox log_console=true log_open=false}
:::

### 상태 지점 및 카운터

`status`, `count`는 `items`의 항목 • [참조 문서](#속성)

`status` 줄의 끝에 색상 표시를 추가합니다: `success`, `warning`, `error`, `info` 또는 `neutral`. 이 표시의 단어는 ’순서대로’, ’주의’, ’오류’, ’새로운 내용’, ’데이터 없음’이며, 화면 해설자가 함께 설명을 읽습니다. `count`은 설명 후의 카운터이며, 숫자 `badge`과 동일하게, 99보다 크면 `99+`로 표시되지만, 0은 표시되지 않습니다. 줄에 점과 카운터가 모두 있는 경우, 점은 카운터 앞에 위치합니다.

:::example {id="smart-components/menu/status" label="다섯 가지 상태 지점"}
:::

## 상태

### 현재 상황

`current`에는 현재 페이지 항목의 `id`를 지정합니다. 해당 링크에 `aria-current="page"`이 설정됩니다. `current-from-location`로 페이지 주소에서 현재 항목을 찾을 수 있습니다.

현재 페이지를 포함하는 항목은 중간 굵기의 레이블로 경로를 표시합니다. 가로 메뉴에서는 현재 페이지를 포함하는 최상위 섹션을 헤더 하단의 기본색 2px 밑줄(`indicator="line"`, 기본값)이나 강조 배경(`indicator="fill"`, 아래쪽 테두리가 없는 헤더용)으로 표시합니다. 자체 테두리가 있는 세로 메뉴(`bordered`)와 가로 메뉴의 패널에서는 경로의 각 항목 테두리를 따라 2px 선을 표시합니다. `search`을 지정하면 세로 메뉴 위에 검색 필드가 나타납니다.

:::example {id="smart-components/menu/state-current" label="현재 항목: ’노트북’"}
:::

메뉴는 현재 페이지를 표시하며, 마지막 클릭을 기록하는 것이 아닙니다. 웹사이트에서 클릭하면 새로운 페이지가 열리고, 메뉴는 해당 페이지를 기록합니다. 예를 들어, 이동이 취소되었지만, 메뉴는 예시 자체에서 이동을 옮겨, [전환과 사건들](#전환과-사건들)과 같은 방식으로 기록합니다.

### 사용할 수 없는 항목

`disabled: true`은 항목을 비활성화합니다.

:::example {id="smart-components/menu/state-disabled" label="사용할 수 없는 항목"}
:::

## 동작

### 소스의 데이터

`data-sf-source` • `data-sf-fields`

`data-sf-source` 속성이 있으면 메뉴가 서버의 소스에서 항목을 직접 읽습니다. 불러오는 동안 메뉴 자리에 ‘메뉴를 불러오는 중’이라는 스피너 행과 `aria-busy`가 표시됩니다. 버튼으로 접힌 메뉴에서는 이 행이 버튼의 패널에 표시됩니다. 읽기에 실패하면 ‘다시 시도’가 있는 ‘메뉴를 불러오지 못했습니다’, ‘접근 권한이 없습니다’ 또는 서버의 문구를 표시합니다. 소스가 없으면 `loading` 설정과 `loadFailed()` 메서드로 같은 상태를 켭니다. 자세한 내용은 [페이지 데이터](/ko/guide/smart-components/data/#페이지-데이터-data-sf-source)를 참고하세요.

```html
<sf-menu label="섹션" data-sf-source="navigation" data-sf-endpoint="/data"></sf-menu>
```

### 전환과 사건들

링크를 이동하기 전에, `sf-menu-navigate`, `id`, `href` 및 `item`가 표시됩니다. 이 기능을 취소할 수 있습니다: `preventDefault()`는 이동을 중단하고, 스스로 페이지를 변경하는 앱이 필요한 페이지를 보여줍니다. 단축키나 중간 버튼을 누르면 이벤트가 발생하지 않습니다. `sf-menu-toggle`는 분기가 열리거나 닫혔음을 알려줍니다.

:::example {id="smart-components/menu/navigate" label="현재 페이지의 표시를 이동합니다." log="sf-menu-navigate sf-menu-toggle" log_console=false log_open=true}
:::

```js
const menu = document.querySelector('sf-menu');
menu.addEventListener('sf-menu-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

### 가지 관리

`open(id)`, `close(id)`, `toggle(id)`, `isOpen(id)` 및 `closeAll()`는 코드의 분기를 관리합니다. 분기를 열고, 닫고, 전환하는 것은 `open({id})`를 사용하여 가능합니다. 이들은 변경 사항이 있을 때 `{outcome: 'applied'}`하고, 없을 때 `{outcome: 'refused', reason}`합니다: `unknown` – 해당 분기는 존재하지 않으며, `compact` – 아이콘 แถว (`rail`)는 해당 분기를 열지 않으며, `disabled` – 항목은 접근 불가능하며, `already` – 해당 분기는 현재 상태이며, `fixed` – `collapsible` 없이 그룹을 롤백할 수 없습니다.

## 접근성

- 메뉴는 `<nav>`이라는 이름으로 `label`에서 가져오며, 각 항목에는 `aria-expanded`과 `aria-controls`이 포함된 버튼이 있습니다. 페이지 자체를 나타내는 항목은 옆에 링크와 버튼을 표시합니다.
- `Tab`은 링크와 버튼을 순서대로 탐색합니다. `Enter`와 `Space`은 가지를 열고 닫습니다. `Escape`은 가장 깊이 열린 패널을 닫고 해당 버튼으로 포커스를 돌려줍니다. 세로 메뉴에는 패널이 없습니다. `Escape` 키로 그룹을 닫지 않으므로 페이지가 이 키를 처리할 수 있습니다.
- 이것은 WAI-ARIA 네비게이션 템플릿이며, 앱 메뉴가 아닙니다. 이에는 `menu`과 같은 역할이 없습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `loading` | 예/아니요 | 아니요 | — | 첫 읽기 진행 중: 빈 메뉴 대신 행 하나에 스피너와 ‘메뉴를 불러오는 중’(sf-empty-state processing inline, `loading-text`)을 `aria-busy`와 함께 표시합니다. `items`와 `load-failed`가 이 상태를 끝냅니다. sf.data 소스(`data-sf-source`)는 직접 이 상태를 설정합니다. 메뉴가 버튼으로 접혀 있으면 이 행은 버튼이 여는 패널에 표시됩니다. |
| `orientation` | 문자열 | `vertical` | `vertical`, `horizontal` | 수직: 열리는 위치에서 열리는 열, 수평: 첫 번째 줄의 첫 번째 열, 각 열은 프레임워크의 기하학적 구조 아래에 있는 패널 (위로 더 깊게는 옆으로). |
| `appearance` | 문자열 | `default` | `default`, `documentation-tree`, `rail`, `navigation`, `framed` | `default`는 테두리가 없는 사이트 탐색 메뉴입니다. 현재 페이지는 세로 메뉴에서 배경으로, 가로 헤더에서 2px 선으로 표시합니다. `documentation-tree`는 테두리를 표시하지 않고 계층마다 들여쓰는 트리입니다. `rail`은 2027년 1월 1일까지 지원하는 `first-level="rail"`의 이전 이름입니다. 첫 번째 계층의 아이콘과 이름 툴팁을 표시하고 분기를 떠 있는 패널로 엽니다. `SF.deprecations`에 `value-menu-appearance-rail-to-first-level`로 기록됩니다. `navigation`은 `orientation`에 따라 헤더의 섹션을 가로나 세로로 배치합니다. 기본 상태에서는 테두리와 배경이 없으며 포인터를 올리면 상태 레이어 배경이 나타나고 현재 페이지에 표시가 붙습니다. `framed`는 행마다 1px 테두리를 그리되 현재 페이지에는 표시를 붙이지 않는 이전 기본 모양입니다. 2027년 1월 1일까지 지원하며, 생성되는 `sf-menu--framed` 클래스는 `class-c238-menu-default-navigation`으로 기록됩니다. 기존 `compact` 값은 2027년 1월 1일까지 `rail`의 별칭으로 지원되며 `value-menu-appearance-compact-to-rail`로 기록됩니다. 현재 `compact`는 표시 밀도만 뜻합니다. |
| `first-level` | 문자열 | `expanded` | `expanded`, `overlay`, `rail` | 데스크톱에서 첫 번째 계층의 표시 방식을 지정합니다. `expanded`는 일반 흐름에 이름과 아이콘을 표시합니다. `overlay`는 아이콘 막대를 표시합니다. 포인터를 300ms 동안 올려놓거나 키보드 포커스를 막대로 옮기면 첫 번째 계층이 콘텐츠 위의 최상위 레이어에서 펼쳐집니다. 포인터가 벗어난 지 150ms 후에 닫힙니다. `rail`은 아이콘만 표시하고 이름과 개수는 툴팁으로, 두 번째 계층은 떠 있는 패널로 보여 줍니다. 태블릿에서 md부터 xl까지 `adapt="auto"`이면 `expanded`가 `overlay`로 바뀝니다(R10). 휴대전화의 세로 메뉴는 `collapse="none"`일 때를 제외하면 ‘메뉴’ 버튼을 눌러 여는 슬라이드 패널이 됩니다(R11). 터치 화면에서 `overlay`는 `rail`처럼 동작합니다(R14). `data-first-level`에는 실제 모드(`expanded`, `overlay`, `rail`, `drawer`)가, `data-resolved`에는 적용된 규칙이 표시됩니다. |
| `panels` | 문자열 | `one` | `one`, `two` | `one`은 첫 번째와 두 번째 계층을 한 패널에 표시합니다. `two`는 관리자 메뉴 `sf-admin-menu`용입니다. `sf-menu`에 지정하면 `one`으로 표시합니다(R1). |
| `branches` | 문자열 | `inline` | `inline`, `flyout`, `drill` | 단일 패널에서 두 번째 계층과 하위 계층을 여는 방식입니다. `inline`은 아코디언처럼 해당 위치에서 분기를 펼칩니다. `flyout`은 루트 항목 옆에 패널을 열며 좁은 아이콘 막대에서만 동작합니다(R7). `expanded`와 `overlay`에서는 `inline`으로 바뀝니다(R8). `drill`은 분기 안으로 이동하고 ‘뒤로’ 행을 표시합니다. 휴대전화에서 `flyout`은 `drill`로 바뀝니다(R12). 가로 메뉴는 이 속성을 무시합니다(R6). |
| `side` | 문자열 | `start` | `start`, `end` | 세로 메뉴가 놓일 논리적 페이지 가장자리입니다. 오른쪽에서 왼쪽으로 쓰는 경우 반대편에 놓입니다. 오버레이와 떠 있는 패널은 가장자리에서 안쪽으로 열리고 휴대전화 패널은 그 가장자리에서 미끄러져 나옵니다. 값은 `data-side`에 반영되며 가로 메뉴에서는 무시됩니다(R6). |
| `adapt` | 문자열 | `auto` | `auto`, `none` | `auto`는 md부터 xl까지의 태블릿에서 콘텐츠 공간을 확보하도록 `expanded`를 `overlay`로 표시합니다(R10). `none`은 휴대전화 레이아웃이 적용될 때까지 설정된 모드를 유지합니다. 휴대전화 규칙(R11)은 두 값 모두에 적용됩니다. |
| `remember` | 문자열 | 비어 있음 | — | Cmd/Ctrl+B와 고정 버튼으로 바꾼 사용자의 상태를 저장할 이름입니다. SF.Preferences의 키는 `sf-menu/<remember>`, 값은 `{v: 1, collapsed, from}`입니다. 첫 렌더링 전에 읽으며, `from`이 설정된 `first-level` 값과 다르면 저장된 상태를 버립니다. 비어 있어도 단축키는 작동하지만 상태는 저장되지 않습니다. |
| `current-from-location` | 예/아니요 | 아니요 | — | `current`이 없으면 현재 페이지 주소로 연결되는 항목을 현재 항목으로 간주합니다. 페이지 안의 섹션 링크(`#주소`)는 해당 섹션을 보는 동안 현재 항목이 됩니다. 브라우저 방문 기록을 통한 이동도 반영됩니다. |
| `collapse` | 문자열 | `auto` | `auto`, `always`, `narrow`, `none` | `auto`: 텍스트가 너비에 맞지 않을 경우, 해당 텍스트는 링크를 열어주는 버튼으로 바뀌고, 너비가 다시 조정되면 원래 텍스트로 돌아갑니다. `overflow="collapse"`는 기본적으로 적용되며, 모든 방향에서 버튼으로 표시됩니다. `always` - 모든 방향에서 버튼으로 표시됩니다. `narrow` - 페이지가 모바일(`md`) 상태일 때만 버튼으로 표시되며, 이 경우 단어와 아이콘을 통해 현재 항목을 선택할 수 있습니다. `none` - 적용되지 않습니다. |
| `overflow` | 문자열 | `collapse` | `more`, `collapse`, `none` | 첫 단계 항목이 가로 행에 모두 들어가지 않을 때의 동작입니다(의미가 같은 경우 sf-tabs의 overflow 값과 동일합니다). more는 뒤쪽 항목부터 행 끝의 ‘더 보기’(more-label) 가지로 옮깁니다. 현재 섹션은 옆에 공간이 있으면 남기며 모든 항목이 이동하면 ‘더 보기’를 ‘메뉴’(toggle-label)로 읽습니다. 기본값 collapse는 md보다 넓으면 같은 ‘더 보기’를 사용하고 md보다 좁은 휴대전화 화면에서는 ‘메뉴’ 버튼을 표시합니다(collapse auto). none은 행을 유지합니다. sf-menu-overflow는 이동한 항목을 알립니다. |
| `more-label` | 문자열 | — | — | “‘더’ 버튼이 `overflow="more"` 행에서 표시됩니다. 만약 설정되지 않았다면, 페이지 언어로 ‘더’ 또는 ‘More’로 표시됩니다. |
| `keep-current` | 예/아니요 | 예 | — | ‘더 보기’를 사용하는 행(`overflow="more"` 또는 `md`보다 넓은 기본 행)에서는 현재 섹션을 ‘더 보기’ 옆에 표시할 공간이 있으면 마지막으로 보이는 섹션과 자리를 바꿉니다. `false`을 지정하면 현재 섹션도 다른 섹션과 같은 순서로 이동합니다. 이때 ‘더 보기’ 버튼에도 현재 상태 표시를 적용하고 이름에 ‘더 보기, 현재 페이지 포함’을 넣습니다. |
| `open-on` | 문자열 | `hover` | `click`, `hover` | 마우스로 가로 메뉴의 가지를 여는 방식입니다. `hover`(기본값)은 포인터를 300ms 동안 올리면 열고(메가 메뉴는 500ms), 포인터가 가지와 패널을 벗어난 뒤 500ms 후에 닫습니다. `click`는 클릭으로만 엽니다. 터치, 펜, 키보드는 항상 펼침 버튼을 사용합니다. 섹션 자체가 페이지라면 이름은 링크, 옆의 펼침 화살표는 ‘&lt;섹션&gt; 하위 섹션’ 버튼입니다. |
| `indicator` | 문자열 | `line` | `line`, `fill` | `line` – 현재 페이지 또는 해당 페이지를 나타내는 1차 수준의 섹션을 표시하며, 캡션은 볼드체로 표시됩니다. 캡션 아래에 2px의 기본 색상 선이 모든 항목 아래에 배치됩니다. (`sf-header-site`는 이 선을 표시합니다.) `fill` – 캡션에 아래쪽 경계가 없는 경우를 위한 배경; 사진 위에 투명한 배경으로 사용됩니다. 열린 섹션은 선택의 중립적인 배경을 갖습니다. |
| `label` | 문자열 | 비어 있음 | — | 내비게이션 이름 (aria-label `<nav>`); 만약 정의되지 않았다면, 해당 요소의 aria-label 또는 `<nav>`에 기록된 내용. |
| `toggle-label` | 문자열 | — | — | 수축된 메뉴를 나타내는 버튼의 텍스트입니다. 설정되지 않은 경우, 페이지 언어의 ’메뉴’를 사용합니다. |
| `sticky` | 예/아니요 | 아니요 | — | 페이지를 스크롤할 때 메뉴가 계속 표시되고, 메뉴가 창보다 높으면 자동으로 스크롤됩니다. 긴 페이지 내에서 섹션으로 이동하기 위한 기능입니다. |
| `bordered` | 예/아니요 | 아니요 | — | 세로 메뉴에 둥근 모서리와 `outline-variant` 색상의 얇은 테두리를 추가합니다. 항목은 네 방향에서 ¼단계만큼 떨어집니다. 현재 페이지를 포함하는 접힌 가지의 시작 부분에 기본색 2px 선을 표시하고 레이블을 굵게 합니다. 테두리가 없으면 레이블만으로 경로를 표시합니다. 가로 메뉴 패널에는 항상 선이 있으므로 이 설정은 적용되지 않습니다. |
| `search` | 예/아니요 | 아니요 | — | 세로 메뉴 위에 검색 필드를 표시합니다. 기본적으로 꺼져 있으며 항목 수와 상관없이 직접 켜야 합니다. 입력하면 대소문자를 구분하지 않고 항목과 그룹 제목의 단어를 검색하며 러시아어의 두 e 계열 글자는 같은 것으로 처리합니다. 일치 항목의 상위 항목은 펼쳐 두고 자식은 접어 둡니다. 그룹 제목이 일치하면 그룹 전체를 표시하고 검색어를 강조합니다(`::highlight(sf-menu-match)`, `--sf-mark`). 필드에서 아래쪽 화살표를 눌러 결과로 이동하고 위아래 키로 결과를 탐색합니다. 첫 결과 위로 이동하면 필드로 돌아갑니다. Escape는 필드를 비우거나 결과에서 필드로 돌아갑니다. 라이브 영역이 검색 결과 수 또는 ‘검색 결과 없음’을 알립니다. 앱에서 메뉴 높이를 지정하면 필드는 고정되고 행만 스크롤됩니다. 가로 행에서는 적용되지 않습니다. |
| `search-placeholder` | 문자열 | — | — | 검색창과 그 이름; 만약 지정되지 않았다면, 페이지 언어에서 ’검색’으로 표시됩니다. |
| `current` | 문자열 | 비어 있음 | — | 현재 페이지의 요소 ID; 페이지 주소에서 `current-from-location`이 결정됩니다. |
| `aria-label` | 문자열 | 비어 있음 | — | — |
| `items` | 목록: 객체 | `[]` | 예시 `[{"id":"about","label":"회사 소개","href":"/about/"},{"id":"catalog","label":"카탈로그","children":[{"id":"solutions","label":"해결책","href":"/catalog/solutions/"}]},{"id":"contacts","label":"연락처","href":"/contacts/","badge":"3"}]`, `[{"id":"site","label":"사이트","group":true,"items":[{"id":"address","label":"주소","href":"#address","icon":"language","status":"warning"},{"id":"code","label":"코드","href":"#code","icon":"code"}]},{"id":"data","label":"데이터","group":true,"collapsible":true,"items":[{"id":"tables","label":"표","href":"#tables","count":12}]}]` | 항목: `[{id, label, href?, icon?, badge?, count?, status?, current?, disabled?, open?, region?, target?, external?, children?}]` 및 1차 레벨 그룹 `{group: true, label, collapsible?, open?, items}` – 배열 속성 또는 동일 배열의 JSON 속성에 존재합니다. `items` 요소는 내부에서 작성된 중첩된 `<ul><li><a>`를 읽습니다 (`data-group`, `data-collapsible` 및 `data-status`이 `<li>`에서). |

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
| `open(args: object\|string)` | 객체 | 이 ID로 브랜치를 엽니다. 해당 브랜치 아래에 있는 패널들이 닫힙니다. 각 변경된 브랜치마다 `sf-menu-toggle`이 표시됩니다. 성공 여부를 확인합니다: `applied` – 예, 그렇지 않으면 거부 이유. |
| `close(args: object\|string)` | 객체 | 이 ID의 분기를 닫습니다. 이 분기 내의 패널들도 함께 닫힙니다. 성공했는지 확인: `applied` – 네, 아니면 거부 이유. |
| `toggle(args: object\|string)` | 객체 | 문을 열거나 닫습니다. 작동 여부를 확인합니다: `applied` – 예, 그렇지 않으면 거부 이유. |
| `closeAll()` | 객체 | 열린 패널들을 닫고, 접힌 메뉴 버튼 패널을 닫습니다. 열려있는 열거 그룹의 상태를 유지합니다. 결과는 다음과 같습니다: 적용(무언가가 닫혔을 경우), 아니면 ’이미 있음’. |
| `isOpen(id: string)` | 예/아니요 | 이 ID의 브랜치가 열려 있습니까? |
| `loadFailed(args: object)` | 객체 | 첫 읽기에 실패해 표시할 내용이 없습니다. 빈 메뉴 대신 sf-search와 같은 오류 행 하나(sf-empty-state inline)를 표시합니다. `error`: 소스를 사용할 수 없음, ‘메뉴를 불러오지 못했습니다’와 `retry`를 보내는 ‘다시 시도’. `no-access`: 접근 권한 없음. `refused`: 호스트의 문구(`text`), 누를 버튼 없음. 다음 `items`가 오류를 없앱니다. sf.data 소스(`data-sf-source`)는 직접 이 메서드를 호출합니다. |
| `toggleCollapsed()` | 객체 | 이 요소에서 Cmd/Ctrl+B와 같은 동작을 수행합니다. `expanded`와 `rail`을 전환하거나, 펼친 `overlay`를 흐름 안에 고정했다가 해제합니다. 상태는 `remember`로 저장합니다. `applied`를 반환하거나, 휴대전화 패널에는 `drawer`, 가로 메뉴에는 `row`, 문서 트리에는 `fixed`로 거부합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-menu-navigate` | `{ id: any, href: string, item: object }` | 메뉴 링크가 클릭되어, 동일 탭 내 자신의 페이지로 이동합니다 (id, href, item 링크 포함). 이 이벤트를 취소하면 페이지 내에서 이동하며, 브라우저는 이동하지 않습니다. 다른 탭이나 창을 열도록 클릭하면 이벤트가 발생하지 않습니다. |
| `sf-menu-toggle` | `{ id: any, open: boolean, source: "user" \| "method" \| "adapt", item: object\|null, layer?: "overlay" \| "drawer" \| "flyout" \| "panel" \| "inline" }` | 분기가 열리거나 닫힐 때 발생합니다. 분기의 `id`와 `item`(접힌 메뉴 버튼으로 여는 패널이면 `null`), `open`, `source`가 포함됩니다. `user`는 버튼이나 키 조작, 포인터가 머물거나 벗어나는 동작, 메뉴에서 포커스가 벗어나는 동작을 나타냅니다. `method`는 `open`, `close`, `toggle`, `closeAll` 호출을 나타냅니다. 상태가 바뀐 분기마다 한 번씩 발생합니다. `layer`는 열린 대상을 나타냅니다. `overlay`와 `drawer`의 `id`와 `item`은 `null`이며, `flyout`에는 루트 ID가 들어갑니다. `panel`은 가로 메뉴 패널 또는 버튼으로 열린 패널을, `inline`은 세로 메뉴 분기 또는 `drill`로 들어간 분기를 뜻합니다. |
| `sf-menu-retry` | 빈 객체 | 오류의 ‘다시 시도’(`load-failed error`, 용어집 §5, `retry`): 컴포넌트가 로딩 표시를 보여 주고 호스트가 같은 요청을 다시 보냅니다(sf.data 소스는 직접 처리). 이벤트를 취소하면 오류가 그대로 남습니다. |
| `sf-menu-overflow` | `{ hidden: array, fits: boolean }` | `overflow="more"` 이후의 줄은 첫 번째 레벨 항목의 목록을 변경했습니다: `hidden` – ’더 보기’로 이동한 항목들을 순서대로 나열 (비어있는 경우, 다시 모두 표시할 수 있을 때); `fits` – `false`, ’더 보기’ 옆에 더 이상 항목이 없을 때: 한 섹션과 ’더 보기’를 포함하여 한 줄에 모두 표시할 수 없을 때, 해당 위치는 접기될 수 있습니다 (예: `sf-header-site`와 `collapse="auto"`가 수행하는 방식). |
| `sf-menu-search` | `{ query: string, count: number }` | 검색 필드의 단어 변경: `query` – 공백 없이 단일 단어 (필드가 비어 있을 때), `count` – 그룹 내의 항목과 제목의 단어 일치 횟수 |
| `sf-menu-layout` | `{ firstLevel: "expanded" \| "overlay" \| "rail" \| "drawer", branches: "inline" \| "flyout" \| "drill" \| "column" \| "row", panels: "one" \| "two", side: "start" \| "end", collapsed: boolean, resolved: array, source: "user" \| "adapt" \| "method" }` | 메뉴의 실제 표시 방식이 바뀔 때 발생합니다. `firstLevel`, `branches`, `panels`, `side`, `collapsed`와 설정을 바꾼 규칙 ID 배열 `resolved`를 전달합니다. `source`는 Cmd/Ctrl+B 또는 고정 버튼이면 `user`, 너비 단계나 입력 방식 변경이면 `adapt`, `toggleCollapsed()` 호출이면 `method`입니다. 첫 렌더링에서는 발생하지 않습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-menu>`, 계약 `smart.menu` 버전 `1.18.0` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 이것은 내비게이션처럼 읽어지는 형식입니다. 설명이나 `aria-label`이 추가될 것을 권장합니다. 키보드에서: `Tab`, `Enter`, `스페이스`, `Esc` |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu` |

## 함께 보기

- [수업 메뉴](/ko/components/navigation/menu/) — 이전 메뉴 디자인 (정적 레이아웃).
- [컨텍스트 메뉴](/ko/smart/navigation/context-menu/) — 선택한 객체에 대한 작업입니다.
- 레시피: [‘관리자 화면 골격’](/ko/recipes/navigate/admin-frame/), [‘페이지의 첫 화면’](/ko/recipes/progress/first-paint/), [사이트 헤더](/ko/recipes/navigate/site-header/)
