---
title: "길게 누르기"
description: "SF.longPress로 500밀리초간 길게 누르는 터치 동작을 처리합니다. 스크롤은 동작을 취소하며 손을 뗀 뒤 이어지는 클릭을 구분할 수 있습니다."
---

# 길게 누르기

`SF.longPress`는 요소에 손가락을 대고 500밀리초 동안 유지하면 콜백을 호출합니다. Framework의 목록, 카드, 보드도 같은 방식을 사용합니다. 동작 기준은 [터치스크린](/ko/guide/size-and-type/touch-screens/#길게-누르기)을 참고하세요.

## 호출 방법

```js
const watch = SF.longPress.watch(card, {
  accepts: (event) => !event.target.closest('button, a, input'),
  press: () => openMenu(card),
});

card.addEventListener('click', (event) => {
  if (watch.swallowed()) return; // 길게 누른 뒤 손을 떼면서 발생한 클릭
  openCard(card);
});

watch.stop(); // 더 이상 감지할 필요가 없을 때 호출
```

| 멤버 | 동작 |
|:---|:---|
| `ms` | 손가락을 대고 있어야 하는 기본 시간으로, 500밀리초입니다. |
| `watch(target, {accepts, press, ms})` | 주 터치가 시작될 때(`pointerdown`) `accepts(event)`가 허용하고 `target`에서 `ms`밀리초 동안 유지되면 `press(event)`를 호출합니다. 기본적으로 모든 주 터치를 허용하며 대기 시간은 500밀리초입니다. `{swallowed(), stop()}`을 반환합니다. |
| `swallowed()` | 길게 누르기가 실행된 뒤 브라우저가 보내는 클릭에 대해 한 번만 `true`를 반환합니다. 클릭 처리기에서 확인하면 같은 터치로 일반 클릭 동작까지 실행되는 것을 막을 수 있습니다. |
| `stop()` | 이 감지기가 등록한 이벤트 처리기를 모두 제거합니다. |

## 동작 방식

- `pointerType`이 `touch`인 주 터치만 감지합니다. 마우스나 펜으로는 실행되지 않습니다.
- 브라우저가 스크롤로 판단해 `pointercancel`을 보내면 길게 누르기를 취소합니다. 이때 `press`는 호출되지 않습니다.
- 손가락을 대고 있는 동안에는 브라우저 기본 컨텍스트 메뉴가 열리지 않습니다.
- 길게 눌렀을 때의 동작은 `press`에서 정합니다. 다중 선택 목록에서는 항목을 선택하고 선택 모드를 시작할 수 있습니다. 선택 기능이 없는 카드에서는 항목 메뉴를 열 수 있습니다. ‘선택’ 또는 ‘더보기’ 버튼처럼 화면에 보이는 대체 수단도 제공하세요.

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다. `core.runtime` 1.69.0 이전 버전도 지원한다면 먼저 `window.SF?.longPress`가 있는지 확인하세요.

## 예제

휴대전화나 브라우저 개발자 도구의 터치 모드에서 주문 카드를 짧게 누른 뒤 길게 눌러 보세요. 상태 메시지와 로그에서 두 동작을 구분할 수 있습니다. 길게 누른 뒤 손을 뗄 때는 카드를 여는 동작이 추가로 실행되지 않습니다. ‘더보기’ 버튼으로도 같은 메뉴 동작을 요청할 수 있습니다.

:::example {id="guide/functions/long-press" label="카드 길게 누르기" preview=sandbox log_console=true}
:::

## 관련 문서

- [터치스크린](/ko/guide/size-and-type/touch-screens/) — 터치 제스처와 이를 대신하는 버튼입니다.
- [기기의 레이아웃과 포인터](/ko/guide/functions/screen/device/) — `SF.device`로 입력 장치를 판별합니다.
