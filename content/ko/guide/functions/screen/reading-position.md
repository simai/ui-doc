---
title: "읽던 위치 유지하기"
description: "SF.readingPosition으로 피드, 로그, 대화 목록이 갱신될 때 읽던 위치를 유지하고 스크롤이 가장자리에 가까워지면 다음 데이터를 불러옵니다."
---

# 읽던 위치 유지하기

피드, 로그, 대화 목록에서는 사용자가 글을 읽는 동안 위쪽에 이전 기록이 추가되고 아래쪽에는 새 항목이 도착합니다. `SF.readingPosition`을 사용하면 읽던 내용이 밀리지 않습니다. 사용자가 맨 아래에 있을 때만 새 항목을 따라가고, 가장자리에 가까워지면 다음 데이터를 불러올 수 있습니다. [피드](/ko/smart/content/list-feed/)와 [목록](/ko/smart/content/list/)도 같은 방식으로 동작합니다.

## 호출 방법

```js
const {create, watchEdge, scrollerOf} = SF.readingPosition;

const position = create(scroller, {onStart: () => loadEarlier()});
scroller.addEventListener('scroll', () => position.check());

position.keep(() => column.prepend(earlier)); // 이전 기록을 위에 추가하면서 읽던 위치 유지
const follow = position.atEnd();
column.append(entry);
if (follow) position.toEnd(); // 이미 끝에 있던 경우에만 새 항목으로 이동
```

| 멤버 | 동작 |
|:---|:---|
| `create(scroller, {nearEnd, nearStart, onStart})` | 스크롤 영역 하나의 컨트롤러를 만듭니다. `nearEnd`는 끝에 도달했다고 판단하는 거리(기본 96px), `nearStart`는 시작점에 가까워졌다고 판단하는 거리(기본 240px)입니다. 시작점에 가까우면 `onStart`를 호출합니다. |
| `watchEdge(sentinel, callback, {root, margin})` | 가장자리에 배치한 표식이 지정한 거리 안에 들어오면 `callback`을 호출합니다. `margin`의 기본값은 `200px`입니다. 반환된 함수로 감지를 중단합니다. |
| `scrollerOf(node)` | 세로로 스크롤되는 가장 가까운 조상을 반환합니다. 페이지 자체가 스크롤되면 `null`입니다. 이 값을 `root`로 전달할 수 있습니다. |
| `NEAR_END`, `NEAR_START`, `EDGE_MARGIN` | 각각 기본값 `96`, `240`, `'200px'`입니다. |

컨트롤러의 `atEnd()`와 `atStart()`는 현재 위치가 끝이나 시작점에 가까운지 알려 줍니다. `keep(mutate)`는 읽던 위치를 유지하면서 변경을 실행합니다. `toEnd({instant, settle, then})`는 다음 프레임에 끝으로 이동하며 기본적으로 부드럽게 스크롤합니다. 스크롤 이벤트에서 `check()`를 호출하세요. `hold()`와 `release()`로 시작점 알림을 일시 중지하거나 재개할 수 있습니다. 스크롤 영역이 교체되면 컨트롤러의 `element`를 새 요소로 바꿀 수 있습니다.

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다.

## 예제

메시지 목록을 위로 조금 스크롤한 다음 ‘새 메시지 추가’를 누르세요. 아래에 새 메시지가 생겨도 읽던 위치가 유지됩니다. ‘이전 메시지 불러오기’를 누르면 보이는 내용이 밀리지 않고 위에 기록이 추가됩니다. 시작점 근처로 스크롤하면 로그에 `onStart` 호출이 표시됩니다.

:::example {id="guide/functions/reading-position" label="메시지 목록에서 읽던 위치 유지하기" preview=sandbox log_console=true}
:::

## 주의할 점

- 아직 렌더링되지 않은 목록은 끝에 있는 것으로 처리합니다.
- `toEnd`는 기본적으로 부드럽게 이동하지만 사용자가 움직임 줄이기(`prefers-reduced-motion: reduce`)를 선택했으면 즉시 이동합니다.
- 목록을 교체한 직후 `toEnd({settle: true})`를 호출하면 한 프레임 동안 `onStart`를 보류합니다. 시작점에 잠시 놓였다는 이유로 이전 기록을 요청하는 일을 막을 수 있습니다.
- 시작점 근처에서 `check()`를 호출할 때마다 `onStart`가 호출됩니다. 이미 데이터 요청이 진행 중인지는 호출하는 코드에서 확인하세요.
- `IntersectionObserver`가 없으면 `watchEdge`는 동작하지 않습니다. 사용자가 직접 누를 수 있는 ‘더 보기’ 버튼을 제공하세요.

## 관련 문서

- [피드](/ko/smart/content/list-feed/) — 추가 데이터를 불러오는 피드 컴포넌트입니다.
- [목록](/ko/smart/content/list/) — 갱신 시 읽던 위치를 유지하는 목록입니다.
