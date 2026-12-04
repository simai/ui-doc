---
title: "상태 점"
description: "색상 점으로 대상의 가용성, 활동 또는 처리 결과를 표시합니다."
profile: reference
---

# 상태 점

:badge[sf-dot]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

상태 점은 사람이나 서비스의 가용성, 작업 진행 여부 및 결과를 색으로 표시합니다. 목록 행처럼 텍스트 [배지](/ko/components/feedback/badges/)를 넣기에 공간이 부족한 곳에 적합합니다.

## 예제

:::example {id="components/dot/basic" label="레이블 옆의 점"}
:::

## 마크업

위 예제처럼 `sf-dot` 블록 안에 `sf-dot-item` 하나를 넣어 기본 마크업을 구성합니다.

- `sf-dot`은 점과 같은 크기의 인라인 컨테이너이며 주변에 여백이 없습니다. 이 요소에 크기, 상태 및 모양을 지정합니다.
- 레이블을 `sf-dot` 안에서 `sf-dot-item` 뒤에 작성하세요. 간격은 일반적으로 12px이며 조밀한 영역과 휴대전화에서는 8px입니다. 이 경우 `sf-dot-item`으로 점을 보조 기술에서 숨기고 스크린 리더가 텍스트를 읽게 하세요.
- `sf-dot-item`이 실제 점을 그립니다. 이를 생략하면 블록은 비어 있습니다.
- 상태 클래스를 생략하면 기본 강조색을, 크기를 생략하면 `1` 단계를 사용합니다.

## 변형

### 상태

`sf-dot--info`, `sf-dot--success`, `sf-dot--warning`, `sf-dot--error` • [참조](#클래스)

점의 색상은 상태에 따라 `sf-dot--info`, `sf-dot--success`, `sf-dot--warning`, `sf-dot--error` 또는 상태가 없는 `sf-dot--neutral`로 지정합니다. 실제 대상의 상태에 맞춰 선택하세요. 수정자가 없으면 테마의 기본 색상인 `sf-dot--primary`을 사용합니다. 기본 테마에서는 `info`과 같은 파란색이므로 상태를 표시하려면 `info`을 명시하세요.

:::example {id="components/dot/tones" label="점의 상태"}
:::

### 크기

`sf-dot--size-1/4`, `sf-dot--size-1/3`, `sf-dot--size-1/2`, `sf-dot--size-1`, `sf-dot--size-2`, `sf-dot--size-3` • [참조](#클래스)

여섯 크기 단계가 점의 지름을 결정합니다. 인접한 텍스트와 같은 단계를 선택하세요. 색상 점의 지름은 최소 6px입니다.

| 단계 | `1/4` | `1/3` | `1/2` | `1` | `2` | `3` |
|:---|:---|:---|:---|:---|:---|:---|
| 지름(px) | 6 | 6 | 6 | 8 | 12 | 16 |

:::example {id="components/dot/overview" label="점 크기"}
:::

### 모양

`sf-dot--ring`, `sf-dot--hollow` • [참조](#클래스)

점은 모양으로도 상태를 전달합니다. 기본 모양은 속이 찬 원이며 완료, 켜짐 또는 일반 상태를 나타냅니다. 현재 상태인 `sf-dot--ring`은 점 바깥에 배경색 간격을 두고 같은 색의 링을 그립니다. 예정 또는 자리 비움 상태인 `sf-dot--hollow`는 외경을 유지하면서 테두리 안쪽에 속이 빈 링을 그립니다. 속이 빈 점은 상태가 없으면 회색, 상태가 있으면 해당 상태 색상을 사용합니다.

:::example {id="components/dot/forms" label="세 가지 점 모양"}
:::

## 접근성

- 색상 외에도 상태를 읽을 수 있어야 합니다. 점 옆에 레이블을 표시하고 장식용 점에는 `aria-hidden="true"`을 지정하세요.
- 화면에 레이블이 없으면 블록에 `role="img"`을 지정하고 `aria-label`로 접근 가능한 이름을 제공하세요. `sf-dot-item`은 `aria-hidden="true"`로 숨깁니다.
- 강제 색상 모드에서는 시스템 텍스트 색상과 대비가 높은 외곽선으로 점을 그립니다.

:::example {id="components/dot/label" label="접근 가능한 이름이 있는 점"}
:::

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-dot` |
| 구성 요소 | `sf-dot-item` |
| 수정자 | `sf-dot--error`, `sf-dot--hollow`, `sf-dot--info`, `sf-dot--neutral`, `sf-dot--primary`, `sf-dot--ring`, `sf-dot--success`, `sf-dot--tertiary`, `sf-dot--warning` |
| 크기 | `sf-dot--size-1`, `sf-dot--size-1/2`, `sf-dot--size-1/3`, `sf-dot--size-1/4`, `sf-dot--size-2`, `sf-dot--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-dot`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-dot-item--background-color` | `var(--sf-primary)` | `box-shadow`, `background-color` |
| `--sf-dot-item--border-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-dot .sf-dot-item`의 값은 `var(--sf-radius-circle)`입니다. | `border-radius` |
| `--sf-dot-item--ring` | `var(--sf-a2)` | `box-shadow`, `gap`, `outline`, `outline-offset` |
| `--sf-dot-item--size` | `var(--sf-a8)` | `height`, `block-size`, `width`, `inline-size` |

## 관련 문서

- [배지](/ko/components/feedback/badges/)
