---
title: "카드"
description: "배경과 얇은 테두리, 둥근 모서리가 있는 표면에 여러 콘텐츠 블록을 묶습니다."
profile: reference
---

# 카드

:badge[sf-card]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

카드는 제목, 단락, 목록, 동작 등 여러 블록을 얇은 테두리와 둥근 모서리가 있는 독립 영역에 묶습니다. 카탈로그의 상품, 요금제, 피드 게시물처럼 여러 요소를 페이지의 나머지 내용과 구분할 때 사용하세요. 자체 JavaScript는 없습니다.

## 예제

:::example {id="components/card/overview" label="제목이 있는 카드"}
:::

## 마크업

기본 마크업은 `<div class="sf-card">` 안에 콘텐츠 블록을 넣는 것입니다.

- 블록은 한 열에 배치됩니다. 블록 사이에는 콘텐츠의 텍스트 간격(`--sf-content--space-text`)을 사용합니다.
- 카드 안에서는 블록의 바깥 여백이 제거됩니다. 제목이나 단락에 일반 페이지 여백이 추가되지 않습니다.
- 카드는 자체적인 의미 역할을 갖지 않습니다. 내용이 하나의 글이나 링크라면 해당 요소를 카드 안에 넣으세요.

`content.card` 콘텐츠 블록은 이 컴포넌트로 표시됩니다(`props.variant`: `default` 또는 `plain`). `content.grid`는 카드들을 여러 열로 배치합니다. [콘텐츠 블록](/ko/guide/layouts/content-and-data/content-types/)을 참고하세요.

## 변형

### 테두리 없음

`sf-card--plain` • [참조](#클래스)

`sf-card--plain`은 세로 배열을 유지하되 배경, 테두리, 안쪽 여백을 제거합니다. 테두리가 필요 없는 카드 그리드에 적합합니다.

:::example {id="components/card/plain" label="테두리 있는 카드와 없는 카드"}
:::

### 구성

카드 안에는 일반 제목, 단락, 목록 및 버튼을 넣습니다. 블록은 텍스트 간격으로 한 열에 배치되며 카드 전용 하위 요소는 없습니다. `sf-button--full-width`을 사용하면 버튼이 카드 너비를 채웁니다.

:::example {id="components/card/composition" label="요금제 카드"}
:::

### 카드 그리드

그리드에서 휴대전화는 한 열, 넓은 화면은 두 열 또는 세 열로 카드를 배치합니다. 같은 유형의 카드 목록에는 `ul` 목록을 사용하고 링크는 카드 전체가 아니라 제목에만 지정하세요. 스크린 리더가 카드 전체 텍스트 대신 제목을 읽습니다.

:::example {id="components/card/grid" label="카드 세 개로 구성한 글 목록"}
:::

## 접근성

강제 색상 모드에서는 테두리가 `CanvasText` 색상으로 표시됩니다.
## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-card` |
| 구성 요소 | `sf-card-header` |
| 수정자 | `sf-card--plain` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-card`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-card-background-color` | 카드 배경색 | `var(--sf-surface-card)` |
| `--sf-card-color` | 카드 텍스트 색상 | `var(--sf-on-surface)` |
| `--sf-card-border-color` | 카드 테두리 색상 | `var(--sf-outline-variant)` |
| `--sf-card-border-width` | 카드 테두리 두께 | `var(--sf-px)` |
| `--sf-card-radius` | 카드 모서리 반경 | `var(--sf-radius--surface)` |
| `--sf-card-padding-block` | 콘텐츠 위아래 여백 | `var(--sf-space-2)` |
| `--sf-card-padding-inline` | 콘텐츠 좌우 여백 | `min(var(--sf-space-2), 8%)` |
| `--sf-card-gap` | 카드 내부 블록 간격 | `var(--sf-content--space-text)` |
| `--sf-card-title-size` | 카드 제목의 글자 크기 | `var(--sf-heading-6--size)` |
| `--sf-card-title-weight` | 카드 제목의 글자 굵기 | `var(--sf-text--font-weight-6)` |

```css
.sf-card {
  --sf-card-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-card`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-card--radius` | `var(--sf-card-radius, var(--sf-radius--surface))` | `border-radius`, `border-start-start-radius`, `border-start-end-radius` |

## 관련 문서

- 레시피: [‘게시물 카드’](/ko/recipes/edit/record-card/), [‘타일형 개요’](/ko/recipes/notify/dashboard/), [‘설정 양식’](/ko/recipes/edit/settings-form/)
