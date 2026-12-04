---
title: "구분선"
description: "인접한 콘텐츠를 선으로 구분하며 필요하면 레이블이나 버튼을 선 위에 배치합니다."
profile: reference
---

# 구분선

:badge[sf-divider]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

구분선은 인접한 콘텐츠나 동작 그룹을 나눕니다. 단순한 구획에는 `<hr>`이면 충분합니다. ‘또는’이나 섹션 이름 같은 레이블, 버튼 또는 세로 구분선이 필요할 때 이 컴포넌트를 사용하세요.

## 예제

:::example {id="components/content-divider/overview" label="가로 구분선"}
:::

## 마크업

위 예제처럼 `<hr class="sf-divider sf-divider-horizontal">`로 기본 구분선을 만듭니다.

- `sf-divider`은 선의 색상과 두께를, 방향 클래스(`sf-divider-horizontal` 또는 `sf-divider-vertical`)는 방향을 지정합니다.
- 내용이 없는 가로 구분선은 하나의 실선입니다. 안에 레이블이나 버튼을 넣으면 양옆에 선이 표시됩니다.
- 이 컴포넌트에는 자체 JavaScript가 없습니다.

## 변형

### 방향

`sf-divider-horizontal`은 블록 사이를 전체 너비로 나누는 가로선입니다. `sf-divider-vertical`는 같은 행에 있는 요소 사이의 세로선으로 행 높이에 맞춰 늘어납니다. 세로 구분선에는 `role="separator"`과 `aria-orientation="vertical"`를 지정하세요.

:::example {id="components/content-divider/orientation" label="방향"}
:::

### 레이블

`sf-divider-content--bold`, `sf-divider-content--small` • [참조](#클래스)

`sf-divider-content`은 선 중앙에 테두리 없이 작은 보조 텍스트를 표시합니다. 글자 크기와 줄 높이는 14/20이며 휴대전화와 조밀한 영역에서는 12/16입니다. 섹션 이름을 굵게 표시하려면 `sf-divider-content--bold`를 사용하세요. 이전 이름 `sf-divider-content--small` 및 `sf-divider-content-border`는 같은 일반 레이블을 표시합니다. 레이블 테두리는 제거되었습니다. 이전 이름은 2027년 1월 1일까지 지원되며 `SF.deprecations`에 기록됩니다.

:::example {id="components/content-divider/content" label="선 위의 레이블"}
:::

### 선 위의 버튼

`sf-divider-buttons` • [참조](#클래스)

`sf-divider-buttons`은 선 위에 일반 [버튼](/ko/components/actions/buttons/) `sf-button`와 [아이콘 버튼](/ko/components/actions/icon-buttons/) `sf-icon-button`를 크기 1/2 및 `outline` 스타일로 배치합니다. 버튼 간격은 8px이며 조밀한 영역에서는 4px입니다. 이전 `sf-divider-button` 버튼(`--left`, `--right`, `--solo` 포함)은 2027년 1월 1일까지 지원되며 `SF.deprecations`에 기록됩니다. 새 마크업에는 `sf-button`를 사용하세요. 편집기에서 블록을 삽입하거나 블록 순서를 바꿀 때 유용합니다.

:::example {id="components/content-divider/buttons" label="선 위의 버튼"}
:::

### 블록 경계선

`sf-divider sf-divider-borders`은 블록의 위와 아래에 콘텐츠와 겹치는 선을 그립니다. 블록 크기를 바꾸지 않고 가로 영역을 강조할 수 있습니다.

:::example {id="components/content-divider/borders" label="위아래에 선이 있는 블록"}
:::

## 상태

### 포커스

Tab 키로 버튼에 이동하면 `:focus-visible`에 따라 인접 버튼 위에 포커스 링이 표시됩니다. 예제의 `focus-visible` 클래스는 CSS에서 `:focus-visible`과 동일하게 처리됩니다.

:::example {id="components/content-divider/state-focus" label="선 위에서 포커스를 받은 버튼"}
:::

## 접근성

- `<hr>`은 주제 전환을 보조 기술에 기본으로 전달합니다. 다른 요소로 의미 있는 구분선을 만들 때는 `role="separator"`를 지정하세요. 장식용 선에는 역할이 필요하지 않습니다.
- ‘또는’처럼 의미가 분명한 레이블이 중복될 경우 `aria-hidden="true"`로 보조 기술에서 숨기고 `aria-label`로 구분선에 이름을 전달할 수 있습니다.
- 텍스트가 없는 버튼에는 `aria-label`을 지정하세요. 버튼 두 개를 묶으면 공통 이름이 있는 그룹으로 제공하세요.
- 고대비 모드에서는 선과 테두리에 시스템 텍스트 색상을, 포커스 링에는 시스템 강조 색상을 사용합니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-divider` |
| 구성 요소 | `sf-divider-borders`, `sf-divider-button--left`, `sf-divider-button--right`, `sf-divider-button--solo`, `sf-divider-button-square--left`, `sf-divider-button-square--right`, `sf-divider-buttons`, `sf-divider-content`, `sf-divider-content--bold`, `sf-divider-horizontal`, `sf-divider-vertical` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-divider`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-divider--background-color` | `var(--sf-outline-variant)` | `background-color` |
| `--sf-divider--border-color` | `var(
--sf-divider-borders--border-color, var(--sf-outline-variant) )` | `border-top-color`, `border-bottom-color`, `border-block-color` |
| `--sf-divider--gap` | `var(--sf-space-1/2)` | `gap` |
| `--sf-divider--length` | `var(--sf-text-height-1)` | `min-height`, `min-block-size` |
| `--sf-divider--thickness` | `var(--sf-px)` | `height`, `block-size`, `width`, `inline-size`, `border-top-width`, `border-bottom-width`, `border-block-width`, `border-width`, `border-inline-end-width` |
| `--sf-divider-buttons--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-divider-buttons`의 값은 `var(--sf-gap--actions)`입니다. | `gap` |
| `--sf-divider-content--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-divider-content--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-divider-content--font-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-divider-content--line-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-divider-content--padding` | `var(--sf-0)` | `padding` |

## 관련 문서

- [아코디언](/ko/components/content/accordion/)
