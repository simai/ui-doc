---
title: "로더가 준비될 때까지 기다리기"
description: "SF.ready로 로더의 시작을 기다리거나, 로더와 문서가 모두 준비되면 함수를 실행합니다."
---

# 로더가 준비될 때까지 기다리기

로더가 시작되면 페이지에서 `SF.Loader`, `SF.create`, `SF.whenDefined`, `SF.loadSmartBase` 등 로더의 API를 사용할 수 있습니다. 스크립트는 `SF.ready`를 프로미스처럼 기다리거나 콜백을 전달할 수 있습니다. 로더가 스크립트보다 먼저 시작했는지는 따로 확인할 필요가 없습니다.

## 호출 방법

```js
const SF = await window.SF.ready;      // 로더가 시작된 뒤 window.SF를 받음
window.SF.ready((SF) => { /* … */ });  // 준비되면 함수 실행
```

| 형식 | 동작 |
|:---|:---|
| `await SF.ready`, `SF.ready.then(fn)` | 로더가 `sf-loader-init` 이벤트를 보내면 `window.SF`로 이행됩니다. 이 프로미스는 거부되지 않습니다. |
| `SF.ready(fn)` | 로더가 시작되고 문서 파싱이 끝나면 `fn(window.SF)`를 한 번 호출합니다. 두 조건을 이미 충족했다면 호출 즉시 실행합니다. |
| `window.SF_ON_READY.push(fn)` | `core.js`보다 앞에 있는 스크립트에서 콜백을 대기열에 넣습니다. 콜백 실행 시점은 `SF.ready(fn)`과 같습니다. |

## 사용할 수 있는 시점

`core.js` 실행이 끝나는 즉시 다음 페이지 스크립트에서 `window.SF.ready`를 사용할 수 있습니다. 페이지마다 하나만 존재하며 `core.js`를 다시 실행하거나 컴포넌트 번들을 불러와도 교체되지 않습니다.

## 예제

예제를 불러올 때 로더를 기다린 뒤 버튼을 눌러 다시 확인합니다. 두 번째에는 로더가 이미 실행 중이므로 콜백이 즉시 실행됩니다.

:::example {id="guide/functions/ready" label="로더 준비 상태 확인" preview=sandbox log_console=true}
:::

`core.js`보다 앞에 있는 스크립트에서는 다음과 같이 콜백을 대기열에 넣습니다.

```html
<script>
  (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
</script>
<script src=".../distr/core/js/core.js"></script>
```

## 주의할 점

- `sf-loader-init` 발생 후 등록한 이벤트 리스너는 이미 지나간 이벤트를 받을 수 없습니다. 로더의 준비 상태를 확인하려면 `SF.ready`를 사용하세요.
- `SF.ready`는 개별 컴포넌트나 스마트 컴포넌트의 공통 기반까지 기다리지는 않습니다. 개별 태그는 [요소 정의 기다리기](/ko/guide/functions/loading/when-defined/), 공통 기반은 [`SF.loadSmartBase()`](/ko/guide/functions/loading/smart-base/)를 참고하세요.

## 관련 문서

- [로더의 동작 방식](/ko/guide/connection/loader/#로더-이벤트) — 로더 이벤트와 API를 사용할 수 있게 되는 순서입니다.
- [필요할 때 불러오기](/ko/guide/functions/loading/loader/) — `SF.Loader`의 기능을 설명합니다.
