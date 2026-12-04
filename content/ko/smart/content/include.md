---
title: "URL에서 불러오는 페이지 조각"
description: "사이트 주소에서 페이지 일부를 불러옵니다. 즉시 또는 블록이 화면에 가까워질 때 요청하고, 로딩 중에는 자리표시자를, 오류 시에는 다시 시도 버튼을 표시합니다."
---

# URL에서 불러오는 페이지 조각

:badge[sf-include]{variant=outline scheme=on-surface size=1/2} :badge[1.2.4]{variant=outline scheme=on-surface size=1/2}

서버에서 따로 제공하는 뉴스 블록, 서버가 생성한 목록, 사용자가 스크롤해 도달할 때 불러올 페이지 하단 등을 주소로 삽입합니다.

## 예제

:::example {id="smart-components/include/overview" label="뉴스"}
:::

위 블록은 주소에서 불러온 뉴스이고 아래 블록은 내부에 컴포넌트가 있는 페이지 조각입니다. 삽입한 컴포넌트는 자동으로 시작됩니다.

## 마크업

페이지 조각에 필요한 값은 주소 하나입니다.

```html
<sf-include src="/parts/news/"></sf-include>
```

`src`는 페이지 조각의 주소입니다. 링크처럼 현재 페이지를 기준으로 해석합니다. `src`를 변경하면 이전 조각을 새 조각으로 교체합니다. `src`가 비어 있으면 요청하지 않고 자리표시자를 유지합니다. 로딩 중에 사용할 자체 자리표시자는 `placeholder` 슬롯에 넣으세요.

```html
<sf-include src="/parts/news/">
  <div slot="placeholder"><p>뉴스 불러오는 중…</p></div>
</sf-include>
```

## 상태

### 로딩

`lines` • 기본값 `3` • [참조 문서](#속성)

기본적으로 로딩 중에는 `lines`줄의 [스켈레톤](/ko/smart/feedback/skeleton/)를 표시합니다. 1~20줄을 지정할 수 있고 기본값은 3이며 마지막 줄은 더 짧습니다. 주소가 없으면 자리표시자를 유지합니다. `placeholder` 슬롯에 지정한 자리표시자는 스켈레톤을 대체합니다.

다시 불러올 때도 자리표시자가 나타납니다. 조각의 높이를 알면 `--sf-include-min-block-size` 변수로 지정해 데이터가 도착하더라도 페이지가 밀리지 않게 하세요.

:::example {id="smart-components/include/state-loading" label="네 줄로 된 자리표시자"}
:::

### 오류

네트워크 장애, CORS 거부, 200~299 범위를 벗어난 응답의 경우 아이콘, ‘이 페이지 영역을 불러오지 못했습니다’ 메시지, `refresh()`를 호출하는 ‘다시 시도’ 버튼을 한 줄로 표시합니다.

:::example {id="smart-components/include/state-error" label="주소가 응답하지 않는 경우"}
:::

## 동작

### 로드 시점

`load`로 요청을 보낼 시점을 지정합니다.

- `now`(기본값) — 요소가 페이지에 추가되면 바로 요청합니다.
- `view` — 블록이 화면에서 200px 이내에 도달하면 한 번 요청합니다. 브라우저가 가시성 관찰을 지원하지 않으면 즉시 불러옵니다.

```html
<sf-include src="/parts/news/"></sf-include>
<sf-include src="/parts/reviews/" load="view"></sf-include>
```

### 삽입되는 내용

응답을 텍스트로 읽어 HTML로 삽입합니다. 전체 문서라면 `<body>`를 사용합니다.

- **스크립트는 실행하지 않습니다.** `<script>`의 코드, `onclick` 같은 핸들러, `javascript:` 주소는 제거합니다. 구성 정보가 있는 JSON(`<script type="application/json" data-sf-settings>`)만 남기며 조각의 컴포넌트가 이 데이터를 읽습니다. 동작은 조각 내부 스크립트 대신 컴포넌트에 구현하세요.
- **컴포넌트는 실행됩니다.** 조각 안의 스마트 컴포넌트, 클래스 기반 컴포넌트, 유틸리티는 페이지의 다른 부분과 같은 방식으로 로드하고 렌더링합니다.
- **HTML 정화 도구가 아닙니다.** 조각은 사이트에서 직접 제공하는 마크업을 위한 것입니다. 신뢰할 수 없는 HTML은 먼저 [`SF.sanitizeHtml`](/ko/guide/functions/text/sanitize-html/)로 처리하세요.

### 요청

컴포넌트는 `credentials: 'same-origin'` 및 `Accept: text/html` 헤더를 사용해 `fetch(src)` 요청을 보냅니다. 같은 사이트에는 페이지 쿠키를 보내며 다른 출처는 해당 서버가 CORS로 허용할 때만 쿠키 없이 불러옵니다. 동시에 유지하는 요청은 하나입니다. 새 `src`, `refresh()` 또는 요소 제거 시 이전 요청을 취소합니다. 접근 허용 여부는 서버가 결정해 마크업을 반환하거나 거부 상태로 응답합니다.

### 반복

`refresh()`는 조각을 다시 불러오고 결과를 담은 Promise를 반환합니다. 성공하면 `{outcome: 'applied'}`, 실패하면 `no-src`, `network`, `http` 중 하나를 원인으로 담은 `{outcome: 'refused', reason}`입니다. 다른 요청으로 대체되거나 요소가 제거되면 `{outcome: 'cancelled'}`입니다. 페이지 버튼에서 `data-sf-action="<id>.refresh"`로 코드 없이 실행할 수 있습니다.

### 이벤트

- `sf-include-loaded` — `{src, status}`. 조각을 이미 페이지에 삽입했으므로 리스너가 요소 안에서 찾을 수 있습니다.
- `sf-include-load-failed` — `{src, status, reason}`. `reason`가 `network`이면 `status`는 `null`이고 `http`이면 `status`가 서버의 응답 코드입니다.

```js
document.querySelector('#news').addEventListener('sf-include-load-failed', (event) => {
  console.warn('뉴스를 불러오지 못했습니다', event.detail.status);
});
```

## 접근성

- 조각을 불러오는 동안 영역에 `aria-busy="true"`가 설정됩니다.
- 오류 메시지는 방해하지 않는 상태 영역에 표시되므로 스크린 리더가 현재 안내를 마친 뒤 알립니다.
- ‘다시 시도’ 버튼에 포커스가 있었다면 다시 불러오는 동안에도 컴포넌트 영역 안에 포커스를 유지합니다.
- 페이지 조각은 일반 마크업처럼 문서에 삽입되므로 조각의 제목과 랜드마크가 페이지 구조를 이어가도록 구성하세요.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `src` | 문자열 | 비어 있음 | — | HTML을 반환하는 사이트 서버의 페이지 주소입니다. 기본적으로 같은 출처를 사용합니다. 다른 출처는 해당 서버가 CORS로 허용해야 합니다. 주소를 변경하면 새 조각을 불러오고 빈 주소는 요청 없이 자리표시자를 유지합니다. |
| `load` | 문자열 | `now` | `now`, `view` | `now`는 요소가 페이지에 추가되는 즉시 불러옵니다. `view`는 화면에서 200px 이내에 도달하면 IntersectionObserver로 한 번 불러오며 이 API가 없으면 즉시 불러옵니다. |
| `lines` | 정수 | `3` | 1~20 | 페이지가 자체 자리표시자를 지정하지 않았을 때 로딩 중인 스켈레톤에 표시할 텍스트 줄 수입니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `refresh()` | 객체 | `load` 설정에 관계없이 `src`를 즉시 다시 불러옵니다. 조각이 도착하면 `applied`, 주소가 없거나 실패하면 `refused {reason: no-src \| network \| http}`를 반환합니다. 새 요청(다른 `src` 또는 또 다른 `refresh`)이 시작되거나 요소가 제거되면 `cancelled`입니다. 오류 상태의 ‘다시 시도’ 버튼이 호출하는 메서드입니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-include-loaded` | `{ src: string, status: number }` | 조각이 도착해 페이지에 삽입되었습니다. `src`는 지정한 주소이며 `status`는 HTTP 상태입니다. 마크업 삽입 후에 이벤트를 보내므로 리스너가 요소 안에서 조각을 찾을 수 있습니다. |
| `sf-include-load-failed` | `{ src: string, status: number\|null, reason: "network" \| "http" }` | 조각을 불러오지 못했습니다. `reason`가 `network`이면 요청 실패 또는 다른 출처의 CORS 거부이며 `status`는 `null`입니다. `http`이면 서버가 200~299 범위 밖의 상태를 반환했으며 `status`는 해당 코드입니다. 요소에 오류와 ‘다시 시도’ 버튼이 표시됩니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-include>`, 계약 `smart.include` 버전 `1.2.4` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드 로딩 중에는 컴포넌트 위치에 ‘블록’ 자리표시자가 보입니다(서버에서 `data-sf-skeleton="block"` 출력). 데이터를 기다리는 동안에는 컴포넌트의 자체 자리표시자를 표시합니다. 자세한 내용은 [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)를 참고하세요. |
| 접근성 | 스크린 리더용 별도 역할은 없으며 컴포넌트가 이름을 지정합니다. 오류 시 `Tab`로 ‘다시 시도’에 접근하고 `Enter` 또는 `스페이스`로 누릅니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/include` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-include` |

## 함께 보기

- [스켈레톤](/ko/smart/feedback/skeleton/) — 기본 자리표시자.
- [애니메이션 유형](/ko/utilities/animation/animation-type/) — 화면에 나타날 때 블록 표시하기.
