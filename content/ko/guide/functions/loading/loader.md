---
title: "필요할 때 컴포넌트 불러오기"
description: "SF.Loader로 마크업에 없는 요소를 미리 불러오고, 클래스 기반 컴포넌트의 등록을 기다리며, 동적으로 추가되는 콘텐츠를 감지하는 방법입니다."
---

# 필요할 때 컴포넌트 불러오기

로더는 마크업에 있는 컴포넌트를 찾아 코드를 불러옵니다. 스크립트로 나중에 추가할 메뉴나 대화상자를 열 때 표시할 편집기는 `SF.Loader`로 미리 불러올 수 있습니다. 어떤 요소가 준비됐는지 확인하거나 클래스 기반 컴포넌트가 등록되는 시점에 해당 객체를 받을 수도 있습니다. 요소가 콘텐츠를 렌더링하는 영역을 지정하면 로더가 그 영역의 변화도 감지합니다.

## 호출 방법

```js
const {ready, missing} = await SF.Loader.ensure(['input-date', 'sf-dropdown'], {timeout: 3000});
SF.Loader.ready('Inputs', (Inputs) => { /* 등록된 클래스 또는 컴포넌트 객체 */ });
SF.Loader.ensurePlugin('toast');
const stop = SF.Loader.watch(panel);
SF.Loader.preloadIcons([{icon: 'mail'}]);
```

| 멤버 | 동작 |
|:---|:---|
| `ensure(tags, {timeout})` | 문자열이나 배열로 지정한 요소의 코드를 불러옵니다. 짧은 이름 `input-date`는 `sf-input-date`를 뜻합니다. 결과의 `ready`에는 정의된 태그가, `missing`에는 아직 정의되지 않은 태그가 들어갑니다. 기본 대기 시간은 3000밀리초이고 `Infinity`는 무기한 대기합니다. 프로미스는 거부되지 않으며 이미 정의된 태그는 다시 불러오지 않습니다. |
| `ready(name, callback)` | 클래스 기반 컴포넌트가 등록되면 해당 클래스나 객체를 인수로 콜백을 호출합니다. 이미 등록됐다면 바로 호출합니다. `name`은 레지스트리 이름(`Inputs`, `Toast`)으로, 객체 이름(`SF.Input` 등)과 다를 수 있습니다. 이 호출 자체는 코드를 불러오지 않습니다. |
| `ensurePlugin(name)` | 마크업에서 해당 CSS 클래스를 발견했을 때처럼 이름으로 규칙을 찾아 컴포넌트나 유틸리티를 불러옵니다. 일치하는 규칙이 없으면 `false`를 반환합니다. |
| `watch(root)` | 패널이나 `body` 끝에 추가한 대화상자처럼 동적으로 콘텐츠를 그리는 영역을 감시합니다. 나중에 이 영역에 추가된 컴포넌트도 불러옵니다. 반환된 함수를 호출하면 감시를 해제합니다. |
| `unwatch(root)` | 지정한 영역의 감시를 해제합니다. |
| `preloadIcons(entries)` | 실행 중에야 사용할 아이콘을 알 수 있을 때 첫 번째 아이콘 폰트 요청에 해당 아이콘을 포함합니다. [아이콘](/ko/components/content/icons/#javascript)을 참고하세요. |
| `theme`, `themePreference`, `setTheme`, `changeTheme` | 페이지 테마를 조회하거나 변경합니다. [테마](/ko/guide/functions/actions/theme/)를 참고하세요. |
| `clearCache()` | 브라우저에 저장한 규칙 목록을 지웁니다. 다음에 페이지를 불러올 때 목록을 다시 만듭니다. |
| `smartPath`, `minified` | 각각 배포본의 스마트 컴포넌트 폴더 주소와 압축 파일 사용 여부입니다. |

`registerComponent`와 `ensureSmartElementLoaded`는 컴포넌트와 로더가 내부적으로 호출합니다.

## 사용할 수 있는 시점

`sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있습니다. [`await SF.ready`](/ko/guide/functions/loading/ready/)로 기다리세요.

## 예제

버튼을 누르면 페이지에 없는 수량 입력 필드와 존재하지 않는 태그를 함께 요청합니다. 로그에서 어떤 태그가 정의됐는지 확인할 수 있으며 버튼 아래에 수량 필드가 나타납니다.

:::example {id="guide/functions/loader" label="필요할 때 컴포넌트 불러오기" preview=sandbox log_console=true}
:::

## 주의할 점

- 규칙이 없거나 제한 시간 안에 로드되지 않은 태그는 `missing`에 들어갑니다. 준비된 요소를 표시하고 나머지에는 대체 콘텐츠를 제공하세요.
- 마크업에 이미 있는 요소는 로더가 자동으로 불러옵니다. [요소 정의 기다리기](/ko/guide/functions/loading/when-defined/)를 참고하세요.
- 로더는 각 요소 내부의 모든 변화를 감시하지 않습니다. 페이지를 불러온 뒤 다른 컴포넌트 내부에 요소를 추가한다면 `watch`로 해당 영역을 지정하세요.

## 관련 문서

- [로더의 동작 방식](/ko/guide/connection/loader/) — 로딩 규칙, 의존성, 캐시를 설명합니다.
- [요소 만들기](/ko/guide/functions/loading/create/) — 요소를 만들고 정의될 때까지 기다리는 방법입니다.
