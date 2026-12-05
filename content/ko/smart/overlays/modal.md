---
title: "모달 창"
description: "페이지 위에서 작업 하나를 처리하고 닫으면 원래 페이지로 돌아갑니다."
profile: reference
---

# 모달 창

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.11.4]{variant=outline scheme=on-surface size=1/2}

확인, 짧은 폼, 상세 정보처럼 범위가 명확한 작업 하나를 페이지 위에 표시합니다. 열려 있는 동안 뒤의 페이지는 사용할 수 없고 포커스는 대화상자 안에 머물다가 닫으면 원래 위치로 돌아갑니다. 작업의 의미와 데이터는 앱이 정합니다. 독립적이고 긴 절차에는 별도 페이지가 적합합니다.

클래스 기반 구현은 [모달 창](/ko/components/overlays-media/modal/)입니다. `<sf-modal>` 태그 없이 컴포넌트 스크립트가 매개변수로 창을 만듭니다.

## 예제

:::example {id="components/modal/smart-overview" label="결과"}
:::

## 마크업

`modal-id`, 제목, 슬롯 콘텐츠를 지정합니다. 버튼은 별도 스크립트 없이 창을 엽니다.

```html
<button type="button" data-sf-modal-open="confirm">삭제</button>
<sf-modal modal-id="confirm" heading="프로젝트 삭제?" size="question">
  <p slot="content">프로젝트를 삭제하면 복원할 수 없습니다.</p>
  <button slot="footer" type="button" data-sf-modal-close>취소</button>
</sf-modal>
```

여는 요소의 `data-sf-modal-open`에 창의 `modal-id` 값을 지정합니다. 내부 버튼은 `data-sf-modal-close`으로 해당 인스턴스를 닫습니다. 콘텐츠는 `header`, `content`, `footer` 슬롯에 넣고 기본 제목은 `heading`에 지정합니다. 바닥글의 응답 버튼은 행 시작 부분에 주 작업, 나머지 버튼, 보조 ‘취소’ 순으로 놓습니다. 인쇄나 레코드 삭제처럼 별개 작업에는 `data-apart`을 지정하여 반대쪽 끝에 둡니다. 모바일에서는 주 작업부터 두 버튼이 절반씩 차지합니다. 간격은 `--sf-modal-footer-gap`(기본 `--sf-space-1/3`)으로 정합니다. `footer-class`에 지정한 유틸리티가 이 순서보다 우선합니다.

## 변형

### 위치

`position` • 기본값 `center` • [참조 문서](#속성)

창은 중앙(`center`) 또는 위쪽(`top`)에 놓습니다. 옆이나 아래에서 밀려 나오는 패널은 [사이드 패널](/ko/smart/overlays/drawer/)를 사용하세요.

:::example {id="components/modal/smart-positions" label="가운데 및 위쪽"}
:::

### 크기

`size` • 기본값 `form` • [참조 문서](#속성)

크기는 내용에 따라 고릅니다. `question`은 확인 질문 한 개, `form`는 약 5~7개 이하 필드의 짧은 폼, `wide`는 표·비교·긴 글, `full`는 전체 화면입니다. 사용자 지정 너비 `width`가 크기 단계보다 우선합니다. 모바일에서 너비 `form` 미만이면 중앙 창을 화면 너비의 바텀 시트로 표시합니다. `wide`과 필드가 세 개를 넘는 폼은 전체 화면을 사용합니다.

:::example {id="components/modal/smart-sizes" label="대화상자 question, form 및 wide"}
:::

### 배경

`overlay-preset="default"`은 일정한 어두운 배경을 표시합니다. `focus`는 여기에 배경 흐림을 더합니다. `fullscreen`은 실제로 전체 화면이 필요한 한정된 작업에만 사용하세요.

:::example {id="components/modal/smart-overlay" label="결과"}
:::

### 페이지 흐름 안의 대화상자

`display="inline"`은 표면을 일반 페이지 흐름에 둡니다. 별도 레이어로 옮기지 않고 페이지를 차단하지 않으며 포커스를 가두거나 복귀시키지 않습니다.

흐름 안의 창은 `open` 없이 즉시 표시됩니다. `close()`는 숨기고 `open()`는 원래 자리에 다시 표시하며 `toggle()`는 두 상태를 전환합니다. 닫기 버튼을 표시하면 이 버튼도 같은 방식으로 숨깁니다. 아래 예제에는 `open`를 지정하지 않았습니다.

:::example {id="components/modal/smart-inline" label="결과"}
:::

## 상태

### 접힘

`minimizable`은 최소화 작업을 추가합니다. 최소화한 인스턴스는 열린 상태를 유지하지만 조작 가능한 레이어로 보이지 않습니다. 내부 콘텐츠에 접근할 수 없으므로 복원하려면 `data-sf-modal-show`를 가진 외부 버튼이 필요합니다.

:::example {id="components/modal/smart-minimized" label="결과"}
:::

## 동작

### 닫기

기본적으로 `Escape`, 배경 클릭, 닫기 버튼으로 닫을 수 있습니다. 반드시 선택해야 하면 `dismissible="false"`로 이러한 경로를 끄고 명확한 작업 버튼을 남기세요. 여러 창이 열렸을 때 `Escape`, `Tab`와 페이지 차단은 맨 위 창만 관리합니다.

### 콘텐츠 소스

기본 `mode="inline"`은 슬롯 콘텐츠를 사용합니다. `mode="ajax"`는 `src`에서 주소 또는 페이지 노드의 선택자를 받고 `mode="iframe"`는 독립 문서를 만듭니다. 선택자를 사용하면 네트워크 요청이 필요하지 않습니다. 로딩 중에는 크기 3의 [스피너](/ko/smart/feedback/spinner/) 아래에 페이지 언어로 ‘불러오는 중…’에 해당하는 문구(영어 ‘Loading…’)를 표시합니다. 로딩 블록은 `role="status"` 영역이며 `aria-label`에 레이블을 지정해 스크린 리더가 대기를 안내합니다. 미리 불러오는 중(`preload`)에 창을 열어도 같은 상태가 보입니다.

요청 실패 시 요청 오류 텍스트를 표시하고 없으면 ‘콘텐츠를 불러올 수 없습니다’를, 내장 문서이면 ‘내장 페이지를 불러올 수 없습니다’를 표시합니다. 다른 문구처럼 [페이지 언어](/ko/guide/size-and-type/language/)를 따르며 제품은 `SF.language.register('sf-modal', …)`로 번역 언어를 추가합니다.

:::example {id="components/modal/smart-local-content" label="결과"}
:::

`<sf-modal>` 내부에서 `slot` 속성이 없는 마크업도 창 콘텐츠가 됩니다. `sf-drawer`와 마찬가지로 `content` 슬롯 뒤에 붙습니다. `<sf-modal modal-id="about" heading="프로젝트 정보"><p>…</p></sf-modal>`는 창에 문단을 표시합니다.

원격 소스의 권한, CSP, 오류 처리와 콘텐츠의 신뢰 여부는 앱이 결정합니다. 내장 문서는 `Tab` 정지점 하나입니다. 창은 외부 문서를 읽지 않고 자체 닫기 버튼을 유지합니다.

### 슬롯을 복사해 표시하는 방식

연결 시 `<sf-modal>`은 `slot`가 있는 요소와 슬롯 없는 내용을 가져와 사본을 표시합니다. 일반 창은 `body` 끝에 별도 `[data-sf-modal-portal]` 컨테이너로, 흐름 안의 창은 요소 내부에 표시합니다. 다시 그리면 사본이 교체될 수 있습니다. 렌더링 전에 확보한 슬롯 요소 참조는 문서 밖 노드를 가리키므로 그 노드의 `addEventListener` 핸들러는 동작하지 않습니다.

창 내부 이벤트는 위임하세요. `document`에서 `submit` 또는 `click`를 수신하고 `event.target`를 확인합니다. 표시된 요소 자체가 필요하면 `await modal.whenRendered()` 뒤에 찾으세요.

:::example {id="components/modal/smart-form" label="결과"}
:::

폼 검증도 `document`에서 `focusout`과 `submit`를 수신하고 이벤트에서 필드를 가져옵니다. `SF.Input.setState`는 실제 표시된 필드 사본의 상태를 변경합니다. 핸들러에서 `close()`를 호출하면 포커스가 창을 열었던 요소로 돌아갑니다.

### 대화상자 안의 폼 검증

:::example {id="smart-components/modal/validation" label="결과"}
:::

### 표면 사용자 지정

`show-header`, `show-close`, `show-footer`, `close-on-esc`, `close-on-overlay`, `overlay`, `position`, `fullscreen`, `width`, `height`은 창의 각 부분을 독립적으로 변경합니다. 외부 스타일은 `root-class`, `overlay-class`, `surface-class`, `panel-class`, `header-class`, `body-class`, `content-class`, `footer-class`을 사용합니다. 치수는 SIMAI Framework 토큰으로 지정합니다. 표면은 큰 블록 반경 `--sf-radius--surface`를, 닫기·최소화 버튼은 자체 반경의 작은 아이콘 버튼을 사용합니다.

### 블록 내부의 대화상자

일반 창은 `body` 끝에 배치되어 브라우저 창 전체를 덮습니다. `<sf-modal>`가 `data-sf-overlay-container` 속성을 가진 요소 안에 있으면 표면과 배경이 그 요소만 덮습니다. 해당 요소에 `contain: layout`가 설정되고 페이지 스크롤은 계속 가능합니다. 편집기 영역이나 문서 예제가 이렇게 창을 포함합니다. 이 페이지의 폼, 콘텐츠 소스, 유효성 검사 예제도 이 방식입니다. 같은 속성으로 [사이드 패널](/ko/smart/overlays/drawer/#블록-안의-패널)도 블록 안에 둘 수 있습니다.

```html
<div data-sf-overlay-container class="h-e6">
  <sf-modal modal-id="preview" heading="예제">…</sf-modal>
</div>
```

블록의 높이는 페이지가 정하고 창은 그 경계 안에 배치됩니다.

### 메서드와 이벤트

`open()`, `close()`, `toggle()`, `hide()`, `show()`, `setSrc()`, `reloadContent()`은 같은 인스턴스를 제어합니다. `sf-modal-open`, `sf-modal-close`, `sf-modal-minimize`, `sf-modal-expand` 이벤트는 취소할 수 있습니다. 대응하는 `sf-modal-opened`, `sf-modal-closed`, `sf-modal-minimized`, `sf-modal-expanded`는 전환이 승인되고 끝난 뒤에만 옵니다. 콘텐츠 로딩은 `sf-modal-content-upload` 및 `sf-modal-content-uploaded`이 알립니다.

`sf-drawer`처럼 이벤트는 `document`까지 버블링되며 `event.detail.modalId`이 발생시킨 창을 가리킵니다. `modal:ready`와 `modal:update`는 렌더링을 알립니다. `onBeforeOpen()`, `onAfterOpen()` 등의 헬퍼와 `SF.create`에 전달한 핸들러는 자기 창의 이벤트만 받습니다. 바깥 창에 붙인 일반 리스너는 중첩 창의 이벤트도 받으므로 `event.detail.modalId`를 확인하세요. 헬퍼의 두 번째 인수는 `addEventListener` 옵션입니다. `modal.onAfterClose(handler, {once: true})`은 이 창이 다음에 닫힐 때 한 번 실행된 뒤 제거됩니다.

```js
const modal = await SF.createAsync('modal', {
  modalId: 'confirm-delete',
  heading: '프로젝트 삭제?',
  html: '<p slot="content">프로젝트와 파일을 삭제하면 복원할 수 없습니다.</p>',
  onAfterClose: () => refreshList(),
});
document.body.append(modal);
await modal.whenRendered();
modal.open();
```

## 접근성

- 화면에 보이는 `heading` 또는 `aria-label`로 접근성 이름을 지정하세요. 없으면 페이지 언어의 일반 이름을 사용합니다(영어 ‘Dialog’).
- 열린 창은 `aria-modal="true"`이 지정된 `dialog`입니다. 포커스는 첫 필드가 아니라 창 패널 자체에 놓이며 `Tab`과 `Shift+Tab`로 창 밖에 나갈 수 없습니다. 나머지 페이지도 비활성입니다. 닫기 버튼, `Escape` 또는 `close()`로 닫으면 연 요소로 포커스가 돌아갑니다. 폼의 첫 필드는 `Tab`을 한 번 눌러 접근합니다.
- `dismissible="false"` 또는 `close-on-esc="false"`이 설정되지 않았다면 `Escape`은 맨 위 창을 닫습니다. 창 안에 팝오버(`sf-popover`)가 열려 있으면 `Escape`는 팝오버부터 닫습니다. `Escape` 한 번은 달력, 목록, 도움말 등 가장 안쪽 레이어만 닫습니다. `dismissible="false"` 창에는 작업을 끝낼 수 있는 버튼을 눈에 보이게 두세요.
- 러시아어 페이지에서는 닫기 및 최소화 버튼을 해당 언어의 ‘닫기’와 ‘최소화’로 읽습니다.
- 흐름 안의 창(`display="inline"`)은 포커스를 가두지 않는 `region` 영역입니다.
- `data-sf-modal-open`을 사용하는 여는 버튼에 SIMAI Framework는 `aria-haspopup`, `aria-expanded`, `aria-controls`를 자동으로 지정하지 않습니다. 필요한 속성을 버튼에 직접 적으세요(예: `aria-haspopup="dialog"`).

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `modal-id` | 문자열 | 비어 있음 | — | 창의 `id`입니다. `data-sf-modal-close` 및 `data-sf-modal-hide` 버튼이 이 값으로 대상 창을 닫거나 최소화합니다. 비우면 태그의 `id`를, 그것도 없으면 페이지 위치에서 만든 이름을 사용합니다. |
| `heading` | 문자열 | — | — | 기본 머리글의 창 제목입니다. 비우면 페이지 언어의 ‘Dialog’에 해당하는 문구입니다. |
| `text` | 문자열 | 비어 있음 | — | 다른 콘텐츠가 없을 때 본문에 표시할 일반 텍스트입니다. |
| `autoload` | 예/아니요 | 아니요 | — | 렌더링 직후 한 번 애니메이션 없이 창을 엽니다. |
| `minimizable` | 예/아니요 | 아니요 | — | 머리글에 최소화 버튼을 표시합니다(내장 모드 제외). `minimize()`과 `minimized` 속성은 인스턴스를 열린 상태로 두고 화면에서 숨깁니다. |
| `hide-modifier` | 문자열 | 비어 있음 | — | 최소화 버튼의 클래스입니다. |
| `overlay` | 예/아니요 | 예 | — | 창 뒤에 어두운 배경을 그립니다. 내장 모드에서는 표시하지 않습니다. |
| `show-header` | 예/아니요 | 예 | — | 제목 또는 머리글 슬롯과 작업 버튼이 있는 머리글을 표시합니다. |
| `show-close` | 예/아니요 | 예 | — | 닫을 수 있는 창의 머리글에 닫기 버튼을 표시합니다. |
| `show-footer` | 예/아니요 | 예 | — | 바닥글 슬롯의 콘텐츠를 표시합니다. |
| `close-on-esc` | 예/아니요 | 예 | — | 닫을 수 있을 때 Escape로 맨 위 창을 닫습니다. |
| `close-on-overlay` | 예/아니요 | 예 | — | 닫을 수 있는 맨 위 창의 배경을 누르면 닫습니다. 폼 필드가 있는 창은 배경 클릭으로 닫지 않습니다(C159 (6)). |
| `initial-focus` | 문자열 | `auto` | `auto`, `safe`, `first`, `panel` | 처음 열릴 때 포커스 위치입니다(C25, C39). `auto`은 페이지의 `[autofocus]`를 우선합니다. 없으면 위험 응답이나 sf-confirm이 있는 확인 창에서는 안전한 ‘취소’, 필드가 있는 창에서는 첫 필드(C159 (9)), 그 밖에는 패널을 사용합니다. `safe`는 안전한 응답, `first`는 머리글 ×를 제외한 첫 콘텐츠 요소, `panel`은 패널입니다. |
| `preserve-scroll-gap` | 예/아니요 | 예 | — | 페이지를 차단하는 동안 스크롤바 너비를 페이지 끝 여백에 더해 콘텐츠가 밀리지 않게 합니다. `false`은 여백을 변경하지 않습니다. |
| `position` | 문자열 | `center` | `center`, `left`, `right`, `inline-start`, `inline-end`, `top`, `bottom` | 위치는 `center` 또는 `top`입니다. 옆 창(`inline-start`, `inline-end`과 물리 방향 `left`, `right`) 및 바텀 시트는 sf-drawer에 속합니다(C157 (1)). 이전 이름은 2027-01-01까지 지원하고 `SF.deprecations`에 기록합니다. 옆 창은 패널 `1` 단계(24rem), 바텀 시트는 공통 시트(최대 44rem, 손잡이 표시, 아래로 스와이프하면 닫힘)를 사용합니다. |
| `size` | 문자열 | `form` | `form`, `question`, `wide`, `full`, `auto` | 이름으로 지정하는 너비입니다(C159 (1), 질문은 C39). 기본 `form`은 36rem(조밀한 모드 32rem)이며 5~7개 이하 필드의 짧은 작업용입니다. `question`는 28rem(조밀 26rem)으로 프레임, 제목, 본문, 바닥글의 시작선을 맞추고 ×는 모서리, 응답은 시작점에 둡니다. `wide`은 48rem(조밀 44rem)으로 읽기·표·비교용, `full`는 전체 화면입니다. `auto`는 기본값의 이전 이름입니다. 모바일에서 `sm`(32rem) 미만이면 중앙 창은 전체 화면 너비의 바텀 시트가 되고 높이는 화면 높이보다 한 단계 작으며 응답 버튼은 행을 나눕니다. `wide`, `full` 및 필드 세 개 초과 폼은 전체 화면이 됩니다(C159 (2)). 명시한 `width`가 우선합니다. 옆 창(`position` `inline-*`)은 패널 너비를 유지하며 sf-drawer에 속합니다. |
| `mode` | 문자열 | `inline` | `inline`, `ajax`, `iframe` | `inline`은 요소의 자체 콘텐츠, `ajax`는 `src`의 주소나 `#id` 선택자의 노드 내용, `iframe`는 프레임의 `src`을 사용합니다. |
| `display` | 문자열 | `modal` | `modal`, `inline` | `modal`은 페이지 위의 대화상자이고 `inline`는 `open` 없이 표시되는 페이지 흐름 내 영역입니다. |
| `src` | 문자열 | 비어 있음 | — | `ajax` 모드에서 로드할 주소 또는 콘텐츠 요소의 `#id`입니다. `iframe` 모드에서는 프레임 주소입니다. |
| `preload` | 예/아니요 | 예 | — | `src`을 열기 전에 미리 불러옵니다. `false`이면 처음 열 때 불러옵니다. |
| `fullscreen` | 예/아니요 | 아니요 | — | 창이 뷰포트 전체를 차지합니다. |
| `width` | 문자열 | 비어 있음 | — | 패널 너비의 CSS 길이입니다(`--sf-modal-width` 지정). |
| `height` | 문자열 | 비어 있음 | — | 패널 높이의 CSS 길이입니다(`--sf-modal-height` 지정). |
| `backdrop-blur` | 문자열 | 비어 있음 | — | 어두운 배경 뒤의 페이지를 흐리게 합니다. 값 없는 속성이나 `true`이면 `blur-type`에서 강도를 가져오며 `none`, `small`, `medium`, `large`으로 강도를 직접 지정할 수도 있습니다. |
| `blur-type` | 문자열 | `medium` | `none`, `small`, `medium`, `large` | `backdrop-blur`이 사용할 흐림 강도입니다. |
| `overlay-preset` | 문자열 | `default` | `default`, `focus` | default는 공통 검정 배경 강도 64, focus는 같은 배경에 약한 흐림을 추가합니다. |
| `overlay-class` | 문자열 | 비어 있음 | — | 어두운 배경의 클래스입니다. 마지막에 적용되어 기본 스타일보다 우선합니다. |
| `close-class` | 문자열 | 비어 있음 | — | 닫기 버튼의 CSS 클래스입니다. |
| `surface-class` | 문자열 | 비어 있음 | — | 창 표면의 클래스입니다. |
| `surface-padding` | 문자열 | 비어 있음 | — | 표면의 안쪽 여백을 CSS 길이로 지정합니다(`--sf-modal-surface-padding`). |
| `panel-class` | 문자열 | 비어 있음 | — | 표면을 담는 패널 블록의 클래스입니다. |
| `header-class` | 문자열 | 비어 있음 | — | 머리글의 클래스입니다. |
| `body-class` | 문자열 | 비어 있음 | — | 스크롤되는 본문 영역의 클래스입니다. |
| `content-class` | 문자열 | 비어 있음 | — | 슬롯 콘텐츠를 감싸는 요소의 클래스입니다. |
| `footer-class` | 문자열 | 비어 있음 | — | 바닥글의 클래스입니다. 기본적으로 버튼은 끝에 작은 간격을 두고 배치하며 사용자 클래스가 우선합니다. |
| `unsaved` | 예/아니요 | 아니요 | — | 저장하지 않은 변경이 있음을 표시합니다. 필드를 편집해도 이 표시가 설정됩니다. 닫기 요청(`sf-modal-close`)의 `detail.unsaved`에 전달됩니다. 핸들러가 거부하지 않은 폼 창은 Escape, ×, 취소, 바깥 클릭으로 닫기 전에 Framework의 ‘저장하지 않고 닫을까요?’를 묻습니다(C159 (6)). 첫 번째 빨간색 ‘저장 안 함’은 닫고 기본 포커스를 가진 보조 ‘계속 편집’은 남깁니다. 주 응답, 승인된 응답, 스크립트의 `close()`에서는 묻지 않습니다. |
| `dismissible` | 예/아니요 | 예 | — | `false`이면 Escape, 배경 클릭, 닫기 버튼으로 닫을 수 없습니다. `close()` 및 페이지 버튼은 닫을 수 있습니다. |
| `open` | 예/아니요 | 아니요 | — | — |
| `minimized` | 예/아니요 | 아니요 | — | — |
| `aria-label` | 문자열 | 비어 있음 | — | — |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `open(args?: object\|boolean)` | 객체 | 열거나 이미 열렸으면 맨 앞으로 옮깁니다. 취소 가능한 sf-modal-open을 보내고 화면에 배치한 뒤 sf-modal-opened를 보냅니다. src가 있으면 원격 콘텐츠를 불러옵니다. options.animate(또는 불리언)로 열기 애니메이션을 조절합니다. 태그를 반환합니다. |
| `close(args?: object)` | 객체 | 취소 가능한 sf-modal-close 이후 닫기 전환을 재생하고 포커스를 복원한 뒤 sf-modal-closed를 보냅니다. options.reason은 close, escape, outside, cancelled, api(기본 api)이며 두 이벤트에 포함됩니다. 태그를 반환합니다. |
| `minimize()` | 객체 | minimize 작업입니다. |
| `expand()` | 객체 | expand 작업입니다. |
| `toggle()` | 객체 | 열려 있으면 close(), 닫혀 있으면 open()을 호출합니다. 태그를 반환합니다. |
| `reloadContent()` | 객체 | 원격 콘텐츠를 초기화하고 다시 불러옵니다. 창이 닫혀 있고 preload가 꺼져 있어도 src를 로드합니다. 태그를 반환합니다. |
| `confirm(args?: object)` | 객체 | confirm 작업입니다. |
| `getSlotHtml(name: string)` | 문자열 | 지정한 슬롯에서 확보한 콘텐츠의 HTML을 읽기용으로 반환합니다. 렌더링에는 이 문자열 대신 페이지 자체 노드를 배치합니다. |
| `hide()` | 객체 | 취소 가능한 sf-modal-minimize 뒤 열린 오버레이 창을 최소화하고 sf-modal-minimized를 보냅니다. 내장 모드에서는 동작하지 않습니다. 태그를 반환합니다. |
| `show()` | 객체 | 취소 가능한 sf-modal-expand 뒤 최소화한 창을 복원하고 sf-modal-expanded를 보냅니다. 태그를 반환합니다. |
| `setSrc(src: string)` | 객체 | src를 설정하고 진행 중인 로드를 중지하고 원격 콘텐츠를 초기화합니다. 현재 로드가 허용되면 새 소스를 불러옵니다. 태그를 반환합니다. |
| `getModalRoot()` | 객체 또는 비어 있음 | 렌더링된 요소 .sf-modal을 반환합니다. 렌더링 전에는 null입니다. |
| `onKeyDown(event: KeyboardEvent)` | 비어 있음 | 대화상자가 연결하는 문서 keydown 핸들러입니다. close-on-esc가 허용하면 Escape가 맨 위 창을 닫고 Tab은 내부에 머뭅니다. 앱이 직접 호출하지 않습니다. |
| `resetRemoteContent()` | 비어 있음 | 불러온 원격 HTML, 오류와 로딩 상태를 지우고 진행 중인 요청을 취소합니다. |
| `clearPortal()` | 비어 있음 | 렌더링을 해제하고 창이 투영된 포털 루트가 있으면 제거합니다. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | 객체 | 태그에서 이 대화상자 자신의 `sf-modal-open` 이벤트만 구독합니다. 태그를 반환합니다. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | 객체 | 태그에서 이 대화상자 자신의 `sf-modal-opened` 이벤트만 구독합니다. 태그를 반환합니다. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | 객체 | 태그에서 이 대화상자 자신의 `sf-modal-close` 이벤트만 구독합니다. 태그를 반환합니다. |
| `onAfterClose(handler: function, options?: object\|boolean)` | 객체 | 태그에서 이 대화상자 자신의 `sf-modal-closed` 이벤트만 구독합니다. 태그를 반환합니다. |
| `onBeforeHide(handler: function, options?: object\|boolean)` | 객체 | 태그에서 이 대화상자 자신의 `sf-modal-minimize` 이벤트만 구독합니다. 태그를 반환합니다. |
| `onAfterHide(handler: function, options?: object\|boolean)` | 객체 | 태그에서 이 대화상자 자신의 `sf-modal-minimized` 이벤트만 구독합니다. 태그를 반환합니다. |
| `onBeforeShow(handler: function, options?: object\|boolean)` | 객체 | 태그에서 이 대화상자 자신의 `sf-modal-expand` 이벤트만 구독합니다. 태그를 반환합니다. |
| `onAfterShow(handler: function, options?: object\|boolean)` | 객체 | 태그에서 이 대화상자 자신의 `sf-modal-expanded` 이벤트만 구독합니다. 태그를 반환합니다. |
| `onModalReady(handler: function, options?: object\|boolean)` | 객체 | 이미 렌더링되었으면 modal:ready 이벤트로 즉시 핸들러를 호출하고 아니면 자체 modal:ready에 등록합니다. 태그를 반환합니다. |
| `onModalUpdate(handler: function, options?: object\|boolean)` | 객체 | 태그에서 이 대화상자 자신의 `modal:update` 이벤트만 구독합니다. 태그를 반환합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-modal-open` | `{ modalId: string, phase: string }` | — |
| `sf-modal-opened` | `{ modalId: string, phase: string }` | — |
| `sf-modal-close` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-modal-closed` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", accepted: boolean }` | — |
| `sf-modal-minimize` | `{ modalId: string, phase: string }` | — |
| `sf-modal-minimized` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expand` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expanded` | `{ modalId: string, phase: string }` | — |
| `sf-modal-content-upload` | `{ modalId: string, src: string, remote: object }` | — |
| `sf-modal-content-uploaded` | `{ modalId: string, src: string, remote: object }` | — |
| `modal:ready` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | 창이 처음 렌더링되었습니다. composed: true로 버블링되며 detail.modal은 발생시킨 sf-modal입니다. |
| `modal:update` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | 첫 렌더링 뒤 창이 다시 렌더링되었습니다. composed: true로 버블링되며 detail.modal은 발생시킨 sf-modal입니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-modal>`, 계약 `smart.modal` 버전 `1.11.4` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 대화상자로 읽힙니다. 레이블 또는 `aria-label`이 필요합니다. 키보드에서는 `Tab`, `Shift+Tab`, `Esc`를 사용합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/modal` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-modal` |

## 함께 보기

- [사이드 패널](/ko/smart/overlays/drawer/)은 가장자리에서 열리는 모달·비모달 패널, 고정 열과 바텀 시트입니다.
- [팝오버](/ko/smart/overlays/popover/)은 버튼 옆에 표시하는 작은 패널입니다.
- [클래스 기반 대화상자](/ko/components/overlays-media/modal/)은 `<sf-modal>` 태그 없이 같은 창을 구현합니다.
- 레시피: [‘행 선택 및 일괄 작업’](/ko/recipes/remove/bulk-actions/), [‘양식이 있는 창’](/ko/recipes/edit/dialog-form/), [‘삭제’](/ko/recipes/remove/delete/)
