---
title: "기기의 레이아웃과 포인터"
description: "SF.device로 컴포넌트에 할당된 너비와 페이지의 포인터 종류를 확인하고 devices 설정에 맞는 항목을 선택합니다."
---

# 기기의 레이아웃과 포인터

[터치스크린](/ko/guide/size-and-type/touch-screens/)을 지원할 때는 컴포넌트가 사용할 수 있는 공간과 사용자의 입력 방식을 각각 고려해야 합니다. `SF.device`는 공간의 너비를 기준으로 **레이아웃**(`phone` 또는 `desktop`)을, 페이지의 입력 장치를 기준으로 **포인터 종류**(`coarse` 또는 `fine`)를 알려 줍니다. 같은 API로 `devices`가 지정된 항목 중 현재 레이아웃에서 표시할 항목을 고를 수 있습니다.

## 호출 방법

```js
SF.device.layoutOf(element); // 사용 가능한 너비가 600px 미만이면 'phone', 그 이상이면 'desktop'
SF.device.pointer();         // 'coarse' 또는 'fine'
const stop = SF.device.watchLayout(element, (layout) => redraw(layout));
SF.device.watchPointer((pointer) => redraw(pointer));

SF.device.itemsInLayout(items, 'phone');             // 좁은 레이아웃에서 표시할 항목
SF.device.markDevices(items, {nowrap: ['desktop']}); // 항목에 기본 레이아웃 지정
```

| 멤버 | 동작 |
|:---|:---|
| `PHONE_BELOW` | 값은 `600`입니다. 사용 가능한 너비가 이 값(px)보다 작으면 `phone` 레이아웃을 사용합니다. |
| `LAYOUTS` | 레이아웃 이름 배열 `['phone', 'desktop']`입니다. |
| `COARSE_QUERY` | 정밀 포인터가 없는 터치 환경을 판별하는 미디어 쿼리 `(pointer: coarse) and (not (any-pointer: fine))`입니다. |
| `layoutOf(target)` | 요소를 전달하면 해당 요소의 가용 너비, 숫자를 전달하면 지정한 너비로 레이아웃을 판별합니다. `phone`이나 `desktop`을 전달하면 그대로 반환합니다. |
| `layoutOfWidth(width)` | 너비에 해당하는 레이아웃을 반환합니다. 너비가 `0`이거나 요소가 아직 배치되지 않아 너비가 없으면 `desktop`입니다. |
| `layoutPlace(element)` | 요소 자체나 가장 가까운 조상 중 `container-type`이 지정된 요소를 찾습니다. 섀도 루트 경계도 탐색합니다. 컨테이너가 없으면 `null`이며 페이지를 기준으로 삼습니다. |
| `watchLayout(element, callback)` | 레이아웃이 바뀌면 `callback(layout)`을 호출합니다. 등록 직후에는 호출하지 않습니다. 반환된 `stop()`으로 구독을 해제합니다. |
| `pointer()` | `COARSE_QUERY`가 일치하면 `'coarse'`, 그 외에는 `'fine'`을 반환합니다. |
| `watchPointer(callback)` | 포인터 종류가 바뀌면 `callback(pointer)`를 호출합니다. 반환된 `stop()`으로 구독을 해제합니다. |
| `devicesOf(item)` | 항목에 지정된 레이아웃을 반환합니다. `devices`는 배열이나 공백으로 구분한 문자열이며 알 수 없는 값은 무시합니다. `null`이면 모든 레이아웃에 표시합니다. |
| `inLayout(item, layout)` | 해당 레이아웃에 항목을 표시하는지 반환합니다. |
| `itemsInLayout(items, layout, {options})` | 현재 레이아웃에 표시할 항목을 반환합니다. 중첩된 `items`에도 적용하며 `options: true`이면 `options`도 걸러냅니다. 원본은 유지됩니다. |
| `markDevices(items, marks)` | 자체 `devices`가 없는 항목과 중첩 항목에 `{id: ['desktop']}` 형태의 기본값을 적용합니다. 객체나 `Map`을 전달할 수 있습니다. 작성자가 직접 지정한 값이 우선하며 결과는 새 항목으로 반환합니다. |

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다. `core.runtime` 1.69.0 이전 버전도 지원해야 한다면 먼저 `window.SF?.device`가 있는지 확인하세요.

## 예제

320px, 480px, 720px 버튼으로 컨테이너 너비를 바꿔 보세요. 실제 가용 너비가 600px에 도달하면 레이아웃이 `phone`에서 `desktop`으로 바뀝니다. 포인터 종류는 별도로 표시되며 마우스가 없는 터치 기기에서는 `coarse`입니다.

:::example {id="guide/functions/device" label="레이아웃과 포인터" preview=sandbox log_console=true}
:::

## 주의할 점

- 넓은 페이지라도 좁은 사이드바에 놓인 컴포넌트는 `phone` 레이아웃을 사용할 수 있습니다.
- 호스트가 레이아웃을 이미 알고 있다면 문자열로 전달할 수 있습니다. [설정](/ko/smart/navigation/settings/)의 `device` 속성이 이 방식으로 동작합니다.
- 모듈은 상태를 저장하지 않습니다. 세트 번들에 포함된 복사본도 코어와 같은 결과를 반환합니다.

## 관련 문서

- [터치스크린](/ko/guide/size-and-type/touch-screens/) — 레이아웃과 입력 방식의 판별 규칙입니다.
- [길게 누르기](/ko/guide/functions/screen/long-press/) — `SF.longPress`로 터치 동작을 처리합니다.
- [분기점](/ko/guide/functions/screen/breakpoints/) — 스크립트에서 창 너비에 따른 분기점을 확인합니다.
