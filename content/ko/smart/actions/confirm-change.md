---
title: "변경 확인"
description: "준비된 변경의 이전 값과 예정 값, 기본 ‘확인’ 버튼, 응답 기한과 결과를 표시하고 사용자 응답을 기다립니다."
---

# 변경 확인

:badge[sf-confirm-change]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

변경 확인 카드는 준비된 변경을 보여 주고 사용자가 승인하거나 거절할 때까지 기다립니다. 각 값의 변경 전후를 나란히 표시하며 채움 스타일의 기본 ‘확인’과 덜 강조된 ‘거절’ 버튼 아래에 응답 기한이 나옵니다. 응답 뒤에는 결과만 표시합니다. 어시스턴트의 제안, 동료의 수정, 저장 전 가져오기 등을 확인받을 때 사용하세요. 버튼을 누르면 이벤트만 발생하며 카드 자체는 변경을 적용하지 않습니다.

행 안에서 삭제를 확인하는 등 이전 값과 예정 값을 표시할 필요가 없다면 [확인](/ko/smart/actions/confirm/)를 사용하세요.

## 예제

:::example {id="smart-components/change-confirm/overview" label="섹션 이름 변경 전후"}
:::

## 마크업

- `heading`는 변경의 이름이며 생략하면 ‘변경될 내용’이 됩니다. `heading-level`는 카드를 배치한 곳에서의 제목 수준입니다.
- `changes`는 `{label, before, after}` 목록입니다. 속성은 JSON, 프로퍼티는 배열을 사용하며 프로퍼티가 우선합니다. 값은 텍스트이며 빈 값은 ‘비어 있음’으로 읽습니다.
- `change-id`는 앱에서 사용하는 변경의 이름입니다. 모든 이벤트에 포함됩니다.
- `description` 슬롯은 제목 아래의 한 줄이며 코드 또는 제안자를 표시할 수 있습니다.

## 변형

### 값이 없을 때

삭제처럼 ‘이전’과 ‘이후’로 표시할 값이 없는 변경은 제목과 응답 버튼으로 구성합니다. `accept-text`와 `decline-text`로 버튼 문구를 바꿀 수 있습니다.

:::example {id="smart-components/change-confirm/no-values" label="삭제: 제목과 두 응답"}
:::

### 위험한 변경

`status` • [참조 문서](#속성)

승인 버튼은 항상 채워진 기본 버튼이며 거절 버튼은 덜 강조합니다. 삭제처럼 되돌릴 수 없는 변경에 `status="danger"`를 지정하면 승인 버튼을 빨간색으로 채웁니다. 응답 아래에 기한을 표시하고 응답 후에는 결과를 표시합니다.

:::example {id="smart-components/change-confirm/danger" label="일반 변경과 위험한 변경"}
:::

## 상태

### 응답 전송 및 비활성 상태

누르면 카드는 `pending` 상태로 바뀝니다. 중복 입력을 막기 위해 응답 버튼이 사라지고 상태 줄에 진행 상황이 표시됩니다. `disabled`는 다른 요청을 전송 중일 때처럼 응답을 표시하되 누르지 못하게 합니다.

:::example {id="smart-components/change-confirm/state-pending" label="응답 전송 중 및 응답 비활성 상태"}
:::

### 결과

응답 후 앱이 `state`를 설정합니다. `accepted`는 승인, `declined`는 거절입니다. 응답을 전달하지 못했으면 `open`로 되돌리세요. `expires-at` 이후에 열린 카드는 `expired`로 읽히고 `sf-confirm-change-expired`를 한 번만 보냅니다.

:::example {id="smart-components/change-confirm/state-outcome" label="승인, 거절, 기한 만료"}
:::

## 적용

### 응답과 이벤트

사용자가 응답하면 `{id, accepted}`를 담은 `sf-confirm-change-answer` 이벤트가 발생합니다. `id`는 `change-id`의 값이고 `accepted`는 승인일 때 `true`, 거절일 때 `false`입니다. 앱이 변경을 적용하거나 거절하고 결과를 설정합니다. 이벤트를 취소하면(`preventDefault()`) 질문이 열린 상태로 남습니다. `answer({accepted: true})` 및 `answer({accepted: false})`는 사용자 응답과 같은 방식으로 코드에서 응답합니다.

```js
const card = document.querySelector('sf-confirm-change');
card.addEventListener('sf-confirm-change-answer', async (event) => {
  const {id, accepted} = event.detail;
  try {
    await (accepted ? api.apply(id) : api.reject(id));
    card.state = accepted ? 'accepted' : 'declined';
  } catch {
    card.state = 'open';
  }
});
```

## 접근성

- 카드는 제목으로 이름을 지정한 섹션이고 값은 설명 목록입니다. 스크린 리더는 ‘이름: 이전 값 뉴스, 예정 값 행사’처럼 읽습니다.
- 두 응답은 기본 버튼입니다(`Tab`, `Enter`, `Space`).
- 상태 줄은 현재 안내 후에 읽는 라이브 영역입니다. 버튼을 눌러 응답이 사라지면 상태 줄로 포커스가 이동합니다. 앱이 이벤트를 취소하면 첫 번째 응답으로 돌아갑니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `heading` | 문자열 | 비어 있음 | — | 변경의 내용입니다. 생략하면 카드 이름은 ‘변경될 내용’입니다. |
| `heading-level` | 문자열 | `3` | `2`, `3`, `4`, `5`, `6` | 카드가 위치한 곳의 제목 수준입니다. |
| `state` | 문자열 | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open`에서는 응답을 선택할 수 있습니다. 응답 버튼을 누르면 전송하는 동안 `pending` 상태가 됩니다. `waiting`은 응답을 보냈고 다른 사람의 확인을 기다리는 상태입니다. 응답 버튼을 숨기고 시계 아이콘 아래에 `waiting-text`를 표시합니다. 애플리케이션이 `waiting`을 설정하고 이후 `accepted`, `declined`, `expired`로 전환합니다. 이 세 상태에서는 결과만 표시합니다. 여기서 거절하면 컴포넌트가 숨겨지고(`hidden`), 포커스 표시와 함께 질문을 연 요소로 돌아갑니다. 해당 요소를 사용할 수 없으면 근처의 포커스 가능한 요소 또는 페이지의 다음 요소로 이동합니다. 컴포넌트에서 응답하지 않고 애플리케이션이 직접 `declined`를 설정하면 컴포넌트가 계속 표시됩니다. |
| `expires-at` | 문자열 | 비어 있음 | — | ISO 8601입니다. 기한 전에는 응답 아래 줄에 sf-time 형식으로 기한을 표시합니다(‘23:30까지 확인 가능’, ‘내일 10:00까지’ 등). 정확한 시각과 시간대는 툴팁에 표시합니다. 기한이 지나면 열린 카드가 만료 상태로 읽히고 `sf-confirm-change-expired` 이벤트를 한 번 보냅니다. |
| `change-id` | 문자열 | 비어 있음 | — | 앱에서 사용하는 변경 이름이며 모든 이벤트에 포함됩니다. |
| `disabled` | 예/아니요 | 아니요 | — | 다른 전송이 진행 중일 때처럼 승인 버튼이 보이지만 누를 수 없는 상태입니다. 거절, Escape, 창 닫기는 가능하므로 사용자는 언제든 나갈 수 있습니다. |
| `status` | 문자열 | 비어 있음 | 빈 값, `danger` | 승인의 효과입니다(C25, sf-confirm 설정과 동일). `danger`는 삭제 또는 되돌릴 수 없는 작업으로, 채워진 위험 버튼을 사용합니다. 생략하면 승인에 채워진 `primary` 기본 버튼을 사용합니다(C183 (6)). 거절 버튼은 두 경우 모두 덜 강조합니다. |
| `accept-text` | 문자열 | — | — | 승인 버튼의 레이블입니다. 비워 두면 페이지 언어의 ‘확인’을 사용합니다. |
| `decline-text` | 문자열 | — | — | 거절 버튼의 문구입니다. 비워 두면 페이지 언어의 ‘거절’을 사용합니다. |
| `waiting-text` | 문자열 | — | — | `waiting` 상태에서 변경 내용에 대한 다른 사람의 확인을 기다리는 동안 표시할 메시지입니다. 비워 두면 페이지 언어로 ‘확인 대기 중’을 표시합니다. |
| `changes` | 목록: 객체 | `[]` | — | 마크업에 JSON으로 지정하는 값입니다. 스크립트에서 설정한 프로퍼티가 우선합니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | `default` | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `open()` | 객체 | 질문을 다시 열어 응답을 선택할 수 있게 합니다. 조립된 컴포넌트가 질문을 열었다면 사용자가 응답하거나 기한이 끝나는 즉시 `{accepted, reason, value}` 응답을 받습니다. |
| `answer(args: object)` | 객체 | 사용자가 누른 것처럼 응답합니다. `accepted`가 true이면 승인, false이면 거절입니다. 카드가 닫혔거나 비활성화되었거나 응답이 취소되면 거부됩니다. |
| `confirm()` | 객체 | 승인 버튼을 누른 것처럼 ‘예’로 응답합니다. 마크업에서는 `data-sf-action="<id>.confirm"`를 사용합니다. |
| `cancel()` | 객체 | 거절 버튼입니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-confirm-change-answer` | `{ id: any, accepted: boolean }` | 사용자가 응답했습니다. 질문을 열린 상태로 유지하려면 이벤트를 취소하세요. |
| `sf-confirm-change-expired` | `{ id: any }` | 열린 카드가 `expires-at` 시각을 넘겼습니다. 지정한 시각마다 한 번 알립니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-confirm-change>`, 계약 `smart.confirm-change` 버전 `1.11.0` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 기능으로 향후 버전에서 변경될 수 있습니다. 포트를 통해 연결된 앱에서만 작동합니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 페이지 영역으로 읽고 컴포넌트가 이름을 지정합니다. 키보드 조작은 `Tab`, `Enter`, `스페이스`를 지원합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm-change` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm-change` |
