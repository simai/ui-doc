---
title: "모달 대화상자"
description: "페이지 위에서 한 가지 작업에 집중하게 하고 작업이 끝나면 원래 위치로 돌아갑니다."
profile: reference
---

# 모달 대화상자

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

모달 대화상자는 동작 확인이나 짧은 양식 작성처럼 중요한 작업 하나를 페이지 위에 표시합니다. 열려 있는 동안 배경 페이지는 조작할 수 없습니다. 긴 독립 작업은 별도 페이지에, 선택이 필요 없는 메시지는 [토스트 알림](/ko/components/feedback/toast/)에 표시하세요.

## 예제

:::example {id="components/modal/overview" label="게시 확인 대화상자"}
:::

## 마크업

컴포넌트 스크립트가 매개변수로 대화상자를 구성하므로 페이지 마크업에는 열기 버튼만 있으면 됩니다. 예제 코드는 JavaScript 탭에서 확인하세요.

- `data-sf-modal-open="<id>"` 속성이 있는 버튼은 해당 `id`의 대화상자를 열고 내부의 `data-sf-modal-close="<id>"` 버튼은 닫습니다.
- 대화상자는 `dialog` 역할의 `sf-modal` 블록, 배경 오버레이, 패널 및 표면으로 구성됩니다. 표면 안에는 제목 `sf-modal-header-content`와 닫기 버튼 `sf-modal-close-button`이 있는 헤더 `sf-modal-header`, 이어서 스크롤 가능한 본문 `sf-modal-body`을 배치합니다.
- `html`, `text` 매개변수나 `contentNodes` 노드로 내용을 전달하세요. 응답 버튼은 `footerNodes` 노드로 푸터에 넣으며 이때 본문은 `contentNodes`로 전달합니다. 주요 응답을 줄 시작에 먼저 배치하고 차분한 ‘취소’ 버튼을 옆에 놓으세요. 간격은 8px이며 조밀한 모드에서는 4px입니다.
- 가운데 대화상자는 그림자가 있는 오버레이 표면입니다. 제목은 콘텐츠 위에 놓이고 모서리의 닫기 기호는 [닫기 버튼](/ko/components/actions/close/)입니다.

## 변형

### 위치

`position`은 위치를 지정하며 기본값은 `center`이고 `top`도 지원합니다. 화면 가장자리에서 들어오는 사이드 패널과 하단 시트에는 [사이드 패널](/ko/smart/overlays/drawer/) `<sf-drawer>`를 사용합니다. 이전 이름인 `left`, `right`, `inline-start`, `inline-end`, `bottom`은 2027년 1월 1일까지 지원되며 `SF.deprecations`에 한 번 기록됩니다.

:::example {id="components/modal/positions" label="가운데 및 위쪽"}
:::

### 배경

기본 배경 오버레이는 검은색 64%입니다. 여러 창이 겹쳐도 배경은 하나만 표시합니다. `overlayPreset: 'focus'`은 배경 페이지를 약하게 흐리게 합니다. `blur: true`와 강도 `'small'`, `'medium'`, `'large'`는 2027년 1월 1일까지 지원하는 이전 이름입니다. `overlay: false`은 어두운 오버레이를 없애 페이지가 그대로 보이지만 배경 조작은 계속 차단됩니다.

:::example {id="components/modal/backdrop" label="어두운 배경, 배경 흐림 및 오버레이 없음"}
:::

### 크기

`size`의 크기 이름으로 너비를 설정합니다. `question`는 질문용 28rem, 기본 `form`은 필드 5~7개 정도의 짧은 작업용 36rem, `wide`는 읽기·표·비교용 48rem, `full`는 전체 화면입니다. 32rem 미만의 휴대전화에서는 가운데 대화상자가 화면 너비의 하단 시트로 바뀌고 응답 버튼들이 한 줄을 나눠 씁니다. `wide`과 `full`, 세 개를 초과하는 필드가 있는 양식은 전체 화면이 됩니다. 직접 크기를 지정하려면 `width` 및 `height`에 CSS 길이를 사용하세요.

:::example {id="components/modal/size" label="대화상자 question, form, wide 및 full"}
:::

## 접근성

- 창에는 `role="dialog"`과 `aria-modal="true"`를 지정하고 `aria-labelledby`로 제목 `title`을 가리켜 이름을 제공합니다. 제목은 작업을 설명해야 합니다.
- 창이 열리면 포커스가 안으로 이동하며 Tab과 Shift+Tab은 밖으로 나가지 않습니다. `aria-modal="true"`은 스크린 리더에 배경 페이지를 사용할 수 없음을 알립니다. 닫으면 창을 열었던 요소로 포커스가 돌아갑니다.
- Escape, 배경 클릭 또는 닫기 버튼으로 창을 닫습니다. 여러 창이 열렸다면 Escape는 맨 위의 창만 닫습니다.
- 닫기 버튼에는 페이지 언어(`<html>` 또는 가장 가까운 상위 요소의 `lang`)로 ‘닫기’가 지정됩니다. 이름을 별도로 지정할 필요가 없습니다.
- `unclose: true`은 위의 세 닫기 방법을 모두 끕니다. 사용자 결정이 필수인 경우에만 사용하고 창 안에 작업을 끝낼 버튼을 반드시 제공하세요.
- 창이 열려 있는 동안 페이지 스크롤이 잠깁니다. 스크롤바 공간을 유지하므로 콘텐츠가 밀리지 않습니다.

## JavaScript

컴포넌트는 `Modal` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있으며 `SF.Loader.ready('Modal', callback)`는 등록된 클래스를 전달합니다. 생성자는 창을 즉시 페이지에 추가하고 `id`로 등록합니다. 이 시점부터 `data-sf-modal-open` 트리거가 동작합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Modal', (Modal) => {
  const modal = new Modal({
    id: 'delete-project',
    param: {title: '프로젝트 삭제?', text: '이 작업은 되돌릴 수 없습니다.', position: 'center'},
  });
  document.querySelector('#delete').addEventListener('click', () => modal.open());
}));
```

매개변수(`param`)

| 매개변수 | 설정 대상 |
|:---|:---|
| `title`, `text`, `html` | 제목 및 내용 |
| `contentNodes`, `headerNodes`, `footerNodes` | 본문, 헤더 및 푸터용 DOM 노드 |
| `size`, `position`, `width`, `height`, `fullscreen` | 크기 및 위치 |
| `overlay`, `overlayPreset` | 창 뒤의 배경입니다. `blur`은 `focus` 프리셋의 이전 이름입니다. |
| `unclose`, `showClose`, `closeOnEsc`, `closeOnOverlay` | 닫기 방식 |
| `container` | 대화상자가 덮을 블록입니다. 선택자(`'#stage'`)나 요소를 전달합니다. 아래 예제를 참고하세요. |
| `open` | 생성 즉시 열기 |
| `mode`, `src`, `preload` | `mode: 'ajax'` 또는 `'iframe'`는 `src` 주소에서 콘텐츠를 불러옵니다. |
| `display: 'inline'` | 페이지 흐름 안에 `region` 역할로 삽입하는 창입니다. 배경 오버레이, 포커스 제한 및 스크롤 잠금 없이 `root` 요소에 삽입됩니다. |
| `beforeOpen`, `afterOpen`, `beforeClose`, `afterClose` | 콜백 함수입니다. `before…`에서 `false`을 반환하면 전환을 취소합니다. |

**블록 안의 대화상자.** 기본 창은 브라우저 뷰포트 전체를 덮고 페이지 스크롤을 잠급니다. `param.container`을 지정하면 해당 블록만 덮습니다. 블록에 `data-sf-overlay-container` 속성이 없으면 추가하고 `contain: layout`을 적용하며 페이지는 계속 스크롤됩니다. `container`가 없고 `data-sf-overlay-container`가 있는 블록 안에 포커스가 있으면 해당 블록을 덮습니다. `open()`을 호출할 때마다 다시 결정하므로 특정 블록에 고정하려면 `container`을 직접 전달하세요. 그 밖의 영역은 기존대로 동작합니다. [`<sf-modal>` Smart 대화상자](/ko/smart/overlays/modal/#블록-내부의-대화상자)도 같은 방식으로 블록을 사용합니다.

```js
const modal = new Modal({
  id: 'preview',
  param: {container: '#editor-pane', title: '미리보기', text: '편집기 영역만 덮는 대화상자.'},
});
```

인스턴스 메서드는 `open({animate})`, `close()`, `toggle()`, 불러올 콘텐츠를 위한 `setSrc(url)` 및 `reloadContent()`, `setOverlay(value)`, `destroy()`입니다. `Modal.registry`에서 `id`로 인스턴스를 찾을 수 있습니다. 콘텐츠가 도착하기 전에는 크기 3의 [스피너](/ko/components/feedback/spinner/)과 페이지 언어에 맞는 로딩 안내(영어 ‘Loading…’ 등)를 표시합니다. 로딩 블록은 `aria-label`에 해당 레이블이 지정된 `role="status"` 영역입니다. 미리 로드하는 중(`preload`)에 창을 열어도 같은 상태를 표시합니다. `iframe`를 로드하지 못하면 내장 페이지를 불러올 수 없다고 안내합니다. 문구는 `sf-modal` 사전([인터페이스 언어](/ko/guide/size-and-type/language/))에서 가져오므로 언어 등록 한 번으로 클래스 기반 창과 `<sf-modal>`에 함께 적용됩니다.

이벤트는 창 블록에서 발생해 버블링되며 `window`에도 전달됩니다. 전환 전 `modal:before-open`와 `modal:before-close`은 블록에서 `preventDefault()`로 취소할 수 있습니다. 전환 후에는 `modal:after-open`와 `modal:after-close`, 콘텐츠를 불러오기 전후에는 `modal:before-content-upload`과 `modal:after-content-upload`이 발생합니다. `detail`에는 `modal`, `id`, `isOpen`가 포함됩니다.

예제에서는 이름을 변경하고 저장하지 않은 상태에서 닫기 버튼, Escape 또는 배경 클릭으로 닫으려 하면 페이지가 `modal:before-close`을 취소합니다.

:::example {id="components/modal/before-close" label="저장하지 않은 변경 사항이 있는 창" preview=sandbox log="modal:before-close modal:after-close" log_open=true}
:::

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-modal` |
| 구성 요소 | `sf-modal-close-button`, `sf-modal-close-button--inline-end`, `sf-modal-focus-guard`, `sf-modal-footer`, `sf-modal-header`, `sf-modal-header-action`, `sf-modal-header-content`, `sf-modal-hide-button`, `sf-modal-hide-button--inline-end`, `sf-modal-hide-icon`, `sf-modal-loading`, `sf-modal-skeleton`, `sf-modal-skeleton-line`, `sf-modal-spinner`, `sf-modal-surface`, `sf-modal-surface--elevated`, `sf-modal-title` |
| 수정자 | `sf-modal--inline` |
| 크기 | `sf-modal--size-form`, `sf-modal--size-question`, `sf-modal--size-wide` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-modal-surface`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-modal-background-color` | 패널 배경색입니다. 배경 오버레이에는 별도 색상이 적용됩니다. | `var(--sf-surface-popup)`. 스타일에 따라 다릅니다. |
| `--sf-modal-border-color` | 패널 테두리 색상 | `var(--sf-outline-variant, transparent)` |
| `--sf-modal-border-width` | 패널의 네 변 테두리 두께 | `var(--sf-border-width, var(--sf-px))` |
| `--sf-modal-radius` | 패널의 모서리 반경입니다. 전체 화면 패널은 직각을 유지합니다. | `var(--sf-radius--surface)` |
| `--sf-modal-padding-inline` | 패널의 인라인 시작 및 끝 여백입니다. 창의 `surface-padding` 속성이 우선합니다. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-padding-block` | 패널 위아래 여백입니다. 창의 `surface-padding` 속성이 우선합니다. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-gap` | 헤더, 본문 및 푸터 사이 간격 | `var(--sf-space-1)` |
| `--sf-modal-footer-gap` | 푸터 끝에 배치한 동작 사이 간격 | `var(--sf-gap--actions)` |

```css
.sf-modal-surface {
  --sf-modal-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-modal`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-modal--body-inset` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `[data-sf-modal-surface]`의 값은 `var(--sf-focus-room)`입니다. | `--sf-modal--body-outset`, `padding`, `--sf-modal--padding-end`, `--sf-modal-surface-padding`, `--sf-modal-surface-gap`, `padding-inline`, `gap`, `padding-bottom`, `padding-block-end`, `padding-block`, `margin-bottom`, `margin-block-end` |
| `--sf-modal--body-outset` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `[data-sf-modal-surface]`의 값은 `0`입니다. | `margin-left`, `margin-right`, `margin-inline` |
| `--sf-modal--frame` | 기본값 없음. 수정자가 설정합니다. 설정 예: `.sf-modal-surface`: `var(--sf-space-2)` | `margin-top`, `margin-block`, `--sf-bar--inset`, `margin-inline`, `margin-block-start`, `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `--sf-modal-surface-padding`, `padding-top`, `padding-block-start`, `padding-inline`, `padding-bottom`, `padding-block-end`, `padding-block`, `padding-inline-end`, `padding-inline-start`, `--sf-modal--body-outset`, `--sf-modal--question-block`, `--sf-modal--question-inline`, `--sf-modal--padding-end`, `padding` |
| `--sf-modal--frame-block` | 기본값 없음. 수정자가 설정합니다. 설정 예: `.sf-modal-surface`: `var(--sf-modal-padding-block, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `margin-top`, `margin-block-start`, `--sf-modal-surface-padding`, `--sf-modal--question-block` |
| `--sf-modal--frame-inline` | 기본값 없음. 수정자가 설정합니다. 설정 예: `.sf-modal-surface`: `var(--sf-modal-padding-inline, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `--sf-bar--inset`, `margin-left`, `margin-right`, `margin-inline`, `--sf-modal-surface-padding`, `--sf-modal--body-outset`, `--sf-modal--question-inline`, `padding` |
| `--sf-modal--padding-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal--size-question [data-sf-modal-surface]`의 값은 `max(0px, calc(var(--sf-modal--question-block) - var(--sf-modal--body-inset)))`입니다. | `padding-bottom`, `padding-block-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-block` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal--size-question [data-sf-modal-surface]`의 값은 `var(--sf-modal--frame-block)`입니다. | `--sf-modal--padding-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-inline` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal--size-question [data-sf-modal-surface]`의 값은 `var(--sf-modal--frame-inline)`입니다. | `--sf-modal-surface-padding` |
| `--sf-modal-close-right` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-close-button`의 값은 `var(--sf-space-1/3)`입니다. | `inset-inline-end` |
| `--sf-modal-close-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-close-button`의 값은 `var(--sf-space-1/3)`입니다. | `top` |
| `--sf-modal-header-gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-header`의 값은 `var(--sf-space-1)`입니다. | `gap` |
| `--sf-modal-hide-right` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-hide-button`의 값은 `var(--sf-space-2)`입니다. | `inset-inline-end` |
| `--sf-modal-hide-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-hide-button`의 값은 `var(--sf-space-1/3)`입니다. | `top` |
| `--sf-modal-iframe-min-height` | `var(--sf-g2)` | — |
| `--sf-modal-overlay-background` | `var(--sf-scrim-color)` | `background-color` |
| `--sf-modal-overlay-opacity` | `var(--sf-scrim-opacity, 1)` | `opacity` |
| `--sf-modal-skeleton--bar` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-skeleton`의 값은 `calc(var(--sf-text-size-1) * 0.727)`입니다. | `height`, `block-size`, `margin-top`, `margin-block-start` |
| `--sf-modal-surface-bg` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-surface`의 값은 `var(--sf-modal-background-color, var(--sf-surface-area))`입니다. | `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-modal-surface-border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-surface`의 값은 `var(--sf-modal-border-color, var(--sf-outline-variant, transparent))`입니다. | `border` |
| `--sf-modal-surface-border-style` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-surface`의 값은 `solid`입니다. | `border` |
| `--sf-modal-surface-border-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-surface`의 값은 `var(--sf-modal-border-width, var(--sf-border-width, var(--sf-px)))`입니다. | `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `border` |
| `--sf-modal-surface-gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-surface`의 값은 `var(--sf-modal-gap, var(--sf-space-1))`입니다. | `margin-bottom`, `margin-block`, `gap` |
| `--sf-modal-surface-padding` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-surface`의 값은 `var(--sf-modal--frame-block) var(--sf-modal--frame-inline)`입니다. | `padding` |
| `--sf-modal-surface-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-surface`의 값은 `var(--sf-modal-radius, var(--sf-radius--surface))`입니다. | `border-radius` |
| `--sf-modal-surface-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-modal-surface`의 값은 `var(--sf-shadow-flat)`입니다. | `box-shadow` |

## 관련 문서

- [모달 Smart 컴포넌트](/ko/smart/overlays/modal/)
- [토스트 알림](/ko/components/feedback/toast/)
