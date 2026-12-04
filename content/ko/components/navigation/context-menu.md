---
title: "컨텍스트 메뉴"
description: "선택한 항목 옆에 해당 항목에서 수행할 작업을 짧은 목록으로 표시합니다."
profile: reference
---

# 컨텍스트 메뉴

:badge[sf-context-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.19.1]{variant=outline scheme=on-surface size=1/2}

상황에 맞는 메뉴는 표 행, 파일, 카드 등 선택한 항목 옆에 띄우는 작업 목록입니다. 가장 긴 항목에 맞춰 패널 너비가 정해집니다. 폼 값을 선택할 때는 [드롭다운 목록](/ko/components/navigation/dropdown/)을 사용하세요.

## 예제

:::example {id="components/context-menu/overview" label="작업 메뉴"}
:::

## 마크업

위 예제의 기본 구조는 `sf-context-menu` → `relative` → 패널 `sf-context-menu-content`입니다.

- 루트 `sf-context-menu`가 그림자를 그립니다.
- CSS가 패널 크기를 제한할 수 있도록 `relative` 유틸리티를 가진 중간 래퍼를 반드시 넣으세요.
- `flex flex-col` 유틸리티를 가진 패널 `sf-context-menu-content`가 배경과 모서리 반경을 지정하고 항목이 넘치면 스크롤을 제공합니다.
- `sf-context-menu-content`의 바로 아래에 메뉴 행 `sf-context-menu-item`(버튼 또는 링크)을 배치합니다. 마크업은 [행](#행)에서 확인하세요. 위 예제처럼 패널 바로 아래에 `sf-button` 버튼을 두어도 메뉴 행으로 표시됩니다. 항목 이름은 줄바꿈되지 않습니다.
- 이 컴포넌트는 모양만 제공합니다. 대상 옆에 메뉴를 열고 배치하며 Escape로 닫고 포커스를 돌려주는 동작은 호출 코드나 스마트 컴포넌트 `<sf-menu-context>`가 담당합니다.

## 변형

### 행

`sf-context-menu-item`, `sf-context-menu-heading`, `sf-context-menu-separator` • [참조](#클래스)

메뉴 행은 `sf-context-menu-item`로 구성합니다. 앞쪽 열 `sf-context-menu-item-lead`에는 아이콘 `sf-context-menu-item-icon`, `sf-context-menu-item-text` 안에는 레이블 `sf-context-menu-item-label`, 끝에는 값 `sf-context-menu-item-value` 또는 단축키([키](/ko/components/content/kbd/) 컴포넌트, `sf-context-menu-item-shortcut`)를 둡니다. 그룹 제목은 `sf-context-menu-heading`, 구분선은 `sf-context-menu-separator`, 위험 작업의 변경자는 `sf-context-menu-item--danger`입니다. 아이콘과 글자는 패널 가장자리에서 16px(조밀한 모드와 모바일은 12px), 행 강조 배경은 4px 떨어집니다. 스마트 컴포넌트 `<sf-menu-context>`도 같은 마크업을 구성합니다.

:::example {id="components/context-menu/rows" label="그룹과 단축키가 있는 메뉴 행"}
:::

### 밀도

메뉴 행 높이는 같은 단계의 컨트롤과 같습니다. 기본 밀도는 32px, 조밀한 모드(영역이나 `<html>`에 `data-sf-density="compact"` 지정)는 28px입니다. 터치 조작에서는 각 행이 최소 44px입니다.

:::example {id="components/context-menu/density" label="기본 및 조밀한 밀도"}
:::

### 항목 크기

버튼에 `sf-button--size-1/2`, `sf-button--size-1` 또는 `sf-button--size-2`로 크기를 지정합니다. 메뉴가 같은 크기의 입력란 텍스트와 항목 레이블의 시작 위치를 맞추므로 입력란 바로 아래에서도 정렬됩니다. 한 메뉴에서는 항목의 크기를 통일하세요.

:::example {id="components/context-menu/sizes" label="세 가지 항목 크기"}
:::

### 검색

`sf-context-menu-content--search` • [참조](#클래스)

검색 메뉴 패널에 `sf-context-menu-content--search`를 지정하면 패널 자체는 스크롤되지 않습니다. 위쪽에 `sf-context-menu-search-input` 입력 요소가 있는 `sf-context-menu-search`를, 그 아래에 항목과 ‘검색 결과 없음’ 안내용 스크롤 영역 `sf-context-menu-list`를 둡니다. 입력란은 고정되고 그 아래부터 스크롤됩니다. 두 메뉴 크기 모두 입력란의 사방 여백은 패널과 같은 8px(`--sf-space-1/3`)입니다. 목록의 양옆과 아래에도 패널 여백을 사용해 검색이 없을 때와 항목 위치가 같습니다. 예제 높이는 `h-f6` 래퍼로 지정하며 버튼에서 연 메뉴는 창 높이로 제한됩니다.

:::example {id="components/context-menu/search" label="도시 검색 메뉴"}
:::

## 상태

### 선택한 행

`sf-context-menu-item--chosen` • [참조](#클래스)

하나만 선택하는 목록에서 `sf-context-menu-item--chosen`는 선택된 행을 `--sf-primary-container`로 은은하게 채웁니다. 밝은 테마는 단계 12, 어두운 테마는 24이며 선택과 현재 상태가 같은 역할을 사용합니다. 마우스를 올리면 다음 단계 색상이 됩니다. 오른쪽 끝에 체크 표시나 그 공간을 두지 않아 `sf-context-menu-item-value` 값이 패널 여백까지 닿습니다. 여러 항목을 선택할 수 있으면 왼쪽 아이콘 열 `sf-context-menu-item-lead`에 체크 표시 `sf-context-menu-item-check`를 둡니다. 모든 행에 이 열을 제공해 레이블을 정렬하세요.

:::example {id="components/context-menu/chosen" label="선택한 행"}
:::

## 접근성

- 정적 `sf-context-menu` 마크업은 역할을 설정하지 않습니다. 메뉴의 키보드 동작 전체를 구현한 경우에만 `role="menu"`를 지정하세요.
- 단일 단계 작업 목록에는 `aria-label`를 지정한 스마트 컴포넌트 `<sf-menu-context>`를 사용하세요. 바로 아래 버튼과 링크에 `menuitem` 역할을 주고 탭 순서에는 항목 하나만 남깁니다. 위·아래 방향키, Home, End로 포커스를 이동합니다.
- 메뉴를 여는 버튼에 `aria-expanded`로 상태를 알리고 닫으면 이 버튼으로 포커스를 돌려주세요.
- `sf-context-menu-item--chosen`의 배경만으로는 보조 기술에 상태가 전달되지 않습니다. 선택된 행에는 `menuitemradio` 역할과 `aria-checked="true"`를, 체크된 행에는 `menuitemcheckbox`를 지정하세요. `<sf-menu-context>`가 이 역할과 키보드 조작을 제공합니다.
- 주요 작업으로 가는 유일한 경로를 상황에 맞는 메뉴 안에 숨기지 마세요.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-context-menu` |
| 구성 요소 | `sf-context-menu-back`, `sf-context-menu-body`, `sf-context-menu-body--scrollbar`, `sf-context-menu-choice`, `sf-context-menu-choice--band`, `sf-context-menu-choice--icons`, `sf-context-menu-choice-option`, `sf-context-menu-close`, `sf-context-menu-content`, `sf-context-menu-content--scrollbar`, `sf-context-menu-content--search`, `sf-context-menu-drill-head`, `sf-context-menu-footer`, `sf-context-menu-frame`, `sf-context-menu-group`, `sf-context-menu-head`, `sf-context-menu-header`, `sf-context-menu-header-avatar`, `sf-context-menu-header-caption`, `sf-context-menu-header-name`, `sf-context-menu-header-text`, `sf-context-menu-heading`, `sf-context-menu-item`, `sf-context-menu-item--chosen`, `sf-context-menu-item--current`, `sf-context-menu-item--danger`, `sf-context-menu-item--disabled`, `sf-context-menu-item--switch`, `sf-context-menu-item-avatar`, `sf-context-menu-item-caption`, `sf-context-menu-item-check`, `sf-context-menu-item-chevron`, `sf-context-menu-item-icon`, `sf-context-menu-item-label`, `sf-context-menu-item-lead`, `sf-context-menu-item-swatch`, `sf-context-menu-item-switch`, `sf-context-menu-item-switch-thumb`, `sf-context-menu-item-text`, `sf-context-menu-item-under`, `sf-context-menu-item-value`, `sf-context-menu-level-title`, `sf-context-menu-list`, `sf-context-menu-list--scrollbar`, `sf-context-menu-meter`, `sf-context-menu-meter-head`, `sf-context-menu-meter-name`, `sf-context-menu-meter-value`, `sf-context-menu-note`, `sf-context-menu-point`, `sf-context-menu-range`, `sf-context-menu-range-input`, `sf-context-menu-range-value`, `sf-context-menu-row`, `sf-context-menu-row-text`, `sf-context-menu-search`, `sf-context-menu-search-icon`, `sf-context-menu-search-input`, `sf-context-menu-separator`, `sf-context-menu-tabs`, `sf-context-menu-tile`, `sf-context-menu-tile--on`, `sf-context-menu-tile-icon`, `sf-context-menu-tile-name`, `sf-context-menu-tile-value`, `sf-context-menu-tiles`, `sf-context-menu-tiles--1`, `sf-context-menu-tiles--2`, `sf-context-menu-tooltip`, `sf-context-menu-top`, `sf-context-menu-value-row` |
| 수정자 | `sf-context-menu--drill`, `sf-context-menu--entries`, `sf-context-menu--open`, `sf-context-menu--panel` |
| 크기 | `sf-context-menu--size-1` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-context-menu`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-context-menu-background-color` | 고정 바닥글을 포함한 메뉴 배경입니다. | `var(--sf-surface-popup)` |
| `--sf-context-menu-color` | 행 레이블의 기본 색상입니다. 현재, 위험, 비활성 상태에는 각각 별도 색상이 있습니다. | `var(--sf-on-surface)` |
| `--sf-context-menu-border-color` | 메뉴 주위의 얇은 선 색상입니다. | `var(--sf-outline-variant)` |
| `--sf-context-menu-border-width` | 메뉴 외곽선의 두께입니다. | `var(--sf-px)` |
| `--sf-context-menu-radius` | 메뉴와 그림자의 모서리 반경입니다. | `var(--sf-radius--surface)` |
| `--sf-context-menu-padding-inline` | 메뉴 가장자리와 행 강조 배경 사이의 가로 여백입니다. 검색 머리글 텍스트와 스크롤 막대 손잡이 양옆 간격도 이 값에 맞춥니다. | `var(--sf-space-1/4)` |
| `--sf-context-menu-padding-block` | 첫 행의 강조 배경 위와 마지막 행 아래 여백입니다. 검색 머리글은 행 높이에 위아래 여백을 더한 높이입니다. | `var(--sf-space-1/4)` |
| `--sf-context-menu-row-radius` | 마우스 오버, 선택, 현재 행의 강조 배경 모서리 반경입니다. 기본값은 컨트롤과 같습니다. | `var(--sf-radius--ui)` |
| `--sf-context-menu-gap` | 행 사이 간격입니다. | `var(--sf-px)` |
| `--sf-context-menu-inline-size` | 탐색 패널(`submenu="drill"`)의 고정 너비이며 설정 패널 고유의 너비입니다. 단계 이름이나 값이 길어도 늘어나지 않습니다. 기본값은 밀도에 따라 달라지는 최대 메뉴 너비 `--sf-popup-menu-max-width`입니다. | `var(--sf-popup-menu-max-width)` |

```css
.sf-context-menu {
  --sf-context-menu-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-context-menu`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-context-menu--block-space` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-space-1/3)`입니다. | `padding-bottom`, `padding-block-end`, `padding` |
| `--sf-context-menu--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu[data-sf-sheet]`의 값은 `var(--sf-shadow-modal)`입니다. | `box-shadow` |
| `--sf-context-menu--field-space-x` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-ui-1/2--space-x)`입니다. | — |
| `--sf-context-menu--inner-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-ui-1/3--control-height)`입니다. | `--sf-context-menu-choice--option-height` |
| `--sf-context-menu--inner-line` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-text-height-1/3)`입니다. | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-context-menu--inner-space-x` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-ui-1/3--space-x)`입니다. | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--inner-text-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-context-menu--inset-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-context-menu--row-padding)`입니다. | `padding-right`, `padding-left`, `padding-inline`, `padding`, `margin-right`, `margin-left`, `margin-inline` |
| `--sf-context-menu--inset-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-context-menu--row-padding)`입니다. | `padding-left`, `padding-right`, `padding-inline`, `padding`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-context-menu--item-inset-end-1` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-context-menu--row-padding)`입니다. | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-end-2` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-context-menu--row-padding)`입니다. | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-start-1` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-context-menu--row-padding)`입니다. | `--sf-button--padding-inline-start` |
| `--sf-context-menu--item-inset-start-2` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-context-menu--row-padding)`입니다. | `--sf-button--padding-inline-start` |
| `--sf-context-menu--label-inset-1` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `calc(var(--sf-context-menu--item-inset-start-1) + var(--sf-ui-1--text-space-x))`입니다. | — |
| `--sf-context-menu--label-inset-2` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `calc(var(--sf-context-menu--item-inset-start-2) + var(--sf-ui-2--text-space-x))`입니다. | — |
| `--sf-context-menu--line` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `padding-top`, `padding-bottom`, `padding-block`, `width`, `inline-size`, `--sf-avatar--width`, `--sf-avatar--height`, `height`, `block-size`, `margin-inline-start`, `--sf-context-menu-switch--track`, `min-width`, `min-inline-size` |
| `--sf-context-menu--row-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-ui-1/2--control-height)`입니다. | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-context-menu-choice--option-height`, `--sf-scroll--thumb-min`, `--sf-context-menu--row-step` |
| `--sf-context-menu--row-padding` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-space-1/2)`입니다. | `--sf-context-menu--inset-start`, `--sf-context-menu--inset-end`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--row-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-context-menu-row-radius, var(--sf-radius--ui))`입니다. | `border-radius` |
| `--sf-context-menu--row-step` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `max(var(--sf-context-menu--row-height), var(--sf-d1))`입니다. | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-context-menu--screen-inline-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content:is([data-sf-width=list], [data-sf-width=panel], [data-sf-width=form], [data-sf-width=form-wide])`의 값은 `var(--sf-context-menu-available-inline-size, calc(100vi - var(--sf-space-1)))`입니다. | `min-width`, `min-inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu--space-y` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-ui-1/2--space-y)`입니다. | `padding`, `min-width`, `min-inline-size` |
| `--sf-context-menu--text-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-context-menu--thumb` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-scroll-thumb-width)`입니다. | `--sf-context-menu--track` |
| `--sf-context-menu--track` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu--panel .sf-context-menu-body`의 값은 `calc(2 * var(--sf-space-1/4) + var(--sf-context-menu--thumb))`입니다. | `--sf-scroll-bg-width` |
| `--sf-context-menu-choice--option-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu-choice-option.sf-context-menu-item`의 값은 `min(var(--sf-context-menu--inner-height), calc(var(--sf-context-menu--row-height) - 2 * var(--sf-a2)))`입니다. | `min-height`, `min-block-size`, `width`, `inline-size` |
| `--sf-context-menu-content--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-context-menu-background-color, var(--sf-surface-popup))`입니다. | `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground`, `background-color` |
| `--sf-context-menu-content--border-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-context-menu-radius, var(--sf-radius--surface))`입니다. | `border-radius` |
| `--sf-context-menu-content--edge-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `calc(var(--sf-context-menu-content--padding-inline-end) - var(--sf-context-menu-border-width, var(--sf-px)))`입니다. | `padding-inline-end`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--edge-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `calc(var(--sf-context-menu-content--padding-inline-start) - var(--sf-context-menu-border-width, var(--sf-px)))`입니다. | `padding-inline-start`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-context-menu-padding-block, var(--sf-space-1/4))`입니다. | `padding-bottom`, `min-height`, `min-block-size`, `padding-block`, `bottom`, `inset-block-end`, `margin-bottom`, `margin-block-end`, `padding-block-end` |
| `--sf-context-menu-content--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))`입니다. | `--sf-context-menu-content--edge-inline-end`, `--sf-context-menu--track`, `--sf-scroll--gap-content`, `--sf-scroll--gap-edge` |
| `--sf-context-menu-content--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))`입니다. | `--sf-context-menu-content--edge-inline-start` |
| `--sf-context-menu-content--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu .sf-context-menu-content`의 값은 `var(--sf-context-menu-padding-block, var(--sf-space-1/4))`입니다. | `padding-top`, `min-height`, `min-block-size`, `padding-block`, `margin-top`, `margin-block-start` |
| `--sf-context-menu-drill--inline-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu.sf-context-menu--drill .sf-context-menu-content`의 값은 `var(--sf-context-menu-inline-size, var(--sf-popup-menu-max-width))`입니다. | `width`, `inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu-item--icon` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu-item:not(:disabled):not(.sf-context-menu-item--disabled):is(:hover, :active, [aria-expanded=true])`의 값은 `currentColor`입니다. | `--sf-icon--color` |
| `--sf-context-menu-panel--inline-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu.sf-context-menu--panel .sf-context-menu-content`의 값은 `max(var(--sf-context-menu-trigger-inline-size, var(--sf-a0)), var(--sf-popup-panel-width))`입니다. | `width`, `inline-size` |
| `--sf-context-menu-switch--direction` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu-item-switch:dir(rtl)`의 값은 `-1`입니다. | `transform` |
| `--sf-context-menu-switch--seat` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu-item-switch`의 값은 `var(--sf-a2)`입니다. | `--sf-context-menu-switch--thumb`, `padding` |
| `--sf-context-menu-switch--thumb` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu-item-switch`의 값은 `calc(var(--sf-context-menu-switch--track) - 2 * var(--sf-context-menu-switch--seat))`입니다. | `width`, `inline-size`, `height`, `block-size` |
| `--sf-context-menu-switch--track` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-context-menu-item-switch`의 값은 `var(--sf-context-menu--line)`입니다. | `--sf-context-menu-switch--thumb`, `width`, `inline-size`, `height`, `block-size`, `transform` |
| `--sf-context-menu-tail-corner-offset` | `0px` | — |
| `--sf-context-menu-tail-half` | `0px` | — |
| `--sf-context-menu-tail-size` | `0px` | — |
| `--sf-context-menu-viewport-space` | `var(--sf-space-1/2)` | — |

## 관련 문서

- [드롭다운](/ko/components/navigation/dropdown/)
- [버튼](/ko/components/actions/buttons/)
- [스마트 상황에 맞는 메뉴 컴포넌트](/ko/smart/navigation/context-menu/)
