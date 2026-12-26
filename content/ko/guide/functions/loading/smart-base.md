---
title: "스마트 컴포넌트의 공통 기반 불러오기"
description: "스마트 요소가 없는 페이지에서 SF.loadSmartBase로 공통 기반을 불러오거나 SF.smartBaseReady로 준비될 때까지 기다리는 방법입니다."
---

# 스마트 컴포넌트의 공통 기반 불러오기

한 페이지의 스마트 컴포넌트들은 기본 클래스, 템플릿 함수, 페이지 언어를 공유합니다. 보통 첫 번째 스마트 요소가 이 공통 기반을 불러옵니다. 프로젝트에서 만든 컴포넌트가 먼저 사용해야 한다면 `SF.loadSmartBase()`를 호출하세요. 어느 쪽이 불러오든 `SF.smartBaseReady`로 준비될 때까지 기다릴 수 있습니다.

## 호출 방법

```js
const smart = await SF.loadSmartBase();   // SF.smart와 같은 객체
const same = await SF.smartBaseReady;     // 공통 기반이 준비되면 반환
```

| 이름 | 동작 |
|:---|:---|
| `SF.loadSmartBase()` | 공통 기반이 없으면 불러온 뒤 `SF.smart`를 반환합니다. 다시 호출해도 이미 불러온 파일은 다시 요청하지 않습니다. |
| `SF.smartBaseReady` | 스마트 요소나 `SF.loadSmartBase()`가 공통 기반을 불러오면 `SF.smart`로 이행되는 프로미스입니다. 자체적으로 로딩을 시작하지 않습니다. |

## 사용할 수 있는 시점

두 API는 로더의 `sf-loader-init` 이벤트 이후에 사용할 수 있습니다. [`await SF.ready`](/ko/guide/functions/loading/ready/)로 로더가 준비될 때까지 기다리세요.

## 예제

버튼을 누르면 공통 기반을 불러오고 사용할 수 있는 멤버를 출력합니다. 두 프로미스를 기다려 얻은 값은 같은 `SF.smart` 객체입니다.

:::example {id="guide/functions/smart-base" label="공통 기반 불러오기" preview=sandbox log_console=true}
:::

## 주의할 점

- 스마트 요소가 없는 페이지에서는 `SF.loadSmartBase()`를 호출할 때까지 공통 기반을 불러오지 않습니다. 그동안 `SF.smartBaseReady`는 대기 상태입니다.
- 로딩에 실패하면 `SF.loadSmartBase()`의 프로미스는 `null`로 이행되며 콘솔에 `smart base load failed` 경고가 표시됩니다. 기본 클래스를 `extends`로 상속하기 전에 결과를 확인하세요.
- 공통 기반이 준비되면 `window`에서 `sf-smart-base-ready` 이벤트가 페이지당 한 번 발생합니다. 이후에 실행된 스크립트에서도 준비 상태를 확인하려면 프로미스를 사용하세요.

## 관련 문서

- [프로젝트의 스마트 컴포넌트 만들기](/ko/guide/functions/loading/smart/) — `SF.smart`의 멤버로 컴포넌트를 구현하는 방법입니다.
- [로딩과 공통 실행 환경](/ko/guide/smart-components/runtime/) — 한 페이지의 컴포넌트들이 공통 기반을 사용하는 방식입니다.
