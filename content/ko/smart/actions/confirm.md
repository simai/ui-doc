---
title: "확인"
description: "작업 중인 위치에서 결과를 설명하고 두 가지 응답, 대기 상태, 처리 결과와 응답 기한을 표시합니다."
---

# 확인

:badge[sf-confirm]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

사용자는 파일 행에서 파일 삭제를 확인하거나, 구성원을 제외하거나, 섹션 보기를 복원할 수 있습니다. 컴포넌트는 예상되는 결과와 두 가지 응답을 제시하고 대기 상태와 최종 결과를 표시합니다. 버튼은 응답만 알리며 실제 작업은 페이지가 수행합니다.

## 예제

파일 행의 휴지통 버튼을 누르면 해당 행에 확인 질문이 나타납니다. ‘삭제’를 누르면 페이지가 파일을 삭제할 때까지 기다린 뒤 결과를 표시하고 행을 제거합니다. ‘취소’를 누르면 원래 행으로 돌아갑니다. ‘파일 복원’으로 예제를 다시 시작할 수 있습니다. 아래 로그에서 응답을 확인하세요.

:::example {id="smart-components/confirm/overview" label="삭제" preview=sandbox log_console=true log_open=false}
:::

페이지가 행 안에 표시하는 질문입니다.

```html
<sf-confirm question="다음 파일을 삭제할까요? 견적서.xlsx? 모든 참여자가 이 파일을 사용할 수 없게 됩니다."
            confirm-id="f-18" accept-text="삭제" status="danger"></sf-confirm>
```

`question`에는 질문을 완전한 문장으로 작성합니다. `confirm-id`는 페이지가 부여한 질문 식별자이며 모든 이벤트에 포함됩니다.

## 사용 시점

- **특정 행이나 인접한 항목에 대한 질문.** 확인 UI를 문서 흐름에 배치할 수 있어 별도 창이 필요하지 않습니다.
- **되돌릴 수 없는 작업.** 모든 참여자의 파일 삭제, 전송, 접근 권한 철회 등이 해당합니다.
- **응답만 읽어도 작업을 알 수 있어야 합니다.** ‘예’ 대신 ‘삭제’나 ‘제외’를 사용하세요.

## 다른 컴포넌트를 사용할 때

- **되돌릴 수 있는 작업**은 즉시 실행하고 [알림](/ko/smart/feedback/toast/)에 ‘실행 취소’를 제공하세요. 불필요한 질문은 작업을 지연시키고 사용자가 내용을 읽지 않고 누르게 합니다.
- **페이지 전체에서 다른 작업을 중단해야 할 때**는 [모달 창](/ko/smart/overlays/modal/)을 사용하세요.
- **각 값이 어떻게 바뀔지 보여 줘야 할 때**는 [변경 확인](/ko/smart/actions/confirm-change/)을 사용하세요.

## 자주 하는 작업

### 서버 응답을 기다리는 삭제

응답을 누르면 질문이 대기 상태로 바뀝니다. 페이지가 결과를 설정합니다. 적용에 실패하면 질문을 다시 열고 이유를 알립니다. 두 질문에서 각각 ‘삭제’를 눌러 보세요.

:::example {id="smart-components/confirm/server" label="거부" preview=sandbox log_console=true log_open=false}
:::

```js
confirm.addEventListener('sf-confirm-answer', (event) => {
  if (!event.detail.accepted) {
    confirm.state = 'declined';
    return;
  }
  removeFile(event.detail.id)
    .then(() => { confirm.state = 'accepted'; })
    .catch(() => {
      confirm.state = 'open';
      status.textContent = '삭제되지 않았습니다. 다시 시도해 보세요..';
    });
});
```

`sf-confirm-answer` 이벤트를 취소하면 질문은 열린 상태로 유지됩니다.

## 외형

### 모양

`appearance` • 기본값 `inline` • [참조 문서](#속성)

질문을 행 안에 표시하거나, 테두리가 있는 카드로 배치하거나, 확인 대화 상자 안에 넣을 수 있습니다.

| 값 | 사용 시점 |
|:---|:---|
| `inline` | 표나 목록 행 안의 질문입니다. 행 구분선 위에 별도 테두리 없이 은은한 배경으로 표시됩니다. |
| `card` | 독립 블록으로 표시하는 질문입니다. 설명은 `description` 슬롯에 넣습니다. |
| `window` | 확인 대화 상자 `sf-modal size="question"`의 내용입니다. 작업의 결과, 결정에 필요한 문구, 옵션과 응답을 표시합니다. |

행 안의 질문에는 `surface-container` 배경과 `--sf-radius-2` 모서리 반경을 적용합니다. 안쪽 여백은 위아래 `--sf-space-1/2`, 좌우 `--sf-space-1`이며 휴대전화에서는 사방이 `--sf-space-1/2`입니다. 구분선은 질문 아래에 하나만 표시합니다. 위험한 작업도 배경은 같으며 질문과 빨간 버튼으로 위험을 알립니다. 취소하면 질문과 배경이 사라지고 질문을 연 버튼으로 포커스가 돌아갑니다. 배경의 여백, 모서리 반경, 채우기 색은 각각 `--sf-confirm-inset`, `--sf-confirm-radius`, `--sf-confirm-background-color`로 조정합니다.

:::example {id="smart-components/confirm/card" label="설명이 있는 카드" preview=inline}
:::

### 확인 대화상자

위험한 작업의 확인 창은 [모달 창](/ko/smart/overlays/modal/) `size="question"` 안에 `sf-confirm appearance="window"`를 배치합니다. 질문은 창 제목이 되며 `sf-confirm` 안에서는 그룹의 이름으로만 사용합니다. 작업의 결과(`description` 슬롯)와 결정에 필요한 문구(`consequence`)는 은은한 배경에 표시합니다. 사용자가 응답과 함께 선택하는 옵션은 `options` 슬롯에 넣습니다. 행 시작에 빨간 확인 버튼과 ‘취소’ 버튼을 순서대로 배치합니다. 열 때는 ‘취소’에 포커스를 둡니다. ‘취소’, `Escape`, 닫기 버튼, 배경 클릭은 모두 거절로 처리하고 창을 닫습니다.

`require`을 지정하면 결과 설명 아래에 ‘확인하려면 …을 입력하세요’라는 안내와 이름, 입력란이 나타납니다. 빨간 버튼은 계속 누를 수 있습니다. 이름을 입력하기 전에 누르면 입력란으로 포커스가 이동하고 입력할 내용이 아래에 표시됩니다.

```html
<sf-modal modal-id="site" heading="사이트를 삭제하세요. shop-example?" size="question">
  <sf-confirm slot="content" appearance="window" status="danger"
      question="사이트를 삭제하세요. shop-example?" accept-text="사이트를 삭제하세요."
      consequence="이 사이트는 복구할 수 없습니다.." require="shop-example">
    <p slot="description">사이트와 함께 삭제됩니다. 1 240 페이지, 3 200 파일 및 주문.</p>
  </sf-confirm>
</sf-modal>
```

:::example {id="smart-components/confirm/window" label="확인 대화 상자 안에서" preview=sandbox log_console=true log_open=false}
:::

### 위험한 행동

`status` • [참조 문서](#속성)

일반 질문, 위험한 질문, 대화 상자 모두 확인은 배경색이 있는 기본 버튼이고 ‘취소’는 배경색이 없습니다. `status="danger"`은 삭제하거나 되돌릴 수 없는 작업을 표시합니다. 이때 확인 버튼은 빨간색이고 일반 질문에서는 기본 색상입니다.

:::example {id="smart-components/confirm/destructive" label="일반 작업과 위험한 작업" preview=inline}
:::

응답 문구는 `accept-text` 및 `decline-text`로 설정합니다. 생략하면 페이지 언어로 ‘확인’과 ‘취소’를 표시합니다.

## 상태

### 대기 상태와 결과

`state` • 기본값 `open` • [참조 문서](#속성)

상태는 응답을 선택할 수 있는지, 응답을 적용하는 중인지, 결과만 표시하는지를 나타냅니다.

:::example {id="smart-components/confirm/states" label="상태" preview=sandbox}
:::

| 값 | 표시 내용 |
|:---|:---|
| `open` | 질문과 답변 |
| `pending` | 선택한 응답에 진행 표시기가 나타나고 다른 응답은 비활성화됩니다. |
| `accepted`, `declined`, `expired` | 단순히 결과 |

### 비활성

`disabled` • [참조 문서](#속성)

응답 버튼은 보이지만 누를 수 없습니다. 예를 들어 다른 곳에서 전송이 진행 중일 때 사용합니다.

:::example {id="smart-components/confirm/disabled" label="응답 가능 상태와 비활성 상태" preview=inline}
:::

### 응답 기한

`expires-at` • [참조 문서](#속성)

기한이 지나면 열린 질문을 만료 상태로 표시합니다. 이 예제에서는 10초 안에 응답해야 합니다. ‘다시 시작’은 새 기한으로 질문을 다시 엽니다.

:::example {id="smart-components/confirm/expiry" label="응답 시간" preview=sandbox log_console=true log_open=false}
:::

기한은 ISO 8601 형식입니다. 만료되면 `sf-confirm-expired` 이벤트를 한 번 보냅니다.

## 접근성

질문은 질문 문구 자체를 이름으로 하는 그룹입니다. 상태 영역은 변경을 정중하게 알리며, 알림 전부터 페이지에 존재합니다.

응답 후 버튼이 사라지면 상태 영역으로 포커스가 이동합니다. 페이지가 질문을 다시 열면 첫 번째 응답으로 돌아갑니다.

Tab으로 응답에 이동하고 Enter 또는 스페이스바로 선택합니다. 열린 질문 안에서 Escape를 누르면 ‘취소’와 같습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `question` | 문자열 | 비어 있음 | — | 어떤 일이 일어날지 한 문장으로 묻습니다. 예를 들어 ‘보고서.pdf 파일을 삭제할까요?’입니다. 질문을 생략하면 화면 낭독기에 ‘확인’으로 안내합니다. |
| `state` | 문자열 | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open`에서는 응답을 선택할 수 있습니다. 응답 버튼을 누르면 전송하는 동안 `pending` 상태가 됩니다. `waiting`은 응답을 보냈고 다른 사람의 확인을 기다리는 상태입니다. 응답 버튼을 숨기고 시계 아이콘 아래에 `waiting-text`를 표시합니다. 애플리케이션이 `waiting`을 설정하고 이후 `accepted`, `declined`, `expired`로 전환합니다. 이 세 상태에서는 결과만 표시합니다. 여기서 거절하면 컴포넌트가 숨겨지고(`hidden`), 포커스 표시와 함께 질문을 연 요소로 돌아갑니다. 해당 요소를 사용할 수 없으면 근처의 포커스 가능한 요소 또는 페이지의 다음 요소로 이동합니다. 컴포넌트에서 응답하지 않고 애플리케이션이 직접 `declined`를 설정하면 컴포넌트가 계속 표시됩니다. |
| `expires-at` | 문자열 | 비어 있음 | — | ISO 8601 형식의 응답 기한입니다(예: `2026-12-01T18:00`). 기한이 지나면 질문이 만료되고 `sf-confirm-expired` 이벤트를 한 번 보냅니다. |
| `confirm-id` | 문자열 | 비어 있음 | — | 애플리케이션에서 이 질문을 식별하는 값입니다. 행이나 레코드의 ID 등을 사용할 수 있으며 모든 이벤트에 포함됩니다. |
| `disabled` | 예/아니요 | 아니요 | — | 다른 전송이 진행 중일 때처럼 승인 버튼이 보이지만 누를 수 없는 상태입니다. 거절, Escape, 창 닫기는 가능하므로 사용자는 언제든 나갈 수 있습니다. |
| `status` | 문자열 | 비어 있음 | 빈 값, `danger` | 확인의 효과(C13)입니다. danger는 삭제 또는 되돌릴 수 없는 작업을 의미합니다. 확인은 빨간 배경의 버튼으로, 거절은 배경 없는 버튼으로 표시합니다(C25). |
| `appearance` | 문자열 | `inline` | `inline`, `card`, `window` | `inline`에서는 질문과 응답을 해당 행의 구분선 위에 배치합니다. 배경은 `surface-container`, 모서리 반경은 `--sf-radius-2`, 안쪽 여백은 `--sf-space-1/2`와 `--sf-space-1`이며 휴대전화에서는 사방 `--sf-space-1/2`입니다. 별도 테두리는 없습니다. `card`에서는 테두리와 여백이 있는 카드에 넣습니다. `window`은 확인 창(`sf-modal size="question"`)의 내용입니다. 창 헤더가 있으면 창 제목이 질문이 되므로 같은 문구를 본문에 반복하지 않습니다. 독립 페이지에서는 질문을 배경 위 `--sf-space-1` 간격에 굵은 4단계 제목으로 표시합니다. 결과 설명을 은은한 배경에 넣고 결정에 필요한 문구(`consequence`)를 별도 줄에 표시합니다. 이어서 페이지 옵션, 입력할 이름(`require`), 응답 버튼을 배치합니다. 행 시작에는 빨간 확인 버튼이 먼저 옵니다. |
| `consequence` | 문자열 | 비어 있음 | — | 대화 상자에서 ‘사이트를 복구할 수 없습니다’ 또는 ‘메뉴는 휴지통에 30일간 보관됩니다’처럼 결정에 필요한 문구를 결과 설명 마지막에 별도 줄로 표시합니다. 중간 굵기의 문구와 확인 버튼이 위험을 알리며 배경색은 그대로 유지합니다. |
| `require` | 문자열 | 비어 있음 | — | 대화 상자에서 확인 전에 입력해야 하는 이름입니다. ‘확인하려면 &lt;이름&gt;을 입력하세요’라는 안내와 코드 형식의 이름, 입력란을 표시합니다. 이름은 한 번 눌러 전체를 복사할 수 있으며 붙여넣기도 허용합니다. 확인 버튼은 항상 배경색이 있고 누를 수 있습니다. 입력 전에 버튼을 누르거나 필드에서 `Enter`를 누르면 입력란에 포커스가 가고 필요한 값이 아래에 표시됩니다. |
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 두 응답 버튼의 컨트롤 크기 단계입니다. 페이지에서 달리 지정하지 않으면 버튼과 입력 필드의 기본 단계인 1입니다. 밀집 영역(data-sf-density=’compact’)에서는 한 단계 작아집니다. |
| `accept-text` | 문자열 | — | — | 승인 버튼의 레이블입니다. 비워 두면 페이지 언어의 ‘확인’을 사용합니다. |
| `decline-text` | 문자열 | — | — | 거절 버튼 레이블입니다. 비워 두면 페이지 언어로 ‘취소’를 표시합니다. |
| `waiting-text` | 문자열 | — | — | `waiting` 상태에서 질문에 대한 다른 사람의 확인을 기다리는 동안 표시할 메시지입니다. 비워 두면 페이지 언어로 ‘확인 대기 중’을 표시합니다. |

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
| `open()` | 객체 | 질문을 다시 열어 응답을 선택할 수 있게 합니다. 조립된 컴포넌트가 질문을 열었다면 사용자가 응답하거나 기한이 끝나는 즉시 `{accepted, reason, value}` 응답을 받습니다. |
| `answer(args: object)` | 객체 | 코드에서 응답합니다. `answer({accepted: true})`은 수락, `answer({accepted: false})`는 거절입니다. 질문이 없거나 닫혀 있거나 비활성 상태이거나 응답이 취소되면 동작하지 않습니다. |
| `confirm()` | 객체 | 승인 버튼을 누른 것처럼 ‘예’로 응답합니다. 마크업에서는 `data-sf-action="<id>.confirm"`를 사용합니다. |
| `cancel()` | 객체 | 거절 버튼을 누른 것처럼 응답합니다. 마크업에서는 `data-sf-action="<id>.cancel"`을 사용합니다. 열린 질문에서 Escape를 눌러도 같습니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-confirm-answer` | `{ id: any, accepted: boolean }` | 사용자가 응답했습니다. 질문을 열린 상태로 유지하려면 이벤트를 취소하세요. |
| `sf-confirm-expired` | `{ id: any }` | `expires-at` 기한이 만료되었습니다. 기한마다 한 번만 발생합니다. |

### 장소

`slot` 속성이 있는 요소로 슬롯 내용을 지정합니다. 예: `<p slot="description">…</p>`.

| 위치 | 내용 |
|:---|:---|
| `description` | 질문만으로 부족할 때 아래에 표시하는 설명입니다. 무엇이 남고 사라지는지 안내합니다. |
| `options` | 확인 창에서 응답과 함께 선택하는 옵션입니다(예: ‘휴지통을 거치지 않고 바로 삭제’). 결과 설명 아래 `--sf-space-2` 간격에 배치합니다. |

### 변수

공개 변수의 이름은 고정되어 있으며 값은 요소 자체나 상위 요소에 설정합니다.

| 변수 | 지정하는 내용 |
|:---|:---|
| `--sf-confirm-gap` | 질문, 설명, 응답 사이의 간격입니다. |
| `--sf-confirm-inset` | 카드의 안쪽 여백(`appearance="card"`)입니다. |
| `--sf-confirm-radius` | 카드 모서리 반경입니다. |
| `--sf-confirm-background-color` | 카드 배경색 |
| `--sf-confirm-border-color` | 카드 테두리 색입니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-confirm>`, 계약 `smart.confirm` 버전 `1.6.0` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 기능으로 향후 버전에서 변경될 수 있습니다. 포트를 통해 연결된 앱에서만 작동합니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 화면 낭독기는 그룹으로 읽으며 컴포넌트가 이름을 지정합니다. 사용 가능한 키는 `Tab`, `Enter`, `스페이스`, `Esc`입니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm` |

## 함께 보기

- [변경 확인](/ko/smart/actions/confirm-change/) — 각 값의 변경 전후를 표시합니다.
- [모달 창](/ko/smart/overlays/modal/) — 확인하는 동안 페이지 전체의 작업을 중단해야 할 때 사용합니다.
- 레시피: [‘행 선택 및 일괄 작업’](/ko/recipes/remove/bulk-actions/), [‘삭제’](/ko/recipes/remove/delete/)
