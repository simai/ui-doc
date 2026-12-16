---
title: "자리 표시자"
description: "데이터가 없거나 검색 결과가 없거나 아직 비어 있는 섹션의 상태를 설명합니다."
profile: reference
---

# 자리 표시자

:badge[sf-placeholder]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

빈 상태는 데이터가 없거나 검색 결과가 없거나 아직 작성하지 않은 섹션을 설명합니다. 데이터를 기다리는 중에는 [스켈레톤](/ko/components/feedback/skeleton/)을 사용하세요. 아이콘 원 안에 로딩 표시나 백분율 링이 있는 준비 중 상태와 원인별 안내 및 버튼은 [빈 상태 Smart 컴포넌트](/ko/smart/feedback/empty-state/)(`kind="processing"`, `value`)가 제공합니다.

## 예제

:::example {id="components/placeholder/basic" label="다음 동작이 있는 빈 섹션"}
:::

## 마크업

기본 마크업은 `sf-placeholder` 안에 이미지 `sf-placeholder__visual`와 `sf-placeholder__content`을 둡니다. 그 안에 `sf-placeholder__title` 및 `sf-placeholder__description`이 있는 `sf-placeholder__header`를 배치하고 이어서 `sf-placeholder__actions`을 넣습니다.

- 블록과 `sf-placeholder__content`, 상태를 설명하는 제목 `sf-placeholder__title`는 필수입니다.
- `sf-placeholder__description`은 원인이나 다음 단계를 설명합니다.
- `sf-placeholder__visual`에는 삽화나 큰 아이콘을 넣습니다. 블록의 직계 자식이며 크기가 줄어들지 않습니다.
- 사용자가 문제를 해결할 수 있다면 `sf-placeholder__actions`에 동작을 명확히 알리는 버튼 하나를 넣으세요.
- JavaScript 없이 동작합니다.

## 변형

### 레이아웃

`sf-placeholder--column`, `sf-placeholder--row` • [참조](#클래스)

기본 `sf-placeholder--column`은 이미지를 텍스트 위에 놓고 전체를 가운데 정렬합니다. 섹션 중앙에 빈 상태를 표시할 때 적합합니다. `sf-placeholder--row`는 이미지와 텍스트를 한 줄에 놓고 텍스트를 줄 시작 방향으로 정렬합니다. 표 위 등 넓은 영역에 적합합니다.

:::example {id="components/placeholder/overview" label="빈 상태 레이아웃"}
:::

### 데이터 없음, 검색 결과 없음, 오류

같은 마크업을 세 가지 상황에 사용할 수 있습니다. 처음부터 비어 있는 섹션에는 여기에 표시될 항목을 제목으로 알리고 첫 항목을 만드는 버튼을 제공합니다. 검색 결과가 없으면 검색어를 안내하고 초기화 버튼을 표시합니다. 로드에 실패하면 오류 색상의 아이콘, 원인 설명, 다시 시도 버튼을 표시합니다.

:::example {id="components/placeholder/states" label="빈 섹션, 검색 결과 없음 및 로드 오류"}
:::

## 접근성

- 페이지 구조에서 빈 상태를 찾을 수 있도록 섹션 수준에 맞는 실제 HTML 제목(`h2`~`h4`)을 사용하세요.
- 삽화는 장식입니다. 아이콘에는 `aria-hidden="true"`을, 이미지에는 빈 `alt`를 지정하세요.
- 검색이나 필터 적용 뒤 빈 상태가 나타나면 `role="status"`이 설정된 영역으로 감싸 보조 기술에 알리세요.
- 버튼은 ‘비어 있음’ 같은 상태가 아니라 ‘프로젝트 만들기’처럼 실행할 동작을 설명해야 합니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-placeholder` |
| 구성 요소 | `sf-placeholder__actions`, `sf-placeholder__content`, `sf-placeholder__description`, `sf-placeholder__header`, `sf-placeholder__title`, `sf-placeholder__visual` |
| 수정자 | `sf-placeholder--column`, `sf-placeholder--row` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-placeholder`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-placeholder--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-placeholder--color` | `var(--sf-on-surface)` | `color` |
| `--sf-placeholder--description-color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-placeholder--description-height` | `var(--sf-text--height)` | `line-height` |
| `--sf-placeholder--description-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-placeholder--gap` | `var(--sf-space-1)` | `gap` |
| `--sf-placeholder--title-height` | `var(--sf-heading-4--height)` | `line-height` |
| `--sf-placeholder--title-size` | `var(--sf-heading-4--size)` | `font-size` |
| `--sf-placeholder-actions--gap` | `var(--sf-gap--actions)` | `gap` |
| `--sf-placeholder-content--gap` | `var(--sf-placeholder-right--gap, var(--sf-space-1))` | `gap` |
| `--sf-placeholder-header--gap` | `var(--sf-placeholder-top--gap, var(--sf-space-1/3))` | `gap` |

## 관련 문서

- [스켈레톤](/ko/components/feedback/skeleton/)
- [강조 아이콘](/ko/components/content/featured-icon/)
