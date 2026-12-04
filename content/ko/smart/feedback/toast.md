---
title: "토스트 메시지"
description: "사용자의 작업을 방해하지 않고 인터페이스 위에 작업 결과를 짧게 표시합니다."
---

# 토스트 메시지

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.4.10]{variant=outline scheme=on-surface size=1/2}

토스트 메시지는 ‘변경 사항을 저장했습니다’, ‘파일을 삭제했습니다 — 복원’처럼 사용자 작업의 결과를 화면 모서리에 잠깐 표시했다가 사라집니다.

페이지나 섹션에서 문제가 해결될 때까지 유지할 상태는 [알림](/ko/smart/feedback/alert/)를, 제품 전체 상태를 헤더 위에 표시할 때는 [알림 표시줄](/ko/smart/feedback/alert-bar/)를 사용하세요. 사용자의 결정이 있어야 진행할 수 있는 경우에는 확인 대화상자를 사용합니다.

클래스로 구현하려면 [토스트 메시지](/ko/components/feedback/toast/)을 참고하세요. 스마트 요소 없는 메시지와 페이지 알림 영역 `SF.notify`를 설명합니다.

## 예제

:::example {id="smart-components/toast/overview" label="결과"}
:::

## 마크업

결과를 나타내는 제목은 필수입니다. 필요에 따라 설명, 아이콘, 작업을 추가합니다.

```html
<sf-toast status="success" icon="check_circle" heading="변경 사항을 저장했습니다"
  supporting-text="프로젝트 참여자가 새 버전을 사용할 수 있습니다."></sf-toast>
```

`heading`는 짧은 결과 제목, `supporting-text`는 기본 글자 크기의 설명, `icon`는 장식용 아이콘입니다.

## 변형

### 상태

`status` • 기본값 `neutral` • [참조 문서](#속성)

`status`는 공통 상태인 `neutral`, `info`, `success`, `warning`, `error`을 받습니다. 원하는 색보다 메시지 의미에 따라 선택하세요. 상태는 아이콘을 자동으로 추가하지 않으므로 `icon` 속성으로 지정합니다.

:::example {id="smart-components/toast/status" label="메시지 상태"}
:::

## 동작

### 표시 시간

기본적으로 메시지는 직접 닫을 때까지 유지됩니다. `duration`는 밀리초 단위의 표시 시간이며 포인터 또는 포커스가 메시지 안에 있는 동안 타이머가 멈춥니다. 사용자가 작업을 수행할 시간이 필요하므로 작업이 있는 메시지에는 `duration`를 지정하지 마세요.

```html
<sf-toast status="success" heading="링크를 복사했습니다" duration="5000" role="status"></sf-toast>
```

### 작업 실행 및 닫기

`action-text`, `action`, `actions-layout`, `closable` • [참조 문서](#속성)

`action-text`는 작업 버튼을 표시하고 `action`는 이벤트로 전달되는 식별값입니다. 버튼은 메시지의 상태에 맞는 은은한 색조로 표시합니다. 토스트에서 되돌릴 수 없는 작업을 실행하지 마세요. 삭제는 대화상자에서 확인하고 토스트에서는 ‘복원’을 제공합니다.

단일 작업에서 너비가 20rem를 넘으면 버튼을 텍스트와 같은 줄에 표시하고 더 좁으면 아래에 놓습니다. `actions-layout="under"`를 지정하면 항상 아래에 놓습니다. 두 번째 작업(`secondary-action-text`)이 있으면 두 버튼 모두 텍스트 아래에 놓습니다.

메시지 본문에는 도움말로 이동하는 ‘자세히 알아보기’ 링크 하나만 넣으세요. 다른 작업은 버튼으로 제공합니다.

:::example {id="smart-components/toast/actions" label="텍스트 옆과 아래의 작업" log="sf-toast-action sf-toast-close" log_open=false}
:::

작업 버튼을 누르면 `detail.action`가 포함된 `sf-toast-action`를 보냅니다. 닫으면 `sf-toast-close`를 보낸 뒤 요소를 제거합니다. 실제 작업은 애플리케이션이 수행합니다.

```js
const toast = document.querySelector('sf-toast');
toast.onAction((action) => {
  if (action === 'undo') restoreFile();
});
toast.onClose(() => console.log('메시지를 닫았습니다'));
```

예제에서는 메시지가 화면에 남아 있는 동안 ‘복원’을 눌러 삭제한 파일을 목록에 돌려놓을 수 있습니다.

:::example {id="smart-components/toast/undo" label="삭제 취소" preview=sandbox log="sf-toast-action sf-toast-close" log_console=true log_open=true}
:::

`closable="false"`는 닫기 버튼을 숨깁니다. 이 경우 타이머나 `close()` 메서드를 통해서만 닫을 수 있습니다.

### 배치

작업 결과는 [`SF.notify`](/ko/guide/functions/actions/notify/)로 표시하세요. 페이지의 공통 알림 영역이 하나 있으며 열린 모달 창보다 위에 있습니다. 애플리케이션이 메시지 위치와 목록을 관리해야 할 때는 `<sf-toast>`가 있는 별도 컨테이너를 사용합니다.

동시에 표시할 메시지 수는 애플리케이션 컨테이너에서 정합니다. 일반적으로 화면 모서리에 고정된 세로 열(`fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2`)을 사용합니다. `append()`로 메시지를 추가하고 사용자가 닫거나 `duration`가 만료되면 메시지는 스스로 제거됩니다.

예제에서는 높이 12rem인 테두리 영역이 화면 역할을 합니다. `contain: layout`가 이 영역을 고정 컨테이너의 기준으로 만들어 메시지가 안쪽 모서리에 나타납니다. 실제 페이지에서는 별도 래퍼 없이 창 모서리에 컨테이너를 배치합니다.

:::example {id="smart-components/toast/container" label="배치"}
:::

이 규칙은 별도 컨테이너를 사용할 때 적용됩니다. 열린 모달은 `z-9` 레이어 위에 있으므로 별도 컨테이너의 메시지가 모달 아래에 놓입니다. 모달 안에서 수행한 작업의 결과는 `close()` 후 그 모달에서 표시하세요. `SF.notify`의 알림 영역은 모달 위에 있으므로 모달이 열려 있어도 호출할 수 있습니다.

## 접근성

- 동적으로 추가하는 메시지에는 라이브 영역이 필요합니다. 예제처럼 초기 로드부터 존재하는 컨테이너에 `role="status"`를 지정하면 추가된 메시지를 안정적으로 읽으므로 메시지 자체에 역할이 필요하지 않습니다. 이미 텍스트로 채운 라이브 영역을 동적으로 추가하면 일부 스크린 리더가 읽지 못합니다. 공통 컨테이너가 없으면 일반 결과 메시지에 `role="status"`를, 긴급한 오류에 `role="alert"`를 직접 지정하세요. 초기 로드부터 페이지에 있는 메시지에는 라이브 역할이 필요하지 않습니다.
- `close-label`는 닫기 버튼의 접근 가능한 이름입니다. 기본값은 페이지 언어의 ‘메시지 닫기’에 해당하므로 문구를 바꿀 때만 지정합니다.
- 자동으로 사라지는 메시지에 필수 단계나 놓치기 쉬운 정보를 넣지 마세요. 포커스를 두거나 포인터를 올리면 타이머가 멈추지만 사용자가 메시지까지 이동할 때까지 기다려 주지는 않습니다.
- 작업 및 닫기 버튼은 일반적인 `Tab` 순서를 따르는 기본 버튼입니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `status` | 문자열 | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | `success` 또는 `error` 같은 의미 색상입니다. `default`와 `primary`도 허용되며 각각 `neutral`와 `info`를 뜻합니다. |
| `icon` | 문자열 | 비어 있음 | — | 선택적 장식용 아이콘 이름입니다. |
| `heading` | 문자열 | 비어 있음 | — | — |
| `supporting-text` | 문자열 | 비어 있음 | — | 기본 본문 글자 크기로 표시하는 짧은 보조 문구입니다. |
| `action-text` | 문자열 | 비어 있음 | — | 선택적 첫 작업의 레이블입니다. 기본적으로 버튼이지만 action-href가 있고 두 번째 작업이 없으면 해당 주소로 이동하는 링크가 됩니다. |
| `action` | 문자열 | `action` | — | sf-toast-action에 전달할 안정적인 작업 식별값입니다. |
| `action-href` | 문자열 | 비어 있음 | — | ‘열기’, ‘보기’, ‘자세히’처럼 한 번의 간단한 이동 작업에 사용할 주소입니다. 두 번째 작업이 없고 이 값을 지정하면 작업 버튼은 버튼 클래스가 적용된 링크(&lt;a&gt;)로 바뀝니다. 일반 링크처럼 이동하며 sf-toast-action에 해당 동작이 전달됩니다. |
| `secondary-action-text` | 문자열 | 비어 있음 | — | 두 번째 작업의 레이블입니다. 두 작업 모두 텍스트 아래 버튼으로 표시되고 action-href는 적용되지 않습니다. |
| `secondary-action` | 문자열 | `secondary` | — | sf-toast-action에 전달할 두 번째 작업의 고정 식별값입니다. |
| `actions-layout` | 문자열 | `auto` | `auto`, `under` | 작업 위치입니다. auto는 충분히 넓으면 텍스트 옆에, 좁으면 텍스트 아래에 놓습니다. under는 긴 본문에서 항상 아래에 놓습니다. 나머지 값은 auto로 처리합니다. |
| `closable` | 예/아니요 | 예 | — | 명시적인 이름이 있는 닫기 작업을 표시합니다. |
| `close-label` | 문자열 | — | — | 닫기 작업의 접근 가능한 이름입니다. 비워 두면 페이지 언어의 문구를 사용합니다(영어 기본값은 ‘Close message’). |
| `duration` | 숫자 | `0` | 0 이상 | 밀리초 단위로 지정한 표시 시간입니다. 0이면 닫을 때까지 유지합니다. |
| `role` | 문자열 | 비어 있음 | 빈 값, `status`, `alert` | 동적으로 삽입하는 피드백에만 사용하는 라이브 영역 역할입니다. |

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
| `close()` | 객체 | dismiss와 같이 sf-toast-close를 보내고 알림을 제거합니다. |
| `show(args?: object\|string)` | 객체 | 메시지를 표시합니다. |
| `setState(nextState: object)` | 객체 | 각 키를 케밥 표기법 속성으로 기록합니다. false, null, undefined 또는 빈 값이면 속성을 제거하고 true이면 빈 속성을 설정합니다. 나머지 값은 문자열로 변환합니다. |
| `onAction(handler: function, options?: object\|boolean)` | 객체 | sf-toast-action 핸들러를 추가하며 (action, detail, event)를 전달합니다. 함수가 아니면 무시합니다. |
| `onClose(handler: function, options?: object\|boolean)` | 객체 | sf-toast-close 핸들러를 추가하며 (detail, event)를 전달합니다. 함수가 아니면 무시합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-toast-action` | `{ action: string }` | 선택적 작업이 활성 상태에서 실행될 때 한 번 발생합니다. |
| `sf-toast-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 코드에서 닫기 명령을 실행해 메시지가 닫히기 전에 한 번 발생합니다. |
| `sf-toast-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-toast>`, 계약 `smart.toast` 버전 `1.4.10` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 상태 메시지로 읽으며 컴포넌트가 이름을 지정합니다. 키보드 조작은 `Tab`입니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/toast` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-toast` |

## 함께 보기

- [토스트 메시지](/ko/components/feedback/toast/) — 스마트 요소 없이 클래스로 구현한 메시지.
- [알림](/ko/smart/feedback/alert/) — 본문 안에 유지되는 메시지.
- 레시피: [‘주문하기’](/ko/recipes/edit/checkout/), [‘삭제’](/ko/recipes/remove/delete/), [‘설정 양식’](/ko/recipes/edit/settings-form/)
