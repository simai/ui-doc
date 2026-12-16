---
title: "토스트 알림"
description: "작업을 방해하지 않고 인터페이스 위에 결과를 짧게 표시합니다."
profile: reference
---

# 토스트 알림

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

토스트는 작업 결과를 인터페이스 위에 짧게 표시합니다. 사용자는 계속 작업할 수 있습니다. 페이지에 계속 남길 안내에는 [알림](/ko/components/feedback/alerts/)를, 응답이 필요한 확인에는 [모달 대화상자](/ko/components/overlays-media/modal/)를 사용하세요.

## 예제

:::example {id="components/toast/basic" label="성공 메시지"}
:::

## 마크업

위 예제의 기본 구조는 `sf-toast` → 아이콘 `sf-icon`와 `sf-toast-container` → `sf-toast-wrap` → `sf-toast-text`와 `sf-toast-supporting-text`입니다. 작업 버튼은 `sf-toast-wrap` 뒤의 `sf-toast-bottom` 안에, 닫기 버튼은 블록의 마지막 자식으로 넣습니다.

- `sf-toast` 블록에 상태 클래스 하나를 지정하세요.
- `sf-toast-text`는 메시지 제목, `sf-toast-supporting-text`는 설명입니다. 제목만 필수입니다.
- 아이콘은 선택 사항입니다. 장식용이며 상태 색상을 따릅니다.
- 작업 버튼은 `sf-toast-bottom` 안에 넣는 은은한 회색 `sf-button--tonal sf-button--on-surface`입니다. 크기는 `1`, 낮은 높이는 `sf-button--height-low`입니다. 메시지가 24rem보다 넓고 버튼이 하나면 텍스트와 같은 줄에, 더 좁거나 버튼이 두 개면 아래에 표시됩니다. `sf-toast--actions-under`는 너비와 관계없이 버튼을 텍스트 아래에 둡니다.
- 닫기 버튼은 컴포넌트 스크립트가 구성하는 것과 동일한 `sf-icon-button--close`입니다. 크기 `1`, 낮은 높이 `sf-icon-button--height-low`, 닫기 아이콘 `sf-close--size-1`를 사용합니다.
- 컴포넌트는 메시지 한 개를 관리합니다. 표시 위치, 순서, 동시에 표시할 개수는 애플리케이션 컨테이너에서 결정합니다.

## 변형

### 상태

`sf-toast--neutral`, `sf-toast--info`, `sf-toast--success` • [참조](#클래스)

`sf-toast--neutral`, `sf-toast--info`, `sf-toast--success`, `sf-toast--warning`, `sf-toast--error`는 프레임워크 공통 상태입니다. 상태가 배경, 테두리, 텍스트, 아이콘 색상을 결정합니다. 메시지의 의미에 맞는 상태를 선택하세요.

:::example {id="components/toast/overview" label="메시지 상태"}
:::

### 표시 시간

`data-duration` 속성이 없으면 메시지는 닫을 때까지 남습니다. `data-duration`는 자동으로 닫기까지의 시간을 밀리초 단위로 지정합니다. 포인터나 포커스가 안에 있으면 타이머가 멈춥니다. 경고와 오류는 `data-duration`를 지정해도 사용자가 직접 닫아야 합니다. 작업 버튼이 있는 메시지도 읽고 조작할 시간을 확보하도록 유지하세요.

:::example {id="components/toast/lifetime" label="표시 시간"}
:::

## 접근성

- 동적으로 나타나는 일반 결과에는 `role="status"`를, 긴급 오류에는 `role="alert"`를 지정하세요. 처음부터 페이지에 있는 메시지에는 라이브 영역 역할이 필요 없습니다.
- 의미는 텍스트로 전달하고 색상과 아이콘은 보조 수단으로 사용하세요.
- 닫기 버튼에는 `aria-label="메시지 닫기"`로 접근 가능한 이름을 제공하세요.
- 자동으로 사라지는 메시지에는 필수 단계나 진행에 필요한 정보를 넣지 마세요.
- 닫을 때 메시지 안에 포커스가 있으면 애플리케이션에서 다음 적절한 요소로 옮기세요. 컴포넌트는 포커스가 있는 요소까지 블록과 함께 제거합니다.

## JavaScript

컴포넌트 스크립트는 처음 로드한 페이지와 이후 추가된 마크업에서 `.sf-toast` 블록을 찾아 내부 클릭을 처리합니다.

| 버튼 속성 | 진행 상황 |
|:---|:---|
| `data-action="값"` | 블록에서 `sf-toast-action` 이벤트가 발생하고 메시지는 남습니다. |
| `data-close` | 블록에서 `sf-toast-close` 이벤트가 발생한 뒤 블록이 제거됩니다. |

두 이벤트 모두 버블링합니다. `sf-toast-action`의 `detail`에는 `action`(속성값), `toast`, `trigger`가 들어갑니다. `sf-toast-close`에는 `toast`과 `trigger`가 들어가고, 시간이 지나 닫히면 `trigger`는 `null`입니다. 비활성 버튼(`disabled` 또는 `aria-disabled="true"`)은 이벤트를 발생시키지 않습니다. 제거할 때 `closing` 클래스를 붙여 서서히 숨기며, 시스템이 동작 줄이기를 설정하면 즉시 제거합니다. 실제 작업은 애플리케이션이 수행합니다.

:::example {id="components/toast/actions" label="실행 취소 작업이 있는 메시지"}
:::

`SF.Toast` 함수

| 함수 | 동작 |
|:---|:---|
| `SF.Toast.show(target, options)` | 메시지를 구성해 `target`(요소 또는 선택자)의 끝에 추가하고 블록을 반환합니다. |
| `SF.Toast.create(options)` | 메시지 블록을 구성해 반환합니다. 페이지에는 추가하지 않습니다. |
| `SF.Toast.dismiss(toast)` | `data-close` 버튼과 같은 방식으로 메시지를 닫습니다. |

```js
SF.Toast.show('#toasts', {
  status: 'success',
  title: '링크를 복사했습니다',
  duration: 5000,
  role: 'status',
  closeLabel: '메시지 닫기',
});
```

매개변수는 `status`, `icon`(아이콘 이름), `title`, `supportingText`, `actionText`와 `action`(작업 버튼과 값), `actions`(버튼 최대 두 개를 담는 `{text, action}` 목록), `link`(`{text, href, target}`로 이동하는 링크 버튼 하나로, 지정하면 `actions`를 무시), `actionsLayout`(`auto` 또는 `under`), `closable`(기본값 `true`), `closeLabel`, `duration`(경고와 오류에는 적용되지 않음), `role`(`status` 또는 `alert`)입니다. `status`에는 공통 상태 `neutral`, `info`, `success`, `warning`, `error`를 지정합니다. 알 수 없는 값은 중립 메시지를 만듭니다. 컴포넌트는 같은 매개변수를 받는 `Toast` 클래스도 등록하며, `SF.Loader.ready('Toast', callback)`는 `sf-loader-init` 이벤트 후 이 클래스를 전달합니다.

### 페이지 알림

일시적으로 나타나는 메시지는 컴포넌트 옆에 직접 추가하지 말고 `SF.notify`로 표시하세요. 모든 메시지가 페이지의 공통 알림 영역에 표시됩니다.

### 페이지 알림 예제

:::example {id="components/toast/notify" label="페이지의 성공 및 오류 알림"}
:::

### 알림 매개변수

```js
const handle = SF.notify({
  status: 'success',         // neutral, info, success, warning, error
  title: '충전이 완료되었습니다',
  text: '1분 이내에 잔액에 반영됩니다.',
  action: {label: '열기', onSelect: (record) => {}}, // 또는 actions: 최대 두 개
  duration: 5000,            // 0 — 직접 닫을 때까지 유지. 매개변수를 생략하면 — 5 초; warning 및 error — 항상 직접 닫을 때까지 유지
  source: 'billing',         // 메시지를 발생시킨 주체
  key: 'topup:42',           // 키가 같은 메시지는 하나로 집계합니다
});
handle.close();
```

- 알림 영역은 뷰포트 가장자리의 최상단 레이어에 놓이며 기본 위치는 하단의 줄 끝입니다. 열린 모달보다 위에 있으므로 대화상자를 닫지 않고 오류를 표시할 수 있습니다. `SF.notifications.configure({placement: 'top-end', max: 4})`로 모서리(`top-start`, `top-end`, `bottom-start`, `bottom-end`)와 동시에 보이는 메시지 수를 지정합니다.
- 새 메시지가 맨 앞에 놓이고 이전 두 메시지는 뒤로 갈수록 좁게 겹쳐 보입니다. 포인터를 올리거나 포커스를 주거나 터치하면 목록으로 펼쳐지고 타이머는 멈춥니다. Escape는 포커스된 메시지를 닫고 다음 메시지로 포커스를 이동합니다. `SF.notifications.configure({layout: 'list'})` 설정은 처음부터 목록으로 표시합니다. 최대 네 개까지 동시에 표시하고 나머지는 대기합니다. 키가 같거나 상태·제목·본문이 같은 메시지가 다시 오면 새 메시지를 추가하는 대신 `×2` 카운터를 올립니다.
- `duration`를 생략하면 메시지는 5초간 표시됩니다. 경고와 오류는 `duration`를 설정해도 자동으로 사라지지 않습니다. 포인터나 포커스가 메시지 안에 있으면 타이머가 멈춥니다.
- `action` 또는 `actions`로 `{label, onSelect}` 버튼을 두 개까지 지정합니다. `href`(`{label: '주문 열기', href: '/orders/42'}`)가 있는 단일 작업은 작업 위치에 표시되는 링크 버튼입니다.
- 오류는 즉시 알리고(`role="alert"`), 다른 상태는 현재 안내가 끝난 뒤 알립니다(`role="status"`).
- 각 메시지를 표시하기 전에 문서에서 `sf-notification` 이벤트가 발생합니다. `detail`에는 `id`, `status`, `title`, `text`, `source`, `time`가 들어갑니다. 알림 센터는 이때 기록을 남깁니다. `preventDefault()`로 이벤트를 취소하면 기록은 유지하고 메시지 표시만 건너뜁니다. `SF.notifications.history()`는 페이지의 최근 기록 50개를 반환합니다.

`SF.notify`를 처음 호출할 때 메시지 컴포넌트를 로드합니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-toast` |
| 구성 요소 | `sf-toast-bottom`, `sf-toast-container`, `sf-toast-supporting-text`, `sf-toast-text`, `sf-toast-wrap` |
| 수정자 | `sf-toast--actions-under`, `sf-toast--error`, `sf-toast--info`, `sf-toast--neutral`, `sf-toast--success`, `sf-toast--warning` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-toast`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-toast-background-color` | 알림 표면 위에 겹치는 배경색입니다. `sf-toast--neutral`, `sf-toast--info` 등의 상태 클래스가 설정합니다. 상태가 없으면 배경 레이어가 없어 이 변수도 적용되지 않습니다. | `var(--sf-surface-container)`. 상태에 따라 다릅니다. |
| `--sf-toast-color` | 제목과 설명 텍스트의 색상입니다. | `var(--sf-on-surface)`. 상태에 따라 다릅니다. |
| `--sf-toast-border-color` | 테두리 색상 | `var(--sf-outline-variant)` |
| `--sf-toast-border-width` | 네 변의 테두리 두께 | `var(--sf-px)` |
| `--sf-toast-radius` | 모서리 반경 | `var(--sf-radius--surface)` |
| `--sf-toast-padding-inline` | 콘텐츠 앞뒤의 인라인 여백 | `calc(var(--sf-space-1) - var(--sf-toast-border-width, var(--sf-px)))` |
| `--sf-toast-padding-block` | 콘텐츠 위아래 여백입니다. 첫 줄은 낮은 컨트롤 높이의 프레임 안에 놓입니다. | `var(--sf-space-1/2)` |
| `--sf-toast-gap` | 아이콘, 텍스트, 닫기 버튼 사이의 간격입니다. | `var(--sf-space-1/2)` |

```css
.sf-toast {
  --sf-toast-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-toast`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-toast--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:is(.sf-toast--neutral, .sf-toast--default)`의 값은 `var(--sf-toast-background-color, var(--sf-surface-container))`입니다. | `background-image` |
| `--sf-toast--content-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:is(.sf-toast--neutral, .sf-toast--default)`의 값은 `var(--sf-toast-color, var(--sf-on-surface))`입니다. | `--sf-close-icon--background-color`, `color`, `--sf-button-close--ink` |
| `--sf-toast--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-block-start`, `margin-inline-end`, `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end` |
| `--sf-toast-bottom--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast .sf-toast-bottom`의 값은 `transparent`입니다. | `background-color` |
| `--sf-toast-container--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast .sf-toast-container`의 값은 `transparent`입니다. | `background-color` |
| `--sf-toast-container--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast .sf-toast-container`의 값은 `var(--sf-space-1/2)`입니다. | `gap` |
| `--sf-toast-supporting-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-supporting-text`의 값은 `var(--sf-toast-color, var(--sf-on-surface))`입니다. | `color` |
| `--sf-toast-supporting-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast .sf-toast-supporting-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-toast-supporting-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast .sf-toast-supporting-text`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-toast-supporting-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast .sf-toast-supporting-text`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-toast-supporting-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast .sf-toast-supporting-text`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-toast-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-text`의 값은 `var(--sf-toast-color, var(--sf-on-surface))`입니다. | `color` |
| `--sf-toast-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast .sf-toast-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-toast-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast .sf-toast-text`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-toast-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast .sf-toast-text`의 값은 `var(--sf-font-weight-medium)`입니다. | `font-weight` |
| `--sf-toast-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast .sf-toast-text`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-toast-wrap--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast .sf-toast-wrap`의 값은 `transparent`입니다. | `background-color` |
| `--sf-toast-wrap--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-toast .sf-toast-wrap`의 값은 `var(--sf-0)`입니다. | `gap` |

## 관련 문서

- [알림](/ko/components/feedback/alerts/)
- [스마트 토스트 컴포넌트](/ko/smart/feedback/toast/)
