---
title: "보기 설정"
description: "SF.Preferences로 열 순서와 너비, 정렬, 목록 밀도 등 사용자가 선택한 보기 설정을 브라우저와 호스트에 저장합니다."
---

# 보기 설정

사용자가 열의 순서나 너비, 정렬, 목록의 밀도를 변경하면 다음에 열 때에도 같은 보기를 제공할 수 있습니다. `SF.Preferences`는 모든 컴포넌트에서 같은 방식으로 설정을 저장합니다. 첫 렌더링 전에 키로 값을 바로 읽을 수 있습니다. 설정은 브라우저에 저장되며 Larena처럼 사용자 설정을 저장하는 호스트를 연결하면 그쪽으로도 전송됩니다.

## 호출 방법

```js
const key = 'sf-table/orders';
const view = SF.Preferences.read(key); // 저장된 값 또는 null
SF.Preferences.write(key, {density: 'compact'});
const stop = SF.Preferences.subscribe(key, (value) => apply(value));
SF.Preferences.remove(key); // 보기 초기화
```

| 멤버 | 동작 |
|:---|:---|
| `read(key)` | 호스트에서 받은 값을 우선하고 없으면 브라우저에 저장된 값을 반환합니다. 둘 다 없으면 `null`입니다. 동기적으로 읽습니다. |
| `readMerged(...keys)` | 공통 설정부터 개별 설정 순으로 키를 전달하면 필드별로 병합합니다. 예: `readMerged('sf-table/*', 'sf-table/orders')`. |
| `write(key, value)` | 일반 JSON 값을 브라우저에 저장합니다. 호스트가 연결된 경우 마지막 기록으로부터 400ms 후 전송합니다. 같은 값을 다시 기록하지 않습니다. 유효하지 않은 키이면 `false`를 반환합니다. |
| `remove(key)` | 브라우저와 호스트에서 값을 제거하고 구독자에게 `null`을 전달합니다. |
| `subscribe(key, listener)` | 호스트로부터 값을 받거나 다른 탭에서 값이 바뀌거나 값이 제거되면 `listener(value, key)`를 호출합니다. 반환된 함수로 구독을 해제합니다. |
| `preload(values)` | 호스트에 저장된 현재 사용자의 값을 `{키: 값}` 형태로 전달합니다. 브라우저에 저장된 값과 다르면 교체하고 구독자에게 알립니다. |
| `useHost(adapter)` | `{save(key, value), remove(key), load?(keys)}` 형태의 어댑터로 호스트를 연결합니다. |
| `load(keys)` | 아직 값을 받지 않은 키를 호스트에 요청합니다. |
| `hosted` | 호스트가 연결돼 있는지 나타냅니다. |
| `flush()` | 대기 중인 변경을 즉시 호스트에 보냅니다. 페이지를 벗어날 때는 자동으로 실행됩니다. |

키는 `sf-table/orders`처럼 `<컴포넌트>/<인스턴스>` 형식으로 지정합니다. 영문자, 숫자, `_ . * : -`를 사용할 수 있으며 최대 길이는 200자입니다.

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다.

## 예제

예제의 호스트는 설정을 메모리에 보관하고 `preload`로 초기값을 전달합니다. 목록 밀도를 바꾸고 로그를 확인하세요. 마지막 변경 후 400ms가 지나면 호스트가 새 값을 받습니다. ‘초기화’를 누르면 저장된 설정을 제거합니다.

:::example {id="guide/functions/preferences" label="보기 설정 저장하기" preview=sandbox log_console=true}
:::

처음 읽기 전에 호스트의 값을 페이지 마크업으로 전달할 수도 있습니다.

```html
<script type="application/json" data-sf-preferences>{"sf-table/orders": {"density": "compact"}}</script>
```

## 주의할 점

- 키를 생략하거나 잘못 지정하면 아무것도 저장되지 않습니다. `read`는 `null`, `write`는 `false`를 반환합니다.
- 현재 탭에서 직접 `write`로 기록할 때는 구독자가 호출되지 않습니다.
- 격리된 프레임이나 사용자 설정 때문에 브라우저 저장소를 사용할 수 없으면 `read`는 호스트에서 받은 값만 반환합니다. 호스트가 제공하지 않은 키는 `write` 후에도 읽을 수 없습니다.

## 관련 문서

- [사용자별 보기](/ko/guide/smart-components/view-preferences/) — 각 컴포넌트가 기억하는 설정입니다.
- [상호작용 규칙](/ko/guide/standards/interaction-rules/) — 사용자 설정을 저장하는 위치와 초기화하는 방법입니다.
