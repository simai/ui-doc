---
title: "요소 정의 기다리기"
description: "SF.whenDefined로 페이지의 스마트 요소가 정의될 때까지 기다린 다음 스크립트에서 프로퍼티와 메서드를 사용합니다."
---

# 요소 정의 기다리기

마크업에 스마트 요소를 작성해도 로더가 해당 코드를 불러와야 프로퍼티와 메서드를 사용할 수 있습니다. `SF.whenDefined`는 요소가 정의될 때까지 기다립니다. Framework의 짧은 이름과 패키지 요소의 전체 이름을 지원하며 여러 태그를 한 번에 기다릴 수 있습니다.

## 호출 방법

```js
const [tag] = await SF.whenDefined('input-date');          // ['sf-input-date']
const tags = await SF.whenDefined(['button', 'dropdown']); // ['sf-button', 'sf-dropdown']
```

| 인수 | 허용되는 값 |
|:---|:---|
| 태그 | 문자열, 문자열 배열 또는 여러 개의 문자열 인수입니다. 짧은 이름(`input-date`)은 Framework 요소(`sf-input-date`)를 가리킵니다. 패키지 규칙에 등록된 전체 이름(`shop-catalog`)은 그대로 사용합니다. |

결과는 입력 순서대로 전체 태그 이름을 담은 배열입니다. 태그를 하나만 지정해도 배열을 반환하며 인수가 없으면 즉시 빈 배열로 이행됩니다.

## 사용할 수 있는 시점

`sf-loader-init` 이벤트 이후 `SF.Loader`와 함께 사용할 수 있습니다. [`await SF.ready`](/ko/guide/functions/loading/ready/)로 기다리세요.

## 예제

마크업에 있는 지표 카드가 정의되면 예제가 카드의 값을 읽습니다. 두 번째 버튼은 페이지에 없는 태그를 기다립니다. 3초가 지나면 아직 응답이 없다는 메시지가 로그에 표시됩니다.

:::example {id="guide/functions/when-defined" label="요소 정의 기다리기" preview=sandbox log_console=true}
:::

## 주의할 점

- `SF.whenDefined`는 파일을 불러오지 않습니다. 마크업에도 없고 다른 코드에서도 불러오지 않은 태그라면 프로미스는 계속 대기합니다. 이런 요소에는 [`SF.Loader.ensure()`](/ko/guide/functions/loading/loader/)나 [`SF.createAsync()`](/ko/guide/functions/loading/create/)를 사용하세요.
- 태그가 정의돼도 렌더링은 아직 끝나지 않았을 수 있습니다. 크기나 내용을 읽으려면 이어서 `await element.whenRendered()`를 호출하세요. [요소 정의 기다리기](/ko/guide/smart-components/page/#요소-정의-기다리기)를 참고하세요.
- 패키지 규칙이 아직 도착하지 않았다면 두 이름(`shop-catalog`, `sf-shop-catalog`)을 모두 기다립니다. 둘 중 하나가 먼저 정의되면 대기가 끝납니다.
- 패키지 규칙이 없는 프로젝트 태그는 `customElements.whenDefined('project-greeting')`으로 기다리세요. `SF.whenDefined`는 규칙이 없는 이름을 Framework 요소 이름으로 해석합니다.

## 관련 문서

- [로더의 동작 방식](/ko/guide/connection/loader/#로더-이벤트) — 각 API를 사용할 수 있게 되는 시점입니다.
- [페이지에서 스마트 컴포넌트 사용하기](/ko/guide/smart-components/page/) — 스마트 요소의 프로퍼티, 메서드, 이벤트입니다.
