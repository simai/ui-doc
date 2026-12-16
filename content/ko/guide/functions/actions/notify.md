---
title: "알림"
description: "SF.notify와 SF.notifications로 페이지의 공통 알림 영역에 상태, 제목, 본문, 동작 버튼과 표시 시간을 지정합니다."
---

# 알림

저장이나 전송 결과를 알리려면 `SF.notify`를 호출하세요. 알림은 창 가장자리의 공통 영역에 순서대로 표시되고, 한 번에 표시할 수 있는 개수를 넘으면 대기열에 들어갑니다. `SF.notifications`로 영역을 설정하고 알림 기록을 읽을 수 있습니다.

## 호출 방법

```js
const handle = SF.notify({status: 'success', title: '저장 완료', text: '모든 참여자가 변경 사항을 볼 수 있습니다.'});
SF.notify('링크를 복사했습니다'); // 문자열을 전달하면 본문으로 표시됩니다.
handle.close();

SF.notifications.configure({placement: 'top-end', max: 3});
SF.notifications.history(); // 최근 알림 최대 50개를 최신순으로 반환
```

| 매개변수 | 동작 |
|:---|:---|
| `status` | `neutral`(기본값), `info`, `success`, `warning`, `error` 중 하나입니다. 알 수 없는 값은 `neutral`로 처리합니다. |
| `title`, `text` | 알림의 제목과 본문입니다. 둘 중 하나는 있어야 합니다. |
| `action` | 알림에 표시할 버튼입니다. `{label, onSelect(record)}`를 전달합니다. 버튼을 누르면 알림이 닫힙니다. |
| `actions` | 버튼 두 개를 표시하려면 `[{label, onSelect}, …]` 배열을 전달합니다. |
| `duration` | 표시 시간(밀리초)입니다. `0`이면 닫을 때까지 유지합니다. 기본값은 5초이며 경고와 오류는 기본적으로 직접 닫을 때까지 남습니다. |
| `icon` | 상태 아이콘을 대신할 아이콘입니다. |
| `key` | 같은 키가 있는 알림은 하나로 묶고 표시 중인 알림의 횟수를 늘립니다. 키가 없으면 상태, 제목, 본문이 같은 알림을 묶습니다. |
| `source` | 알림을 발생시킨 주체입니다. 기록에 포함됩니다. |
| `silent` | `true`이면 화면에 표시하지 않고 기록에 남기며 이벤트를 발생시킵니다. |

`SF.notify`는 `{id, close()}`를 반환합니다. `SF.notifications.configure({placement, max})`로 위치(`top-start`, `top-end`, `bottom-start`, `bottom-end`, 기본값 `bottom-end`)와 동시에 표시할 개수(기본값 4)를 지정합니다. `close(id)`는 해당 알림을 닫고 `history()`는 `{id, status, title, text, source, time}` 형태의 기록을 반환합니다.

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다. 알림을 표시하는 컴포넌트는 처음 호출할 때 불러옵니다.

## 예제

세 버튼으로 성공, 오류, 정보 알림을 표시해 보세요. 세 번째 알림에는 보관한 항목을 복원하는 버튼이 있습니다. 로그에는 표시 직전에 발생하는 `sf-notification` 이벤트와 복원 버튼을 눌렀을 때의 동작이 기록됩니다.

:::example {id="guide/functions/notify" label="페이지 알림" preview=sandbox log_console=true}
:::

## 주의할 점

- 제목과 본문이 모두 없으면 `SF.notify`는 `null`을 반환하고 콘솔에 경고를 출력합니다.
- 표시 직전에 문서에서 `sf-notification` 이벤트가 발생하며 `detail`에 알림 기록이 들어 있습니다. 알림 센터는 이를 읽고 `preventDefault()`로 화면 표시를 취소할 수 있습니다. 기록은 유지됩니다.
- 스크린 리더는 오류를 즉시 알리고 다른 상태는 현재 안내가 끝난 뒤 알립니다.
- 알림 위에 포인터나 키보드 포커스가 있으면 타이머가 일시 정지됩니다.

## 관련 문서

- [토스트 알림](/ko/components/feedback/toast/) — 알림의 모양과 설정입니다.
- [창과 패널](/ko/guide/smart-components/layers/) — 알림 영역과 창을 배치하는 순서입니다.
