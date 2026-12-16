---
title: "알림"
description: "페이지 본문에서 상태, 메시지, 최대 두 개의 작업 및 닫기 버튼을 계속 표시합니다."
---

# 알림

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

알림은 작업 전 경고, 양식 오류, 검사 결과처럼 닫기 전까지 페이지 안에 유지할 메시지를 표시합니다. 인터페이스 위에 잠깐 나타났다가 자동으로 사라질 결과 메시지에는 [토스트 메시지](/ko/smart/feedback/toast/)를 사용하세요.

같은 형태를 클래스로 구현하려면 [알림](/ko/components/feedback/alerts/)을 참고하세요. 이 요소도 해당 컴포넌트의 클래스를 사용하며 JavaScript 없는 정적 마크업에도 적용할 수 있습니다.

## 예제

:::example {id="smart-components/alert/overview" label="경고와 성공" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

## 마크업

알림에 상태와 제목을 지정하세요.

```html
<sf-alert status="info" heading="업데이트 가능"
  supporting-text="페이지를 새로 고치기 전에 변경 사항을 저장하세요."></sf-alert>
```

`heading`는 메시지의 핵심을 짧게 전달하고 `supporting-text`는 기본 글자 크기로 설명을 표시합니다. `supporting-text` 슬롯은 마크업을 허용하므로 텍스트 끝에 도움말 링크를 넣는 데 사용할 수 있습니다.

```html
<sf-alert status="warning" heading="이메일을 전송하지 못했습니다">
  <span slot="supporting-text">주소를 확인하세요. <a href="/help/mail">확인 방법</a></span>
</sf-alert>
```

## 변형

### 상태

`status` • 기본값 `neutral` • [참조 문서](#속성)

`status`는 `neutral`, `info`, `success`, `warning`, `error` 중에서 메시지의 의미를 지정합니다. 색상보다는 내용에 따라 선택하세요. 상태에 맞는 아이콘이 표시됩니다.

:::example {id="smart-components/alert/status" label="알림 상태"}
:::

### 모양

`appearance` • 기본값 `default` • [참조 문서](#속성)

`appearance`는 주변과 메시지를 구분하는 방식을 정합니다. `default`는 배경과 테두리, `outlined`는 테두리만, `flat`는 배경만 사용합니다. 마지막 형태는 바깥 컨테이너에 이미 테두리가 있을 때 유용합니다.

:::example {id="smart-components/alert/appearance" label="알림 모양"}
:::

### 구성

`icon`, `action-text`, `secondary-action-text` • [참조 문서](#속성)

필수 요소는 제목뿐입니다. `icon`는 상태 아이콘을 바꾸고 `icon="none"`는 숨깁니다. `action-text`는 기본 작업 버튼, `secondary-action-text`는 보조 작업 버튼, `closable`는 닫기 버튼을 표시합니다.

:::example {id="smart-components/alert/composition" label="알림 구성 요소"}
:::

### 텍스트 옆 또는 아래의 작업

`actions-layout` • 기본값 `auto` • [참조 문서](#속성)

알림에 충분한 너비가 있으면 작업 버튼은 텍스트와 같은 줄에, 더 좁으면 텍스트 아래에 놓입니다(`auto`). `actions-layout="under"`를 지정하면 항상 아래에 배치하므로 설명이 길고 버튼이 두 개일 때 적합합니다. 마지막 버튼 아래와 상태 아이콘 위의 여백이 같아 위아래가 균형을 이룹니다.

알림 본문에는 도움말로 이동하는 ‘자세히 알아보기’ 링크 하나만 넣으세요. 나머지 작업은 버튼으로 제공합니다.

:::example {id="smart-components/alert/actions-layout" label="텍스트 옆과 아래에 배치한 버튼"}
:::

## 동작

### 액션

`action`와 `secondary-action`는 작업 버튼의 식별값이며 기본값은 `action`와 `secondary`입니다. 누르면 버블링되는 `sf-alert-action` 이벤트가 발생하고 `event.detail.action`에 해당 버튼 값이 들어갑니다. 알림은 계속 표시되고 작업은 앱에서 처리합니다.

### 닫기

닫기 버튼을 누르면 `event.detail.reason`(버튼은 `close`, 스크립트 호출은 `api`)를 담은 `sf-alert-close`를 보냅니다. 종료 애니메이션 후 요소가 제거되며 동작 줄이기가 켜져 있으면 즉시 제거됩니다. `preventDefault()`를 호출하면 알림을 유지합니다. 스크립트에서는 `close()`로 닫습니다.

```js
const alert = document.querySelector('sf-alert');
alert.onAction((action) => {
  if (action === 'edit-address') openAddressForm();
});
alert.onClose(() => saveDismissed('delivery-warning'));
```

`onAction(handler)`는 작업 값과 `detail`, 이벤트를 핸들러에 전달하고 `onClose(handler)`는 `detail`와 이벤트를 전달합니다.

:::example {id="smart-components/alert/actions" label="작업 실행 및 닫기" preview=sandbox log="sf-alert-action sf-alert-close" log_open=true}
:::

### 스크립트로 생성하기

```js
const alert = await SF.createAsync('alert', {
  status: 'error',
  heading: '저장하지 못했습니다',
  supportingText: '연결을 확인하고 다시 시도하세요.',
  role: 'alert',
});
form.prepend(alert);
```

## 접근성

- 처음 로드한 페이지에 이미 있는 메시지는 일반 텍스트이므로 라이브 영역 역할이 필요하지 않습니다. 사용자 조작 후에 추가되는 메시지는 `role="status"`, 긴급한 오류는 `role="alert"`로 지정해 스크린 리더가 알리도록 하세요.
- 아이콘은 장식용입니다. 상태 색에만 의존하지 말고 `heading`의 첫 단어부터 의미를 전달하세요.
- 작업 및 닫기 버튼은 일반적인 `Tab` 순서를 따르는 기본 버튼입니다. 닫기 버튼의 이름은 러시아어 페이지에서 ‘알림 닫기’에 해당하는 러시아어이며 그 밖의 페이지에서는 ‘Close alert’입니다. `close-label`로 이름을 지정할 수 있습니다.
- 닫은 알림 안에 포커스가 있었으면 알림이 설명한 필드처럼 사용자가 이어서 작업할 위치로 되돌리세요. 컴포넌트는 포커스를 옮기지 않습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `status` | 문자열 | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | 의미에 따른 색상은 `neutral`, `info`, `success`, `warning`, `error` 중 하나입니다. `clear`와 `danger`도 허용되며 각각 `neutral`와 `error`를 뜻합니다. |
| `appearance` | 문자열 | `default` | `default`, `outlined`, `flat` | 세 가지 형태 중 하나입니다. default는 상태색 배경과 테두리, outlined는 테두리만, flat은 테두리 없이 상태색 배경과 카드 그림자를 표시합니다. |
| `icon` | 문자열 | 비어 있음 | — | 기본 상태 아이콘을 대체할 아이콘입니다. `none`는 아이콘을 숨깁니다. |
| `heading` | 문자열 | 비어 있음 | — | — |
| `supporting-text` | 문자열 | 비어 있음 | — | 기본 글자 크기로 표시할 추가 본문입니다. |
| `action-text` | 문자열 | 비어 있음 | — | 선택적 기본 작업의 버튼 레이블입니다. |
| `action` | 문자열 | `action` | — | sf-alert-action에 전달할 안정적인 작업 식별값입니다. |
| `secondary-action-text` | 문자열 | 비어 있음 | — | 선택적 보조 작업의 버튼 레이블입니다. |
| `secondary-action` | 문자열 | `secondary` | — | sf-alert-action에 전달할 안정적인 보조 작업 식별값입니다. |
| `actions-layout` | 문자열 | `auto` | `auto`, `under` | 작업 위치입니다. auto는 충분히 넓으면 텍스트 옆에, 좁으면 텍스트 아래에 놓습니다. under는 긴 텍스트를 위해 항상 아래에 놓습니다. 다른 값은 auto로 처리합니다. |
| `closable` | 예/아니요 | 아니요 | — | 명시적인 이름이 있는 닫기 작업을 표시합니다. |
| `close-label` | 문자열 | — | — | 페이지 언어로 지정하는 닫기 작업의 접근 가능한 이름입니다. 비워 두면 페이지 언어의 기본 텍스트를 사용합니다(영어는 ‘Close alert’). |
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
| `onAction(handler: function, options?: object\|boolean)` | 객체 | sf-alert-action 핸들러를 추가하며 (action, detail, event)를 전달합니다. 태그를 반환합니다. |
| `onClose(handler: function, options?: object\|boolean)` | 객체 | sf-alert-close 핸들러를 추가하며 (detail, event)를 전달합니다. 태그를 반환합니다. |
| `dismiss()` | 객체 | sf-alert-close를 보낸 뒤 사라지는 애니메이션이 끝나면 DOM에서 알림을 제거합니다. 동작 줄이기에서는 즉시 제거합니다. 태그를 반환합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-alert-action` | `{ action: string }` | 알림 안의 작업 버튼([data-action] 또는 [data-alert-action])이 실행되었습니다. composed: true로 버블링하며 취소할 수 없습니다. 알림은 유지합니다. |
| `sf-alert-close` | `{ reason: "close" \| "api" }` | 닫기 버튼과 `dismiss()` 및 `close()` 메서드가 닫기를 요청합니다. 이벤트는 버블링되며 섀도 DOM 경계를 통과합니다(`composed: true`). 알림을 유지하려면 `event.preventDefault()`를 호출하세요. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-alert>`, 계약 `smart.alert` 버전 `1.5.5` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 상태 메시지로 읽으며 컴포넌트가 이름을 지정합니다. 키보드 조작은 `Tab`입니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/alert` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-alert` |

## 함께 보기

- [알림](/ko/components/feedback/alerts/) — 클래스로 구현한 알림.
- [토스트 메시지](/ko/smart/feedback/toast/) — 인터페이스 위에 표시하는 임시 메시지.
- 레시피: [‘카드로 선택하기’](/ko/recipes/find/choice-cards/), [‘양식이 있는 창’](/ko/recipes/edit/dialog-form/), [‘스타일: 색상과 테마’](/ko/recipes/edit/brand-theme/), [‘양식 저장과 오류 처리’](/ko/recipes/edit/save-and-errors/), [‘주문 또는 신청 상태’](/ko/recipes/progress/order-status/)
