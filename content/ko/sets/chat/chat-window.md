---
title: "채팅 창"
description: "호스트 포트에 연결하는 채팅 창 전체입니다. 대화 목록, 열린 대화, 입력 필드, 대화 상대 선택, ‘내 파일’을 포함합니다."
---

# 채팅 창

:badge[sf-chat-window]{variant=outline scheme=on-surface size=1/2} :badge[1.14.6]{variant=outline scheme=on-surface size=1/2}

`<sf-chat-window>` - 전체 채팅 창 : 대화 목록, 열린 대화, 입력 필드, 대화 상대 선택 및 "나의 파일."창은 부분으로 수집 - [대화 목록](/ko/sets/chat/chat-threads/), [피드](/ko/smart/content/list-feed/), [채팅 입력 필드](/ko/sets/chat/chat-composer/), [대화 상대 선택](/ko/sets/chat/chat-interlocutor/) 및 [채팅 메시지](/ko/sets/chat/chat-message/), - 다운로드자는 그들을 직접 가져옵니다.

창은 네트워크에 접속할 수 없습니다: 데이터는 호스트에서 제공되며, 호스트가 창의 명령에 응답합니다. 권한, 돈, 메모리 및 전달은 모두 호스트에 남아 있습니다. 창은 한 페이지에서 보이는 것만 유지합니다: 대화에 입력된 텍스트, 이미 다시 질문된 실패한 답변, 포커스의 이동 등.

**`chat` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI Chat](/ko/sets/chat/) 세트(`simai/ui-chat`, npm `@simai-studio/chat`)에서 제공되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 이 페이지의 예제와 레퍼런스는 사이트에서 연결한 세트 릴리스를 기준으로 합니다. 배지는 해당 릴리스의 컴포넌트 버전을 표시합니다. 세트에 포함된 모든 컴포넌트의 버전은 [채팅](/ko/sets/chat/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

:::example {id="smart-components/chat-window/overview" label="대화, 목록 및 입력 필드" preview=sandbox}
:::

## 마크업

레이아웃에는 기능 목록을 나타내는 태그가 있습니다. (`<sf-chat-window capabilities="…">`). 페이지는 포트와 데이터를 전송합니다 ([포트와 의도](#포트와-의도) 참조).

- `capabilities` — 포트의 일부로, 호스트 (`assistant`, `people`, `files`, `edit`, `delete`, `feedback`, `proposals`, `conversation-create`, `conversation-manage`, `interlocutors`, `read`)를 지원하며, 창의 기능을 제공합니다. 창이 제공할 수 없는 것은, 창 자체적으로 "불가능"이라고 응답합니다.
- `landmark`과 `heading-level`은 다른 페이지의 창을 만듭니다: `section` 및 제목 레벨 `2`.
- 이 포털의 설정: `me`, `conversations`, `conversation`, `messages`, `history`, `feed-state`, `limits`, `interlocutors`, `notice`. 여러 개를 한 번에 – 기능 `set-data {data}`.

## 변형

### 페이지에 내장한 창

`embedded`을 사용하면 창을 페이지에 내장할 수 있습니다. 컨테이너 높이를 사용하고 창 자체 프레임을 표시합니다. 예제에서는 페이지 제목 아래에 창을 놓습니다. `landmark="section"`는 창을 페이지의 섹션으로 만들고, `heading-level="2"`은 창 제목을 페이지 제목보다 한 수준 낮춰 스크린 리더가 순서대로 읽도록 합니다.

`embedded` 없이 창은 전체 화면 높이를 차지합니다 : 그래서 그것은 개별 페이지에 배치됩니다.이 페이지의 예제는 예제 프레임이 콘텐츠 아래의 높이를 조정하기 때문에 내장되어 있습니다.

:::example {id="smart-components/chat-window/embedded" label="페이지 내부 창" preview=sandbox}
:::

## 상태

### 열려 있는 대화가 없을 때

대화가 시작되지 않았을 때, 중간에 인사 메시지가 표시되고 입력 상자가 첫 번째 질문을 기다립니다. 호스트가 대화 참여자를 알리지 않은 경우 (`interlocutors`), 누구를 환영할지는 없으므로, 입력 상자는 사라지고 대신 "왼쪽 대화 중 하나를 선택하거나 새로운 대화를 시작하세요"라는 문구가 표시됩니다.

:::example {id="smart-components/chat-window/greeting" label="대화 없이 인사" preview=sandbox}
:::

## 사용 방법

### 포트와 의도

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create"></sf-chat-window>
<script type="module">
  const chat = document.querySelector('sf-chat-window');
  chat.connectPort({
    port: 'simai.chat-port', version: '1.0.0', capabilities: ['conversation-manage'],
    raise: (intent, payload) => host.answer(intent, payload), // {answer, reason, data}
  });
  chat.setData({me, conversations, conversation: null, messages: [], history: {has_older: false}, feed_state: 'ready'});
</script>
```

기본 동작 `connect-port {port}`을 통해 포트가 할당됩니다. 포트는 `{port, version, capabilities, raise}` 객체이며, `raise`은 `{answer, reason, text, data}`의 의도에 응답합니다. `answer`는 `applied`, `conflict`, `refused` 또는 `unavailable`입니다. 적용된 응답의 데이터를 사용합니다.

모든 의도는 먼저 `sf-chat-window-<글로글>`의 이벤트로 발생합니다 `detail` `{request-id, intent, kind, payload}`. 이벤트는 취소됩니다: 페이지는 취소, 의도를 거부하고 포트는 요청되지 않습니다. 포트가없는 호스트는 이러한 이벤트를 듣고 `settle {request-id, result}`의 행동에 응답합니다.

```js
chat.addEventListener('sf-chat-window-open', (event) => {
  if (event.detail.kind === 'conversation') history.pushState({}, '', `/chat/${event.detail.payload.conversation_id}`);
});
```

### 채팅 창 전용 기능

문 위 창은 자신의 것을 알고, 호스트는 그것을 발표 `capabilities`: `x-archive-view` - 개별 목록의 아카이브, `x-conversations-paging` - 다음 페이지의 목록, `x-conversations-search` - 제목 검색, `x-conversation-pin` - "지정", `x-early-upload` - 선택할 때 즉시 파일을 다운로드, `x-my-files` - "나의 파일" 대화 장소, `x-brief` - 응답에 작업을 명확히, `x-conversation-start` - "새로운 대화"와 "새로운 그룹", `x-members` - "참가자" 열린 그룹, `x-members-manage` - 그것의 구성 관리, `x-reactions` - 메시지에 대한 반응, `x-reply` - 메시지에 대한 응답.

### 레이아웃과 페이지 UI

SIMAI Framework가 영역을 배치합니다. 채팅 창은 Core의 `.sf-workspace` 작업 공간을 사용합니다. 배치는 브라우저 창이 아닌 컨테이너의 너비로 결정됩니다. 너비가 72rem보다 크면 목록, 대화, 출처 보기가 열로 나란히 표시됩니다. 더 좁으면 한 번에 영역 하나만 표시됩니다. 대화 헤더의 ‘대화 목록’으로 목록에 돌아갈 수 있고, 출처 보기는 대화 위에 배경을 어둡게 한 패널로 열립니다. 목록 위 검색, 헤더, 읽기 열 아래 입력 필드, 대화 자리를 대체하는 ‘내 파일’은 창이 구성합니다. 건너뛰기 링크, 버튼, 사용량, 세션 만료 대화상자 등 페이지 UI는 페이지가 담당합니다. 창을 연결하기 전에 `parts`에 이런 노드를 추가합니다. 페이지 전용 레일은 `parts.shell`의 첫 요소로 넣고 `.sf-workspace-rail` 클래스를 지정합니다. 셸의 `data-sf-workspace-list="hidden"` 속성으로 목록을 숨길 수 있습니다. `chat-shell--side-hidden`, `chat-shell--side-open`, `chat-shell--preview`, `chat-shell--preview-sheet` 클래스는 제거되었습니다. 공개 변수는 `--sf-chat-window-side-width`, `--sf-chat-window-side-color`, `--sf-chat-window-width`, `--sf-chat-window-text-color`, `--sf-chat-window-muted-color`, `--sf-chat-window-border-color`입니다.

### 사용자 간 대화

`people`의 기능을 통해, 이 창은 사람들과 대화합니다. 이 기능들은 `people`, 반응, 그리고 답변과 함께 포함됩니다.

**작성자별 표시 방식.** 메시지 모양은 작성자 유형에 따릅니다. `author.kind`은 `person`(기본값), `assistant`, `agent`, `bot`입니다. 이 필드는 1.0 포트에 없으며 `people`에서만 읽습니다. 이 필드가 없는 `kind: assistant`은 `assistant`으로 표시합니다. 사람의 메시지는 말풍선과 `sf-avatar`(`author.avatar_url` 또는 `author.avatar`, 없으면 이니셜)를 사용합니다. 나머지는 말풍선 없이 열 전체에 문서로 표시하며 텍스트 시작점은 사람의 메시지와 맞춥니다. 얼굴 대신 중립 아이콘, 이름, ‘AI’, ‘에이전트’, ‘봇’ 중 하나를 표시하여 색만으로 구분하지 않습니다. `asked_by: {name}`에는 ‘…의 요청으로’에 들어갈 이름을 호스트가 문자열 그대로 전달합니다. 문서에는 단계, 출처, 파일과 대기 상태가 포함됩니다. 복사와 평가 버튼은 계속 표시하고 평가는 평가한 사용자에게만 보여 줍니다. 텍스트가 약 14줄보다 길면 ‘전체 보기’로 접습니다. 표와 후속 제안은 접지 않으며, 대화 검색에서는 펼친 텍스트를 찾습니다. 일대일 대화(`conversation.type: private`)에서는 헤더가 작성자를 식별하므로 피드에 아이콘과 이름을 반복하지 않습니다. 문서는 편집할 수 없고 `can_delete`가 있으면 삭제할 수 있습니다.

**입력 필드는 계속 사용할 수 있습니다.** AI가 답변을 작성하는 동안에도 입력 필드를 막거나 대기열에 넣지 않으며, 답변이 끝나도 포커스를 가져가지 않습니다. 호스트의 허용(`can_stop`)과 `assistant`가 있으면 해당 메시지에만 중지 버튼이 표시되며 `wait.stop {conversation_id}`를 전송합니다. 포트에는 개별 메시지만 중지하는 의도가 없습니다. 사용자의 전송이 처리되는 동안 입력 필드는 이전과 같이 대기하며 중지 버튼은 표시하지 않습니다.

**헤더.** `people`이 있으면 헤더가 대화 상대를 식별합니다. 아바타는 목록 행의 `avatar`를 사용하고 대화 이름과 보조 문구는 목록 행 또는 대화의 `subtitle`를 사용합니다(예: ‘참가자 12명’, ‘온라인’). `interlocutors`가 없으면 빈 도우미 선택기를 숨깁니다. `people`가 없으면 기존 헤더를 표시합니다.

#### 반응

`message.reactions: [{emoji, count, mine}]` : 메시지에서 압축 상태와 이름을 가진 캡슐 버튼 ("응답 👍, 3, 당신의"). 메시지에 굴러 또는 초점을 더 이상 세 개의 버튼이 없습니다 : "응답" (`x-reply`), "응답", "<"와 "변경" 및 "삭제" 가능한 경우; 센서 화면에 그들은 항상 볼 수 있고 최소 44 px. `x-reactions` 및 `x-reply`없이 사람은 이전 두 버튼이 남아 있습니다.

`message.react {conversation_id, message_id, emoji, on}`, 이벤트 `react`. 창은 사전에 아무것도 보여주지 않습니다 : 호스트가 응답하지 않을 때까지, 약은 기다리고 (`aria-busy`) 두 번째 압력을 받아들이지 않습니다. `applied`에서 `data: {message}` : 메시지는 검토에 쏟아져, 같은 검토도 (반응은 그것을 변경할 의무가 없습니다), 더 오래된 손실. 거부 : 필드 위의 조용한 라인, 계산기는 변경되지 않습니다. 멀리 떨어져서 자신의 보내지 않은 사람에게는 아닙니다.

#### 메시지에 답하기

`message.reply_to: {id, author: {name}, text}`은 말풍선이나 문서 상단에 인용문으로 표시됩니다. 이름과 한 줄의 텍스트를 보여 주며 왼쪽에 구분선을 둡니다. ‘답장’을 누르면 입력 필드 위에 인용문과 닫기 버튼을 표시하고 입력 필드에 포커스를 둡니다. 입력 필드에서 Escape를 누르면 인용 표시부터 닫습니다. 인용문을 누르면 피드에 있는 원래 메시지로 스크롤하고 잠시 강조합니다. `prefers-reduced-motion`을 설정한 경우 부드러운 스크롤과 애니메이션을 사용하지 않습니다. 원래 메시지를 아직 불러오지 못한 경우에는 움직이지 않고 ‘메시지를 불러오지 않았습니다’라는 안내를 표시합니다. 삭제한 메시지(`reply_to.is_deleted` 또는 피드에서 삭제된 원본)의 인용문은 ‘삭제된 메시지’로 표시합니다.

전송. 포트 1.0은 불필요한 필드를 금지합니다 (`message.send`, `additionalProperties: false`), 따라서 응답은 `message.reply`의 의도로 전송되며, 동일한 이벤트 (`submit`, `kind: reply`)와 동일한 필드와 함께 `reply_to_id`: `{conversation_id, body, files, client_key, interlocutor, reply_to_id}`으로 전송됩니다. 인용 없이 – 일반적인 `message.send`입니다. 호스트는 적합한 경우를 어댑터에 하나만 필요합니다. 반복 – `message.retry`, 동일한 `client_key`.

전송 시, 대화 변경 시, 그리고 입력된 텍스트와 마찬가지로, 이 페이지의 대화 내에서 기억됩니다. 전송이 실패하면, 텍스트와 함께 유지됩니다.

### 새 대화와 새 그룹

`x-conversation-start` 머릿속에 두 가지 옵션이 있습니다: “새로운 대화”와 “새로운 그룹”. 이 형식은 대화의 위치를 차지하고, 휴대폰에서는 전체 화면으로 표시됩니다. 사람을 찾기 위해 `sf-input-lookup`; 창이 호스트에게 목적을 묻습니다 `recipients.search {query}` (이벤트 `query`, `kind: recipients`), 답변은 `data: {items: [{id, name}]}`입니다. 자신을 선택할 수 없습니다.

개인 대화는 사람을 선택할 때 즉시 시작됩니다 : `conversation.start {kind: 'private', user_id}`. 그룹은 "창조"로 이동합니다 : `conversation.start {kind: 'group', title, member_ids, client_key}`. 둘 다 이벤트 `create`. 호스트는 `applied`와 `data: {conversation}`를 응답하고 새로운 목록을 제공합니다 `conversations`. 창은 양식을 닫고 대화를 열고 필드에 초점을 넣습니다. 그룹의 한계 - `limits.group` : 기본 이름으로 120 문자, 최대 49 사람, 2 문자에서 검색, 최대 20 답변. 가능성이 없으면 창이 이전; 포트 1.0 변경되지 않습니다.

### 그룹 참가자

`x-members`에서 열린 그룹 (`conversation.type` - `group` 또는 `channel`) 헤더에 "참가자"팀이 있습니다. 종은 대화 장소에 서, 제목과 "다음"; 탈출은 그것을 닫고 팀에 초점을 반환합니다. 구성 창에서 질문 : `members.list {conversation_id}`, 이벤트 `open`, `kind: members`; 대답 - `data: {participants: [{id, name, role}]}`, 최대 500 사람. 역할 : "주인", "관리자", "참가자", "보시다." 없이는 `x-members-manage`는 읽기만을 수 있습니다.

C `x-members-manage` 그룹을 관리하는 모습. 머리에 - " 추가" (대화에있는 경우 `can_manage`‘출발’(출발)을 하다 보면 `can_leave`라인은 "<"와 " 역할", "제외" 및 "유산을 전달"하지만 호스트가 라인의 깃발을 허용하는 것만이 있습니다. `canChangeRole`, `canRemove`, `canTransfer`깃발이 없습니다 - 버튼이 없습니다 : 누가 할 수 있는지 호스트가 결정합니다. "제거", "재산을 변경" 및 "출구"는 현장에서 확인을 요청합니다; 역할은 즉시 변경됩니다. " 추가"는 새로운 그룹과 같은 사람들의 선택을 열고 새로운 참가자가 전체 메시지를 볼 것이라고 경고합니다.

의도 - `member.add`, `member.remove`, `member.role`, `member.transfer` 및 `member.leave`, 모든 이벤트 `apply`와 `kind: member`. 추가, 역할 및 전송 호스트는 새로운 구성으로 대답 `{participants}`, 예외 - `{removed_user_id}`. 출구 후 창은 시야를 닫고 대화를 다시 열어. `can_manage` 및 `can_leave` 대화의 주요 깃발의 구성과 대답 : 소유권 전송은 독자 자신의 역할을 변경합니다.

## 접근성

- 입력 필드가 키보드 기능을 유지합니다: 목록에는 화살표 키로 이동하고, 필드에는 엔터 키를 사용합니다.
- 새로운 대화, 대화 상대 변경, 그리고 마지막으로 받은 답변이 사라진 후, 집중은 필드(화면)로 이동합니다. 집중을 유지하는 요소가 사라졌다면, 페이지가 아닌 필드(화면)로 되돌아가게 됩니다.
- "내 파일": 파일을 열 때, 제목 부분에 초점이 있으며, "뒤로"와 "취소" 버튼은 원래 입력 필드로 돌아갑니다. "삭제"를 선택하면 삭제 확인 창이 나타나고, 삭제 후에는 삭제된 위치에 빈 줄이 나타납니다.
- 필드 위의 스트립은 친절한 살아있는 영역이며 지표 또는 초점 아래에서 떠나지 않습니다; 오류는 "다시"와 `role="alert"`입니다.
- 좁은 컨테이너는 한 번에 하나의 영역만 표시합니다. 해당 영역이 사라지면, 포커스는 목록으로, 열린 줄로 (`aria-current`), 편지 기능으로 이동합니다. 이것은 SIMAI Framework의 기능입니다.

## API 레퍼런스

이 절은 Framework 릴리스 `ui-da57c86bfa12`를 기반으로 한 `chat` 패키지의 `chat-781e310b0302` 릴리스에 포함된 컴포넌트 매니페스트에서 생성되며 패키지 릴리스와 함께 갱신됩니다. 설명을 고치려면 매니페스트를 수정하세요.

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `search-placeholder` → `searchPlaceholder`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

| | |
|:---|:---|
| 태그 | `<sf-chat-window>` |
| 용도 | 채팅 창 전체 애플리케이션 포트 `simai.chat-port` 1.0.0 : 대화 (아카이브, 후속 다운로드, 검색, 고정), 메시지, 제안, 평가 및 작업 설명을 가진 열린 대화, 파일 및 질문 입력 필드, 대답을 기다리는 동안, 대화 검색, 대화 상대 및 "나의 파일."서버는 말하지 않습니다 : 데이터는 애플리케이션을 제공, 그것은 각 의도에 응답 - 포트 또는 행동을 통해 `settle`. |
| 계약 | `smart.chat-window`, 버전 `1.14.6` |
| 배포 | `chat` 패키지(`SF_BOOT_CONFIG.packages.chat`) |
| [수명 주기](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계: 릴리스 간에 API가 바뀔 수 있습니다. |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | `host-required` |

### 속성

- `template` – `string`, 기본적으로 `default`. 템플릿 그리기 이름; `default` – 기본.
- `root-class` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 CSS 클래스입니다.
- `root-style` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 스타일입니다. 예: `max-width: 20rem`.
- `capabilities` — `string`, 기본값은 비어 있습니다. 애플리케이션이 제공하는 포트 기능(`assistant`, `people`, `files`, `edit`, `delete`, `feedback`, `proposals`, `conversation-create`, `conversation-manage`, `interlocutors`, `read`)과 채팅 창 확장(`x-archive-view`, `x-conversations-paging`, `x-conversations-search`, `x-conversation-pin`, `x-early-upload`, `x-my-files`, `x-brief`, `x-conversation-start`, `x-members`, `x-members-manage`, `x-reactions`, `x-reply`, `x-threads`, `x-blocks`)을 공백으로 구분합니다. 선언하지 않은 기능은 표시하지 않으며, 해당 의도에는 이벤트를 보내지 않고 ‘사용할 수 없음’으로 응답합니다. 프로퍼티에 배열을 전달할 수도 있습니다.
- `landmark` – `string`, 기본값은 `main`, 값: `main`, `section`. `main`, 창이 페이지인 경우; `section` 페이지 내부에 자체 `main`이 있습니다.
- `heading-level` – `integer`, 기본값은 `1`이며, 값은 1부터 2까지입니다. 창의 자체 제목 레벨 (대화, 인사): `2` 다른 페이지 내에서.
- `embedded` – `boolean`, 기본적으로 `false`. 앱 페이지에 내장되어 있으며, 창은 컨테이너의 높이를 가져와서 프레임을 그립니다.
- `no-queue` – `boolean`, 기본적으로 `false`. 대기 중에는 메시지 전송을 중단하고, 그 이유를 설명합니다.
- `feed-state` - `string`, 기본적으로 `ready`, 의미: `ready`, `loading`, `revoked`. 포트의 데이터 `feed_state`: `loading`는 열을 다시 그리며, `revoked`는 테이프, 흑인 및 모든 전송되지 않은 것을 정리합니다; 특성 (`feedState` 또는 `feed_state` 포트).
- `me` — `object`. 포트 데이터 `me {id, name}`으로 현재 읽는 사용자를 지정합니다.
- `conversations` – `array`, 기본적으로 `[]`. 데이터 포트 `conversations` `[{id, title, type, interlocutor, unread_count, updated_at, archived, pinned}]`, 새로운 데이터부터 추가; `pinned` – `x-conversation-pin`에서.
- `conversation` - `object`. 포트 데이터 `conversation`: 개방 대화 `{id, title, interlocutor, can_send, archived, revoked}`, `null`, 하나도 개방되지 않은 경우.
- `messages` – `array`, 기본적으로 `[]`. 이 데이터는 `messages` – 대화형 메시지이며, 이전의 내용이 상단에 표시됩니다 (`kind person|assistant`, `body`, `html`, `files`, `status`, `stage`, `wait`, `sources`, `verification`, `notices`, `proposal`, `feedback`, `summary`, `limit_resets_at`, `brief`, `local`).
- `history` — `object`, 기본값 `{"has_older":false}`. 포트 데이터 `history {has_older}`입니다.
- `limits` - `object`, 기본적으로 `{}`. 포트 데이터 limit {body_chars, files_per_message, file_bytes, file_types}; x-conversation-start 자신의 그룹 창 {title_chars, members_max, search_min, search_max, query_chars?}, 기본적으로 120, 49, 2, 20, 80. 사람들 사이 (1.5.0) limits.message_chars - 이것은 모듈을 호출 - 더 먼저 body_chars 읽을; 필드와 편집자는 하나의 한계를 가져옵니다, 4000, 그것은 설정되지 않은 경우, 또는 다른.
- `interlocutors` — `array`, 기본값 `[]`. 포트 데이터 `interlocutors` `[{id, title, greeting, suggestions, capabilities {attachments, proposals, memory}}]`입니다. 첫 번째 항목은 기본 상대입니다.
- `notice` - `object`. 포트 데이터 `notice {kind: info|error, text, retry}`: 필드 위의 라인, 오류 "다시" `retry` - 기능.
- `conversation-list` – `object`, 기본적으로 `{"archived":false,"has_more":false,"loading":false}`. 데이터 창 (`x-archive-view`, `x-conversations-paging`, `x-conversations-search`) `{archived, has_more, loading, query}`: 현재 어떤 목록이 표시되는지, 다음 페이지가 있는지, 로딩 상태 및 검색 내용.
- `composer-files` – `array`, 기본적으로 `[]`. 데이터 창 (`x-early-upload`): 파일 형식의 포트 칩 (`{key, id, name, size, state: uploading|ready|failed, progress, reason}`).
- `my-files` - `object`. 창의 데이터 (`x-my-files`) `{files [{id, name, size, type, created_at, saved_to_base, download_url}], used_bytes, quota_bytes}`; `download_url` - 애플리케이션 주소, 창은 그것을 구성하지 않습니다.

### 레이아웃 문서의 속성

`smart.chat-window`의 유형의 노드는 [메이크업 문서](/ko/guide/layouts/building/smart-component/) (`simai.composition.document.v1`)에서 다음을 받아 들일 수 있습니다 :

- 프로퍼티: `template`, `capabilities`, `landmark`, `heading-level`, `embedded`, `no-queue`, `feed-state`.

특성의 의미는 동일한 이름의 속성과 같은 유형의 속성 목록에: 라인 값은 라인으로 작성됩니다 (`"size": "1"`, 아니면 `1` - 숫자는 진단과 다르다 `schema_enum` 또는 `schema_type`), 논리 - `true` 또는 `false`.

### 메서드

- `setData(args: object)` - 돌아오는 `object`몇 개의 포트 데이터 즉시, 포트 이름 또는 설정 이름에 따라; 알려지지 않은 키가 놓치고 (방법 0.3 `applyData(partial)` 보존된 (행동 `set-data`결과를 써서 답변을 해요.)
- `settle(args: object)` - 반환 `object`. 포트가없는 애플리케이션은 의도에 대답합니다 : `result {answer, reason, text, data, current}`;이 코드 아래 아무것도 기대하지 않는 경우 `unknown-request`의 거부 (방법 0.3 `answer(request_id, result)` 보존) (행동 `settle`; 결과로 대답).
- `startConversation()` - `object`를 반환합니다. "새 대화"는 자신의 페이지 버튼 (포트 `conversation.create`); 응답을 응답 할 때 응답 (행동 `start-conversation`; 결과로 응답).
- `openConversation(args: object|string)` - 회복 `object`. 대화를 열기 (포트 `conversation.open`) (행동 `open-conversation`; 결과로 대답).
- `focusComposer()` - 반환 `object`. 필드 (페이지의 잃어버린 링크); "나의 파일"에서 - 반환 방법 (행동 `focus-composer`; 결과로 응답).
- `openFiles()` — 원래 상태로 되돌립니다. (`object`); “내 파일” 위치에서 대화 기능 (`x-my-files`); 이 기능을 사용하지 않으면 거부 `capability-not-provided` (작동 방식 `open-files`; 결과로 이어짐).
- `closeFiles(args?: object)` - `object`를 대화로 돌려; `focus` false는 초점을 그 자리에 두고 (작동 `close-files`; 결과로 대답).
- `setListFooter(args: object)` - 반환 `object`. 페이지는 "나의 파일" 후 대화 목록 아래에서 표시됩니다 (Mirai24에서 - 비용); `null`는 그것을 삭제합니다 (행동 `set-list-footer`; 결과로 응답).
- `openFind(args?: object)` - 반환 `object`. 그 필드에 초점을 대화 검색을 열어; query 즉시 검색을 시작 (open-find 행동; 결과로 응답).
- `closeFind(args?: object)` - 반환 `object`. 대화로 검색을 닫습니다; 초점은 검색이 열려있는 곳으로 돌아갑니다 (근접 찾기 행동; 결과로 응답).
- `openPreview(args: object)` - 반환 `object`. 대화와 함께 출처의 사전 검토를 열어 (행동 `open-preview`; 결과로 응답).
- `closePreview(args?: object)` - 반환 `object`. 출처의 사전 검토를 닫습니다; 초점은 그것을 발견 한 곳으로 돌아갑니다 (행동 `close-preview`; 결과에 대응).
- `openStart(args?: object|string)` - 돌아오는 `object`대화의 형태 또는 대화의 장소에 대화의 형태 (`x-conversation-start`); kind `private`묵묵을 지키거나, 또는 `group`이 기회가 없으면 거절 `capability-not-provided` (행동에 대하여 `open-start`결과를 써서 답변을 해요.)
- `closeStart(args?: object)` - 반환 `object`. 형식을 닫습니다; `focus` false는 초점을 그 자리에 남기고, 그렇지 않으면 그것을 열어 명령으로 돌아갑니다 (행동 `close-start`; 결과로 대답).
- `openMembers()` - 돌아오는 `object`대화의 장소에 있는 사람들(`x-members`*이 가능성이 없으면 거절 `capability-not-provided`, `no-members`대화가 개방되지 않은 경우 (행동) `open-members`결과를 써서 답변을 해요.)
- `closeMembers(args?: object)` - 반환 `object`. 참가자를 닫습니다; `focus` false는 초점을 장소에 남기고, 그렇지 않으면 그들을 열어 팀으로 돌아갑니다 (행동 `close-members`; 결과로 대답).
- `focus(options?: object)` - 돌아오는 `null`기본 요소의 초점
- `applyData(partial: object)` - 반환 `object`. 즉시 몇 개의 포트 데이터를 입력 (그리고 자신의 창 데이터); 알려지지 않은 열쇠가 놓치고. 각 데이터는 자신의 이름과 속성입니다. 0.3에서 남아있다; 행동 `set-data` - 그것의 종류는 선언서.
- `answer(request_id: string, result: object)` - 반환 `boolean`. 의도에 대한 응답: `{answer, reason, text, data, current}`. 응답의 데이터는 데이터로 적용됩니다. 알려지지 않은 `request_id`에 대한 `false` 반환. 포트없이 애플리케이션을위한 0.3에서 남아있다; 행동 `settle` - 그것의 종류의 선언.
- `request(intent: string, payload?: object)` - 반환 `object`. 포트의 이름으로 의도를 제기 : 이벤트 `sf-chat-window-<글로글>`, 다음 포트 `raise` 또는 첨부 `settle`; 응답으로 수행됩니다. 불공개 가능성은 이벤트없이 `unavailable`에 대답, 취소 이벤트 - `refused` 이유 `prevented`.
- `connectPort(port: object)` - 돌아오는 `object`기본 행동 `connect-port {port}` (그것은 똑같은 일을 하는 `setHostPort`· 어댑터 `{port: 'simai.chat-port', version, capabilities, raise(intent, payload)}`모든 의도에 응답하는 사람.

### 이벤트

모든 이벤트는 요소에서 발생하고 버블링합니다. 이벤트 이름의 동사는 [이름과 공통 용어](/ko/guide/smart-components/names/)에 정의되어 있습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델 → 기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)를 참고하세요.

- `sf-chat-window-open` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 목록에서 대화를 열었거나(포트 `conversation.open {conversation_id}`, kind `conversation`), 보관 대화 또는 현재 목록을 표시했거나(`x-archive-view`, `conversations.view {archived}`, kind `list`), ‘내 파일’을 요청했습니다(`x-my-files`, `files.list`, kind `files`). 또는 대화 옆에 출처 미리보기가 열리기 직전입니다(1.2.0: kind `preview`, intent `preview.open`, payload `{source}`). 미리보기는 창 내부 동작이어서 애플리케이션에 요청을 보내지 않습니다. 이벤트를 취소하면 미리보기 패널이 열리지 않고 각주가 출처 목록을 엽니다. 그룹 참가자(1.4.0, `x-members`, `members.list {conversation_id}`, kind `members`)나 메시지 토론(`x-threads`, `thread.open`, kind `thread`)을 요청할 수도 있습니다. 같은 패널에서 문서가 열리기 직전에는 1.12.0의 `x-blocks`가 적용됩니다. kind `document`, intent `document.open`, payload `{document}`입니다.
- `sf-chat-window-load-more` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 이전의 정보 (포트 `history.older {conversation_id, before_id}`, 종류 `history`) 또는 목록의 다음 페이지 (`x-conversations-paging`, `conversations.more {archived}`, 종류 `conversations`).
- `sf-chat-window-submit` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`메시지는 메시지에 대한 답변 (x-reply) - message.reply, kind reply, 같은 데이터 플러스 reply_to_id. 카드 저장 또는 취소 (1.11.0, x-blocks) - block.submit, kind block {conversation_id, message_id, block_id, action, revision, values}입니다.
- `sf-chat-window-retry` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 이와 동일한 메시지를 다시 보내기 위해, 해당 `client_key` (포트 `message.retry`, 종류 `message`) 또는 실패한 메시지 파일 (포트 `file.retry {conversation_id, message_id, file_key}`, 종류 `file`)을 사용하여.
- `sf-chat-window-save` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 메시지 수정, 버전 반영 (메시지 수정); 1.3.0: 사용자가 메시지 편집 후, 충돌 후 다시 현재 버전으로 ("현재 버전으로 대체").
- `sf-chat-window-delete` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 메시지가 감사 후 수정으로 삭제되었거나, 저장된 파일이 삭제되었습니다 (message.delete, kind message; 1.3.0: 메시지 위치의 질문 후).
- `sf-chat-window-read` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 마지막으로 읽은 메시지 (메시지.읽기); 1.3.0: 대화의 끝이 보일 때, 두 배 속도로 진행하며, 이후 메시지에만 적용됩니다.
- `sf-chat-window-rate` - `detail` : `{ requestId: string, intent: string, kind?: string, payload: object }`. 답변은 평가됩니다 (포트 `message.rate {message_id, value, reason, note}`).
- `sf-chat-window-answer` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 제안된 변경에 대한 답변: 앱은 정확히 그 팀을 적용합니다 (포트 `proposal.decide {message_id, code, decision: confirm|cancel}`).
- `sf-chat-window-check` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 질문에 대한 즉각적인 답변 (설명 `wait.check {message_id}`).
- `sf-chat-window-stop` - `detail` : `{ requestId: string, intent: string, kind?: string, payload: object }`. 응답을 기다리는 것을 중단하십시오 (포트 `wait.stop {conversation_id}`).
- `sf-chat-window-create` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 새로운 대화 (기록 `conversation.create {interlocutor}`) 또는 특정 개인 또는 그룹과의 새로운 대화 (1.4.0, `x-conversation-start`, `conversation.start`, 친절 `private` `{kind, user_id}` 또는 `group` `{kind, title, member_ids, client_key}`).
- `sf-chat-window-rename` - `detail` : `{ requestId: string, intent: string, kind?: string, payload: object }`. 대화 이름이 변경되었습니다 (포트 `conversation.rename {conversation_id, title}`).
- `sf-chat-window-archive` - `detail` : `{ requestId: string, intent: string, kind?: string, payload: object }`. 대화는 아카이브에 보내집니다 (포트 `conversation.archive {conversation_id, archived: true}`).
- `sf-chat-window-restore` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 대화가 기록 보관소에서 돌려옴 (기록 `conversation.archive {conversation_id, archived: false}`).
- `sf-chat-window-select` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 다른 대화 상대 선택; 선택은 새로운 대화를 시작합니다 (선택 `interlocutor.choose {interlocutor}`).
- `sf-chat-window-query` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 제목에 따라 항목을 찾았습니다 (`x-conversations-search`, `conversations.search {query}`) – 입력 후 엔터 또는 Esc 키를 눌러 잠시 일시 중지 후 검색. 또는 새로운 대화를 위한 인물이 발견되었습니다 (1.4.0, `x-conversation-start`, `recipients.search {query}`, 종류 `recipients`).
- `sf-chat-window-pin` – `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 채팅 메시지가 특정 작업에서 활성화되었거나 비활성화되었습니다 (`x-conversation-pin`, `conversation.pin {conversation_id, pinned}`); 해당 채팅의 메시지, 그 단어 – `events.pin.label`.
- `sf-chat-window-attach` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 파일을 선택하고 끌어오거나 붙여넣어서 바로 업로드할 수 있습니다 (`x-early-upload`, `file.attach {files, conversation_id, interlocutor}`).
- `sf-chat-window-detach` - `detail` : `{ requestId: string, intent: string, kind?: string, payload: object }`. 칩은 필드에서 제거 (`x-early-upload`, `file.detach {key}`).
- `sf-chat-window-settled` — `detail`: `{ requestId: string, intent: string, payload: object, answer: "applied" | "conflict" | "refused" | "unavailable", reason?: string|null }`. 앱의 응답 정보 – 포트에서 오는 것 또는 `settle`: `{request-id, intent, payload, answer, reason}`; 응답 데이터가 적용된 후, 그리고 창이 스스로 반응하기 전에 표시됩니다.
- `sf-chat-window-toggle` – `detail`: `{ kind: "find" | "preview" | "start" | "members", open: boolean, form?: "private" | "group" }`. 대화 검색, 원본 보기, 새로운 대화 생성 또는 그룹 참여자 상태: `{kind: find|preview|start|members, open, form?}`. 앱의 상태 `data-find-open`, `data-preview-open`, `data-start-open` 및 `data-members-open`과 동일합니다.
- `sf-chat-window-react` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. 반응 (반응): 메시지를 반응하려면 {대화 ID, 메시지 ID, 이모지, 참}을 사용합니다.  응답은 {메시지} 데이터를 사용하여 수정됩니다.
- `sf-chat-window-apply` - `detail` : `{ requestId: string, intent: string, kind?: string, payload: object }`. 그룹 참가자 관리 (`x-members-manage`): `member.add`, `member.remove`, `member.role`, `member.transfer`, `member.leave`, 종류 `member`; 버튼은 첨부 파일의 깃발을 따릅니다 (`canRemove`, `canChangeRole`, `canTransfer`; `can_manage`, `can_leave`).

### 접근성

- 역할 : 지역 (`region`)
- 접근성 이름: 내부에서 제공됩니다.
- 키: `Tab`, `Enter`, `Shift+Enter`, `Escape`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `F2`, `Shift+F10`, `Mod+F`
- 초점: 부분은 키보드를 저장 (변환 리스트 초점, 필드에 입력). 새 대화 또는 다른 대화 상대 후 초점은 필드에 가고; 마지막 예상 대화 응답이 끝나면, 그것은 흔들리지 않고 거기에 돌아갑니다. 초점을 유지하는 것이 사라졌다면 (시계는 아카이브에 가서), 초점은 필드 위로 돌아갑니다, 그러나 결코 페이지가 아닙니다. 통과 라인은 그것에 표시 또는 초점이 없을 때만 떠나고 필드에 초점을 반환합니다. "변환" 라인은 초점과 함께 필드에 질문을 반환합니다; "제거" 필드에 초점을 전환합니다.

### 최소 마크업

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create conversation-manage"></sf-chat-window> with element.connectPort({port: 'simai.chat-port', version: '1.0.0', capabilities: [], raise: (intent, payload) => host.answer(intent, payload)}) and element.setData({me, conversations, conversation: null, messages: []})
```

### 소스

- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-window`
- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-window/rule.js#name=cl-chat-window`

## 참고 항목

- [대화 목록](/ko/sets/chat/chat-threads/) 왼쪽에 있는 창의 일부입니다.
- [피드](/ko/smart/content/list-feed/) 대화의 테이프
- [채팅 입력 필드](/ko/sets/chat/chat-composer/) - 질문 및 파일 필드.
