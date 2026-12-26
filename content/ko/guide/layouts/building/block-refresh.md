---
title: "블록 업데이트"
description: "SF.FragmentRefresh를 사용하면 차트, 표, 카운터의 링크나 폼으로 해당 블록만 갱신할 수 있습니다. JavaScript 없이도 링크를 이용할 수 있습니다."
---

# 블록 업데이트

업무 화면에는 주별·월별로 전환하는 차트, 자체 필터가 있는 표, 카운터처럼 개별적으로 조작하는 블록이 자주 등장합니다. 사용자가 이런 링크를 누르면 해당 블록만 다시 그려도 충분합니다. Framework 코어의 `SF.FragmentRefresh`가 [인터페이스 조각](/ko/guide/layouts/building/interface-fragments/) 표준(`simai.interface-fragment` 1.1.1, 계약 버전 1)에 따라 이를 처리합니다.

블록은 마크업으로 선언합니다. 제품에서 블록마다 별도의 코드를 작성할 필요가 없습니다. 내부 링크와 폼은 일반 `<a href>`와 `<form method="get">`이므로 JavaScript가 없어도 필요한 URL 매개변수를 사용해 페이지를 열 수 있습니다.

## 활성화

페이지의 공통 화면에서 블록 업데이트를 한 번 활성화합니다.

```html
<script>
  SF.FragmentRefresh.enable({scope: '/admin'});
</script>
```

| 설정 | 용도 | 기본값 |
|:---|:---|:---|
| `scope` | 업데이트를 적용할 경로의 접두사 | `/` |
| `onFullLoad` | 페이지 전체를 로드하는 대신 호출할 함수 `(url, reason)` | — |
| `timeoutMs` | 응답 대기 시간(ms) | `10000` |

| 멤버 | 동작 |
|:---|:---|
| `enable(options)` | 페이지에서 블록 업데이트를 활성화합니다. 다시 호출하면 기존 설정을 교체합니다. |
| `disable()` | 업데이트를 비활성화하고 진행 중인 요청을 중단합니다. |
| `refresh(element, url, {history})` | 스크립트로 지정한 주소에서 블록을 갱신합니다. `history`는 `push`(기본값), `replace`, `none` 중 하나입니다. |
| `contract` | 코어에서 지원하는 계약 버전인 `1`입니다. |
| `enabled` | 업데이트가 활성화되어 있으면 `true`입니다. |

이 객체는 `core.runtime` 1.69.0부터 `core.js` 실행 직후 사용할 수 있습니다. `enable()`을 호출해야 동작합니다.

## 블록 마크업

```html
<section data-sf-fragment="env.load-history"
         data-sf-fragment-keys="period scale"
         data-sf-fragment-mode="data"
         data-sf-fragment-contract="1">
  <nav aria-label="기간">
    <a href="?period=7d">주간</a>
    <a href="?period=30d">월간</a>
  </nav>
  <nav data-sf-fragment-history="replace" aria-label="눈금">
    <a href="?scale=linear">선형</a>
    <a href="?scale=log">로그</a>
  </nav>
  <sf-chart-line data-sf-fragment-part="network"></sf-chart-line>
  <script type="application/json" data-sf-fragment-data>{"parts": {"network": {"data": []}}}</script>
</section>
```

| 속성 | 용도 |
|:---|:---|
| `data-sf-fragment` | 페이지에서 고유한 블록 이름. `env.load-history`처럼 점을 포함해야 합니다. |
| `data-sf-fragment-keys` | 블록이 소유하는 URL 매개변수를 공백으로 구분해 최대 16개까지 지정합니다. |
| `data-sf-fragment-mode` | `data`이면 서버가 블록 각 부분의 데이터를 반환하고, `html`이면 블록 전체의 마크업을 반환합니다. |
| `data-sf-fragment-contract` | 계약 버전 `1`입니다. |
| `data-sf-fragment-reads` | 이 블록에서 읽는 다른 블록의 매개변수(선택 사항)입니다. |
| `data-sf-fragment-port` | `<표준>@<주 버전>` 형식의 블록 데이터 포트(선택 사항)입니다. |
| `data-sf-fragment-part` | `data` 모드에서 서버가 보낸 필드를 적용할 블록의 부분입니다. |
| `<script type="application/json" data-sf-fragment-data>` | `data` 모드의 초기 데이터입니다. 형식은 서버 응답과 같습니다. |
| `data-sf-fragment-history="replace"` | 이 그룹의 링크는 새 방문 기록을 추가하는 대신 현재 항목을 교체합니다. |
| `data-sf-fragment-sets` | 그룹의 링크만으로 알 수 없을 때 링크 또는 그룹이 설정할 매개변수를 명시합니다. |
| `data-full-load` | 블록 안의 링크 또는 폼이 페이지 전체를 로드합니다. |

각 URL 매개변수의 소유자는 하나여야 합니다. 두 블록이 같은 매개변수나 같은 블록 이름을 선언하면 두 블록 모두 일반 링크 동작으로 돌아갑니다. 링크를 누르면 페이지 전체가 로드되며, 콘솔에는 오류 하나가 기록되고 문서에서는 `sf-fragment-conflict` 이벤트가 발생합니다.

## 업데이트가 처리하는 링크

코어는 블록의 링크 또는 `GET` 폼이 현재 페이지와 출처 및 경로가 같고 이 블록이나 다른 블록의 매개변수만 달라질 때 처리합니다. 앵커는 비교에서 제외합니다. 어떤 블록도 선언하지 않은 매개변수는 페이지에 속합니다. 그 값이 바뀌거나 경로가 바뀌면 브라우저 또는 [페이지 영역 간 탐색](/ko/guide/layouts/building/region-navigation/)이 처리합니다. `POST` 요청, `Ctrl`, `Cmd`, `Shift`, `Alt`를 누른 클릭, `target`, `download`, `data-full-load`가 있는 경우도 마찬가지입니다.

## 요청과 서버 응답

코어는 다른 블록의 매개변수를 현재 페이지 값으로 유지하면서 링크 주소로 `GET` 요청을 보냅니다. 헤더에는 `X-SIMAI-Fragment: <블록 이름>`, `X-SIMAI-Fragment-Mode: data` 또는 `html`, `X-SIMAI-Fragment-Contract: 1`을 지정합니다. 서버는 리디렉션 없이 상태 코드 200을 반환하고 요청과 같은 `X-SIMAI-Fragment`, `X-SIMAI-Fragment-Contract` 값을 응답에 담습니다. 두 요청 헤더를 `Vary`에 지정하고 `Cache-Control: private, no-store`를 설정합니다.

`data` 모드의 응답은 최대 256KB의 JSON입니다.

```json
{
  "fragment": "env.load-history",
  "contract": 1,
  "state": "populated",
  "url": "/admin/servers/12?period=30d&scale=linear",
  "keys": {"period": "30d"},
  "parts": {"network": {"data": []}}
}
```

- `state`는 `populated`, `empty`, `no-access` 중 하나입니다. 블록에는 `data-sf-fragment-state`를 설정하고, 자체 상태가 없는 부분에는 `data-state`를 설정합니다.
- `url`과 `keys`는 서버가 실제 적용한 주소와 매개변수입니다. 코어가 이를 주소 표시줄에 반영합니다.
- `parts`에는 이 블록의 부분과 해당 부분에 속한 필드만 담습니다. 필드는 요소의 프로퍼티나 `data-*` 속성입니다.

`html` 모드에서는 블록을 감싸는 요소 전체를 반환합니다. 루트는 하나이며 블록 이름은 요청한 이름과 같아야 합니다.

먼저 응답 전체를 검증하고 한 번에 표시한 뒤 주소를 기록합니다. 기본 동작은 새 방문 기록을 추가하는 것이며, `data-sf-fragment-history="replace"` 그룹에서는 현재 항목을 교체합니다. 스크롤 위치와 클릭한 링크의 포커스는 유지됩니다. `aria-current`는 적용된 값에 해당하는 링크로 이동합니다.

## 응답 대기와 오류 처리

- 블록 하나에는 요청 하나만 허용됩니다. 새 요청은 이전 요청을 중단하며 늦게 도착한 응답은 무시합니다.
- 150ms가 지나면 블록의 높이를 유지하면서 내부에 스켈레톤을 표시합니다.
- 네트워크 오류, 10초를 넘긴 대기, 5xx 응답은 블록 안에 재시도 버튼이 있는 오류 상태를 표시합니다(`sf-fragment-error`).
- 4xx 응답이나 리디렉션, 확인 헤더의 누락이나 불일치, 블록 이름·루트·부분·포트·계약의 불일치, 잘못된 콘텐츠 유형이나 JSON이면 해당 주소로 페이지 전체를 로드하고 `sf-fragment-fallback`에 사유를 담습니다. 그러면 서버가 로그인, 접근 거부 또는 찾을 수 없음 화면을 표시할 수 있습니다. 검증에 실패한 블록의 일부만 화면에 반영되는 일은 없습니다.
- 계약 버전 1은 타이머를 이용한 주기적 업데이트를 지원하지 않습니다.

## 블록 간 의존성과 방문 기록 이동

자신의 매개변수를 변경한 블록은 `sf-fragment-parameters` 이벤트로 이를 알립니다. 그 매개변수를 읽는 각 블록(`data-sf-fragment-reads`)은 별도의 요청으로 갱신됩니다. 주소는 매개변수 소유자가 한 번만 기록합니다.

블록 매개변수만 다른 방문 기록 사이에서 뒤로 가거나 앞으로 가면 페이지 전체를 다시 로드하지 않고 해당 블록만 갱신합니다. 코어는 자신이 만든 방문 기록에 표시를 남기며 제품이 직접 기록한 항목은 변경하지 않습니다.

## 이벤트

| 이벤트 | 발생 시점 | `detail` |
|:---|:---|:---|
| `sf-fragment-refresh` | 요청 전. 취소할 수 있습니다. | `{fragment, url, mode}` |
| `sf-fragment-load` | 블록을 표시한 후 | `{fragment, url, mode, state}` |
| `sf-fragment-error` | 재시도 가능한 오류를 표시할 때 | `{fragment, url, reason}` |
| `sf-fragment-fallback` | 블록 갱신 대신 페이지 전체를 로드할 때 | `{fragment, url, reason}` |
| `sf-fragment-parameters` | 블록이 자신의 매개변수를 변경할 때 | `{type: 'parameters-changed', value, fragment}` |
| `sf-fragment-conflict` | 페이지에서 같은 매개변수나 블록 이름을 두 소유자가 선언했을 때 | `{kind, name, ids}` |

## 함께 보기

- [페이지 영역 간 탐색](/ko/guide/layouts/building/region-navigation/)에서 콘텐츠 영역 전체를 교체하는 방법을 살펴보세요.
- [인터페이스 조각](/ko/guide/layouts/building/interface-fragments/)에서 블록에 적용되는 표준을 확인하세요.
