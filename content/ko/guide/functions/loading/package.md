---
title: "컴포넌트 세트 API"
description: "SF.package로 pro, view, chat, mail, editor, effects, chart 세트가 제공하는 함수를 페이지에서 사용합니다."
---

# 컴포넌트 세트 API

pro, view, chat, mail, editor, effects, chart 같은 세트는 Framework와 별도로 페이지에 연결하며, 각 세트는 스크립트에서 사용할 함수를 제공할 수 있습니다. `SF.package('세트명')`은 세트가 등록한 객체로 이행되는 프로미스를 반환합니다. 함수와 매개변수는 각 세트의 문서를 참고하세요.

## 호출 방법

```js
const effects = await SF.package('effects');
```

| 매개변수 | 동작 |
|:---|:---|
| `name` | 코어 스크립트의 `data-sf-sets` 또는 `SF_BOOT_CONFIG.packages`에 선언한 세트 이름입니다. |

결과는 세트의 번들이 `SF.RuleLoader.registerPackage(name, {exports})`에 전달한 함수 객체입니다. 세트 코드가 아직 로드되지 않았다면 로더가 API 요소를 불러옵니다.

## 사용할 수 있는 시점

`core.js` 실행 직후부터 `SF.package`를 호출할 수 있습니다. 로더가 아직 시작되지 않았다면 시작될 때까지 기다립니다.

## 예제

첫 번째 버튼은 페이지에 선언된 `pro` 세트를 요청하고 두 번째 버튼은 선언되지 않은 `chart` 세트를 요청합니다. 로그에서 첫 번째 세트가 제공한 항목과 두 번째 요청의 오류 메시지를 확인할 수 있습니다.

:::example {id="guide/functions/package" label="컴포넌트 세트 API" preview=sandbox log_console=true}
:::

코어 스크립트에 다음과 같이 세트를 선언합니다.

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects"></script>
```

## 주의할 점

- 선언하지 않은 세트를 요청하면 프로미스가 거부됩니다. 오류 메시지에는 코어 스크립트에 추가할 `data-sf-sets="세트명"` 속성 또는 `SF_BOOT_CONFIG.packages.세트명 = true` 설정이 표시됩니다.
- 세트를 선언했어도 10초 안에 함수 객체를 제공하지 않으면 `gave no exports within 10000 ms` 오류와 함께 프로미스가 거부됩니다.

## 관련 문서

- [세트 연결하기](/ko/sets/connect/) — 세트 선언, 버전, 주소를 설명합니다.
- [컴포넌트 세트](/ko/sets/) — 사용 가능한 세트와 각 문서를 확인할 수 있습니다.
