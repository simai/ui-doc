---
title: "이동 경로"
description: "사이트 계층에서 현재 페이지의 위치를 표시하고 상위 섹션으로 이동할 수 있게 합니다."
profile: reference
---

# 이동 경로

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.3.7]{variant=outline scheme=on-surface size=1/2}

탐색 경로는 홈에서 현재 페이지까지의 사이트 계층을 보여 주며 상위 단계로 이동할 수 있게 합니다. [메뉴](/ko/components/navigation/menu/)를 보완하는 보조 탐색으로, 사용자가 방문한 순서와는 관계가 없습니다.

## 예제

:::example {id="components/breadcrumbs/overview" label="현재 페이지까지의 경로"}
:::

## 마크업

위 예제는 기본 마크업입니다. 목록 형식은 [목록](#목록)에서 확인하세요. 구성 요소는 다음과 같습니다.

1. 루트는 `aria-label`가 있는 `<nav class="sf-breadcrumbs flex items-cross-center">`입니다. 블록 CSS는 `display`를 지정하지 않습니다. `flex` 유틸리티가 레이아웃을 정하고 블록이 줄바꿈과 간격을 처리합니다.
2. `sf-breadcrumbs-item` 항목은 루트의 바로 아래 자식으로 넣어야 스크립트가 접을 수 있습니다. 상위 단계는 `sf-breadcrumbs-item--link` 변경자가 있는 `<a>` 링크, 현재 페이지는 `aria-current="page"`가 있는 `<span>`입니다.
3. 각 항목 안의 `sf-breadcrumbs-item-container`에 텍스트와 아이콘을 넣습니다. `flex items-cross-center` 유틸리티가 가로로 정렬합니다.
4. 항목 사이에는 `chevron_right` 아이콘과 `aria-hidden="true"`를 가진 구분자 `sf-breadcrumbs-item--separator`를 배치합니다.

## 변형

### 목록

기본 형식은 `nav.sf-breadcrumbs > ol > li` 목록에 경로 항목마다 `li`를 두는 것입니다. 첫 항목을 제외하고 `li` 안에서 항목 앞에 구분자를 놓습니다. 그러면 스크린 리더가 ‘목록, 항목 3개’처럼 안내합니다. CSS와 스크립트는 위 예제의 평면 구조도 지원합니다. 이름은 `sf-breadcrumbs-item-container` 안의 `<span>`에 넣습니다. 이름만 있으면 스크립트가 감쌉니다. 목록에는 레이아웃 유틸리티가 필요 없습니다.

:::example {id="components/breadcrumbs/list" label="목록 형식의 탐색 경로"}
:::

### 제목 위의 경로

페이지 제목 위에는 상위 단계만 표시하세요. 제목이 현재 페이지를 알려 주므로 경로에서 반복할 필요가 없습니다.

:::example {id="components/breadcrumbs/above-heading" label="제목 위에 표시한 상위 단계"}
:::

### 항목 모양

`sf-breadcrumbs-item--link` • [참조](#클래스)

링크(`sf-breadcrumbs-item--link`)는 차분한 회색이며 마우스를 올리면 기본 텍스트 색으로 진해집니다. 자체 페이지가 없는 단계는 변경자 없이 같은 회색의 일반 텍스트로 표시합니다. 현재 페이지는 `aria-current="page"`로 기본 텍스트 색상과 중간 굵기를 적용합니다. 구분자 `sf-breadcrumbs-item--separator`는 항목 사이에만 나타나며 줄 시작에는 놓이지 않습니다. 오른쪽에서 왼쪽으로 쓰는 언어에서는 방향이 바뀝니다.

:::example {id="components/breadcrumbs/items" label="항목 모양"}
:::

### 아이콘

아이콘은 `sf-breadcrumbs-item-container` 안에서 텍스트 앞에 놓으며 항목의 줄 높이를 따릅니다. 홈을 `home` 아이콘만으로 표시할 때는 링크에 `aria-label`를 반드시 지정하세요.

:::example {id="components/breadcrumbs/icon" label="아이콘"}
:::

### 긴 경로

경로는 한 줄에 놓이며 공간이 부족할 때만 접힙니다. 가운데 항목들을 ‘…’ 버튼에 모은 후 필요하면 첫 항목도 넣습니다. 기본적으로 상위 단계와 현재 페이지를 남기며, ‘…’에는 두 항목 이상을 넣습니다. 그래도 이름이 세 글자도 보이지 않을 만큼 잘리면 바로 위 단계도 접습니다. 너비가 충분하면 모바일에서도 모든 항목이 보입니다.

`data-max-items="4"`로 표시할 항목 수의 상한을 지정합니다. 기본은 무제한입니다. `data-expand-label`는 ‘…’ 버튼의 접근 가능한 이름이며 기본 의미는 ‘숨겨진 경로 항목 표시’입니다. 처음 접힐 때 프레임워크가 [상황에 맞는 메뉴](/ko/components/navigation/context-menu/)를 로드하고, ‘…’ 버튼을 누르면 숨겨진 항목이 메뉴로 열립니다. 로더와 메뉴가 모두 없는 페이지에서는 그 자리에서 펼쳐지고 첫 번째 숨겨진 항목으로 포커스가 이동합니다.

:::example {id="components/breadcrumbs/long-path" label="가운데가 접힌 경로"}
:::

### 긴 항목 이름

현재 페이지는 남은 공간에서 단어 단위로 줄바꿈하고, 상위 항목은 줄어들어 말줄임표로 표시됩니다. 잘린 상위 항목의 전체 이름은 도구 설명에서 확인할 수 있습니다. 60rem 미만에서는 경로 전체가 한 줄로 유지되며 접은 뒤에도 공간이 부족하면 두 이름 중 긴 것부터 줄입니다.

:::example {id="components/breadcrumbs/long-labels" label="긴 이름"}
:::

## 상태

마우스를 올리거나 누르면 링크와 아이콘에 기본 텍스트 색상 `--sf-on-surface`가 자동으로 적용됩니다.

### 포커스

Tab으로 이동하면 `:focus-visible`에 따라 포커스 링이 나타납니다. 예제에서는 CSS가 의사 클래스와 같이 처리하는 `focus-visible` 클래스로 포커스를 표시합니다.

:::example {id="components/breadcrumbs/state-focus" label="포커스를 받은 링크"}
:::

## 접근성

- `<nav>` 루트에 ‘탐색 경로’처럼 페이지 언어로 작성한 `aria-label`를 지정하면 스크린 리더의 랜드마크 목록에 표시됩니다.
- 상위 단계에는 기본 링크를 사용하고 현재 페이지는 `aria-current="page"`를 가진 일반 텍스트로 표시합니다.
- 아이콘 전용 링크에는 `aria-label`를, 구분자와 아이콘에는 `aria-hidden="true"`를 지정합니다.
- 말줄임표 버튼은 `aria-expanded="false"`를 가진 기본 `<button>`입니다. `data-expand-label`로 페이지 언어에 맞는 이름을 지정하세요.
- Tab 키로 경로 순서에 따라 이동합니다. 포커스 링은 컴포넌트가 표시합니다.

## JavaScript

스크립트는 나중에 추가된 요소를 포함해 페이지의 모든 `.sf-breadcrumbs`에 자동 연결됩니다. 긴 경로를 접고 항목 추가·삭제 또는 `data-max-items` 및 `data-expand-label` 속성 변경 시 다시 계산합니다. 펼쳐 둔 경로도 변경 후에는 다시 접힙니다.

말줄임표를 누르면 루트에서 취소 가능하고 버블링하는 `sf-breadcrumb-click` 이벤트가 발생합니다. `detail`에는 `root`, `index`(`'ellipsis'`), `items`(구분자를 제외한 항목), `originalEvent`, 숨겨진 항목 `item`(필드 `label`, `ellipsis: true`, `hiddenItems`)이 들어갑니다. 숨긴 단계를 자체 메뉴에 표시하려면 `preventDefault()`로 경로가 접힌 상태를 유지하세요.

:::example {id="components/breadcrumbs/hidden-items" label="숨겨진 단계" preview=sandbox log="sf-breadcrumb-click" log_open=true}
:::

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-breadcrumbs` |
| 구성 요소 | `sf-breadcrumbs-item`, `sf-breadcrumbs-item--link`, `sf-breadcrumbs-item--separator`, `sf-breadcrumbs-item-container` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-breadcrumbs`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-breadcrumbs-gap` | 항목과 구분자 사이 간격입니다. | `var(--sf-space-1/3)` |
| `--sf-breadcrumbs-color` | 링크도 현재 페이지도 아닌 경로 항목입니다. | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-color` | 상위 페이지 링크의 기본 색상(회색)입니다. | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-hover-color` | 마우스를 올리거나 누른 링크입니다. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-current-color` | 현재 페이지 항목입니다. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-separator-color` | 두 항목 사이의 구분 아이콘입니다. | `var(--sf-on-surface-variant)` |

```css
.sf-breadcrumbs {
  --sf-breadcrumbs-gap: var(--sf-space-1/3);
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-breadcrumbs`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-breadcrumbs--target` | `var(--sf-ui-1/3--control-height)` | `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-height` | `var(--sf-text-height-1)` | `--sf-breadcrumbs-item-container--line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-size` | `var(--sf-text-size-1)` | `--sf-breadcrumbs-item-container--font-size` |
| `--sf-breadcrumbs-item--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-breadcrumbs-item`의 값은 `transparent`입니다. | `background-color` |
| `--sf-breadcrumbs-item--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-breadcrumbs-item`의 값은 `none`입니다. | `box-shadow` |
| `--sf-breadcrumbs-item-container--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`의 값은 `transparent`입니다. | `background-color` |
| `--sf-breadcrumbs-item-container--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`의 값은 `var(--sf-breadcrumbs-color, var(--sf-on-surface-variant))`입니다. | `color` |
| `--sf-breadcrumbs-item-container--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-breadcrumbs-item-container--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`의 값은 `var(--sf-breadcrumbs--text-size, var(--sf-text-size-1/2))`입니다. | `font-size` |
| `--sf-breadcrumbs-item-container--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-breadcrumbs-item-container--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`의 값은 `var(--sf-space-1/4)`입니다. | `gap` |
| `--sf-breadcrumbs-item-container--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`의 값은 `var(--sf-breadcrumbs--text-height, var(--sf-text-height-1/2))`입니다. | `line-height` |

## 관련 문서

- [메뉴](/ko/components/navigation/menu/)
- [링크](/ko/components/navigation/link/)
- [스마트 탐색 경로 컴포넌트](/ko/smart/navigation/breadcrumbs/)
