---
title: "메뉴"
description: "사이드바의 세로 메뉴나 머리글의 가로 메뉴와 하위 메뉴로 사이트 섹션을 탐색합니다."
profile: reference
---

# 메뉴

:badge[sf-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

메뉴는 사이트, 섹션, 계정 영역을 탐색하고 하위 섹션 그룹을 펼칩니다. 하나의 컴포넌트로 세로 사이드바, 가로 머리글 또는 문서 트리를 표시합니다. 선택한 대상에 대한 작업에는 [상황에 맞는 메뉴](/ko/components/navigation/context-menu/)를 사용하세요. 스마트 컴포넌트 [메뉴](/ko/smart/navigation/menu/)는 데이터로 메뉴를 구성하고 현재 페이지와 분기 상태를 관리합니다. 클래스 기반 스크립트는 스마트 컴포넌트가 생성한 마크업을 건드리지 않습니다.

## 예제

:::example {id="components/menu/overview" label="세로 메뉴"}
:::

## 마크업

위 예제처럼 `aria-label`가 있는 `<nav>` 안에 `<ul class="sf-menu">` 목록을 두고 `<li class="sf-menu-item">` 항목을 배치합니다.

- 일반 항목은 `<a class="sf-menu-element">` 링크를 포함합니다.
- 분기 항목에는 중첩 `<ul class="sf-menu">`와 `<li>` 바로 안의 텍스트를 둡니다. 스크립트가 텍스트를 화살표가 있는 열기 버튼 `sf-menu-element`로 바꾸고 `aria-expanded`와 `aria-controls`로 하위 메뉴를 연결하며 닫힌 하위 메뉴를 숨깁니다. 각 하위 메뉴의 `id`는 고유하며 `aria-controls`가 해당 메뉴를 가리킵니다.
- 하위 섹션을 가진 링크(`<a class="sf-menu-element" href>`와 중첩 목록)는 초기화할 때 링크와 별도 화살표 버튼으로 나뉩니다. 링크는 페이지로 이동하고 버튼은 하위 메뉴를 엽니다.
- 스크립트가 텍스트를 `sf-menu-element-wrap`와 `sf-menu-element-text`로 감싸고 `sf-menu-element--level-1`부터 `--level-4`까지 깊이를 지정하므로 직접 클래스를 넣을 필요가 없습니다.
- 항목 속성 `icon="이름"`는 텍스트 앞 아이콘, `trailing-icon="이름"`는 기본 분기 화살표를 대신할 아이콘, `text="텍스트"`는 마크업에 텍스트가 없을 때 사용할 레이블입니다.
- 로더가 `sf-menu` 클래스를 감지해 아이콘, 아이콘 버튼과 함께 메뉴를 로드합니다. 상태는 마크업으로 지정하며 공개 메서드와 이벤트는 없습니다.

## 변형

### 보기

`sf-menu--horizontal`, `sf-menu--documentation-tree` • [참조](#클래스)

기본은 사이드바, 카탈로그, 설정에 적합한 세로 메뉴입니다. 행은 탐색 모양(아래 `sf-menu--navigation` 참조)으로 테두리 없이 4px 간격을 두며 현재 페이지는 채운 배경으로 표시합니다. 각 행에 1px 테두리와 8px 간격을 적용하고 현재 페이지를 강조하지 않던 이전 모양은 `sf-menu--framed`입니다. 2027-01-01까지 지원되는 이름이며 로더가 `SF.deprecations`에 기록합니다. 루트 목록에만 `sf-menu--horizontal`를 적용하면 머리글의 첫 단계를 가로로 표시합니다. 문서 탐색용 `sf-menu--documentation-tree`는 테두리 없이 깊이별로 들여쓴 조밀한 트리입니다.

:::example {id="components/menu/layouts" label="세로 메뉴와 가로 메뉴"}
:::

### 머리글 탐색

`sf-menu--navigation`, `sf-menu--horizontal` • [참조](#클래스)

루트 목록의 `sf-menu--navigation`는 사이트 머리글용으로 테두리와 기본 채우기 없이 표시합니다. 마우스 오버에는 목록·메뉴 공통 8% 채우기 `--sf-surface-state-select`, 누름에는 `--sf-surface-state-active`를 적용합니다. 열린 분기는 목록 자체로 열림을 나타냅니다. 항목이나 링크의 `aria-current="page"` 또는 `"true"`는 현재 페이지를 표시합니다. 배경 `--sf-primary-container-active`(기본색을 밝은 테마 20%, 어두운 테마 32%로 적용), 텍스트와 아이콘 `--sf-on-primary-container`, 중간 글자 굵기를 사용하며 마우스 오버로 변하지 않습니다. 높이, 여백, 글꼴은 일반 메뉴 행과 같습니다. `sf-menu--horizontal` 유무와 관계없이 동작하고 강제 색상 모드에서는 현재 페이지를 테두리로 표시합니다.

섹션 행은 줄바꿈하지 않습니다. 좁은 화면에서는 예제처럼 가로 스크롤 래퍼(`overflow-x-auto`)를 사용하거나 머리글 메뉴 안에 넣으세요.

:::example {id="components/menu/navigation" label="머리글의 사이트 섹션"}
:::

### 가로 메뉴의 하위 메뉴

가로 메뉴의 첫 하위 메뉴는 아래로, 이후 단계는 옆으로 열리며 내부 목록은 모두 세로입니다. 첫 단계 화살표는 닫히면 아래, 열리면 위를 향합니다. 더 깊은 분기에는 항상 ›가 보이며 패널은 여유 공간에 맞춰 열리고 화살표는 그대로입니다. 패널은 화면 가장자리에서 안쪽으로 이동하며 반경은 8px(`--sf-radius--surface`)입니다. 아래 패널은 행에서 4px, 옆 패널은 상위 패널에서 4px 떨어집니다. 텍스트의 좌우 여백은 16px(조밀한 모드·모바일 12px)입니다. 마우스를 올린 뒤 300ms에 열리고 행과 패널을 모두 벗어난 뒤 500ms에 닫힙니다. `a.sf-menu-element[href]`와 중첩 메뉴는 링크와 열기 버튼으로 나뉩니다. 각 하위 메뉴에는 루트부터의 위치 번호로 구성된 고유 ID `<메뉴>--submenu-1-2`가 있어 `aria-controls`가 올바른 패널을 가리킵니다. 다른 최상위 분기를 열면 기존 분기는 닫히며 바깥을 클릭해도 닫힙니다. 논리적 방향을 사용하므로 오른쪽에서 왼쪽으로 쓰는 언어에서는 반전됩니다. 좁은 화면에서는 줄바꿈 대신 슬라이드 패널의 세로 메뉴로 같은 항목을 제공하세요.

:::example {id="components/menu/horizontal" label="가로 메뉴"}
:::

### 중첩 깊이

하위 메뉴는 중첩 목록 `sf-menu`입니다. 스크립트는 네 단계까지 구분하며 이후 단계에는 네 번째 단계의 모양을 적용합니다. 더 깊은 구조는 여러 페이지나 메뉴로 나누세요.

:::example {id="components/menu/nesting" label="네 단계 메뉴"}
:::

### 아이콘

`icon`는 항목 또는 분기 레이블 앞에 아이콘을 표시하고 `trailing-icon`는 분기 화살표를 지정한 아이콘으로 교체합니다.

:::example {id="components/menu/icons" label="아이콘"}
:::

### 밀도

영역이나 `<html>`에 `data-sf-density="compact"`를 적용하면 글자가 14/20으로 줄고 행 높이가 40px에서 32px로 줄어듭니다. 조밀한 모드와 좁은 열은 별개입니다. 아이콘만 있는 열에는 아래의 `sf-menu--rail`를 사용하세요.

:::example {id="components/menu/density" label="기본 및 조밀한 밀도"}
:::

### 카운터와 레일

`sf-menu--rail` • [참조](#클래스)

`sf-menu-element-wrap` 안에서 `sf-menu-element-text` 뒤에 `data-count`를 가진 `.sf-badge` 카운터를 둡니다. 행 끝에 표시하고 임계값을 넘으면 `99+`로 줄이며 `0`이면 숨깁니다. 카운터 문구는 ‘받은편지함, 읽지 않은 메시지 3개’처럼 링크 이름 끝에 추가됩니다.

루트 목록의 `sf-menu--rail`는 최상위 섹션을 좁은 열로 표시합니다. 아이콘이나 아바타만 보이고 숨긴 텍스트는 링크 이름에 남습니다. 카운터는 크기 `1`의 [기준 요소 위의 배지](/ko/components/feedback/badges/#기준-요소에-연결한-배지)처럼 링과 함께 아이콘 위쪽 모서리에 표시됩니다. 레일에서 분기는 펼쳐지지 않습니다. 조밀한 [관리자 메뉴](/ko/sets/admin/admin-menu/) 패널도 카운터를 아이콘으로 옮깁니다.

:::example {id="components/menu/compact" label="카운터와 레일 메뉴"}
:::

### 섹션 그룹

`sf-menu-item--group`, `sf-menu-group-heading`, `sf-menu-group-label` • [클래스](#클래스)

그룹은 사이트 탐색 열이나 설정 열처럼 최상위 항목 위에 제목을 붙인 구조입니다. 다음과 같이 작성하세요.

```html
<li class="sf-menu-item sf-menu-item--group">
  <span class="sf-menu-group-heading" id="group-site">
    <span class="sf-menu-group-label">사이트</span>
  </span>
  <ul class="sf-menu" aria-labelledby="group-site">
    <li class="sf-menu-item">…</li>
  </ul>
</li>
```

그룹 항목은 최상위 행처럼 들여쓰기 없이 배치하고 제목과 항목의 텍스트를 정렬합니다. 제목은 행과 같은 높이·크기·굵기이며 차분한 색상(`--sf-on-surface-variant`)을 사용합니다. 그룹 사이에는 작은 간격이 있습니다. 접을 수 있는 그룹에는 `aria-expanded`가 있는 `<button class="sf-menu-group-heading">` 버튼을 사용합니다. 마우스를 올리면 은은한 배경이, 포커스를 받으면 공통 링이 나타납니다. 행 끝에서는 카운터 앞에 상태 점 `.sf-dot`를 표시할 수 있습니다. 옆의 숨겨진 `.sf-menu-element-status`에 스크린 리더용 상태 이름을 적으세요.

클래스 기반 메뉴 스크립트는 중첩 목록을 분기로 처리하므로 그룹을 만들거나 접지 않습니다. 데이터 기반 그룹의 생성과 접기는 스마트 컴포넌트 [메뉴](/ko/smart/navigation/menu/#분할-그룹)가 처리하고 이 클래스들은 모양을 제공합니다.

:::example {id="components/menu/groups" label="클래스로 구성한 그룹"}
:::

## 상태

### 현재 항목

`sf-menu--documentation-tree`, `sf-menu--navigation`, `sf-menu-element--holds-current` • [참조](#클래스)

현재 페이지 링크에 `aria-current="page"`를 지정하세요. 문서 트리 `sf-menu--documentation-tree`와 탐색 `sf-menu--navigation`는 채운 배경(`--sf-primary-container-active`)과 중간 글자 굵기로 강조합니다. 이 변경자가 없는 세로·가로 메뉴에서도 스크린 리더가 현재 항목을 알 수 있도록 속성을 지정합니다.

현재 페이지로 이어지는 경로는 하나의 표식으로 나타냅니다. 현재 페이지를 포함하는 닫힌 상위 분기는 레이블을 중간 굵기로 표시합니다. 하위 목록 마크업으로 찾고 목록이 없으면 `sf-menu-element--holds-current` 클래스를 사용합니다. 루트 목록에 `sf-menu--bordered`를 주어 열에 테두리(표면 반경의 얇은 `--sf-outline-variant` 선)가 있다면 해당 행 높이만큼 2px 두께의 `--sf-primary` 선이 테두리에 표시됩니다. 화살표는 하위 단계가 있다는 뜻이므로 중립색입니다. 레일의 현재 항목은 채운 배경으로, 숨은 현재 페이지가 있는 항목은 열 시작 가장자리의 선으로 표시합니다.

가로 메뉴에서 현재 페이지이거나 이를 포함하는 최상위 항목은 중간 굵기와 머리글 하단의 2px 밑줄로 표시됩니다. 하단 테두리가 없는 머리글은 루트에 `sf-menu--indicator-fill`를 지정해 밑줄 대신 채운 배경을 쓸 수 있습니다. 열린 분기는 중립적인 선택 배경을 사용합니다. 하위 패널에서는 경로의 각 행을 중간 굵기와 패널 시작 가장자리의 선으로 표시합니다.

사이트와 문서 탐색 열은 네 단계까지 지원합니다.

가운데 예제에서는 현재 페이지 ‘펌프’가 닫힌 ‘카탈로그’ 분기 안에 있습니다. 열 테두리의 선이 해당 분기를 가리킵니다.

:::example {id="components/menu/state-current" label="현재 항목"}
:::

### 열린 분기와 비활성 분기

분기 항목에 `open`를 지정하면 초기 표시 때 열립니다. 이후 전환은 스크립트가 처리합니다. `disabled` 속성이나 클래스를 지정하면 열리지 않고 레이블이 흐려집니다. 사용할 수 없는 링크는 탐색에서 제거하는 편이 좋습니다.

:::example {id="components/menu/states" label="열린 분기와 비활성 분기"}
:::

## 접근성

- `aria-label` 또는 `aria-labelledby`가 있는 `<nav>`로 메뉴를 감싸세요. 링크 목록이므로 `role="menu"`는 지정하지 않습니다.
- 분기 버튼의 `aria-expanded`와 `aria-controls`를 스크립트가 현재 상태에 맞춰 유지합니다.
- 현재 페이지에는 `aria-current="page"`를 지정하세요.

| 키 | 결과 |
|:---|:---|
| 분기에서 `Enter` 또는 `스페이스` | 하위 메뉴 열기 또는 닫기 |
| 가로 메뉴에서 `Escape` | 현재 분기를 닫고 해당 버튼으로 포커스를 되돌립니다. |
| `Tab` | 순서대로 링크와 분기를 탐색합니다. |

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-menu` |
| 구성 요소 | `sf-menu-element`, `sf-menu-element--holds-current`, `sf-menu-element--level-1`, `sf-menu-element--level-2`, `sf-menu-element--level-3`, `sf-menu-element--level-4`, `sf-menu-element-external`, `sf-menu-element-icon`, `sf-menu-element-status`, `sf-menu-element-text`, `sf-menu-element-wrap`, `sf-menu-group-heading`, `sf-menu-group-label`, `sf-menu-item`, `sf-menu-item--group`, `sf-menu-item--has-submenu`, `sf-menu-region`, `sf-menu-region-column`, `sf-menu-region-columns`, `sf-menu-region-foot`, `sf-menu-region-head`, `sf-menu-region-link`, `sf-menu-region-list`, `sf-menu-region-list--small`, `sf-menu-region-small` |
| 수정자 | `sf-menu--documentation-tree`, `sf-menu--horizontal`, `sf-menu--rail` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-menu`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-menu-background-color` | 전체 목록의 배경입니다. 기본값은 없습니다. | `transparent` |
| `--sf-menu-gap` | 목록 행 사이의 간격입니다. 문서 트리는 더 작은 값을 사용합니다. | `var(--sf-space-1/3)`. 스타일에 따라 다릅니다. |
| `--sf-menu-item-color` | 기본 행 텍스트와 아이콘 색상입니다. 비활성 행에는 별도 색상을 사용합니다. | `var(--sf-on-surface)` |
| `--sf-menu-item-background-color` | 기본 행 배경입니다. 마우스 오버와 열린 분기는 각각 별도 색상을 사용합니다. | `var(--sf-transparent)` |
| `--sf-menu-item-border-color` | 기본 행의 얇은 테두리 색상입니다. 마우스 오버와 열린 분기는 별도 색상을 사용합니다. | `var(--sf-surface-container)` |
| `--sf-menu-item-radius` | 행의 모서리 반경입니다. | `var(--sf-radius--ui)` |
| `--sf-menu-submenu-background-color` | 가로 메뉴 패널의 배경입니다. 패널 안의 카운터 링에도 같은 색상을 사용합니다. | `var(--sf-surface-popup)`. 방향에 따라 달라집니다. |
| `--sf-menu-submenu-border-color` | 가로 메뉴 패널의 테두리 색상입니다. | `var(--sf-outline-variant)`. 방향에 따라 달라집니다. |
| `--sf-menu-submenu-radius` | 가로 메뉴 패널의 모서리 반경입니다. | `var(--sf-radius--surface)`. 방향에 따라 달라집니다. |
| `--sf-menu-sticky-top` | 고정 메뉴(`sticky`)가 창 위에서 멈추는 거리입니다. 위쪽에 고정된 머리글 높이를 지정하세요. | `0` |

```css
.sf-menu {
  --sf-menu-item-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-menu`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-menu--border-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`의 값은 `var(--sf-px)`입니다. | `border-width`, `--sf-menu--line-border`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu)))`의 값은 `var(--sf-menu-gap, var(--sf-space-1/4))`입니다. | `gap` |
| `--sf-menu--inset` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`의 값은 `var(--sf-menu-horizontal-submenu--padding, calc(var(--sf-space-1/4) - var(--sf-px)))`입니다. | `padding-top`, `padding-bottom`, `padding-block`, `padding-inline`, `padding-inline-end`, `inset-inline-start`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--inset-block` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`의 값은 `var(--sf-menu-horizontal-submenu--padding, var(--sf-space-1/4))`입니다. | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--line-border` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu)`의 값은 `var(--sf-menu--border-width, var(--sf-px))`입니다. | `inset-inline-start` |
| `--sf-menu--radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu.sf-menu--horizontal > .sf-menu-item > .sf-menu`의 값은 `var(--sf-menu-horizontal-submenu--radius, var(--sf-menu-submenu-radius, var(--sf-radius--surface)))`입니다. | `border-radius`, `--sf-menu-path--block-start`, `--sf-menu-path--block-end` |
| `--sf-menu--row-padding` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))):not(.sf-menu--horizontal)`의 값은 `var(--sf-space-1/2)`입니다. | `--sf-menu-element--padding-inline-start`, `--sf-menu-element--padding-inline-end`, `padding-inline` |
| `--sf-menu--split-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-element > button.sf-icon-button`의 값은 `min(var(--sf-menu--split-grow) / 2, var(--sf-menu-element--padding-right, var(--sf-menu-element--padding-inline-end, var(--sf-space-1))))`입니다. | `margin-inline-start`, `margin-inline-end`, `padding-inline-end`, `margin-inline` |
| `--sf-menu--split-grow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-element > button.sf-icon-button`의 값은 `calc(var(--sf-menu--split-plate) - var(--sf-menu-element--line-height, var(--sf-text-height-1)))`입니다. | `--sf-menu--split-end`, `margin-inline-start` |
| `--sf-menu--split-plate` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-element > button.sf-icon-button`의 값은 `var(--sf-ui-1--control-height)`입니다. | `--sf-menu--split-grow`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-menu--split-toggle` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu.sf-menu:not(.sf-menu--horizontal):not(.sf-menu--horizontal .sf-menu) > .sf-menu-item > .sf-menu-element > a.sf-menu-element-wrap + button.sf-icon-button`의 값은 `calc(var(--sf-menu-element--line-height, var(--sf-text-height-1)) + var(--sf-menu-element--padding-top, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + var(--sf-menu-element--padding-bottom, var(--sf-menu-element--padding-block, calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-menu-element--border-width)))) + 2 * var(--sf-menu--wrap-padding-block, calc(var(--sf-px) * 0)) + 2 * var(--sf-menu-element--border-width, var(--sf-px)))`입니다. | `margin-left`, `margin-right`, `min-width`, `min-inline-size`, `margin-inline` |
| `--sf-menu--step-1` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-item:has(> .sf-menu-element--level-1)`의 값은 `var(--sf-space-1)`입니다. | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-2` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-item:has(> .sf-menu-element--level-2)`의 값은 `var(--sf-space-1)`입니다. | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--step-3` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-item:has(> .sf-menu-element--level-3)`의 값은 `var(--sf-space-1)`입니다. | `--sf-menu-element--padding-inline-start` |
| `--sf-menu--wrap-padding-block` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu.sf-menu--documentation-tree .sf-menu-element`의 값은 `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)`입니다. | `padding-top`, `padding-bottom`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu--wrap-padding-inline` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu.sf-menu--documentation-tree .sf-menu-element`의 값은 `var(--sf-space-1/2)`입니다. | `padding-inline`, `padding-inline-start` |
| `--sf-menu-element--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-element`의 값은 `var(--sf-menu-item-background-color, var(--sf-transparent))`입니다. | `background-color`, `--sf-surface-place-fill` |
| `--sf-menu-element--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-element`의 값은 `var(--sf-menu-item-border-color, var(--sf-surface-container))`입니다. | `border-color` |
| `--sf-menu-element--border-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-element`의 값은 `var(--sf-px)`입니다. | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-end`, `padding-inline-start`, `border-top-width`, `border-block-start-width`, `border-bottom-width`, `border-block-end-width`, `border-inline-start-width`, `border-inline-end-width`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `height`, `block-size`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-element`의 값은 `var(--sf-menu-item-color, var(--sf-on-surface))`입니다. | `--sf-icon--color`, `color` |
| `--sf-menu-element--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-menu-element--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-head`의 값은 `var(--sf-font-weight-medium)`입니다. | `font-weight` |
| `--sf-menu-element--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-element`의 값은 `var(--sf-space-1/3)`입니다. | `gap`, `margin-inline-start` |
| `--sf-menu-element--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-small`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `height`, `block-size`, `--sf-menu--split-grow`, `margin-top`, `margin-bottom`, `margin-block`, `--sf-menu-element--padding-right`, `--sf-menu--wrap-padding-block`, `margin-left`, `margin-right`, `--sf-menu--split-toggle`, `margin-inline` |
| `--sf-menu-element--padding-block` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu .sf-menu-region .sf-menu-element.sf-menu-region-link`의 값은 `calc((var(--sf-ui-1/2--control-height) - var(--sf-text-height-1)) / 2)`입니다. | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu.sf-menu--documentation-tree .sf-menu-element`의 값은 `calc(var(--sf-px) * 0)`입니다. | `padding-bottom`, `padding-block-end`, `margin-bottom`, `margin-block-end`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu.sf-menu--horizontal .sf-menu .sf-menu-element`의 값은 `var(--sf-space-1/2)`입니다. | `padding-inline-end`, `--sf-menu--split-end`, `padding-inline` |
| `--sf-menu-element--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-element--level-1`의 값은 `var(--sf-menu--row-padding, var(--sf-space-1))`입니다. | `padding-inline-start`, `margin-inline-start` |
| `--sf-menu-element--padding-right` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu.sf-menu--documentation-tree .sf-menu-element`의 값은 `calc((var(--sf-ui-1--control-height) - var(--sf-menu-element--line-height, var(--sf-text-height-1))) / 2)`입니다. | `padding-inline-end`, `--sf-menu--split-end` |
| `--sf-menu-element--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu.sf-menu--documentation-tree .sf-menu-element`의 값은 `calc(var(--sf-px) * 0)`입니다. | `padding-top`, `padding-block-start`, `margin-top`, `margin-block-start`, `margin-block`, `padding-block`, `--sf-menu--split-toggle` |
| `--sf-menu-element--radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-element`의 값은 `var(--sf-menu-item-radius, var(--sf-radius--ui))`입니다. | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-menu-group-heading--border-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu-group-heading`의 값은 `var(--sf-px)`입니다. | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-menu-item--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu .sf-menu-item`의 값은 `transparent`입니다. | `background-color` |
| `--sf-menu-item--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu .sf-menu-item`의 값은 `var(--sf-space-1/3)`입니다. | `gap` |
| `--sf-menu-path--block-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:last-child > .sf-menu-element`의 값은 `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius, calc(var(--sf-px) * 0)) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))`입니다. | `bottom`, `inset-block` |
| `--sf-menu-path--block-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-menu:is(.sf-menu--navigation, :where(:not(.sf-menu--framed):not(.sf-menu--documentation-tree):not(.sf-menu .sf-menu))).sf-menu--bordered:not(.sf-menu--horizontal):not(.sf-menu-item > .sf-menu) > .sf-menu-item:first-child > .sf-menu-element`의 값은 `max(calc(var(--sf-px) * 0), calc(var(--sf-menu--radius-block-start, var(--sf-menu--radius, calc(var(--sf-px) * 0))) - var(--sf-menu--inset-block, var(--sf-menu--inset, calc(var(--sf-px) * 0))) - var(--sf-menu--border-width, var(--sf-px))))`입니다. | `top`, `inset-block` |

## 관련 문서

- [컨텍스트 메뉴](/ko/components/navigation/context-menu/)
- [이동 경로](/ko/components/navigation/breadcrumbs/)
- [스마트 메뉴 컴포넌트](/ko/smart/navigation/menu/)
- [관리자 메뉴 Smart 컴포넌트](/ko/sets/admin/admin-menu/)
