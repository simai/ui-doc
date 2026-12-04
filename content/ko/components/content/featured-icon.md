---
title: "강조 아이콘"
description: "유색 배경 위의 아이콘으로 카드, 상태 또는 빈 상태 화면의 주제를 강조합니다."
profile: reference
---

# 강조 아이콘

:badge[sf-featured-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

강조 아이콘은 유색 배경 위에 [아이콘](/ko/components/content/icons/)을 배치하여 카드, 섹션, 상태 또는 빈 상태 화면의 주제를 나타냅니다. 콘텐츠 블록을 시작하는 아이콘에 사용하세요. 텍스트 줄이나 버튼 안의 아이콘에는 별도 배경이 필요하지 않습니다.

## 예제

:::example {id="components/featured-icon/overview" label="강조 아이콘"}
:::

## 마크업

위 예제는 `<span class="sf-featured-icon">` 안에 `<i class="sf-icon">` 아이콘을 배치하는 기본 마크업입니다.

- 수정자가 없으면 `--sf-surface-container` 회색 원 안에 `1` 크기의 `--sf-on-surface-variant` 보조 색상 아이콘이 표시됩니다. 기본 강조색이나 다른 색상도 선택할 수 있습니다. 수정자는 각 속성을 독립적으로 변경합니다.
- 인접 텍스트와의 간격은 12px(`gap-1/2`)입니다. 휴대전화와 조밀한 영역에서는 8px입니다.
- 아이콘의 크기와 색상은 배경 요소가 결정합니다. `sf-icon`에 크기 클래스를 지정할 필요가 없습니다.

## 변형

### 보기

`sf-featured-icon--soft`, `sf-featured-icon--solid` • [참조](#클래스)

두 가지 스타일이 있습니다. 기본 `sf-featured-icon--soft`은 대부분의 카드에 적합한 옅은 배경, `sf-featured-icon--solid`는 한 가지 주제를 강조하는 역할 색상 채움입니다. 이전 이름 `--medium`, `--light`, `--mid`, `--modern`, `--elevated`은 옅은 배경을, `--dark`은 채움을 표시합니다. 이전 표기는 2027년 1월 1일까지 지원되며 `SF.deprecations`에 기록됩니다. 아이콘에는 그림자가 없습니다.

:::example {id="components/featured-icon/tones" label="옅은 배경과 채움"}
:::

### 색상

색상은 역할을 나타냅니다. `primary`은 제품 테마, `neutral`는 중립 섹션, `info`, `success`, `warning`, `error`은 상태를 나타냅니다.

:::example {id="components/featured-icon/colors" label="강조 아이콘 색상"}
:::

### 모양

`sf-featured-icon--circle`, `sf-featured-icon--square` • [참조](#클래스)

`sf-featured-icon--circle`은 기본 원형입니다. `sf-featured-icon--square`는 크기에 맞는 반경으로 모서리를 둥글게 처리하며 직사각형 카드에 어울립니다.

:::example {id="components/featured-icon/shapes" label="원형 및 사각형 배경"}
:::

### 크기

`1/3`, `1/2`, `1`, `2`, `3` 크기는 배경 여백, 아이콘 크기 및 사각형 모서리 반경을 함께 조정합니다. 인접한 제목의 크기 단계를 선택하세요.

:::example {id="components/featured-icon/sizes" label="강조 아이콘 크기"}
:::

## 접근성

- 인접한 텍스트가 이미 의미를 전달하면 `aria-hidden="true"`로 배경 요소 전체를 보조 기술에서 숨기세요.
- 독립적으로 의미를 전달하는 아이콘에는 `role="img"`과 `aria-label`로 짧은 이름을 제공하세요. 내부 `sf-icon`은 계속 숨깁니다.
- 색상만으로 상태를 전달하지 마세요. 레이블이나 인접한 텍스트도 제공해야 합니다.
- 고대비 모드에서는 배경이 시스템 배경색이 되고 테두리는 시스템 텍스트 색상을 사용합니다.

:::example {id="components/featured-icon/accessibility" label="장식용 아이콘과 의미가 있는 아이콘"}
:::

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-featured-icon` |
| 수정자 | `sf-featured-icon--circle`, `sf-featured-icon--error`, `sf-featured-icon--info`, `sf-featured-icon--neutral`, `sf-featured-icon--primary`, `sf-featured-icon--soft`, `sf-featured-icon--solid`, `sf-featured-icon--square`, `sf-featured-icon--success`, `sf-featured-icon--warning` |
| 크기 | `sf-featured-icon--size-1`, `sf-featured-icon--size-1/2`, `sf-featured-icon--size-1/3`, `sf-featured-icon--size-2`, `sf-featured-icon--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-featured-icon`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-featured-icon--background-color` | `var(--sf-featured-icon--container)` | `background-color` |
| `--sf-featured-icon--box-shadow` | `none` | `box-shadow` |
| `--sf-featured-icon--container` | `var(--sf-surface-container)` | `--sf-featured-icon--background-color`, `border-color` |
| `--sf-featured-icon--foreground-color` | `var(--sf-featured-icon--on-container)` | `--sf-icon--color` |
| `--sf-featured-icon--icon-size` | `var(--sf-text-height-1)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-featured-icon--padding` |
| `--sf-featured-icon--on-container` | `var(--sf-on-surface-variant)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--on-tone` | `var(--sf-on-surface-inverse)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--padding` | `var(--sf-ui-1--space-y-tightness-default)` | `padding` |
| `--sf-featured-icon--radius` | `var(--sf-radius-circle)` | `border-radius` |
| `--sf-featured-icon--square-radius` | `var(--sf-radius-1)` | `--sf-featured-icon--radius` |
| `--sf-featured-icon--tone` | `var(--sf-on-surface)` | `--sf-featured-icon--background-color` |

## 관련 문서

- [아이콘](/ko/components/content/icons/)
