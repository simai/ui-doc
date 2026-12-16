---
title: "대화 목록"
description: "사용자의 대화를 최신순으로 표시합니다. 날짜별 그룹, 열린 대화, 이름 변경, 보관과 추가 로드를 지원합니다."
---

# 대화 목록

:badge[sf-chat-threads]{variant=outline scheme=on-surface size=1/2} :badge[2.0.5]{variant=outline scheme=on-surface size=1/2}

대화 목록은 어시스턴트 또는 다른 사람과 나눈 대화를 최신순으로 표시합니다. 마지막 변경 날짜별로 묶고, 현재 열린 대화를 표시하며, 목록에서 바로 이름을 바꾸거나 보관할 수 있습니다. 목록의 끝이 보이면 다음 페이지를 요청합니다. 대화 데이터는 애플리케이션이 제공합니다. 채팅의 사이드바에 배치하세요.

**`chat` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI Chat](/ko/sets/chat/) 세트(`simai/ui-chat`, npm `@simai-studio/chat`)에서 제공되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 이 페이지의 예제와 레퍼런스는 사이트에서 연결한 세트 릴리스를 기준으로 합니다. 배지는 해당 릴리스의 컴포넌트 버전을 표시합니다. 세트에 포함된 모든 컴포넌트의 버전은 [채팅](/ko/sets/chat/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

:::example {id="smart-components/thread-list/overview" label="2일간의 대화, 두 번째 대화"}
:::

## 마크업

레이아웃에는 단 한 가지 태그만 사용하며, 대화는 `setThreads()` 방법을 사용하여 스크립트가 전달합니다.

- 대화 - `{id, title, updated_at, archived, caption, unread, avatar}`: `caption` – (대화 상대 또는 마지막 메시지)라는 제목의 줄, `unread` – 읽지 않은 메시지 수, `avatar` – `{image_url, text}`.
- `selected`는 열린 대화를 불러 일으킨다. 목록 자체는 그것을 변경하지 않습니다: `sf-chat-threads-open` 후에 애플리케이션은 대화를 열고 `selected`를 지정합니다.
- 슬롯 `footer` 목록에 있는 장소입니다.

## 변형

### 그룹 없이 표시

`group-by="none"`는 "오늘", "어제"와 "이전"없이 하나의 목록을 표시합니다 - 사람들의 채팅에 대 한 가장 중요한 마지막 메시지. `no-archive`는 아카이브를 삭제, `no-create`는 새로운 대화 버튼, `no-manage`는 행동 라인.

:::example {id="smart-components/thread-list/ungrouped" label="한 번의 목록, 아카이브 없음"}
:::

## 상태

### 불러오는 중

처음 페이지가 로딩되는 동안, `setLoading(true)`은 목록의 형식을 보여주고, 그것이 사용 중임을 표시합니다.

:::example {id="smart-components/thread-list/state-loading" label="첫 페이지가 켜져 있습니다."}
:::

### 빈 상태

대화가 없는 경우, 목록은 이를 나타내고 새로운 시작을 제안합니다.

:::example {id="smart-components/thread-list/state-empty" label="아직 대화가 없습니다."}
:::

## 사용 방법

### 데이터와 이벤트

`setThreads()`, `appendThreads()`, `upsert()` 및 `removeThread()` 항목을 변경합니다. `setStatus()`는 목록 대신 문구를 표시합니다 – 예를 들어 오류. 사람의 모든 행동은 사건으로 나타납니다.

- `sf-chat-threads-open` — `{id}`사람은 대화를 열고 있다.
- `sf-chat-threads-create` 새로운 대화;
- `sf-chat-threads-rename` — `{id, title}`대화는 현장에서 이름을 바꾸어 놓았다.
- `sf-chat-threads-archive` 그리고 `sf-chat-threads-restore` — `{ids, id}`;
- `sf-chat-threads-apply` — `{action, id}`그 중 하나는 자신의 특성에 대한 첨부 `actions`;
- `sf-chat-threads-load-more` – 목록의 끝에 도달했음을 알게 되었습니다. `has-more`; 페이지가 로드되지 않으면 `moreFailed()`을 호출하세요.
- `sf-chat-threads-toggle` - `{archived}`, 아카이브로 이동 및 뒤로.

```js
const list = document.querySelector('sf-chat-threads');
list.setThreads(await api.threads(), {hasMore: true});
list.addEventListener('sf-chat-threads-open', (event) => {
  openConversation(event.detail.id);
  list.selected = event.detail.id;
});
list.addEventListener('sf-chat-threads-load-more', async () => {
  try {
    const page = await api.threads({after: cursor});
    list.appendThreads(page.items, {hasMore: page.hasMore});
  } catch {
    list.moreFailed();
  }
});
```

### 행의 아바타

`avatar`: `shape`는 `circle`(기본값, 개인) 또는 `square`(그룹, 채널)입니다. `icon`는 채널, 에이전트, 봇 등의 이니셜을 대신하는 Framework 아이콘 이름입니다. 그림 `image-url`이 있으면 아이콘보다 먼저 사용합니다. `avatar`이 없으면 해당 열도 만들지 않으므로 AI 대화만 있는 목록의 왼쪽에 빈 공간이 남지 않습니다. 이니셜은 대화 이름에 따라 낮은 채도의 색으로 그립니다(`sf-avatar` `hue="auto"`, [초안의 색](/ko/smart/content/avatar/#이니셜-색상) 참고). 같은 이름에는 항상 같은 색을 사용합니다. `activity`(`running`, `waiting`, `done`, `stopped`, `failed`)은 대화 작업의 현재 상태입니다. 행에 작은 `sf-badge`로 표시하며 텍스트는 접근성 이름입니다. 고정 대화(`pinned: true`)는 ‘고정됨’ 제목(`pinned`) 아래 가장 위에 표시되고 보조 문구 ‘고정됨’(`pinned-text`)이 붙습니다. 그룹을 사용하지 않으면(`group-by="none"`) 고정 대화를 목록 맨 앞에 표시합니다. 고정과 해제는 애플리케이션의 행 작업입니다. 애플리케이션은 `actions`(`{id: "pin", text: "고정하다"}`)로 해당 작업을 제공하고 `sf-chat-threads-apply`를 받은 뒤 수정된 `pinned` 값이 담긴 레코드를 목록에 전달합니다. 목록은 현재 뷰에 해당하는 대화만 유지합니다. `archived`이 있으면 보관된 대화만, 없으면 나머지 대화를 표시합니다. 이름을 바꿀 때는 120자까지 저장합니다.

## 접근성

- 목록 – 한 번의 정류장으로 이동하는 탐색 기능 `Tab`: `↑`, `↓`, `Home` 및 `End`는 대화 사이를 이동하고, `Enter`와 `Space`는 열기.
- 개방된 대화는 `aria-current="page"`에 표시됩니다.
- `F2` 이름을 바꾸는 (`Enter` 보존, `Escape` 취소), `Shift+F10` 또는 메뉴 키는 라인의 행동을 열어.

## API 레퍼런스

이 절은 Framework 릴리스 `ui-22467e65a6a9`를 기반으로 한 `chat` 패키지의 `chat-1b76c55e12c8` 릴리스에 포함된 컴포넌트 매니페스트에서 생성되며 패키지 릴리스와 함께 갱신됩니다. 설명을 고치려면 매니페스트를 수정하세요.

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `search-placeholder` → `searchPlaceholder`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

| | |
|:---|:---|
| 태그 | `<sf-chat-threads>` |
| 용도 | 개인 대화, 새로운 기능: 날짜별, 표시됨, 이름 변경 기능, 아카이브 및 프레임워크 메뉴를 통한 작업, 한 번의 클릭으로 이동, 마지막 페이지 - 완료 시. |
| 계약 | `smart.chat-threads`, 버전 `2.0.5` |
| 배포 | `chat` 패키지(`SF_BOOT_CONFIG.packages.chat`) |
| [수명 주기](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계: 릴리스 간에 API가 바뀔 수 있습니다. |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | `host-required` |
| 코드가 도착하기 전에 준비 | 서버는 `data-sf-skeleton="rows"`을 출력하고, 데이터를 기다리는 동안 자신의 구조를 그립니다 ([코드 상자](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)). |

### 속성

- `template` — `string`, 기본값 `default`, 허용값 `default`. 렌더링 템플릿 이름입니다. `default`는 내장 템플릿입니다.
- `root-class` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 CSS 클래스입니다.
- `root-style` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 스타일입니다. 예: `max-width: 20rem`.
- `has-more` – `boolean`, 기본적으로 `false`입니다. 다음 페이지: 끝이 보일 때, 목록을 요청합니다.
- `archived` – `boolean`, 기본적으로 `false`. 아카이브 표시: 이전으로 돌아가기, "아카이브로" 대신 "돌아가기" 없이 새로운 대화 없이.
- `no-create` – `boolean`, 기본적으로 `false`. “새로운 대화” 버튼 없음.
- `no-manage` – `boolean`, 기본적으로 `false`. 아무 조치 없으면 메뉴와 F2는 표시되지 않습니다.
- `no-archive` – `boolean`, 기본적으로 `false`. 압축 파일 없이: 압축 파일로 이동할 수 없고, 작업 메뉴에 "압축 파일" 옵션 없음.
- `group-by` – `string`, 기본적으로 `day`, 값: `day`, `none`. `day` – “오늘”, “어제”, 요일, `updated-at` 기준으로 독자의 시간대에 따른 날짜 (`sf-list`과 동일). `none` – 하나의 목록.
- `label` — `string`. 탐색 메뉴의 접근 가능한 이름; 비어있으면 해당 페이지의 언어에 따른 “채팅” 또는 “아카이브”입니다.
- `loading` – `boolean`, 기본적으로 `false`으로 표시됩니다. 처음 페이지가 로딩될 때 목록 형식으로 나타납니다.
- `status` – `string`은 기본적으로 비어 있습니다. 목록 대신에 사용된 문장은 오류로 처리되어 제거되었습니다.
- `selected` – `string`, 기본적으로 비어 있습니다. 열린 대화; “open {id}”을 통해 요청하며, 앱은 이를 다시 기록합니다.
- `threads` - `array`에서 `object`, 조건에 따라 `[]`.
- `create-commands` - `array`에서 `object`, 기본적으로 `[]`. 헤더에있는 명령 대신 "새 대화": [{id, 텍스트, 아이콘?}], 속성. 압축 명령은 create {kind: id}를보고합니다. 목록이 빈 경우, 이전과 같은 하나의 "새 대화"가 남아있다; no-create 및 아카이브는 명령을 삭제합니다.
- `actions` — `array`, 기본값 `[]`입니다.

### 메서드

- `setThreads(args: object|list)` - 반환 `object`. 목록을 대체; 표시 된 종류의 대화 만 남아있다 (아카이브에 있거나 없습니다).
- `appendThreads(args: object|list)` - 반환 `object`. 다음 페이지는 표시 후; 이미 목록에있는 대화는 반복되지 않습니다.
- `upsert(args: object)` - 회복 `object`. 새 또는 변경 대화; 그 날짜에 따라 장소에 서.
- `removeThread(args: object|string)` - 돌아오는 `object`한 번의 대화를 목록에서 삭제합니다.
- `moreFailed()` - `object`를 반환합니다 다음 페이지를 다운로드 할 수 없었다 : 끝에 도달하는 것은 다시 요청됩니다.
- `rename(args: object|string)` - 반환 `object`. 대화의 이름을 F2로 바꾸기 시작합니다.
- `openMenu(args: object|string)` - 반환 `object`. 라인에서 "<"와 Shift+F10과 같은 대화의 행동을 열어줍니다.
- `setLoading(loading: boolean)` - 반환 `null`. 첫 페이지가 업로드 될 때까지: 목록의 형식과 목록의 취업.
- `setStatus(message: string)` - 돌아오는 `null`빈 글자(실수) 대신 문장(실수)이 꺼져서 꺼져서

### 이벤트

모든 이벤트는 요소에서 발생하고 버블링합니다. 이벤트 이름의 동사는 [이름과 공통 용어](/ko/guide/smart-components/names/)에 정의되어 있습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델 → 기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)를 참고하세요.

- `sf-chat-threads-create` - `detail` : `{ kind?: string }`. "새 대화"또는 창조 팀을 압축 (`kind` - 그것의 `id`).
- `sf-chat-threads-open` - `detail` : `{ id: any }`. 사람은 대화를 열기를 요청합니다; 첨부 파일은 `selected`를 반환합니다.
- `sf-chat-threads-rename` — `detail`: `{ id: any, title: string }`. 대화의 이름이 변경되었으며, 새로운 이름은 즉시 확인됩니다. 저장할 수 없는 앱은 upsert를 통해 이전 이름을 되돌립니다.
- `sf-chat-threads-archive` - `detail`: `{ ids?: array, id: any }`. `{ids, id}`를 아카이브 (ID는 1.0 버전의 청취자에게 남아 있습니다).
- `sf-chat-threads-restore` - `detail` : `{ ids?: array, id: any }`. `{ids, id}`를 복원합니다.
- `sf-chat-threads-apply` — `detail`: `{ action: string, scope?: any, ids?: array, id: any }`. 이 앱의 특정 기능 중 하나는 다음과 같습니다: `{action, scope: entry, ids, id}`.
- `sf-chat-threads-load-more` — `detail`: `{ direction: any }`. 목록이 화면에 끝난 후, `has-more`: `{direction: after}`.
- `sf-chat-threads-toggle` — `detail`: `{ archived: boolean }`아카이브 또는 돌아가는 길

### 접근성

- 탐색의 역할 : 항해 (`navigation`)
- 접근성 이름: 내부에서 제공됩니다.
- 키: `Tab`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, `F2`, `Shift+F10`, `ContextMenu`, `Escape`
- 초점: 목록에 하나의 탭 중지 (동행 tabindex : 마지막으로 이동하는 라인, 그렇지 않으면 열려, 그렇지 않으면 첫 번째). 열린 라인은 aria-current=page와 중간 글꼴 무게를 가지고 있으며 강제 색상 모드에서 시스템 조명을 가지고 있습니다. F2는 위치에 이름을 바꾸어 (Enter 저장, 탈출 취소 및 주변 패널에 도달하지 않습니다, 필드에서 탈출 저장); 초점은 라인으로 돌아갑니다. Shift+F10 또는 메뉴 키는 라인 행동을 열어; "<"는 탭 중지 않습니다.

### 최소 마크업

```html
<sf-chat-threads selected="t1"></sf-chat-threads>
```

### 소스

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads/rule.js#name=cl-chat-threads`
