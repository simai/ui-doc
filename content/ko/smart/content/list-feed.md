---
title: "피드"
description: "최신 항목이 아래에 있는 스크롤 목록입니다. 대화, 댓글, 활동 기록, 로그를 표시합니다."
---

# 피드

:badge[sf-list-feed]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

피드는 최신 항목이 아래에 있는 스크롤 목록입니다. 대화, 작업 댓글, 활동 기록, 로그, 작업 진행 상황을 표시할 때 사용합니다. 이전 기록을 위에 추가해도 읽던 위치를 유지합니다. 새 항목은 사용자가 이미 맨 아래에 있거나 직접 작성한 항목일 때만 목록을 아래로 스크롤합니다.

열기, 이름 바꾸기 등 행 단위 작업을 제공하려면 [목록](/ko/smart/content/list/)을 사용하세요. 피드는 데이터를 직접 불러오지 않습니다. 요청을 이벤트로 전달하면 호스트가 데이터를 구성하고 각 항목을 어떻게 표시할지 결정합니다.

## 예제

:::example {id="smart-components/list-feed/overview" label="댓글" preview=sandbox log="sf-list-feed-load-more sf-list-feed-completed sf-list-feed-failed sf-list-feed-cancelled" log_console=true log_open=false}
:::

## 마크업

마크업에는 접근성 이름을 가진 태그를 넣고 컨테이너에서 높이를 지정합니다. 피드는 컨테이너 높이를 모두 차지하며 내부에서 스크롤됩니다.

```html
<div style="display: flex; flex-direction: column; block-size: 32rem">
  <sf-list-feed label="댓글">
    <div slot="empty">아직 댓글이 없습니다</div>
  </sf-list-feed>
</div>
```

```js
const feed = document.querySelector('sf-list-feed');
feed.setItems({items: await api.comments(taskId), options: {hasMore: true}});
```

항목은 일반 데이터입니다. 피드는 `id`(필수 고정 키), `author`, `own`, `growing`, `revision`, `wait`(`delayed`, `stopped`, `network`, `none`), `error`(`{reason, message}`)을 읽습니다. 기본 렌더링과 음성 안내에는 `author-name` 및 `text`를 사용합니다. 나머지 필드는 호스트의 렌더링 함수에서 사용할 수 있습니다.

항목이 없을 때는 목록 대신 `empty` 슬롯을 표시합니다.

## 상태

### 빈 상태

항목이 없으면 목록 대신 `empty` 슬롯이 보입니다.

:::example {id="smart-components/list-feed/state-empty" label="빈 상태"}
:::

### 항목 작성 중

여러 조각으로 나뉘어 도착하는 응답은 스트림입니다. 상대방이 작성하는 동안 항목에 `growing: true`을 지정하고, 각 조각이 도착할 때마다 더 길어진 텍스트로 `upsert()`를 호출합니다. 항목이 늘어나는 동안에는 `aria-busy`이 설정되고 음성 안내가 나오지 않습니다.

:::example {id="smart-components/list-feed/state-growing" label="항목 작성 중"}
:::

## 동작

### 소스의 데이터

`data-sf-source` • `data-sf-fields`

`data-sf-source` 속성이 있으면 피드가 서버의 소스를 직접 읽습니다. 첫 페이지를 불러오는 동안 빈 상태 대신 ‘레코드를 불러오는 중’이라는 스피너 행이 보입니다. 읽기에 실패하면 ‘다시 시도’(이벤트 `sf-list-feed-retry`)가 있는 ‘레코드를 불러오지 못했습니다’, ‘접근 권한이 없습니다’ 또는 서버의 문구를 표시합니다. 레코드 없는 응답은 일반 빈 상태입니다. 소스가 없으면 `loading` 설정과 `loadFailed()` 메서드로 같은 상태를 켭니다. 자세한 내용은 [페이지 데이터](/ko/guide/smart-components/data/#페이지-데이터-data-sf-source)를 참고하세요.

```html
<sf-list-feed label="주문 기록" data-sf-source="order-events" data-sf-endpoint="/data"></sf-list-feed>
```

### 이전 기록

`has-more`을 설정하면 위에 ‘이전 항목 보기’ 버튼이 나타납니다. 목록 맨 위에 도달하면 이전 항목을 한 번 요청합니다. `sf-list-feed-load-more` 이벤트와 함께 `{direction: 'before', before}`이 전달되며 `before`는 첫 번째 표시 항목의 `id`입니다. 응답을 `prependItems({items, options: {hasMore}})`에 전달하면 읽던 위치를 유지하면서 위쪽에 항목이 추가됩니다. 불러오기에 실패하면 `earlierFailed()`을 호출해 버튼을 다시 활성화하세요.

```js
feed.addEventListener('sf-list-feed-load-more', async (event) => {
  const page = await api.comments(taskId, {before: event.detail.before});
  feed.prependItems({items: page.items, options: {hasMore: page.hasMore}});
});
```

### 새 항목과 변경된 항목

`upsert({item})`는 새 항목을 맨 뒤에 추가하거나 기존 위치에서 다시 그립니다. 항목 요소가 유지되므로 내용이 늘어나는 항목 안의 버튼에서도 포커스를 잃지 않습니다. `upsert({item: saved, options: {replaces: localKey}})`는 로컬 키로 표시하던 항목을 같은 위치에서 서버 응답으로 교체합니다. `changes`는 `id`가 같은 두 항목을 비교하는 방식을 지정합니다. `content`는 기본값으로 필드와 `view`을 비교하며, `revision`은 변경할 때마다 호스트가 값을 올립니다.

‘마지막 항목으로’ 버튼은 맨 아래로 스크롤하고 포커스를 옮깁니다. `scrollToLatest({options: {instant, focus}})`도 같은 동작을 합니다. `isAtLatest()`는 피드 끝이 보이는지 반환합니다.

### 항목 렌더링 사용자 지정

`renderItem(entry, context)` 속성은 노드, 문자열(텍스트로 표시) 또는 `null`을 반환합니다. `context`에는 `view`, `previous`, `next`, `first`, `last`(같은 작성자가 연이어 쓴 항목의 시작과 끝), `own`, `growing`, `index`, `document` 및 `feed`이 들어 있습니다. 함수를 지정하지 않으면 연속 항목 중 첫 항목 위에 작성자 이름을 표시하고 본문을 일반 텍스트로 출력합니다. HTML을 사용하려면 호스트가 직접 정제하고 렌더링해야 합니다.

:::example {id="smart-components/list-feed/custom-render" label="항목"}
:::

렌더러는 `.sf-list-feed__item` 클래스와 `--own`, `--first`, `--last`(연속 항목), `--end`(마지막 항목) 수정자를 사용할 수 있습니다.

### 스트림 이벤트

내용이 늘어나는 항목은 `sf-list-feed-begun`로 도착을 알리고 `sf-list-feed-chunk`로 변경 및 다시 그리기를 알립니다. 마지막에는 `sf-list-feed-completed`, `sf-list-feed-failed`(`{id, reason, message}`), `sf-list-feed-cancelled` 가운데 하나만 발생합니다. `cancel(id)`은 화면 업데이트를 즉시 멈춥니다. 상대방에 중지를 요청하는 일은 호스트가 담당합니다.

### 메서드

`isAtLatest()`을 제외한 모든 메서드는 결과로 `{outcome: 'applied'}` 또는 `{outcome: 'refused', reason}`을 반환합니다.

| 메서드 | 동작 |
|:---|:---|
| `setItems({items, options: {hasMore}})` | 피드를 교체하고 맨 아래를 표시합니다. 내용을 음성으로 안내하지 않습니다. |
| `prependItems({items, options: {hasMore}})` | 읽던 위치를 유지한 채 이전 기록을 위에 추가하고 요청을 마칩니다. |
| `upsert({item, view?, options: {replaces?}})` | 항목을 맨 뒤에 추가하거나 기존 위치에서 다시 그립니다. |
| `setView({id, view})` | 표시된 항목의 `view`에 내용을 덧붙입니다. |
| `detach(id)` | 항목 하나를 제거합니다. 해당 스트림은 `cancelled`로 끝납니다. |
| `cancel(id)` | 내용이 늘어나는 항목의 화면 업데이트를 중지합니다. |
| `redraw(id?)` | 항목 하나 또는 전체를 다시 그립니다. |
| `requestEarlier()` | 버튼과 같은 방식으로 이전 항목을 요청합니다. 거부 사유는 `loading`, `no-more`, `prevented`입니다. |
| `earlierFailed()` | 호스트가 기록을 불러오지 못했음을 알리고 버튼을 다시 활성화합니다. |
| `scrollToLatest({options: {instant, focus}})` | 마지막 항목으로 이동합니다. `focus`을 지정하면 포커스도 옮깁니다. |
| `announce(text)` | 정중한 라이브 영역에서 한 번 안내합니다(최대 240자). |

## 접근성

- 스크롤 영역은 `Tab` 탐색에서 한 번만 멈추며 이름은 `label`에서 가져옵니다. 기본값은 러시아어 페이지에서 ‘Lenta’에 해당하는 러시아어 이름, 다른 페이지에서는 ‘Feed’입니다.
- 내부에는 `aria-live`가 꺼진 로그(`role="log"`)가 있고, 정중한 라이브 영역 하나가 새 내용을 안내합니다. 기본값 `live="polite"`에서는 다른 작성자가 완성한 항목을 한 번 안내합니다. `live="off"`에서는 호스트가 `announce()` 메서드로 안내합니다. `announceItem(entry, context)` 속성은 항목에 대해 읽을 내용을 지정합니다.
- 항목에 포커스가 있을 때 `↑`와 `↓`로 인접 항목으로, `Home`과 `End`로 불러온 첫 항목과 마지막 항목으로 이동합니다. 첫 항목에서 `↑`를 누르면 이전 항목을 요청합니다. 항목 내부의 버튼은 고유 키보드 동작을 유지합니다.
- 부드러운 스크롤은 `prefers-reduced-motion` 설정을 따릅니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `changes` | 문자열 | `content` | `content`, `revision` | `id`가 같은 두 항목의 비교 방식입니다. |
| `has-more` | 예/아니요 | 아니요 | — | 이전 기록이 있으면 ‘이전’ 버튼을 표시하고 맨 위에 도달하면 해당 기록을 요청합니다. |
| `loading` | 예/아니요 | 아니요 | — | 첫 페이지 진행 중: 빈 상태 대신 sf-empty-state processing inline, 스피너와 ‘레코드를 불러오는 중’(`loading-text`)을 표시하며, ‘아직 레코드가 없습니다’는 표시하지 않습니다. `set-items`와 `load-failed`가 이 상태를 끝냅니다. |
| `label` | 문자열 | — | — | 영역의 접근성 이름입니다. 비어 있으면 페이지 언어로 ‘피드’에 해당하는 이름을 사용합니다. |
| `live` | 문자열 | `polite` | `polite`, `off` | polite는 다른 작성자가 완성한 항목을 한 번 안내합니다. off에서는 앱이 `announce()`으로 안내하거나 안내를 생략합니다. |
| `items` | 목록: 객체 | `[]` | — | 표시 순서대로 정렬된 항목입니다. 오래된 항목이 먼저 옵니다. 각 항목은 `id`을 가진 일반 데이터입니다. |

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
| `setItems(args: object)` | 객체 | 피드 전체를 교체하고 맨 아래를 표시합니다. 내용을 음성으로 안내하지 않습니다. |
| `prependItems(args: object)` | 객체 | 읽던 위치를 유지하면서 이전 기록을 위에 추가하고 해당 요청을 마칩니다. |
| `upsert(args: object)` | 객체 | 맨 뒤에 추가하거나 기존 위치에서 갱신합니다. 표시할 내용이 달라졌을 때만 다시 그립니다. |
| `setView(args: object)` | 객체 | 이미 표시된 항목의 `view`에 내용을 덧붙입니다. |
| `detach(args: object\|string)` | 객체 | 항목 하나를 제거하고 해당 스트림을 취소 상태로 끝냅니다. `remove()`는 브라우저의 기본 동작을 유지합니다. |
| `cancel(args: object\|string)` | 객체 | 내용이 늘어나는 항목의 렌더링을 즉시 멈추고 스트림을 취소 상태로 끝냅니다. |
| `redraw(args?: object\|string)` | 객체 | 렌더링 함수에서 사용하는 자체 데이터가 바뀌었을 때 항목 하나 또는 전체를 다시 그립니다. |
| `requestEarlier()` | 객체 | 버튼을 누르거나 맨 위에 도달했을 때처럼 이전 기록을 요청합니다. 처리 중인 요청이 있으면 아무 동작도 하지 않습니다. |
| `earlierFailed()` | 객체 | 앱이 이전 기록을 불러오지 못했음을 알립니다. 버튼을 다시 누를 수 있습니다. |
| `loadFailed(args: object)` | 객체 | 첫 읽기에 실패해 표시할 내용이 없습니다. 빈 상태 대신 sf-search와 같은 오류(sf-empty-state)를 표시합니다. `error`: 소스를 사용할 수 없음, ‘다시 시도’가 `retry`를 보냄. `no-access`: 접근 권한 없음. `refused`: 호스트의 문구(`text`), 누를 버튼 없음. 다음 `set-items`가 오류를 없앱니다. sf.data 소스(`data-sf-source`)는 직접 이 메서드를 호출합니다. |
| `scrollToLatest(args?: object)` | 객체 | 마지막 항목으로 스크롤합니다. `focus`을 지정하면 포커스도 옮깁니다. |
| `announce(args: object\|string)` | 객체 | 피드의 정중한 라이브 영역에서 한 번 안내합니다. 240자를 넘는 내용은 잘립니다. |
| `isAtLatest()` | 예/아니요 | 피드 끝이 보이는지 여부입니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-list-feed-load-more` | `{ direction?: any, before: any }` | 이전 기록을 요청했습니다. 전달되는 값은 `{direction: before, before}`입니다. 이벤트 취소는 `earlierFailed()`와 같습니다. |
| `sf-list-feed-retry` | 빈 객체 | 오류의 ‘다시 시도’(`load-failed error`, 용어집 §5, `retry`): 컴포넌트가 로딩 표시를 보여 주고 호스트가 같은 요청을 다시 보냅니다(sf.data 소스는 직접 처리). 이벤트를 취소하면 오류가 그대로 남습니다. |
| `sf-list-feed-begun` | `{ id: any }` | 스트리밍 중인 항목이 도착했습니다. |
| `sf-list-feed-chunk` | `{ id: any, revision?: string }` | 스트리밍 중인 항목이 바뀌어 기존 위치에서 다시 그렸습니다. |
| `sf-list-feed-completed` | `{ id: any }` | 전체 메시지 수신이 끝났습니다. |
| `sf-list-feed-failed` | `{ id: any, reason: string, message: string }` | 메시지 수신 중 오류가 발생했습니다. 오류 정보는 `{id, reason, message}`입니다. |
| `sf-list-feed-cancelled` | `{ id: any }` | `cancel`, 대기 중단, 항목 제거 또는 피드 교체로 스트림이 중지되었습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-list-feed>`, 계약 `smart.list-feed` 버전 `1.6.0` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 기능으로 향후 버전에서 변경될 수 있습니다. 포트를 통해 연결된 앱에서만 작동합니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 페이지 영역으로 읽히며 컴포넌트가 이름을 설정합니다. 키보드에서는 `Tab`, `Enter`, `스페이스`, `↑`, `↓`, `Home`, `End`을 사용합니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-feed` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-feed` |

## 함께 보기

- [목록](/ko/smart/content/list/)은 항목별 작업을 제공하는 목록입니다.
- [읽던 위치](/ko/guide/functions/screen/reading-position/)의 `SF.readingPosition`는 피드에서 사용하는 규칙입니다.
- 레시피: [‘메일 및 대화 목록’](/ko/recipes/find/mail-chat-list/)
