---
title: "Admin Menu 기반"
description: "관리자 애플리케이션의 사이드 탐색에 패널, 메뉴 항목 및 축소 모드 스타일을 적용합니다."
profile: reference
---

# Admin Menu 기반

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

관리자 애플리케이션의 사이드 탐색에서는 아이콘과 함께 섹션이 표시됩니다. 사용자는 하위 패널을 열고 이름으로 항목을 검색하거나 메뉴를 좁은 아이콘 열로 축소할 수 있습니다. 화면에 다 들어가지 않는 항목도 확인할 수 있습니다. 검색과 설정을 포함한 완성형 기능에는 [관리자 메뉴](/ko/sets/admin/admin-menu/) Smart 컴포넌트를, 일반 사이트 탐색에는 [메뉴](/ko/components/navigation/menu/)를 사용하세요.

## 예제

:::example {id="components/admin-menu/overview" label="관리자 메뉴"}
:::

## 마크업

위 예제는 기본 마크업입니다. `<aside class="sf-admin-menu">` 안에 패널 `sf-admin-menu-panel`를 두고, 패널 안에 헤더 `sf-admin-menu-head`, 검색 `sf-admin-menu-search`, 섹션 `sf-admin-menu-section sf-admin-menu-main` 및 푸터 `sf-admin-menu-bottom`를 배치합니다.

- 루트 `sf-admin-menu`에는 유틸리티 `flex`와 `aria-label`을, 패널에는 `flex flex-col`를 적용합니다. 패널 너비는 컴포넌트가 결정합니다.
- 헤더 `sf-admin-menu-head`에는 아이콘과 이름이 있는 `sf-admin-menu-head-container`를 넣습니다.
- 섹션은 `aria-label`를 지정한 `<nav>`입니다. 그 안에 목록 `<ul class="p-0 m-0">`와 항목 `<li class="sf-admin-menu-item-wrap flex flex-col">`를 배치합니다.
- 항목은 `sf-admin-menu-item-container`를 지정한 링크 또는 버튼 `sf-admin-menu-item flex items-cross-center`입니다. 아이콘은 `sf-icon`에, 레이블은 `<span>`에 넣습니다. 컨테이너 뒤에 카운터 [Badge](/ko/components/feedback/badges/)를 추가할 수 있습니다.
- 푸터 `sf-admin-menu-bottom`은 설정 등의 항목을 패널 아래쪽에 배치합니다.

## 변형

### 하위 패널

하위 패널은 `sf-admin-menu-panel-sub` 클래스가 있는 두 번째 `sf-admin-menu-panel`입니다. `sf-admin-menu-main-sub` 섹션과 헤더의 뒤로 가기 버튼 `sf-admin-menu-back-button`로 구성합니다. 닫힌 패널은 메뉴 바깥으로 이동하며 애플리케이션이 `open` 클래스를 추가하거나 제거해 표시 여부를 제어합니다. `button[data-menu="이름"]` 버튼은 항목을 `section[data-panel="이름"]` 패널과 연결합니다. 버튼을 누르면 스크립트가 패널에서 `inline-end-full` 및 `inline-end-0` 유틸리티를 전환합니다.

:::example {id="components/admin-menu/submenu" label="섹션의 하위 패널"}
:::

### 축소 모드

패널에 `small` 클래스를 적용하면 레이블이 숨겨지고 헤더가 가운데 정렬되어 아이콘만 있는 좁은 열이 됩니다. `data-admin-menu-toggle` 속성이 있는 버튼으로 모드를 전환합니다. 축소 모드에서는 항목 레이블이 보이지 않으므로 `aria-label`을 지정하세요.

:::example {id="components/admin-menu/compact" label="기본 패널과 축소 패널"}
:::

### 높이가 제한된 경우

바깥 레이아웃에서 메뉴 높이를 제한하면 `h-full` 유틸리티로 루트와 패널을 늘리세요. 스크립트는 공간에 들어가는 항목만 표시하고 나머지는 ‘펼치기’ 항목에 넣습니다. 누르면 스크롤로 모든 항목을 확인할 수 있으며 레이블은 ‘접기’로 바뀝니다. 높이가 제한되지 않은 컨테이너에는 모든 항목이 표시됩니다.

:::example {id="components/admin-menu/overflow" label="높이가 제한된 경우"}
:::

## 상태

포인터를 올리거나 누르면 항목이 자동으로 강조됩니다. `disabled` 클래스나 속성을 지정하면 호버 강조가 사라지지만 항목 색은 흐려지지 않습니다. 사용할 수 없는 항목은 메뉴에서 제거하는 편이 좋습니다.

### 현재 섹션

`active` 클래스는 현재 섹션 항목을 배경색으로 강조합니다. 링크에는 `aria-current="page"`도 지정하세요.

:::example {id="components/admin-menu/state-current" label="현재 섹션"}
:::

## 접근성

- 루트는 `aria-label`를 지정한 `<aside>`이며 각 섹션은 `aria-label`를 지정한 `<nav>`입니다.
- 현재 항목에는 `active` 클래스와 함께 `aria-current="page"`을 지정하세요.
- 아이콘에는 `aria-hidden="true"`을 지정해 보조 기술에서 숨기세요. 축소 모드에서는 `aria-label`가 항목 이름을 제공합니다.
- 하위 패널을 여는 버튼에는 해당 섹션 이름을, 뒤로 가기 버튼에는 돌아갈 위치를 표시하세요.
- 항목은 기본 HTML 링크와 버튼입니다. Tab 키로 이동하고 Enter 키로 실행할 수 있습니다.

## JavaScript

스크립트는 자동으로 연결되어 나중에 추가한 요소를 포함한 모든 `.sf-admin-menu`을 처리합니다. `<sf-admin-menu>` Smart 컴포넌트 안의 루트는 건너뜁니다. 항목을 하위 패널과 연결하고 축소 모드를 전환하며, 높이가 변경되면 표시 가능한 항목 수를 다시 계산합니다. 별도의 이벤트는 발생시키지 않습니다.

`SF.AdminMenu.init(scope)`은 `scope` 안의 메뉴를 초기화합니다. 컴포넌트는 `AdminMenu` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있고, `SF.Loader.ready('AdminMenu', callback)`은 스크립트가 로드되면 `callback`을 호출합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('AdminMenu', () => {
  SF.AdminMenu.init(document.querySelector('#app-shell'));
}));
```

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-admin-menu` |
| 구성 요소 | `sf-admin-menu-back`, `sf-admin-menu-back-button`, `sf-admin-menu-bottom`, `sf-admin-menu-divider`, `sf-admin-menu-head`, `sf-admin-menu-head-container`, `sf-admin-menu-item`, `sf-admin-menu-item-container`, `sf-admin-menu-item-icon`, `sf-admin-menu-item-placeholder`, `sf-admin-menu-item-segment`, `sf-admin-menu-item-settings`, `sf-admin-menu-item-wrap`, `sf-admin-menu-main`, `sf-admin-menu-main-sub`, `sf-admin-menu-panel`, `sf-admin-menu-panel-search`, `sf-admin-menu-panel-sub`, `sf-admin-menu-search`, `sf-admin-menu-search-field`, `sf-admin-menu-search-group-head`, `sf-admin-menu-search-keys`, `sf-admin-menu-search-mark`, `sf-admin-menu-search-results`, `sf-admin-menu-search-results-area`, `sf-admin-menu-search-row`, `sf-admin-menu-search-skeleton`, `sf-admin-menu-search-toggle`, `sf-admin-menu-section` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-admin-menu`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-admin-menu-item--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-admin-menu-item:not(:disabled):not(.disabled):hover`의 값은 `var(--sf-secondary-container-hover)`입니다. | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-item--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-admin-menu-item-segment:not(.disabled):hover .sf-admin-menu-item`의 값은 `var(--sf-transparent)`입니다. | `border-color` |
| `--sf-admin-menu-item--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-admin-menu-item.segment-start`의 값은 `0`입니다. | `border-end-end-radius` |
| `--sf-admin-menu-item--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-admin-menu-item.segment-middle`의 값은 `0`입니다. | `border-end-start-radius` |
| `--sf-admin-menu-item--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-admin-menu-item.segment-start`의 값은 `0`입니다. | `border-start-end-radius` |
| `--sf-admin-menu-item--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-admin-menu-item.segment-middle`의 값은 `0`입니다. | `border-start-start-radius` |
| `--sf-admin-menu-item--mask-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-admin-menu-item-wrap.settings-on:hover .sf-admin-menu-item.settings-active`의 값은 `calc(var(--sf-space-7) * 2)`입니다. | `mask-image` |
| `--sf-admin-menu-item-container--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-admin-menu-item:not(:disabled):not(.disabled):hover .sf-admin-menu-item-container`의 값은 `var(--sf-on-secondary-container)`입니다. | `color` |
| `--sf-admin-menu-item-segment--background-color` | 기본값 없음. 수정자가 설정합니다. 예: `.sf-admin-menu-item-segment:not(.disabled):hover`: `var(
--sf-secondary-container-hover )` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-main--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-admin-menu-main.open`의 값은 `0`입니다. | `margin-inline-end`, `padding-inline-end` |

## 관련 문서

- [메뉴](/ko/components/navigation/menu/)
- [관리자 메뉴 Smart 컴포넌트](/ko/sets/admin/admin-menu/)
