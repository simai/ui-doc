---
title: "클립보드 복사"
description: "값이나 요소의 텍스트를 클립보드에 복사하고 결과를 알려 줍니다."
profile: reference
---

# 클립보드 복사

:badge[sf-clipboard]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

어떤 버튼이든 지정한 값이나 다른 요소의 텍스트를 클립보드에 복사할 수 있습니다. 명령어, 키, 주문 코드처럼 독자가 다른 곳에 옮길 내용 옆에 버튼을 배치하세요. 직접 선택할 수 있도록 원문도 표시하세요. 레이블과 툴팁을 갖춘 완성형 [복사 버튼](/ko/smart/actions/copy-button/)을 사용할 수도 있습니다. 여기서는 직접 버튼을 구성하는 속성을 설명합니다.

## 예제

:::example {id="components/clipboard/overview" label="명령어 복사"}
:::

## 마크업

위 예제는 아이콘 `sf-icon`와 복사 대상을 지정하는 속성이 있는 HTML `<button type="button">`입니다. 해당 속성이 있는 버튼은 별도의 복사 클래스 없이 동작합니다. 버튼 모양을 지정하려면 버튼 클래스를 추가하세요. 생략하면 브라우저 기본 버튼이 표시됩니다. 텍스트 옆에는 배경 없는 아이콘 버튼 `sf-icon-button sf-icon-button--icon sf-icon-button--plain`을 사용하세요.

- `data-sf-copy`에는 복사할 값을 직접 지정합니다(예: `data-sf-copy="ORD-2048"`).
- `data-sf-copy-target`은 텍스트 전체를 복사할 요소의 `#id`입니다. `<input>` 및 `<textarea>`에서는 `value`를 복사하고, 코드 블록에서는 줄 번호를 제외한 코드를 복사합니다. 복사 대상을 두 방식으로 동시에 지정하면 오류가 발생합니다.
- `sf-button` 및 `sf-button-icon`에서도 같은 속성을 사용할 수 있습니다.
- 텍스트가 없는 버튼에는 `aria-label`로 ‘주문 코드 복사’처럼 복사 대상을 명시하세요.
- `data-success`과 `data-error`로 결과 메시지를 지정합니다. 성공 메시지의 기본값은 ‘복사됨’입니다. 스크린 리더용 메시지는 `data-status="#id"`으로 지정한 요소에 표시되며, 지정하지 않으면 버튼 뒤에 보이지 않는 상태 영역이 생성됩니다.
- `data-duration`은 아이콘이 원래 모양으로 돌아갈 때까지의 시간입니다. 1,000~10,000밀리초를 지정할 수 있으며 기본값은 2,000입니다.

## 변형

### 스타일

복사에는 일반 버튼을 사용합니다. 텍스트 옆, 코드 블록 또는 입력 필드에는 [배경 없는 아이콘 버튼](/ko/components/actions/icon-buttons/#배경-없음) `sf-icon-button--plain`를 사용하세요. 배경은 없으며 기본 상태에서 흐린 아이콘이 호버 시 일반 색상, 누름 시 기본 강조색으로 바뀝니다. 도구 모음에서 다른 동작과 함께 배치할 때는 배경이 있는 아이콘 버튼이나 레이블이 있는 [버튼](/ko/components/actions/buttons/)을 사용할 수 있습니다. 복사 동작은 같습니다.

:::example {id="components/clipboard/appearance" label="스타일"}
:::

### 크기

크기는 사용하는 버튼의 클래스로 지정합니다. 아이콘 버튼은 공통 높이 체계의 `sf-icon-button--size-1/3`, `--size-1/2`, `--size-1`, `--size-2`, `--size-3`를 지원합니다. `1/2` 크기 텍스트 줄에는 `1/2` 크기 버튼을 사용하세요.

:::example {id="components/clipboard/sizes" label="복사 버튼 크기"}
:::

### 위치

`sf-clipboard--overlay` • [참조](#클래스)

`sf-clipboard--overlay`은 여러 줄 텍스트 블록의 위쪽 끝 모서리에 버튼을 고정합니다. 블록에는 `position: relative`(`relative` 유틸리티)가 필요합니다. 한 줄 명령어, 코드 또는 링크에는 `flex items-cross-center gap-1/2` 줄의 마지막 요소로 버튼을 넣어 텍스트 뒤에 배치하세요.

:::example {id="components/clipboard/position" label="블록 위와 텍스트 줄 안의 복사 버튼"}
:::

## 상태

### 클립보드 복사

클립보드에 쓰는 동안 스크립트는 버튼에 `aria-disabled="true"`을 설정해 중복 클릭을 무시합니다. 쓰기를 마치면 속성을 제거합니다.

복사 중에는 아이콘이 흐려지고 기본 커서가 표시되며 호버 및 누름 효과가 사라집니다. 포커스는 버튼에 유지됩니다.

:::example {id="components/clipboard/state-pending" label="클립보드 복사"}
:::

### 결과

성공하면 2초 동안 아이콘이 `check`로 바뀌고 스크린 리더는 `data-success`의 텍스트(기본값 ‘복사됨’)를 현재 안내가 끝난 뒤 읽습니다. 오류가 발생하면 아이콘이 `error`으로 바뀌고 버튼 위에 `data-error`의 텍스트가 표시됩니다. 브라우저가 쓰기를 허용하지 않으면 원문을 선택한 뒤 ‘선택됨 — Ctrl+C를 누르세요’(Mac은 ⌘C)라고 안내합니다. 주변 요소의 위치는 유지됩니다. 예제에서 두 버튼을 눌러 보세요. 두 번째 버튼에는 복사 대상이 없어 오류를 표시합니다.

:::example {id="components/clipboard/state-result" label="복사 성공 및 실패"}
:::

## 접근성

- 기본 HTML `<button>`을 사용하세요. 포커스를 받을 수 있고 Enter 또는 스페이스 키로 실행됩니다.
- 접근 가능한 이름에 대상을 포함하세요. 예를 들어 ‘복사’ 대신 ‘명령어 복사’를 사용합니다.
- 상태 영역에 `role="status"`, `aria-live="polite"` 및 `aria-atomic="true"`이 적용되어 스크린 리더가 결과를 읽어 줍니다.
- 레이블 없는 버튼의 이름은 호버 및 포커스 시 Framework 툴팁으로 표시됩니다. `title` 속성을 추가할 필요가 없습니다.
- 복사할 텍스트는 페이지에 표시되며 직접 선택할 수 있어야 합니다.
- 고대비 모드에서는 아이콘과 포커스 링이 시스템 색상을 사용합니다.
- 블록 위의 버튼은 끝 모서리에 배치되며 오른쪽에서 왼쪽으로 쓰면 반대편에 표시됩니다.

## JavaScript

스크립트는 페이지 로드 시 `data-sf-copy` 및 `data-sf-copy-target`가 있는 버튼을 초기화하고 나중에 추가된 버튼도 처리합니다. `SF.Clipboard` 객체는 세 함수를 제공합니다.

- `SF.Clipboard.bind(button)`은 버튼을 수동으로 초기화합니다.
- `SF.Clipboard.copy(button)`은 버튼을 클릭했을 때와 같은 방식으로 값을 복사합니다.
- `SF.Clipboard.unbind(button)`은 버튼의 복사 동작을 해제하고 자동으로 만든 상태 영역을 제거합니다.

보안 컨텍스트에서는 `navigator.clipboard`로 복사합니다. 사용할 수 없으면 임시로 숨겨진 필드를 사용합니다. 버튼 없이 같은 작업을 수행하려면 `SF.copyText`를 호출하세요.

버튼은 다음 버블링 이벤트를 발생시킵니다.

| 이벤트 | 발생 시점 | `detail` |
|:---|:---|:---|
| `sf:copy-success` | 클립보드에 값을 썼을 때 | `method`은 `native` 또는 `legacy`이며 `text`는 복사된 텍스트입니다. |
| `sf:copy-error` | 클립보드에 값을 쓰지 못했을 때 | `code`은 `missing_source`, `missing_target`, `ambiguous_source`, `empty_source` 또는 `denied`(브라우저가 쓰기를 허용하지 않음)입니다. |

예제 페이지는 두 이벤트를 구독하여 복사한 텍스트 또는 실패 원인을 버튼 아래에 표시합니다.

:::example {id="components/clipboard/events" label="복사 이벤트" preview=sandbox log="sf:copy-success sf:copy-error" log_open=true}
:::

컴포넌트는 `text`, `copy`, `done`, `error`, `label`, `size`, `type`, `scheme` 매개변수로 버튼을 만드는 `Copy` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`을 사용할 수 있으며, `SF.Loader.ready('Copy', callback)`은 등록된 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Copy', (Copy) => {
  const copy = new Copy({param: {copy: 'ORD-2048', label: '주문 코드 복사', done: '주문 코드가 복사되었습니다'}});
  document.querySelector('#order').append(copy.render());
}));
```

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 구성 요소 | `sf-clipboard-fallback`, `sf-clipboard-holder`, `sf-clipboard-name`, `sf-clipboard-result`, `sf-clipboard-status` |
| 수정자 | `sf-clipboard--overlay` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-clipboard`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-clipboard--box` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`의 값은 `var(--sf-ui-1/3--control-height)`입니다. | `--sf-clipboard--overlay-box`, `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-clipboard--icon` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`의 값은 `var(--sf-text-height-1/3)`입니다. | `--sf-clipboard--overlay-glyph`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-clipboard--overlay-box` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-clipboard--overlay`의 값은 `var(--sf-clipboard--box, var(--sf-ui-1--control-height))`입니다. | `top`, `inset-block-start`, `inset-inline-end` |
| `--sf-clipboard--overlay-glyph` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-clipboard--overlay`의 값은 `var(--sf-clipboard--icon, var(--sf-text-height-1))`입니다. | `inset-inline-end` |
| `--sf-clipboard--overlay-inset` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-clipboard--overlay`의 값은 `var(--sf-clipboard-overlay-inset, var(--sf-space-2))`입니다. | `top`, `inset-block-start`, `inset-inline-end` |

## 관련 문서

- [복사 버튼](/ko/smart/actions/copy-button/) Smart 컴포넌트는 다른 요소의 내용을 복사하고 결과를 알려 줍니다.
- [아이콘 버튼](/ko/components/actions/icon-buttons/)
- [코드 구문 강조](/ko/components/content/highlight/)
