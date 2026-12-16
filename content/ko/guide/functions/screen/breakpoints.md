---
title: "분기점"
description: "SF.breakpoints로 SIMAI Framework의 너비 분기점에 맞는 미디어 쿼리를 만들고 MediaQueryList로 변화를 감지합니다."
---

# 분기점

Framework 스타일은 너비가 `sm`, `md`, `lg`, `xl`, `xxl` 분기점에 도달할 때 바뀝니다. 스크립트에서도 `SF.breakpoints`를 사용하면 현재 페이지 너비를 스타일과 동일한 기준으로 판단할 수 있습니다.

## 호출 방법

```js
SF.breakpoints.ladder;                     // {xs: '0rem', sm: '32rem', md: '44rem', lg: '60rem', xl: '72rem', xxl: '80rem'}
SF.breakpoints.query('lg');                // '(min-width: 60rem)'
SF.breakpoints.query('md', {below: true}); // '(max-width: 43.9375rem)'
SF.breakpoints.matches('lg');              // 현재 너비가 lg 이상인지 확인
SF.breakpoints.media('lg')?.addEventListener('change', redraw);
```

| 멤버 | 동작 |
|:---|:---|
| `ladder` | 스타일에서 사용하는 각 분기점의 너비를 rem 단위로 제공합니다. |
| `query(name, {below})` | 지정한 너비 이상에서 일치하는 미디어 쿼리를 반환합니다. `below: true`이면 스타일의 `breakpoint-max`처럼 분기점보다 좁은 너비에 적용됩니다. |
| `media(name, {below, view})` | 같은 쿼리의 `MediaQueryList`를 반환합니다. `change` 이벤트를 구독해 일치 여부가 바뀌는 시점을 알 수 있습니다. `view`로 측정할 창을 지정하며 기본값은 현재 창입니다. |
| `matches(name, {below})` | 현재 페이지 너비가 해당 쿼리에 일치하면 `true`입니다. |

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다.

## 예제

현재 일치하는 분기점이 강조 표시됩니다. 예제를 전체 화면으로 열고 휴대전화, 태블릿, 컴퓨터 너비로 전환해 보세요. 너비가 바뀌면 표시가 갱신되고 분기점을 지날 때마다 로그에 기록됩니다.

:::example {id="guide/functions/breakpoints" label="너비 분기점 확인" preview=sandbox log_console=true}
:::

## 주의할 점

- 모르는 분기점 이름을 전달하면 `query`와 `media`는 `null`, `matches`는 `false`를 반환합니다.
- 너비는 현재 문서의 창을 기준으로 합니다. 예제에서는 프레임의 너비입니다.

## 관련 문서

- [반응형 크기](/ko/guide/size-and-type/adaptive-sizing/) — 너비에 따른 스타일 변화입니다.
- [유틸리티와 레이아웃](/ko/guide/utilities/) — 클래스에 붙이는 분기점 접두사입니다.
