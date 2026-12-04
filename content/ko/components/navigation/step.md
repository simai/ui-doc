---
title: "단계 표시기"
description: "순서가 정해진 작업의 단계와 현재 위치를 표시합니다."
profile: reference
---

# 단계 표시기

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

주문, 게시, 설정처럼 사용자가 직접 진행하는 작업에서 완료한 단계와 현재 단계, 앞으로 진행할 단계를 표시합니다. 순서가 고정된 세 단계 이상의 과정에 사용하세요. 순서가 없는 섹션에는 [탭](/ko/components/navigation/tabs/)을 사용합니다. ‘1. 설정을 엽니다. 2. 버튼을 누릅니다’처럼 본문에서 절차를 설명할 때는 [절차 안내](/ko/components/content/procedure/)를 사용하세요. 번호는 단계 표시와 비슷하지만 `sf-steps`를 조립할 필요가 없습니다.

## 예제

:::example {id="components/step/overview" label="주문 단계"}
:::

## 마크업

스마트 컴포넌트 [`sf-steps`](/ko/smart/navigation/steps/)가 단계를 그리며 서버에서도 같은 클래스 마크업을 생성할 수 있습니다. 구조는 `sf-steps` → 목록 `ol.sf-steps-container` → 단계 `li.sf-step` → `sf-step-body` → 표시기 `sf-step-marker` 및 레이블 `sf-step-container`을 담은 `sf-step-content`입니다.

- 루트 `sf-steps`에 표시기 모양(`sf-steps--marker-number` 또는 `sf-steps--marker-dot`)과 레이아웃(`sf-steps--layout-row`, `-column` 또는 `-count`)을 지정합니다.
- 목록은 `role="list"`와 과정 이름을 담은 `aria-label`가 있는 `ol`입니다.
- 각 단계에 상태 `sf-step--state-<상태 이름>`를 지정합니다. 현재 단계 이전의 단계에는 `sf-step--passed`도 추가해 뒤쪽 연결선을 진행 색상으로 표시합니다. 현재 단계에는 `aria-current="step"`를 지정합니다.
- 연결선은 단계 자체가 그리므로 별도 구분자가 필요하지 않습니다.
- 표시기는 장식용(`aria-hidden="true"`)입니다. 레이블 안의 `sr-only`에 상태 이름을 반복해 제공합니다.

## 변형

### 단계 상태

`sf-step--state-done`, `-current`, `-ahead`, `-error`, `-skipped`, `-running` • [참조](#클래스)

상태는 색상과 모양으로 구분합니다. 완료는 채워진 체크 표시, 현재는 채워진 표시와 간격을 둔 링, 예정은 빈 윤곽선, 오류는 오류 색상과 느낌표, 건너뜀은 점선입니다. 처리 중인 단계에는 스마트 컴포넌트가 로딩 표시기를 그립니다. 현재 단계까지의 연결선은 기본색의 2px 선이며 그 이후는 얇은 선입니다.

:::example {id="components/step/stages" label="완료, 건너뜀, 오류, 현재, 예정"}
:::

### 단계 표시기

`sf-steps--marker-number`, `sf-steps--marker-dot` • [참조](#클래스)

기본 표시기는 번호입니다. 간단한 상태나 조밀한 카드에서는 점을 사용하세요. 채움, 링이 있는 채움, 빈 윤곽선 모양으로 상태를 구분합니다.

:::example {id="components/step/markers" label="번호와 점"}
:::

### 레이아웃

`sf-steps--layout-row`, `sf-steps--layout-column`, `sf-steps--layout-count` • [참조](#클래스)

가로 배치는 이름이 짧은 3~6단계에 적합합니다. 세로 배치는 레이블 아래의 `sf-step-text`에 날짜, 시간, 오류 사유 등을 표시합니다. 좁은 공간에서는 진행 막대 위에 ‘5단계 중 2단계 · 배송’처럼 표시하는 요약형을 사용합니다. 스마트 컴포넌트는 너비에 따라 레이아웃을 자동 선택합니다(`layout="auto"`).

:::example {id="components/step/state-current" label="보조 텍스트가 있는 세로 배치"}
:::

요약형에서 루트는 목록 위에 `sf-steps-count`를 둡니다. `sf-steps-count-line` 행에 ‘4단계 중 2단계 ·’와 현재 단계 이름을 표시하고 아래에 크기 1/3의 [진행 막대](/ko/components/feedback/progress-bar/)를 둡니다. 단계 목록은 숨깁니다.

:::example {id="components/step/count" label="단계 2 중 4"}
:::

### 크기

`sf-steps--size-1/2`, `sf-step--size-1/2` • [참조](#클래스)

기본 크기 1의 표시기는 24px입니다. 좁은 패널이나 조밀한 화면에는 20px 표시기와 작은 글자를 사용하는 `1/2`가 적합합니다. 표시기 크기는 해당 글자의 줄 높이와 같으므로 조밀한 모드와 모바일에서 크기 1도 20px입니다. 루트와 각 단계 모두에 클래스를 지정하세요.

:::example {id="components/step/sizes" label="크기 1/2 및 1"}
:::

## 상태

### 비활성

`sf-step--disabled`는 단계를 흐리게 표시합니다. `aria-disabled="true"`도 추가하세요.

:::example {id="components/step/state-disabled" label="비활성 단계"}
:::

### 단계로 이동

되돌아갈 수 있는 단계에는 기본 버튼 `button.sf-step-body.sf-step-control`를 사용합니다. 마우스를 올리면 강조되고 키보드 포커스 링도 표시됩니다. 현재 단계에는 버튼을 사용하지 않습니다.

:::example {id="components/step/state-focus" label="완료된 단계의 버튼"}
:::

## 접근성

- 단계는 `aria-label`를 지정한 순서 있는 목록 `ol`로 구성하고 현재 단계에는 `aria-current="step"`를 지정합니다.
- 표시기의 모양만으로는 보조 기술에 상태를 전달할 수 없으므로 레이블 안의 `sr-only`에 상태 이름을 넣으세요.
- 단계 표시는 화면 제목과 ‘이전’, ‘다음’ 버튼을 보완합니다. 제목과 버튼은 별도로 제공하세요.
- 키보드 단계 선택과 `sf-steps-change` 이벤트는 스마트 컴포넌트 `sf-steps`가 제공합니다.

## 클래스

**`sf-steps`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-steps` |
| 구성 요소 | `sf-steps-container`, `sf-steps-count`, `sf-steps-count-label`, `sf-steps-count-line`, `sf-steps-count-position` |
| 수정자 | `sf-steps--auto`, `sf-steps--layout-column`, `sf-steps--layout-count`, `sf-steps--layout-row`, `sf-steps--marker-dot`, `sf-steps--marker-number` |
| 크기 | `sf-steps--size-1`, `sf-steps--size-1/2` |

**`sf-step`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-step` |
| 구성 요소 | `sf-step-body`, `sf-step-container`, `sf-step-content`, `sf-step-control`, `sf-step-marker`, `sf-step-text` |
| 수정자 | `sf-step--disabled`, `sf-step--passed`, `sf-step--state-ahead`, `sf-step--state-current`, `sf-step--state-done`, `sf-step--state-error`, `sf-step--state-running`, `sf-step--state-skipped` |
| 크기 | `sf-step--size-1`, `sf-step--size-1/2` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-steps`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-steps-gap` | 가로로 인접한 단계 사이의 간격입니다. 연결선은 다음 표시기에서 이만큼 떨어진 곳에서 끝나며 레이블 뒤 간격과 같습니다. | `var(--sf-space-1\/3)` |
| `--sf-steps-separator-color` | 현재 단계 이후 두 단계를 잇는 선입니다. | `var(--sf-outline-variant)` |
| `--sf-steps-step-color` | 예정 또는 건너뛴 단계의 레이블과 번호입니다. | `var(--sf-on-surface-variant)` |
| `--sf-steps-step-border-color` | 예정 또는 건너뛴 단계의 빈 표시기 윤곽선입니다. | `var(--sf-outline)` |
| `--sf-steps-step-radius` | 단계 표시기의 모서리 반경입니다. | `var(--sf-radius-circle)` |
| `--sf-steps-current-border-color` | 현재 단계 표시기의 링입니다. 2px 간격을 두고 2px 두께로 그립니다. | `var(--sf-steps-completed-icon-color, var(--sf-primary))` |
| `--sf-steps-completed-icon-color` | 완료·현재 단계의 표시기와 현재 단계까지의 연결선에 사용하는 진행 색상입니다. | `var(--sf-primary)` |

```css
.sf-steps {
  --sf-steps-step-radius: 0;
}
```

### 내부 구조

나머지는 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-steps`, `.sf-step`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-step--dot` | `var(--sf-a8)` | `width`, `inline-size`, `height`, `block-size`, `--sf-step--marker-reach` |
| `--sf-step--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-step--icon` | `var(--sf-text-height-1/2)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-step--line-height` | `var(--sf-text-height-1)` | `line-height`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--marker` | `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `grid-template-columns`, `margin-top`, `margin-bottom`, `margin-block`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-start`, `--sf-step--marker-reach` |
| `--sf-step--marker-reach` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-steps--marker-number .sf-step`의 값은 `var(--sf-step--marker)`입니다. | `top`, `inset-block-start`, `bottom`, `inset-block-end` |
| `--sf-step--progress` | `var(--sf-steps-completed-icon-color, var(--sf-primary))` | `outline`, `border-color`, `background-color`, `color`, `--sf-icon--color` |
| `--sf-step--ring` | `calc(var(--sf-px) * 2)` | `gap`, `outline`, `outline-offset`, `border-width`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-step--marker-reach` |
| `--sf-step--small-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-step--small-size` | `var(--sf-text-size-1/2)` | `font-size` |

## 관련 문서

- [탭](/ko/components/navigation/tabs/)
- [스마트 단계 컴포넌트](/ko/smart/navigation/steps/)
