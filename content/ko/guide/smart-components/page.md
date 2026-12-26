---
title: "페이지에서 스마트 컴포넌트 사용하기"
description: "HTML과 JavaScript에서 스마트 컴포넌트를 연결하고, 속성과 값을 읽고, change 이벤트와 취소 가능한 요청을 처리하고, 버튼으로 액션을 호출하는 방법입니다."
---

# 페이지에서 스마트 컴포넌트 사용하기

조립체 없이도 HTML과 페이지 스크립트에서 스마트 컴포넌트를 사용할 수 있습니다. 설정은 HTML 속성이나 JavaScript 프로퍼티로 지정하고 현재 값은 요소에서 읽습니다. 이벤트는 DOM 리스너로 처리하고 액션은 요소의 메서드나 `data-sf-action` 버튼으로 호출합니다.

## 페이지에 연결하기

스마트 컴포넌트는 `ui` 배포본의 `distr/smart/`에 있습니다. 로더는 프로젝트 템플릿에서 `core.js`를 연결하기 전에 한 번 설정한 `window.sfPath`를 기준으로 파일을 찾습니다. [로드 순서](/ko/guide/connection/project-setup/#로드-순서)와 [전역 설정](/ko/guide/connection/project-setup/#전역-설정)을 참고하세요. 페이지 헤드에 다음 세 줄을 추가합니다.

```html
<link rel="stylesheet" href="/assets/simai-framework/ui/distr/core/css/core.min.css">
<script>window.sfPath = '/assets/simai-framework/ui/distr/';</script>
<script src="/assets/simai-framework/ui/distr/core/js/core.min.js"></script>
```

이제 페이지에는 사용할 태그만 넣으면 됩니다.

:::internal_preview {size="tall" title="실행 예제"}
[데모 열기](/ko/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.ko.html" lang="html" title="index.html"}
:::

로더는 `<sf-button>`을 발견하면 버튼과 그 의존성을 함께 불러옵니다. 서버 응답을 받은 뒤 추가된 요소도 같은 방식으로 처리하므로 컴포넌트별로 파일을 연결할 필요가 없습니다.

- 스마트 요소의 공용 런타임은 첫 컴포넌트와 함께 페이지당 한 번 로드됩니다. [로딩과 공용 런타임](/ko/guide/smart-components/runtime/)
- Core와 스마트 컴포넌트는 같은 릴리스로 고정합니다. [릴리스와 릴리스 기록](/ko/guide/connection/delivery/#릴리스와-릴리스-기록)
- 패키지의 컴포넌트도 태그로 연결합니다. 단, Core를 로드하기 전에 페이지에서 `SF_BOOT_CONFIG.packages`에 패키지를 선언해야 합니다. 선언하지 않으면 로더는 해당 태그를 건너뛰고 콘솔에 태그 이름과 이유를 남깁니다. `pro` 패키지의 `<sf-view-table>`, `<sf-view>`, `<sf-view-properties>`, `<sf-admin-menu>` 등도 이 방식으로 연결합니다. [미리 빌드된 pro 패키지](/ko/guide/introduction/structure/#미리-빌드된-pro-패키지), [파트너 및 프로젝트 패키지](/ko/guide/smart-components/packages/)

## 요소 정의 기다리기

페이지에 나타난 요소를 스크립트에서 바로 사용하려면 먼저 태그가 정의될 때까지 기다립니다.

```js
await SF.whenDefined('button'); // customElements.whenDefined('sf-button')과 같습니다.
const button = document.querySelector('sf-button');
```

- 컴포넌트 스크립트가 이미 로드된 경우에도 기다려야 합니다. 공용 런타임이 준비되어야 태그가 정의됩니다.
- 태그가 정의되면 즉시 요소의 설정과 값을 읽을 수 있습니다.
- `SF.whenDefined()`는 로딩을 시작하지 않습니다. 페이지에 없는 태그를 기다리면 프로미스가 이행되지 않습니다. 새 요소를 만들려면 `await SF.createAsync('button')`을 사용하세요. [로더 이벤트](/ko/guide/connection/loader/#로더-이벤트)
- 요소는 렌더링할 때마다 기본 이벤트 `sf-after-render`를 보냅니다. [기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)

## 예제

```html
<sf-switch id="notify" label="알림" name="notify"></sf-switch>

<sf-modal id="confirm" heading="레코드를 삭제할까요?">…</sf-modal>
<button type="button" data-sf-action="confirm.open">삭제</button>

<script>
  document.querySelector('#notify')
    .addEventListener('change', (event) => console.log(event.currentTarget.checked));
</script>
```

| 항목 | 페이지에서 사용하는 방법 |
|:---|:---|
| 설정 | 태그의 속성(`label`, `size`)으로 지정합니다. 목록과 객체는 프로퍼티로 지정합니다(`element.items = [...]`). |
| 값 | `element.checked`, `element.selected`처럼 읽기 전용 프로퍼티에서 읽습니다. |
| 이벤트 | 요소에 `addEventListener`를 등록합니다. |
| 액션 | `element.open()` 메서드를 호출하거나 버튼에 `data-sf-action="<id>.<액션>"`을 지정합니다. |

## 이벤트 이름

이벤트 이름과 전달할 데이터는 [이름과 공통 용어](/ko/guide/smart-components/names/)에서 가져옵니다. 매니페스트에는 이벤트를 **동사**(`close`, `saved`, `change`)로 선언합니다. 빌드 도구가 이를 사용해 DOM 이벤트 이름을 생성합니다.

| 종류 | 형식 | 예 |
|:---|:---|:---|
| 요청 | `<태그>-<동사>` | `sf-view-properties-close` |
| 이미 발생한 일 | `<태그>-<동사>ed` | `sf-view-properties-saved` |
| 공통 기능의 이벤트 | `sf-<기능>-<동사>`, `detail`에 `tag` 포함 | `sf-field-reset` |
| 브라우저 기본 이벤트 | `"carries": "native"`이면 기본 이름 사용 | `change`, `input` |
| 파트너 패키지 컴포넌트의 이벤트 | 패키지 접두사를 포함한 `<태그>-<동사>` | `acme-map-pick` |

조립체 규칙은 `<역할>.<동사>`로 이벤트를 수신합니다. 자동 생성되는 `sf-…` 이름을 매니페스트의 `events` 목록에 직접 쓰면 오류입니다. 컴포넌트 고유의 동사에는 `"own-verb": true`를 지정하고, 사용자에게 표시할 이름은 언어 파일의 `events.<이름>.label`에 둡니다.

- `detail`은 항상 객체입니다. 예를 들어 `select {ids}`, `delete {ids, revisions}`처럼 전달합니다.
- `detail`에는 식별자와 데이터만 담습니다. DOM 요소는 포함하지 않습니다.
- 이름에는 콜론이나 `-intent` 접미사를 사용하지 않습니다. 기존의 `sf-accordion:toggle`, `sf-menu:navigate`, `sf-field:reset`, `sf-code-input:complete` 등은 표준 형식으로 이전하고, 날짜가 명시된 별칭으로 기존 이름을 유지합니다.
- 한 액션당 이벤트 하나를 해당 액션의 소유 컴포넌트가 보냅니다. 조립체가 부품의 이벤트를 자기 이벤트로 재전송하지 않습니다. 규칙의 `emit` 단계는 조립체 고유의 새 이벤트를 만듭니다.

## change 이벤트

`change`는 **사용자의 조작**을 알립니다. 사용자가 값을 직접 바꾸거나 초기화처럼 동작을 실행하는 버튼을 누른 경우입니다.

- 외부 설정, 액션 호출 또는 폼 초기화로 지정된 값은 이벤트로 되돌려 보내지 않습니다. 기본 HTML 필드와 같은 동작입니다.
- 조립체 규칙에서 이런 변경까지 추적하려면 값이 바인딩된 키의 `data.<키>`를 구독합니다.
- 폼 필드의 `input`과 `change`에는 브라우저 기본 이벤트(`"carries": "native"`)를 사용할 수 있습니다. 이벤트는 호스트 요소까지 도달해야 합니다. 리스너는 호스트에서 현재 값을 읽습니다.

```js
const quantity = document.querySelector('#amount');
quantity.addEventListener('change', () => {
  // event.target은 내부 input일 수 있으므로 호스트에서 값을 읽습니다.
  console.log(quantity.value);
});
```

## 취소할 수 있는 요청

컴포넌트가 동작을 실행하기 **전에** 이벤트를 보내고 결정을 기다리는 경우 `"cancelable": true`로 선언합니다.

| 취소하는 곳 | 방법 |
|:---|:---|
| 페이지 | `event.preventDefault()` |
| 조립체 규칙 | `refuse` 단계. [규칙](/ko/guide/smart-components/rules/) |

요청이 거부되면 컴포넌트의 액션은 `refused`를 반환합니다. 필드를 상속값으로 되돌리거나 창을 닫는 동작이 여기에 해당합니다.

```js
const editor = document.querySelector('#editor');
editor.addEventListener('sf-modal-close', (event) => {
  if (event.detail.unsaved && event.detail.reason !== 'api') {
    event.preventDefault(); // 창을 열린 상태로 유지합니다.
  }
});
```

## data-sf-action 버튼

페이지 버튼에 `data-sf-action="<요소 ID>.<액션>"`을 지정하면 별도 스크립트 없이 액션을 실행할 수 있습니다. 이 속성은 컴포넌트의 `actions` 목록에서 생성됩니다.

```html
<sf-drawer id="filters" label="필터">…</sf-drawer>
<button type="button" data-sf-action="filters.open">필터</button>
<button type="button" data-sf-action="orders.refresh">목록 새로 고침</button>
```

일반 슬롯 콘텐츠에서 조립체에 동작을 요청할 때도 이 속성만 사용할 수 있습니다. [슬롯](/ko/guide/smart-components/slots/)

## 컴포넌트 크기 측정하기

많은 스마트 컴포넌트의 태그는 `display: contents`를 사용합니다. 실제 크기를 갖는 것은 내부 요소이므로 버튼이 보이고 작동해도 `<sf-button>` 자체의 `offsetHeight`는 `0`입니다. 자동화 테스트나 AI 도구에서는 이를 보이지 않는 상태로 판정하면 안 됩니다. `element.querySelector('button')`이나 첫 번째 자식 요소의 크기를 측정하세요.

태그에 지정한 스타일은 내부 마크업으로 전달됩니다. 태그는 `display: contents`와 함께 색상, 크기를 제외한 글꼴 속성, 텍스트 정렬과 줄바꿈, `direction`, 모든 `--sf-…` 사용자 정의 속성을 유지합니다. 따라서 태그의 `style` 속성, `element.style.color`, `element.style.setProperty('--sf-…', …)`로 지정한 값을 내부 마크업이 상속합니다. 상대 글꼴 크기가 두 번 계산되지 않도록 글꼴 크기는 태그에 유지하지 않습니다.

## 페이지 인터페이스의 범위

- 조회용 메서드는 제공하지 않습니다. 필요한 정보는 값으로 읽습니다.
- 페이지에서는 조립체 자체의 이벤트만 볼 수 있습니다. 내부 부품에 직접 접근하지 않습니다.
- 스크립트가 상태 클래스를 추가하지 않습니다. 상태는 마크업에서 읽을 수 있습니다. [마크업과 템플릿](/ko/guide/smart-components/markup/)

## 함께 보기

- [컴포넌트 모델](/ko/guide/smart-components/model/) — 인터페이스의 네 부분
- [로딩과 공용 런타임](/ko/guide/smart-components/runtime/) — 로딩 순서
- [창과 패널](/ko/guide/smart-components/layers/) — 닫기 사유와 `<태그>-close` 이벤트
- [이름과 공통 용어](/ko/guide/smart-components/names/) — 이벤트 동사와 전달 데이터
