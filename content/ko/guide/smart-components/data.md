---
title: "서버 데이터"
description: "스마트 컴포넌트가 호스트 데이터를 읽고 변경하는 방법을 설명합니다. 포트와 생성된 어댑터, 복합 컴포넌트 안의 포트, 요소에 선언한 포트, 첫 응답과 백그라운드 재검증, 푸시 데이터, 데이터 소스와 페이지, data-sf-source를 통한 페이지 데이터, 호스트 응답과 취소, 데이터의 일곱 상태, 변경과 버전, 스트림 및 근삿값 ‘~N’을 다룹니다."
---

# 서버 데이터

데이터는 컴포넌트가 배치된 애플리케이션인 호스트에서 받습니다. Larena, Bitrix 솔루션, 채팅이 그 예입니다. 컴포넌트는 직접 요청을 조립하지 않고 공통 어휘의 동사로 의사를 표현합니다. 생성된 어댑터가 호스트 포트와 통신합니다. 이 페이지에서는 포트, 소스, 호스트 응답, 데이터 상태, 변경 및 스트림을 설명합니다.

## 포트

호스트와 통신하는 컴포넌트는 자신의 포트를 선언합니다.

```json
"port": {"id": "simai.dataview-port", "version": "1.14",
         "contract": "contracts/ports/simai.dataview-port/1.14.0/port.json"}
```

- 이 컴포넌트의 액션 이름은 어휘에 있는 동사를 사용합니다(`refresh`, `save`, `delete`, `load-more`).
- **빌드 과정에서 포트별로 어댑터 하나를 생성합니다.** 어댑터는 동사와 페이로드를 포트 의도(`sequence`, `query` 객체, 코드별 `revisions`, `action_id`)로 바꾸고 포트 응답을 어휘에서 정한 응답으로 변환합니다.
- 컴포넌트 자체는 포트 요청의 내용을 조립하지 않습니다.
- 페이지는 기본 액션 `connect-port {port}`로 포트를 전달합니다. 모든 스마트 요소가 `connectPort(port)` 메서드로 이 액션을 제공하며 포트는 인스턴스에 저장합니다.

```js
const orders = document.querySelector('#orders');
orders.connectPort({ port: window.app.dataViewPort });
```

### 복합 컴포넌트 내부의 포트

복합 컴포넌트에서 `connect-port`을 처리하는 것은 규칙이 아니라 런타임입니다. 복합 컴포넌트는 포트를 보관하고 매니페스트에 같은 `id`의 포트를 선언한 모든 하위 구성 요소에 깊이 제한 없이 전달합니다. 나중에 배치된 레코드별 역할, `if`에 따라 다시 나타난 구성 요소, 열릴 때 시작하는 구성 요소에도 전달합니다.

- 페이지는 각 포트를 최상위 복합 컴포넌트에 한 번만 전달합니다.
- 끝내 포트를 받지 못한 구성 요소는 `port-not-connected` 사유로 `unavailable`을 반환합니다.
- 규칙은 포트를 전달하지 않습니다. 규칙의 읽기 작업은 데이터를 다룹니다.

관리 화면의 테스트 환경에는 포트를 가진 네 구성 요소가 복합 컴포넌트 안쪽 한두 단계에 배치되어 있습니다. 이 기능이 없다면 페이지가 각 구성 요소에 직접 포트를 전달해야 합니다.

공통 어휘는 포트 의도의 이름을 바꾸지 않습니다. 포트 의도는 서버 코드와 맺은 버전 계약이므로 이름을 바꾸려면 포트의 새 주 버전이 필요합니다.

### 요소에 선언한 포트

포트에서 데이터를 읽는 목록은 자체 코드가 도착해야 호스트에 요청할 수 있습니다. 캐시가 없는 페이지에서는 여기에만 몇 초가 걸리고 그 뒤에야 포트 응답이 옵니다. 페이지가 목록의 첫 요청을 이미 알고 있다면 요소 안에 JSON 아일랜드로 포트를 선언할 수 있습니다.

```html
<sf-view id="list" aria-label="카탈로그">
  <script type="application/json" data-sf-port>{
    "port": "simai.dataview-port",
    "version": "1.12.0",
    "url": "/admin/catalog/port",
    "capabilities": ["row-actions", "count-on-request"],
    "first": {"intent": "query.change",
              "payload": {"query": {"filters": {}, "search": "", "sort": [], "page": 1, "per_page": 20}}}
  }</script>
  …요소의 초기 표시 내용…
</sf-view>
```

| 필드 | 지정하는 내용 |
|:---|:---|
| `port` | 포트 코드. 필수입니다. |
| `version` | 포트 버전. 요소가 지원하지 않는 버전이면 거부합니다. |
| `url` | 표준 전송 방식의 포트 주소. `POST {intent, payload, page}`, 동일 출처, 쿠키 사용, JSON 응답을 따릅니다. `url`가 없으면 페이지 포트 레지스트리에서 가져옵니다. |
| `capabilities` | 포트가 제공하는 기능. 응답 전에 이를 기준으로 그리므로 첫 렌더링이 최종 형태입니다. |
| `first` | `{intent, payload}`은 요소의 첫 호출로 `sequence` 및 `reason`을 제외합니다. `body`는 제품 고유 전송 방식을 위한 가공하지 않은 요청 본문입니다. |
| `connect` | `false`이면 코어는 호출만 시작합니다. 포트 연결은 페이지의 자체 어댑터가 담당합니다. |
| `csrf` | `"meta:<이름>"`이면 `<meta name="<이름>">`의 내용을 `X-CSRF-TOKEN` 헤더로 보냅니다. |

코어(`SF.EarlyPort`)는 다음과 같이 동작합니다.

1. **실행되는 즉시 첫 호출을 보냅니다.** 늦어도 DOMContentLoaded 시점이며 어떤 컴포넌트 코드보다 먼저입니다. 나중에 추가한 요소는 로더가 발견할 때 읽습니다.
2. **포트를 직접 연결합니다.** 요소가 정의되면 같은 태스크에서 `connect-port` 액션으로 포트를 전달합니다. 페이지에서 별도의 코드를 쓸 필요가 없으며 페이지가 이미 연결한 포트는 건드리지 않습니다.
3. **조기 응답을 한 번만 제공합니다.** 포트 코드, 버전, 의도 및 요청 내용이 일치하고(키는 알파벳순, `sequence` 및 `reason` 제외), 호출을 시작한 지 10초 미만이며 페이지가 뒤로/앞으로 캐시에서 복원된 것이 아닐 때만 해당 의도에 대한 요소의 첫 호출이 조기 응답을 받습니다. 그렇지 않으면 요소가 포트에 직접 요청하고 진행 중인 조기 호출은 중단합니다. 조기 호출이 실패하면 재시도하며 요소의 장애로 간주하지 않습니다.
4. **이 요소를 먼저 로드합니다.** 로더가 해당 규칙, 내부 구성 요소 및 바인딩을 먼저 요청하고 기반 런타임이 이들을 별도 묶음으로 정의합니다.

아일랜드는 그 자리에 남습니다. 요소는 여기에서 기능과 첫 요청을 읽습니다. 아일랜드가 잘못되었으면(JSON이 아니거나 `port`이 없거나 `url`가 문자열이 아닌 경우) 콘솔에 경고만 남긴 뒤 페이지에서 포트를 연결할 때까지 기다립니다.

**페이지는 값을 추측하지 않습니다.** 첫 요청은 목록이 실제로 보낼 요청과 정확히 같아야 합니다. 페이지 이동 행에 표시한 페이지 크기와 사용자를 위해 서버가 저장한 정렬 및 필터를 사용합니다. `localStorage`에 있는 페이지 크기처럼 브라우저만 아는 값은 미리 출력할 수 없으므로 그 경우 `first`를 선언하지 않습니다. 불일치하면 요청 한 번이 추가될 뿐 다른 요청의 행이 표시되지는 않습니다. 테스트 환경에서는 CPU를 4배 느리게 한 fast-4G 조건에서 호스트 요청 한 번으로 행이 0.3~0.7초 일찍 나타났습니다.

자체 전송 방식을 사용하는 제품은 기존 어댑터를 유지합니다. `"connect": false`(및 `first.body`, `"csrf"`)이 있는 아일랜드를 두면 코어는 호출만 시작합니다. 어댑터는 자체 요청을 보내기 전에 조기 응답을 요청합니다.

```js
SF.EarlyPort.register('simai.dataview-port', adapter); // url이 없는 아일랜드는 여기서 포트를 가져옵니다.

const early = SF.EarlyPort.take({port, version, url, intent, payload});
const answer = (early && await early) || await post(intent, payload);
```

개발자를 위한 자세한 설명은 simai/ui-source의 `docs/developer/early-port.md`을 참조하세요.

### 첫 응답과 백그라운드 재검증

페이지는 목록의 첫 응답을 HTML과 함께 출력할 수 있습니다. `sf-view`의 `first-answer` 아일랜드에 포트 응답 형식으로 넣으면 포트가 준비되기 전부터 목록이 동작합니다. 이때 다음 규칙을 따릅니다.

- **응답 전부터 포트의 기능을 알 수 있습니다.** 선언된 포트나 `first-answer` 옆의 `capabilities`에서 가져옵니다. 첫 렌더링이 최종 형태이므로 재검증하면서 도구 모음이나 행을 다시 그리지 않습니다.
- **재검증에는 페이지가 출력한 요청을 사용합니다.** 응답에 되돌아온 요청 사본을 사용하지 않습니다.
- **응답이 같으면 아무것도 바뀌지 않습니다.** 버전이 같거나, 버전이 없을 때 레코드와 개수 및 열이 같으면 DOM을 그대로 둡니다.
- **응답이 다르면 `id`로 변경된 레코드만 갱신합니다.** 한 프레임 안에서 처리하며 블록 전체를 제거하고 다시 그리거나 중간에 스켈레톤을 표시하지 않습니다.
- **검색하거나 필터링하는 동안에는 레코드 블록의 높이를 유지합니다.** 응답을 기다리면서 기존 레코드를 흐리게 표시하고 `aria-busy`을 적용합니다. 이후 한 프레임 안에 내용을 바꿉니다.

첫 응답을 HTML에 포함하면 서버의 첫 바이트 응답 시간이 늘어납니다(400ms 쿼리라면 약 0.4초). 서버에 응답이 준비되어 있지 않으면 포트를 미리 선언하는 편이 같은 행을 더 일찍 표시합니다. Larena 저장소 페이지에서는 재검증 시 다시 그리는 것 때문에 레이아웃 이동 값이 0.13에서 0.32로 올랐습니다. 백그라운드 재검증은 이 이동을 없앱니다.

**요청 없이 받는 데이터.** 포트는 점차 생성되는 응답, 새 메시지, 장기 실행 작업의 진척 등을 먼저 보낼 수 있습니다. 어댑터는 그 포트를 보유한 컴포넌트에 데이터를 전달합니다. 컴포넌트는 자신의 값을 쓰고 아래에서 설명하는 스트림 사실 이벤트로 수신을 알립니다. `change`은 사용하지 않습니다. `change`는 사용자의 행동을 알리는 이벤트입니다. 푸시를 받을 때마다 빈 원인 체인으로 새 처리를 시작합니다.

## 데이터 소스

복합 컴포넌트에서는 `source` 역할의 구성 요소가 데이터를 가져옵니다. 예제에서는 `sf-source`라 부르며 이 태그는 배포본에 없는 예시입니다. 소스는 `collection`, `query`, `filters`, `sort`, `page` 및 `page-size`을 받아 포트로 호스트에 요청합니다. 읽기에는 `concurrency: latest`를 사용해 가장 최근 응답만 적용하고 데이터 상태를 계산합니다. 요청 없이 받은 데이터 및 스트림은 사실 이벤트로 알립니다.

| 소스 값 | 복합 컴포넌트 키 | 의미 |
|:---|:---|:---|
| `items` | `items` | 레코드 |
| `total` | `total` | 레코드 수. `null`이면 아직 계산하지 않았습니다. |
| `total-exact` | `total-exact` | `total`가 근삿값이면 `false` |
| `has-more` | `has-more` | 레코드가 더 있는지 여부. 호스트가 보내지 않으며 직접 계산합니다. |
| `state` | `state` | 데이터 상태 |
| `message`, `reason` | `message`, `reason` | `applied` 이외의 응답에 포함된 호스트 메시지와 코드 |

- `page`은 1부터 시작하는 페이지 번호이고 `page-size`는 페이지당 레코드 수입니다. 둘 다 `sf-pagination`이 제공하는 숫자입니다. 이어받기 방식의 페이지 탐색은 레코드 키 `cursor`를 읽습니다.
- `sort`은 `[{key, direction}]` 목록이며 데이터 뷰 포트가 반환한 대로 기본 열이 첫 번째입니다.
- 새 요청 자체는 페이지를 이동시키지 않습니다. 첫 페이지로 돌아가도록 하는 것은 규칙입니다.

`network` 부수 효과가 없는 컴포넌트는 네트워크 요청을 하지 않습니다. 데이터는 소스나 호스트 포트로만 들어옵니다.

## 페이지 데이터: `data-sf-source`

목록과 검색은 페이지 코드 없이 직접 데이터를 가져올 수 있습니다. `data-sf-source` 속성이 서버의 소스를 지정하면 컴포넌트가 SIMAI Framework 데이터 형식(`sf.data` 1.0)으로 소스를 읽습니다. [`sf-list`](/ko/smart/content/list/), [`sf-list-feed`](/ko/smart/content/list-feed/), [`sf-pagination`](/ko/smart/navigation/pagination/), [`sf-tree`](/ko/smart/navigation/tree/), [`sf-menu`](/ko/smart/navigation/menu/), [`sf-gallery`](/ko/smart/content/gallery/), [`sf-search`](/ko/smart/composite/search/)가 이 방식을 지원합니다.

```html
<meta name="sf-data-endpoint" content="/data">

<sf-list id="orders" label="주문" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

- **서버 주소**는 요소의 `data-sf-endpoint` 속성이며, 없으면 페이지의 `<meta name="sf-data-endpoint">`입니다. 요청은 이 주소로 `POST` 방식으로 보냅니다.
- **데이터 코드는 속성이 있을 때만 불러옵니다.** `data-sf-source`가 없는 페이지는 이 코드를 내려받지 않고 이전과 같이 그려집니다. 프로퍼티와 메서드로 전달한 데이터도 그대로 동작합니다.

### 페이지에 포함된 첫 데이터

서버는 첫 응답을 요소 안에 `<script type="application/json" data-sf-data>` 아일랜드로 직접 출력할 수 있습니다. 아일랜드에는 요청, 요청 키 `request_key`, 응답, 소스 설명이 들어 있습니다. 컴포넌트는 같은 키의 첫 요청 대신 아일랜드를 한 번 사용하고 아무것도 보내지 않습니다. 아일랜드는 JSON으로 읽기만 하며 실행하지 않습니다. 컴포넌트는 자신의 아일랜드만 읽습니다. 요소 안에 있는 아일랜드나 `data-sf-data`에 id를 지정한 아일랜드입니다.

```html
<sf-list label="메일" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "12월 청구서", "from": "회계팀"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

`request_key`는 서버가 형식 규칙에 따라 계산합니다. 첫 읽기 키가 다른 목록은 아일랜드를 사용하지 않고 서버에 요청합니다.

### 어떤 필드가 무엇을 표시하는가

소스의 레코드는 역할에 따라 행, 메뉴 항목, 트리 노드 또는 타일이 됩니다. `title`은 이름, `link`는 주소, `image`는 이미지이며 그 밖에 `caption`, `icon`, `badge`, `description`이 있습니다.

- 역할은 소스가 자신의 뷰(`view.title_field`, `view.columns[].role`)에서 지정합니다.
- 뷰가 없으면 첫 번째 `url` 유형 필드가 주소, 첫 번째 `file` 유형 필드가 이미지, 첫 번째 `string` 유형 필드가 이름이 됩니다.
- 페이지는 `data-sf-fields="title:name link:url image:photo"` 속성으로 어떤 역할이든 재정의할 수 있습니다. 스키마에 없는 필드를 지정한 역할은 건너뜁니다.

### 목록 옆의 페이지네이션

`data-sf-for="<id>"`가 있는 `sf-pagination`은 해당 id 요소의 소스를 따릅니다. 그 소스의 페이지를 표시하고, 페이지 이동, ‘더 보기’, 페이지 크기 변경도 같은 소스를 읽습니다. 이런 목록의 첫 읽기는 페이지네이션의 페이지, 즉 페이지네이션의 `page-size`와 현재 페이지를 사용합니다. 새 요청이 오면 페이지네이션은 첫 페이지로 돌아갑니다. 자체 `data-sf-source`가 있는 요소는 `data-sf-for` 속성을 읽지 않습니다.

### 첫 읽기의 상태

| 소스 상황 | 표시되는 내용 |
|:---|:---|
| 첫 페이지를 불러오는 중 | 빈 상태 자리에 로딩 표시: `sf-list`는 스켈레톤 행, 피드·메뉴·트리·갤러리는 스피너가 있는 행. 컴포넌트에 `aria-busy` |
| 레코드 없는 응답 | 오류가 아닌 일반 [빈 상태](#빈-상태) |
| 소스를 사용할 수 없음(`unavailable`, 네트워크 오류) | ‘다시 시도’ 버튼이 있는 ‘…을(를) 불러오지 못했습니다’ 오류 |
| 접근 권한 없음(`forbidden`) | 다시 시도 없이 ‘접근 권한이 없습니다’ |
| 그 밖의 거부 | 다시 시도 없이 서버의 문구 |
| 레코드를 이미 표시한 뒤의 오류 | 레코드는 그대로 두고 새 데이터는 표시하지 않음 |

‘다시 시도’를 누르면 다시 로딩을 표시하고 같은 요청을 읽습니다. 컴포넌트는 누른 사실을 `<tag>-retry` 이벤트로 알립니다. `data-sf-source` 소스는 직접 다시 읽고, 소스가 없으면 호스트가 요청을 다시 보냅니다. 이벤트를 취소하면 오류가 그대로 남습니다.

소스가 없어도 같은 상태를 사용할 수 있습니다. 호스트는 `loading` 설정으로 로딩을 켜고, `loadFailed({kind, text})` 메서드로 오류를 표시합니다. `kind`는 `error`(‘다시 시도’ 포함), `no-access` 또는 `refused`(문구 `text`)입니다. 다음 데이터(`setItems`, `items`)가 오면 오류가 사라집니다.

`sf-pagination`은 페이지 데이터가 없으면 페이지를 그리지 않습니다. 페이지 수를 모르는 상태에서 추측하면 존재하지 않는 페이지를 보여 줄 수 있기 때문입니다. 다른 요소를 따르는 경우 오류와 ‘다시 시도’는 그 요소가 표시합니다.

### 소스 기반 검색

`data-sf-source`가 있는 `sf-search`는 페이지가 자체 포트를 연결하지 않았다면 소스에서 직접 결과를 가져옵니다.

- 입력한 단어는 `query.search`로 보내고, 늦게 도착한 응답은 버립니다.
- 레코드는 같은 역할에 따라 결과가 됩니다. `title`, `link`, `image`, `caption`은 경로, `description`은 텍스트 일부, 그리고 `icon`, `badge`입니다.
- 결과 유형은 `kind` 역할의 필드(`data-sf-fields="kind:type"` 또는 소스 뷰의 역할)이며, 없으면 `string` 또는 `enum` 유형의 `kind` 필드입니다.
- 소스가 레코드가 더 있다고 알리면 ‘모든 결과’ 행이 `q=` 쿼리와 함께 `data-sf-more` 주소로 이동합니다.
- 필터 그룹은 소스가 `aggregate`를 지원하고 페이지가 `data-sf-scope-field` 속성으로 그룹 필드를 지정한 경우에만 나타납니다.
- 최근 검색어는 소스가 `settings`를 지원하면 소스의 개인 설정(`search_recent`)에 저장하고, 그렇지 않으면 내장 검색 소스와 같은 곳에 저장합니다.

소스 기반 검색에는 인기 검색어, 오타 교정, 미리 보기, 명령이 없습니다. 이런 기능에는 자체 검색 포트가 필요합니다([자체 결과 소스](/ko/smart/composite/search/#사용자-정의-검색-결과-소스)).

## 호스트 응답

호스트는 모든 요청에 다음 네 가지 중 하나로 응답합니다.

| 응답 | 의미 | Larena의 HTTP 응답 |
|:---|:---|:---|
| `applied` | 완료 | 200 |
| `conflict` | 레코드가 이미 변경되었습니다. 현재 버전을 반환합니다. | 409 |
| `refused` | 권한이 없거나 데이터가 잘못되어 거부했습니다. 사유를 포함합니다. | 422 |
| `unavailable` | 호스트가 응답하지 않았거나 기능을 제공하지 않습니다. | 그 밖의 상태(예: 503) |

호스트는 상태를 직접 보내지 않습니다. 호스트가 응답하면 소스가 이를 상태로 바꿉니다. 사유를 비교할 때 `-`과 `_`를 구분하지 않습니다. 참조 호스트와 Larena가 다르게 표기하므로 `access-denied`과 `access_denied`는 같은 사유입니다.

다섯 번째 결과는 대기하는 쪽에서 직접 기록합니다. 호스트가 보내는 결과가 아닙니다.

- **`cancelled`** — 사용자가 대기를 중지했거나, 더 최근 실행으로 대체했거나, 인스턴스를 페이지에서 제거했습니다. 의도적인 동작이므로 실패로 처리하지 않습니다. ‘그렇지 않으면’ 분기를 실행하지 않으며 목록의 상태도 바뀌지 않습니다.
- 대기하는 쪽은 두 가지 사유도 기록합니다. 이전 실행 중 `drop` 규칙이 요청을 버렸을 때 `refused`에 대해 `busy`을, 대기 시간이 `timeout`을 초과했을 때 `unavailable`에 대해 `timeout`를 기록합니다.

## 일곱 가지 데이터 상태

데이터는 항상 `idle`, `loading`, `ready`, `empty`, `error`, `refused`, `unavailable` 중 하나의 상태이며 각 컴포넌트가 모든 상태를 직접 표시합니다.

| 호스트 응답 | 상태 |
|:---|:---|
| 레코드가 있는 `applied` | `ready` |
| 레코드가 없는 `applied` | `empty` |
| 접근 관련 사유의 `refused`(사유 없음, `forbidden`, `access_denied`, `scope_denied`, `*_access_denied`, `*_scope_denied`) | `refused` |
| 그 밖의 사유로 반환한 `refused`(`query_invalid`, `sort_invalid`, `settings_invalid`, `view_unknown` 등) | 호스트의 `message`를 포함한 `error`. 도구 모음과 쿼리를 유지합니다. |
| `unavailable` (`collection_unavailable`, `capability-not-provided`) | `unavailable` |
| 네트워크 오류, HTTP 5xx | `error` |

:::diagram {engine=mermaid title="일곱 가지 데이터 상태: 호스트 응답에 따라 loading에서 다섯 상태 중 하나로 전환하고 새 요청이나 재시도 시 loading으로 돌아갑니다"}
flowchart LR
    idle(["idle"]) -- "요청" --> loading(["loading"])
    loading --> ready(["ready — 레코드 있음"])
    loading --> empty(["empty — 레코드 없음"])
    loading --> refused(["refused — 접근 권한 없음"])
    loading --> error(["error — 오류 또는 장애"])
    loading --> unavailable(["unavailable — 호스트 응답 없음"])
:::

- `idle`은 아직 요청하지 않은 상태이고 `loading`는 응답을 기다리는 상태입니다.
- ‘더 불러오는 중’은 별도 상태가 아닙니다. `has-more`인 상태에서 `load-more`가 진행되는 경우입니다.
- 열린 대화에서 접근 권한이 회수되어 `refused`이 되면 피드와 메시지 입력란의 초안 및 아직 보내지 않은 항목도 지웁니다.

### 빈 상태

응답은 왔지만 표시할 내용이 없으면 데이터 컴포넌트는 [빈 상태](/ko/smart/feedback/empty-state/)를 표시합니다. 모든 컴포넌트에서 같은 `<sf-empty-state>` 블록을 사용합니다. 요청 중에는 스켈레톤을, 응답 후에는 데이터 또는 빈 상태를 표시합니다. 빈 응답 자리에 스켈레톤을 남겨 두지 않습니다. 컴포넌트는 호스트 응답 및 검색·필터 사용 여부를 바탕으로 원인을 선택하므로 애플리케이션에서 별도로 설정할 필요가 없습니다.

| 데이터 상태 | 사유(`kind`) | 액션 |
|:---|:---|:---|
| `refused` | `no-access` | — |
| `error`, `unavailable` | `error` | ‘다시 시도’ — 같은 요청을 다시 보냅니다. |
| `empty`, 검색 또는 필터 사용 중 | `nothing-found` | 사용 중인 기능에 따라 ‘검색 지우기’, ‘필터 초기화’ 또는 ‘검색 및 필터 초기화’ |
| `empty`, 검색과 필터 없음 | `no-data` | 애플리케이션이 생성을 허용하면 ‘만들기’ |

- **전체 형식**은 아이콘, 제목, 설명 및 액션으로 구성되며 표, 패널, 페이지 전체에 사용합니다. 크기는 상위 요소를 따릅니다. 제목은 실제 3단계 제목이며 다른 수준은 `heading-level`로 지정합니다.
- **간결한 형식**(`layout="inline"` 또는 `size="1/3"`)은 메뉴, 드롭다운 및 검색에 사용합니다. 1/2 크기 컨트롤과 같은 높이의 한 줄로 표시하며 제목 없이 링크 액션을 최대 하나 둡니다. 목록(`listbox`, `menu`)에서는 방향키 탐색이 이 항목을 건너뛰도록 목록 요소 밖에 배치합니다.
- 기본 문구는 페이지 언어로 표시합니다. 예를 들어 ‘아직 항목이 없습니다’, ‘검색 결과가 없습니다’, ‘접근 권한이 없습니다’, ‘불러오지 못했습니다’입니다.
- ‘검색 결과가 없습니다’와 오류는 스크린 리더에 현재 발화를 방해하지 않고 알립니다. 사용자가 동작한 뒤 발생한 오류는 즉시 알립니다(`role="alert"`). 컴포넌트가 직접 안내할 때는 빈 상태에 `live="off"`를 지정합니다.

## 변경과 충돌

변경 작업도 상태 대신 `applied`, `conflict`, `refused` 또는 `unavailable` 중 하나의 응답을 받습니다.

**변경**은 호스트 데이터를 바꾸는 동사입니다. 여기에는 `save`, `delete`, `create`, `rename`, `archive`, `restore`, `move`, `apply`, `submit`, `retry`, `attach`, `detach`, `answer`, `rate`, `read`가 있습니다. 나머지 동사는 읽기 또는 로컬 동작을 수행합니다. 중단 시점에 이미 호스트에서 변경이 적용되었을 수 있으므로 `concurrency: latest`으로 변경을 시작하지 않습니다.

- 모든 변경은 비교 후 교체에 사용할 레코드 버전 `revision`을 전달합니다. 재시도할 때도 **원래** 버전을 유지하며 일괄 변경은 코드별 `revisions`를 전달합니다.
- `client-key`은 변경의 고정 키입니다. 같은 키로 재시도하면 같은 변경입니다. 이 키를 생성하는 주체는 규칙이 아니라 소스입니다.
- **레코드당 버전 하나.** 레코드의 섹션은 버전을 공유합니다. `group.load`은 전체 레코드의 버전을 반환하고 `group.save`는 그 버전과 비교합니다. 섹션 자체의 버전은 없습니다. 이전 버전으로 저장하면 현재 버전과 함께 `conflict`을 반환합니다. `simai.property-view-port` 포트와 이를 사용하는 `view` 세트의 `sf-view-properties`가 이 방식으로 작동합니다. `group-load` 기능이 없는 호스트에서는 버전당 한 번 `record.load`을 사용합니다. [레코드의 한 섹션](/ko/guide/smart-components/first-paint/#레코드의-한-섹션-불러오기)을 참조하세요.
- `conflict`은 현재 버전과 함께 반환됩니다. 현재 버전이 없으면(데이터 뷰 포트 1.12의 동작) 소스가 목록을 다시 읽습니다.
- 일괄 충돌은 `conflicts [{id, current-revision}]`을, 변경된 개수는 `current-total`를 포함합니다. Larena는 `conflicts`을 `{id: revision}` 객체로 보냅니다. 소스는 두 형식을 모두 읽습니다.
- `confirm_required`가 있는 `refused`은 `confirm {summary, digest}`을 포함합니다. `confirm` 역할의 응답을 받은 뒤 `confirm: <digest>`로 변경을 재시도합니다. 일괄 변경 `apply`에도 적용됩니다.

## 두 가지 응답 형식

소스는 포트에서 사용하는 두 응답 형식을 모두 읽습니다.

```json
{"answer": "applied", "reason": null, "message": null,
 "data": {"records": [], "total": 1240, "total_exact": false, "has_next": true, "next_cursor": null}}
```

```json
{"answer": "conflict", "record": {"id": "42"}, "revision": "7", "errors": [], "reason": "stale", "message": "레코드가 변경되었습니다"}
```

첫 번째는 데이터 뷰 포트의 형식이고, 두 번째는 속성 뷰 포트의 평면 형식입니다. 데이터 뷰 포트의 요청은 `sequence`과 `query` 객체를 포함하며 컴포넌트 대신 어댑터가 작성합니다.

## 스트림

점차 생성되는 AI 답변, 파일 업로드 및 장기 실행 작업은 같은 패턴을 따릅니다. 포트를 보유한 컴포넌트는 사실 이벤트로 스트림을 알리며 각 이벤트는 레코드의 `id`를 포함합니다.

| 사실 이벤트 | 표현 | 의미 |
|:---|:---|:---|
| `begun {id}` | 시작됨 | 스트림이 시작되었습니다. 레코드의 `growing` 값은 참입니다. |
| `chunk {id, …}` | 조각 | 텍스트 조각 또는 업로드나 작업의 `done` 및 `total`가 도착했습니다. |
| `completed {id}` | 완료됨 | 스트림이 정상적으로 끝났습니다. |
| `failed {id, reason, message}` | 실패함 | 스트림이 오류로 끝났습니다. |
| `cancelled {id}` | 취소됨 | 사용자가 스트림을 중단했거나 인스턴스 범위가 끝났습니다. |

:::diagram {engine=mermaid title="스트림 수명 주기: 시작, 조각 수신, 그리고 완료·실패·취소 중 하나로 종료"}
flowchart LR
    start(["begun"]) --> growing["작성 중 — chunk 조각 수신, growing은 참"]
    growing -- "completed" --> done["완료"]
    growing -- "failed" --> failed["실패"]
    growing -- "cancelled" --> cancelled["취소"]
:::

- 스트림을 시작했다는 이벤트는 `begun`입니다. `started`는 이미 ‘복합 컴포넌트가 이 요소를 시작했다’는 뜻의 기본값 이름입니다.
- 스트림은 `completed`, `failed` 또는 `cancelled` 중 정확히 하나의 이벤트로 끝나며 `growing`는 거짓이 됩니다. 목록은 계속 `ready` 상태이고, 생성 중인 레코드는 `aria-busy`으로 표시합니다.
- 스트림을 시작하는 액션(`submit`, `attach`)은 스트림이 시작되면 즉시 응답합니다. 끝날 때까지 기다려야 하는 규칙은 `completed`, `failed` 또는 `cancelled`를 수신합니다.
- `cancel {id}`은 호스트에 쓰기 중단을 요청합니다. 호스트가 지원하지 않으면 컴포넌트는 대기만 중지하고 이후의 추가 데이터를 적용하지 않으며 `cancelled`로 스트림을 마칩니다.
- 조각이 들어올 때마다 레코드 코드를 기준으로 패치를 적용합니다. 조각마다 레코드 버전이 증가하거나 목록이 `changes: content`을 선언합니다. [레코드: 행과 노드](/ko/guide/smart-components/entries/#레코드가-많은-경우)를 참조하세요.
- 수신한 각 조각은 독립된 처리 단위입니다.

**채팅.** 채팅에는 어시스턴트의 응답을 기다릴 때 쓰는 자체 어휘가 있습니다. `stop {conversation, id?}`은 ‘대기 중지’를 뜻합니다. `applied` 이후에는 소스가 추가 응답을 표시하지 않고, 레코드에는 `wait: stopped`이 적용되며 스트림은 `cancelled`로 끝납니다. 서버는 계속 답변을 작성할 수 있습니다. 작성 자체의 중단은 포트 기능 `reply-cancel`이며 `cancel {id}`으로 요청합니다. `wait` 필드는 `delayed`, `stopped`, `network` 또는 `none`을 허용합니다. `null`는 `none`으로 읽습니다.

## 근사 개수 ‘~N’

호스트가 레코드 수를 근사치로 계산했다면(`total-exact: false`) ‘레코드 ~1,240개’처럼 ‘~N’으로 표시합니다. 개수가 근사치인 동안에는 필터 결과 전체에 대한 액션을 적용하지 않습니다. 이 작업에는 확정된 개수, 적용된 필터 및 `bulk-under-filter` 기능이 필요합니다.

## 함께 보기

- [복합 컴포넌트](/ko/guide/smart-components/assemblies/) — 소스와 목록을 키로 연결하는 방법
- [규칙](/ko/guide/smart-components/rules/) — 호스트 응답 대기, ‘그렇지 않으면’ 분기 및 동시 실행
- [이름과 공통 용어](/ko/guide/smart-components/names/) — 동사와 각 동사에 대응하는 포트 의도
