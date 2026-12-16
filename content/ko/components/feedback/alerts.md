---
title: "알림"
description: "페이지 안에서 안내, 경고, 오류 또는 작업 결과를 강조합니다."
profile: reference
---

# 알림

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.3.5]{variant=outline scheme=on-surface size=1/2}

페이지나 특정 섹션의 상태를 안내, 경고, 오류 또는 결과로 전달합니다. 알림은 페이지 흐름 안에 배치합니다. 제품 전체의 상태에는 [알림 배너](/ko/smart/feedback/alert-bar/), 동작에 대한 짧은 피드백에는 [토스트 알림](/ko/components/feedback/toast/), 답을 선택해야 하는 질문에는 [확인 대화상자](/ko/smart/actions/confirm/)를 사용하세요.

## 예제

:::example {id="components/alerts/basic" label="정보 알림"}
:::

## 마크업

기본 구조는 `sf-alert` 안에 아이콘 `sf-icon`와 `sf-alert-wrap`을 두고, `sf-alert-content` 안에 `sf-alert-text` 및 `sf-alert-supporting-text`을 배치하는 것입니다.

- `sf-alert` 블록에 상태 클래스 하나와 스타일 클래스 하나를 지정합니다.
- `sf-alert-text`은 제목, `sf-alert-supporting-text`는 설명입니다. 글자 크기는 같고 제목은 중간 굵기를 사용합니다.
- 아이콘은 선택 사항이며 장식용이므로 `aria-hidden="true"`을 지정합니다.
- 동작 버튼은 `sf-alert-wrap` 안의 `sf-alert-buttons`에 넣고 닫기 버튼은 블록의 마지막 자식으로 배치합니다.

## 변형

### 상태

`sf-alert--neutral`, `sf-alert--info`, `sf-alert--success` • [참조](#클래스)

상태는 배경, 테두리, 텍스트 및 아이콘 색상을 정합니다. `sf-alert--neutral`, `sf-alert--info`, `sf-alert--success`, `sf-alert--warning`, `sf-alert--error`는 Framework의 공통 상태입니다. 일반 안내에는 `neutral`을 사용하고 나머지는 실제 상황에 맞게 선택하세요.

:::example {id="components/alerts/overview" label="알림 상태"}
:::

### 보기

`sf-alert--default`, `sf-alert--outlined`, `sf-alert--flat` • [참조](#클래스)

`sf-alert--default`은 배경과 테두리로 독립 메시지를 강조합니다. `sf-alert--outlined`는 테두리만 사용해 페이지에서 덜 두드러집니다. `sf-alert--flat`은 배경만 적용해 이미 바깥 컨테이너에 테두리가 있는 영역에 적합합니다. 같은 상황에서는 스타일을 일관되게 사용하세요.

:::example {id="components/alerts/appearance" label="알림 스타일"}
:::

### 동작

주요 동작은 크기 `1`, 낮은 높이 `sf-button--height-low`의 회색 톤 `sf-button--tonal sf-button--on-surface` 버튼입니다. 두 번째 동작은 같은 높이의 차분한 `sf-button--ghost sf-button--on-surface`를 사용합니다. 상태와 무관하게 버튼 배경은 같습니다. 닫기 버튼은 같은 낮은 높이의 `sf-icon-button--close`와 `sf-close--size-1`을 사용합니다. X 크기는 16px(휴대전화 14px)이고 테마 텍스트 색상의 64%를 사용합니다. 밝은 테마에서는 검은색, 어두운 테마에서는 흰색으로 상태와 스타일에 관계없이 일관되며 호버 시 알림 텍스트 색상을 따릅니다.

알림 너비가 충분하면 버튼이 텍스트와 같은 줄에 놓입니다. 버튼 하나는 36rem(576px)부터, 두 개는 48rem(768px)부터입니다. 좁으면 아래로 이동합니다. 긴 텍스트에는 `sf-alert--actions-under`을 지정해 항상 아래에 배치하세요. 아래에 놓였을 때 마지막 버튼 아래 여백은 상태 아이콘 위 여백과 같아 위아래가 균형을 이룹니다.

:::example {id="components/alerts/actions-layout" label="버튼 위치"}
:::

### 동작 전 설명

동작을 설명하려면 테두리만 있는 `sf-alert--info sf-alert--outlined` 알림을 사용하고 닫기 버튼과 동작 버튼은 생략하세요. 본문 링크는 ‘자세히 보기’ 같은 도움말에만 연결하며 알림 텍스트 색상을 사용합니다. 그 밖의 동작은 `sf-alert-buttons` 안에 버튼으로 넣습니다.

:::example {id="components/alerts/callout" label="동작 전 설명"}
:::

### 구성

제목만 필수입니다. 설명, 아이콘, 동작 버튼 및 닫기 버튼은 상황에 맞춰 추가하세요. 아이콘은 상태 색상을 따르고 `neutral`에서는 보조 텍스트 색상을 사용합니다. 크기 변형은 없으며 기본 본문 크기로 표시합니다.

:::example {id="components/alerts/composition" label="알림의 구성 요소"}
:::

## 접근성

- 동적으로 나타나는 일반 알림에는 `role="status"`, 긴급 오류에는 `role="alert"`를 지정하세요. 처음부터 페이지에 보이는 메시지에는 라이브 역할이 필요하지 않습니다.
- 의미는 텍스트로 전달하고 색상과 아이콘은 보조 수단으로 사용하세요.
- 닫기 버튼에는 `aria-label="알림 닫기"`로 접근 가능한 이름을 제공하세요.
- 닫을 때 알림 안에 포커스가 있으면 애플리케이션이 다음 적절한 요소로 옮겨야 합니다. 컴포넌트는 포커스를 가진 요소와 함께 블록을 제거합니다.

## JavaScript

스크립트는 `.sf-alert` 안의 클릭을 다음과 같이 처리합니다.

| 버튼 속성 | 진행 상황 |
|:---|:---|
| `data-action="값"` | 블록에서 `sf-alert-action` 이벤트가 발생하며 알림은 유지됩니다. |
| `data-close` | 블록에서 `sf-alert-close` 이벤트가 발생한 뒤 블록이 제거됩니다. |

예제에서 ‘다운로드’를 누르면 선택을 알리고 알림은 유지됩니다. X 버튼은 알림을 제거하며 이후 다시 표시할 수 있습니다.

두 이벤트 모두 버블링됩니다. `sf-alert-action`의 `detail`에는 `action`(속성값), `alert`, `trigger`가 포함되고 `sf-alert-close`에는 `alert`과 `trigger`이 포함됩니다. 비활성 버튼(`disabled` 또는 `aria-disabled="true"`)은 이벤트를 발생시키지 않습니다. 제거 시 블록에 `closing` 클래스와 모션 토큰이 적용되어 서서히 사라집니다. 동작 줄이기를 설정하면 즉시 제거합니다.

:::example {id="components/alerts/actions" label="다운로드 버튼이 있는 알림" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

동작 이벤트 구독

```js
document.addEventListener('sf-alert-action', (event) => {
  if (event.detail.action === 'download') startDownload();
});
```

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-alert` |
| 구성 요소 | `sf-alert-buttons`, `sf-alert-content`, `sf-alert-supporting-text`, `sf-alert-text`, `sf-alert-wrap` |
| 수정자 | `sf-alert--actions-under`, `sf-alert--default`, `sf-alert--error`, `sf-alert--flat`, `sf-alert--info`, `sf-alert--neutral`, `sf-alert--outlined`, `sf-alert--success`, `sf-alert--warning` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-alert`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-alert-background-color` | 알림 배경색 | `var(--sf-surface-container)`. 스타일과 상태에 따라 다릅니다. |
| `--sf-alert-border-color` | 테두리 색상 | `var(--sf-outline)`. 스타일과 상태에 따라 다릅니다. |
| `--sf-alert-color` | 텍스트 색상 | `var(--sf-on-surface)`. 스타일과 상태에 따라 다릅니다. |
| `--sf-alert-border-width` | 네 변의 테두리 두께 | `var(--sf-px)` |
| `--sf-alert-radius` | 모서리 반경 | `var(--sf-radius--surface)` |
| `--sf-alert-padding-inline` | 콘텐츠 앞뒤의 인라인 여백 | `calc(var(--sf-space-1) - var(--sf-alert-border-width, var(--sf-px)))` |
| `--sf-alert-padding-block` | 콘텐츠 위아래 여백입니다. 첫 줄은 낮은 컨트롤 높이의 프레임 안에 놓입니다. | `var(--sf-space-1/2)` |
| `--sf-alert-gap` | 아이콘, 텍스트 및 버튼 사이 간격 | `var(--sf-space-1/2)` |

```css
.sf-alert {
  --sf-alert-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-alert`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-alert--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`의 값은 `var(--sf-alert-background-color, var(--sf-surface-container))`입니다. | `background-color` |
| `--sf-alert--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`의 값은 `var(--sf-alert-border-color, var(--sf-outline))`입니다. | `border-color` |
| `--sf-alert--color` | `var(--sf-alert-color, var(--sf-on-surface))` | `color`, `--sf-alert-supporting-text--color`, `--sf-alert-text--color`, `--sf-close-icon--background-color` |
| `--sf-alert--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-inline-end` |
| `--sf-alert--opacity` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert.closing`의 값은 `0`입니다. | `opacity` |
| `--sf-alert-buttons--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-buttons`의 값은 `transparent`입니다. | `background-color` |
| `--sf-alert-buttons--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-buttons`의 값은 `var(--sf-gap--actions)`입니다. | `gap` |
| `--sf-alert-content--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-content`의 값은 `transparent`입니다. | `background-color` |
| `--sf-alert-content--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-content`의 값은 `var(--sf-0)`입니다. | `gap` |
| `--sf-alert-supporting-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-supporting-text`의 값은 `var(--sf-alert--color)`입니다. | `color` |
| `--sf-alert-supporting-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-supporting-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-alert-supporting-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-supporting-text`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-alert-supporting-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-supporting-text`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-alert-supporting-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-supporting-text`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-alert-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-text`의 값은 `var(--sf-alert--color)`입니다. | `color` |
| `--sf-alert-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-alert-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-text`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-alert-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-text`의 값은 `var(--sf-font-weight-medium)`입니다. | `font-weight` |
| `--sf-alert-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-text`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-alert-wrap--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-wrap`의 값은 `transparent`입니다. | `background-color` |
| `--sf-alert-wrap--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-alert .sf-alert-wrap`의 값은 `var(--sf-space-1/2)`입니다. | `gap` |

## 관련 문서

- [토스트 알림](/ko/components/feedback/toast/)
- [알림 Smart 컴포넌트](/ko/smart/feedback/alert/)
