---
title: "목차"
description: "이 목차 클래스는 2027년 1월 1일까지 지원됩니다. 페이지 목차에는 sf-contents를 사용하세요."
profile: reference
---

# 목차

:badge[sf-outline]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

`sf-outline`은 이름이 색상 역할 `--sf-outline`와 겹쳐 SIMAI Framework에서 지원 종료 예정입니다. 해당 클래스는 2027년 1월 1일까지 기존 스타일을 유지하며, 페이지에서 처음 사용하면 `SF.deprecations`에 기록됩니다. 페이지 목차에는 [목차](/ko/smart/navigation/contents/) `<sf-contents>`를 사용하세요. 스크롤할 때 현재 섹션을 자동으로 표시합니다.

| 이전 방식 | 권장 방식 |
|:---|:---|
| `sf-outline__list` 목록이 있는 `nav.sf-outline` | `<sf-contents>` |

아래는 기존 페이지에서 사용 중인 이전 마크업입니다.

## 예제

:::example {id="components/outline/overview" label="페이지 목차"}
:::

## 마크업

위 예제는 기본 마크업을 보여 줍니다. `nav.sf-outline` 안에 `ul.sf-outline__list` 목록을 두고, `li` 안에 `sf-outline__link` 링크를 넣습니다. `li` 안에 `ul.sf-outline__list`를 중첩하면 다음 단계가 들여쓰기되어 표시됩니다.

- 루트는 접근 가능한 이름이 있는 `<nav>` 요소입니다. 이 이름은 목차와 사이트의 기본 탐색 영역을 구분합니다.
- 목록의 깊이는 제목 수준과 일치해야 합니다. `h2`은 최상위 수준이고 `h3`는 하위 수준입니다. 들여쓰기만을 위해 수준을 건너뛰지 마세요.
- 링크 대상은 제목의 `id`입니다(`href="#install"`).
- 이 컴포넌트는 JavaScript 없이 동작합니다. 현재 섹션 표시는 애플리케이션이 관리합니다.

## 상태

### 현재 섹션

`aria-current="location"`이 있는 링크는 배경색 `--sf-primary-container-active`와 글자색 `--sf-on-primary-container`을 사용하며 줄 시작 부분에 표시선을 그리지 않습니다. 현재 화면에 보이는 섹션의 링크 하나에만 지정하세요. `data-sf-outline-active` 속성은 같은 스타일을 적용하지만 스크린 리더가 현재 섹션으로 읽어 주지는 않습니다.

:::example {id="components/outline/state-current" label="일반 링크와 현재 섹션 링크"}
:::

### 포커스

Tab 키로 이동하면 `:focus-visible`에 따라 링크에 포커스 링이 표시됩니다. 예제의 `focus-visible` 클래스는 컴포넌트 CSS에서 `:focus-visible`과 동일하게 처리됩니다.

:::example {id="components/outline/state-focus" label="포커스를 받은 링크"}
:::

## 접근성

- `aria-label`(‘페이지 목차’)를 지정한 `nav`은 목차를 다른 탐색 영역과 구분합니다.
- 현재 섹션은 `aria-current="location"`로 표시하세요. 색상으로만 구분하지 않고 스크린 리더에도 상태를 전달합니다.
- 링크 순서는 페이지의 제목 순서와 일치해야 합니다.
- 중첩된 항목의 들여쓰기는 줄의 논리적 시작 방향에 적용되며, 오른쪽에서 왼쪽으로 쓸 때는 반대편에 적용됩니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 구성 요소 | `sf-outline__link`, `sf-outline__list` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-outline`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-outline--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-outline--current-background` | `var(--sf-primary-container-active)` | `background-color` |
| `--sf-outline--current-color` | `var(--sf-on-primary-container)` | `color` |
| `--sf-outline--current-indicator` | `var(--sf-transparent)` | `border-inline-start-color` |
| `--sf-outline--gap` | `var(--sf-space-1/3)` | `gap`, `padding-top`, `padding-block-start` |
| `--sf-outline--hover-background` | `var(--sf-surface-container-hover)` | `background-color` |
| `--sf-outline--hover-color` | `var(--sf-on-surface)` | `color` |
| `--sf-outline--indent` | `var(--sf-space-2)` | `padding-inline-start` |
| `--sf-outline--indicator-width` | `var(--sf-a2)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-outline--link-padding-block` | `var(--sf-space-1/4)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-outline--link-padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-start` |

## 관련 문서

- [스크롤바](/ko/components/tools/scrollbar/)
- [페이지 목차 `<sf-contents>`](/ko/smart/navigation/contents/)
