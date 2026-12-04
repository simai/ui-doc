---
title: "단계별 안내"
description: "위에서 아래로 읽는 번호 매긴 단계 목록입니다. 각 단계에는 원하는 콘텐츠를 넣을 수 있습니다."
profile: reference
---

# 단계별 안내

:badge[sf-procedure]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

설치, 설정 또는 이전 절차를 위에서 아래로 읽는 순서대로 표시합니다. 각 단계에는 단락, 목록, 코드 등 다양한 콘텐츠를 넣을 수 있습니다. 단계의 첫 번째 줄에 원형 번호 표시가 놓이고 다음 표시까지 선이 이어집니다. 별도의 JavaScript 없이 CSS 카운터로 번호를 매기고 의사 요소로 선을 그립니다.

## 예제

:::example {id="components/procedure/overview" label="완료된 단계가 있는 절차"}
:::

## 마크업

위 예제의 기본 구조는 `<ol class="sf-procedure">` 안에 단계마다 `<li class="sf-procedure-step">`를 넣고, 각 단계에 `sf-procedure-title` 및 `sf-procedure-content`를 배치하는 것입니다.

- `.sf-procedure`은 HTML `ol`를 사용하는 목록입니다. 기본 목록 마커를 제거하고 단계 번호를 1부터 표시합니다.
- `.sf-procedure-step`은 HTML `li`로 작성한 단계입니다. 첫 번째 열에는 번호 표시, 두 번째 열에는 제목과 콘텐츠를 배치합니다.
- `.sf-procedure-title`은 번호 표시의 세로 중앙에 맞춰 표시하는 짧은 단계 제목입니다. 생략하면 콘텐츠의 첫 줄이 번호 옆에 놓입니다.
- `.sf-procedure-content` 안의 콘텐츠 블록은 한 열에 배치됩니다. 블록 사이에 텍스트 간격을 두고 각 블록의 바깥 여백은 제거합니다.

연결선은 다음 단계의 시작점에서 끝나므로 각 단계의 높이가 달라도 번호 표시는 이어집니다.

여러 화면으로 나뉜 작업에서 현재 화면을 나타내려면 [`sf-steps`](/ko/components/navigation/step/)을 사용하세요. 이 컴포넌트는 읽는 절차를 위한 것입니다. 단계 번호는 `sf-steps`와 같은 모양으로, 텍스트 줄 높이의 빈 원 안에 표시됩니다. 높이는 24px이고 휴대전화나 조밀한 영역에서는 20px입니다.

`content.steps` 콘텐츠 블록은 이 컴포넌트로 표시됩니다. `props.current`는 지정한 단계 앞의 단계를 완료로, 지정한 단계 자체를 현재 단계로 표시합니다. `props.layout` 값은 `timeline` 또는 `list`입니다. [콘텐츠 블록](/ko/guide/layouts/content-and-data/content-types/)을 참고하세요.

## 변형

### 연결선 없이 표시

`sf-procedure--list` • [참조](#클래스)

짧은 목록에서는 `sf-procedure--list`을 사용해 연결선을 제거할 수 있습니다.

:::example {id="components/procedure/list" label="짧은 단계 목록"}
:::

## 상태

사용자가 따라가는 절차에서 현재 위치를 표시할 수 있습니다. `sf-procedure-step--complete`은 완료한 단계의 번호 표시를 기본 강조색으로 채우고 `sf-procedure-step--current`는 현재 단계의 테두리를 강조합니다. 이 클래스들을 생략하면 모든 표시가 중립 상태입니다.

:::example {id="components/procedure/states" label="완료된 단계, 현재 단계 및 다음 단계"}
:::

## 접근성

현재 단계에는 `aria-current="step"`도 지정하세요. 색상만으로는 스크린 리더에 상태를 전달할 수 없습니다. 강제 색상 모드에서는 표시의 테두리와 연결선이 `CanvasText` 색상을 사용합니다.
## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-procedure` |
| 구성 요소 | `sf-procedure-content`, `sf-procedure-step`, `sf-procedure-step--complete`, `sf-procedure-step--current`, `sf-procedure-title` |
| 수정자 | `sf-procedure--list` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-procedure`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-procedure-marker-background-color` | 단계 표시의 배경색입니다. 기본적으로 sf-steps 표시처럼 속이 빈 원이며 완료된 단계와 현재 단계는 각각 다른 배경을 사용합니다. 이전 이름 --sf-procedure-marker-background는 2027년 1월 1일까지 이 변수의 대체 값으로 읽습니다. | `transparent` |
| `--sf-procedure-marker-color` | 다음 단계의 원 안에 표시할 번호입니다. sf-steps처럼 보조 텍스트 색상을 사용합니다. 완료된 단계에는 확인 표시를, 현재 단계에는 on-primary 색상의 번호를 표시합니다. | `var(--sf-on-surface-variant)` |
| `--sf-procedure-line-color` | 현재 표시에서 다음 표시로 이어지는 선의 색상 | `var(--sf-outline-variant)` |
| `--sf-procedure-line-width` | 번호 표시 사이의 연결선 두께 | `var(--sf-px)` |
| `--sf-procedure-gap` | 단계 사이 간격 | `var(--sf-content--space-related)` |
| `--sf-procedure-indent` | 번호 표시와 콘텐츠 사이의 간격입니다. 화면 너비와 밀도에 관계없이 12px이며 sf-steps의 표시와 레이블 사이 간격과 같습니다. | `calc(var(--sf-a8) + var(--sf-procedure--ring) * 2)` |

```css
.sf-procedure {
  --sf-procedure-marker-background-color: transparent;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-procedure`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-procedure--check` | `var(--sf-px)` | `background-image` |
| `--sf-procedure--gap` | `var(--sf-procedure-gap, var(--sf-content--space-related))` | `gap`, `bottom`, `inset-block-end` |
| `--sf-procedure--line-width` | `var(--sf-procedure-line-width, var(--sf-px))` | `inset-inline-start`, `width`, `inline-size` |
| `--sf-procedure--marker-size` | `var(--sf-text-height-1)` | `grid-template-columns`, `width`, `inline-size`, `height`, `block-size`, `top`, `inset-block-start`, `inset-inline-start`, `min-height`, `min-block-size`, `padding-top`, `padding-block-start` |
| `--sf-procedure--ring` | `calc(var(--sf-px) * 2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap`, `outline`, `outline-offset`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
