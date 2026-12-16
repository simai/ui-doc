---
title: "복합 컴포넌트"
description: "다른 컴포넌트를 조립해 구성하는 화면, 카드, 패널을 설명합니다. 데이터 소유자, 파생 키, 역할과 바인딩, 고정 목록, 구성 요소의 표시와 숨김, 레코드별 역할과 컨테이너 패널, 레이아웃, 인터페이스와 경계, 인스턴스 코드와 범위, 이력 및 기본 바인딩을 다룹니다."
---

# 복합 컴포넌트

복합 컴포넌트는 다른 컴포넌트를 조립해 만든 화면, 카드 또는 패널입니다. 내부에는 **구성 요소**, **데이터**, **규칙**이 있습니다. 외부에 제공하는 인터페이스는 각 구성 요소와 마찬가지로 네 부분으로 이루어집니다. 이 페이지에서는 데이터, 역할, 바인딩, 레이아웃, 경계 및 인스턴스 범위를 다룹니다. 규칙은 별도 페이지에서 설명합니다.

프로젝트는 매니페스트로 복합 컴포넌트를 기술하고 `SF.Assembly.define(manifest, {layouts, lang})`을 호출해 등록합니다. 이후 페이지에서 다른 컴포넌트와 같은 방식으로 태그를 사용할 수 있습니다. 현재 배포본에는 이러한 조립 방식으로 만든 컴포넌트가 없습니다. 이 페이지의 예제는 사용법을 보여 주기 위한 것이며 `sf-record-list`, `sf-source`, `sf-search-field`, `sf-field-group` 및 `sf-contact-row` 태그는 배포본에 포함되지 않습니다.

## 예제: 검색 가능한 레코드 목록

```json
{
  "id": "smart.record-list",
  "tag": "sf-record-list",
  "version": "1.0.0",
  "kind": "assembly",
  "family": "list",
  "settings": {"collection": {"type": "string"}},
  "values": {
    "selected": {"type": "string", "value": "chosen"},
    "total": {"type": "number", "value": "total"}
  },
  "events": {"open": {"carries": {"id": "string"}}},
  "actions": {"refresh": {}},
  "keys": {
    "collection": {"type": "string", "writer": "parent"},
    "query": {"type": "string", "writer": "search"},
    "items": {"type": "list", "writer": "source"},
    "total": {"type": "number", "writer": "source", "nullable": true},
    "state": {"type": "state", "writer": "source"},
    "chosen": {"type": "string", "writer": "logic", "initial": ""}
  },
  "roles": {
    "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
    "source": {"part": "sf-source", "bind": {"settings.collection": "collection", "settings.query": "query",
                                             "values.items": "items", "values.total": "total", "values.state": "state"}},
    "list": {"part": "sf-view-table", "bind": {"settings.items": "items", "settings.state": "state"}}
  },
  "layouts": {"default": {"file": "layout.default.html"}},
  "rules": [
    {"id": "r-open", "on": "list.open",
     "steps": [{"set": "chosen", "to": {"from": "id"}}, {"emit": "open", "with": {"id": {"from": "id"}}}]},
    {"id": "r-refresh", "on": "outside.refresh", "steps": [{"do": "source.refresh"}]}
  ]
}
```

:::diagram {engine=mermaid title="레코드 목록: 구성 요소는 키를 읽고 쓰며 규칙은 이벤트에 반응합니다"}
flowchart TB
    subgraph links["바인딩: 한 구성 요소가 키를 쓰고 다른 구성 요소가 읽습니다"]
        direction LR
        search["검색"] --> query(["query"]) --> source["데이터 소스"] --> items(["items"]) --> list["목록"]
    end
    subgraph moment["r-open 규칙: 레코드를 열 때"]
        direction LR
        rule{{"set chosen — emit open"}} --> chosen(["chosen"])
        rule --> out["외부로 open 이벤트 전달"]
    end
    list -- "open 이벤트" --> rule
:::

사용자가 검색어를 입력하면 검색 요소가 `query`에 씁니다. 데이터 소스가 바뀐 질의를 받아 `items`를 쓰면 목록이 다시 렌더링됩니다. 이 흐름은 바인딩만으로 동작합니다. 규칙은 **특정 시점에 실행할 작업**에만 필요합니다. 예를 들어 레코드를 열면 해당 레코드를 기억하고 외부에 알리거나, 외부에서 새로 고침을 요청하면 데이터 소스에 전달합니다.

ui-admin 테스트 환경에서는 이 방식으로 화면 전체를 구성했습니다. 메뉴와 페이지 제목, 검색·필터·정렬·페이지 이동·저장된 뷰가 있는 레코드 목록, 지연 로드하는 섹션을 가진 레코드 패널이 있습니다. 세 복합 컴포넌트 모두 검사를 통과했으며 이 화면 전용 JavaScript 없이 브라우저에서 35개 시나리오가 모두 통과했습니다.

## 데이터: 키마다 하나의 소유자

복합 컴포넌트는 키를 선언합니다. 각 키에는 타입과 해당 키에 쓸 수 있는 **단 하나의 소유자**가 있습니다.

| 소유자 | 키를 쓰는 주체 |
|:---|:---|
| 역할 이름 | 자신의 값을 바인딩한 해당 구성 요소 |
| `parent` | 부모. 이 키는 복합 컴포넌트 자체의 설정입니다. |
| `logic` | 복합 컴포넌트의 규칙. Studio에서는 ‘변수’로 표시합니다. |
| `derived` | 직접 쓰는 주체가 없으며 다른 키에서 값을 계산합니다. |

- `logic` 소유자의 키에는 해당 타입의 `initial`이 있어야 합니다. 레이블은 매니페스트 대신 어휘 파일(`keys.<키>`)에서 가져옵니다.
- `state` 타입은 일곱 가지 데이터 상태 중 하나를 저장합니다. 가능한 값은 `idle`, `loading`, `ready`, `empty`, `error`, `refused`, `unavailable`입니다.
- 선언되지 않은 키에 쓰거나 소유자가 아닌 주체가 쓰거나 값 타입이 다르면 거부하고 로그에 기록합니다.
- 인스턴스마다 자체 키를 가지므로 두 복합 컴포넌트에 이름이 같은 키가 있어도 충돌하지 않습니다.

## 파생 키

다른 키에서 값을 계산할 수 있습니다.

```json
"keys": {
  "kind":       {"type": "enum", "values": ["person", "company"], "writer": "choice"},
  "is-company": {"type": "boolean", "writer": "derived",
                 "from": {"left": {"key": "kind"}, "op": "eq", "right": {"value": "company"}}},
  "total":      {"type": "number", "writer": "derived",
                 "from": {"sum": [{"key": "subtotal"}, {"value": 300}]}},
  "request":    {"type": "object", "writer": "derived",
                 "from": {"object": {"query": {"key": "query"}, "page": {"key": "page"}}}}
}
```

- `from`에는 정해진 규칙 목록에 있는 `sum`, `object`, `choose`, `eq`, `all` 등으로 구성한 읽기 또는 조건을 사용합니다([규칙](/ko/guide/smart-components/rules/#값-읽기-값을-가져오는-곳) 참조). 임의의 표현식, 함수, 반복문은 지원하지 않습니다. 이 방식으로 표현할 수 없는 계산은 구성 요소의 `behaviour.js`에서 계산된 값으로 제공하거나 호스트에 맡깁니다.
- 구성 요소, 규칙 및 부모 모두 파생 키에 직접 쓰지 않습니다.
- 한 번의 처리에서 쓰기 작업을 적용한 뒤 바인딩으로 전달하기 전에 계산합니다. 따라서 모든 구성 요소가 일관된 상태를 보며, 결과가 같으면 다시 전달하지 않습니다.
- 파생 키에는 부수 효과가 없습니다. 파생 키 사이에 순환이 있으면 검사를 통과하지 못합니다.
- 같은 이벤트에서 플래그 하나를 각각 `true`와 `false`로 설정할 규칙 두 개는 파생 키 하나로 표현합니다.

:::diagram {engine=mermaid title="조건부 폼: 선택 항목이 kind를 쓰면 파생 키 is-company가 납세자 번호 필드를 켭니다"}
flowchart LR
    choice["선택: 개인 또는 회사"] --> kind(["kind"])
    kind --> derived{{"is-company: kind가 company와 같은가?"}}
    derived --> flag(["is-company"])
    flag -- "if" --> inn["납세자 번호 필드"]
:::

## 역할과 바인딩

**바인딩**은 상태를 연결합니다. 구성 요소의 설정을 키와 연결하면 값을 읽고, 구성 요소의 값을 키와 연결하면 값을 씁니다. 나중에 추가한 구성 요소도 현재 값을 바로 받습니다. 같은 값은 다시 전달하지 않습니다.

| `bind`에 쓰는 항목 | 방향 |
|:---|:---|
| `"settings.<설정>": "<키>"` | 키 → 구성 요소의 설정 |
| `"values.<값>": "<키>"` | 구성 요소의 값 → 키. 해당 구성 요소가 키의 소유자가 됩니다. |

- 모든 바인딩을 구성 요소의 인터페이스와 대조합니다.
- 역할의 바인딩을 수행할 수 없는 구성 요소는 해당 역할에 배치하지 않습니다.
- 각 구성 요소는 키를 읽고 쓰며 규칙의 요청을 수행합니다. 서로 직접 호출하거나 다른 구성 요소의 이벤트를 수신하지 않습니다.

역할에는 다음 필드가 있습니다.

| 필드 | 지정하는 내용 |
|:---|:---|
| `part` | 구성 요소 태그. 주 버전을 함께 지정할 수 있습니다(`"sf-view-table@2"`). |
| `accepts` | 구성 요소가 구현할 인터페이스(`"map-view@1"`) |
| `bind` | 키 바인딩 |
| `settings` | 구성 요소의 고정 설정 |
| `start` | 구성 요소를 시작하는 시점. [첫 프레임과 지연 로딩](/ko/guide/smart-components/first-paint/) 참조 |
| `if`, `hidden` | 구성 요소를 제거하거나 숨기는 조건. 아래 참조 |
| `each` | 목록의 레코드마다 역할을 반복합니다. 아래 참조 |

```json
"roles": {
  "inn":    {"part": "sf-input", "settings": {"name": "inn", "required": true}},
  "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
  "source": {"part": "sf-source", "bind": {"settings.query": {"key": "query", "debounce": 250}}},
  "map":    {"accepts": "acme-map-view@1", "part": "acme-map@1", "bind": {"settings.points": "points"}}
}
```

- **고정 설정.** 역할은 구성 요소에 고정값(`"settings": {"name": "inn", "required": true}`)을 줄 수 있습니다. 각 값은 바인딩처럼 구성 요소의 인터페이스와 대조합니다. 사용자에게 보이는 문구는 매니페스트의 고정 설정에 넣지 않습니다. 복합 컴포넌트의 어휘 파일에서 `roles.<역할>.settings.<설정>` 아래에 두면 구성 요소가 자신의 언어로 받습니다. 레코드 이름이나 호스트에서 받은 문구 같은 데이터라면 다른 설정처럼 데이터를 담은 키에 바인딩합니다.
- **고정 목록.** 선택지, 고정 탭 및 표 열은 역할이 값과 키로만 제공합니다(`"options": [{"value": "open"}, {"value": "won"}]`, `"columns": [{"key": "title"}]`). 문구는 어휘 파일에 둡니다. [고정 목록의 문구](/ko/guide/smart-components/language/#고정-목록의-레이블)를 참조하세요.
- **바인딩 지연.** `{"key": "query", "debounce": 250}`과 같이 대기를 설정할 수 있습니다. 키는 즉시 바뀌지만 새 변경 없이 250ms가 지나야 구성 요소가 값을 받습니다. 바인딩에서 허용하는 연산자는 `debounce`뿐입니다.
- **구성 요소의 주 버전.** `"part": "sf-view-table@2"`은 주 버전을 고정합니다. 다른 주 버전의 구성 요소는 로드 시 거부하며 `major-mismatch` 사유와 두 버전을 알려 줍니다. [계약 지문](/ko/guide/smart-components/folder/#계약-지문)을 참조하세요.
- **여러 값을 함께 사용하기.** 여러 값이 동시에 필요할 때는 서로 다른 소유자의 키 여러 개보다 하나의 소유자가 관리하는 객체 키 하나를 읽는 편이 편리합니다.
- **인터페이스에 따른 역할.** `"accepts": "<인터페이스>@<주 버전>"`은 슬롯 콘텐츠와 같은 방식으로 구성 요소의 `implements`를 검사합니다. 파트너 패키지의 구성 요소는 이 방식이나 슬롯을 통해서만 복합 컴포넌트에 들어갈 수 있습니다. [파트너 및 프로젝트 패키지](/ko/guide/smart-components/packages/)를 참조하세요.

## 구성 요소 표시와 숨기기

```json
"roles": {
  "inn":  {"part": "sf-input", "if": "is-company", "settings": {"name": "inn", "required": true}},
  "note": {"part": "sf-input-textarea", "hidden": "!has-note"}
}
```

| 필드 | 조건이 유지되는 동안의 동작 | 사용 시점 |
|:---|:---|:---|
| `if` | `false`이면 DOM, 폼 값 및 폼 검증에서 제외합니다. 인스턴스와 상태는 보존되어 다시 표시할 때 복원되며 그동안 해당 역할의 규칙은 실행되지 않습니다. | 개인에게 회사 납세자 번호를 묻는 경우처럼 현재 상황에 해당하지 않을 때 |
| `hidden` | `true`이면 `hidden` 속성을 추가하고 DOM에 남겨 둡니다. 내부 폼 필드는 모두 비활성화되어 값을 보내지도, 제출을 막지도 않습니다. | 사용자가 즉시 다시 표시할 수 있는 구성 요소 |

- `if`와 `hidden`에는 불리언 키 또는 그 부정형 `!<키>`을 지정합니다.
- 레이아웃 요소의 `if="<키>"`은 내부의 모든 역할에 `if`를 지정한 것과 같습니다.
- 스타일만으로 숨긴 필드는 사용자가 볼 수 없는 상태에서 제출을 막거나 빈 값을 보낼 수 있습니다. 따라서 클래스 대신 `if` 또는 `hidden`로 숨깁니다.

## 레코드별 역할

```json
"roles": {
  "contact": {"part": "sf-contact-row", "each": "contacts",
              "bind": {"settings.name": "entry.name", "settings.phone": "entry.phone"}}
}
```

- `each`은 각 레코드에 `id`가 있는 목록 키를 가리킵니다. 레이아웃에는 `<x-role name="contact">`을 한 번만 작성합니다. 역할이 목록 순서대로 레코드마다 반복됩니다.
- 각 구성 요소는 `contact[<레코드 코드>]` 역할에 배치되며 해당 `bind`는 `entry.<필드>`를 읽을 수 있습니다.
- 목록을 교체할 때 레코드 코드가 같으면 구성 요소를 유지합니다. 남아 있는 레코드는 요소, 입력값 및 식별자를 유지합니다. 빠진 레코드의 구성 요소는 제거하며 그 범위도 종료합니다.
- 규칙은 각 레코드에서 `contact.<이벤트>` 이벤트를 수신합니다. `{"entry": "<필드>"}`로 읽으면 이벤트를 보낸 구성 요소의 레코드에서 가져옵니다.
- 목록은 `append` 및 `remove` 단계 또는 목록의 쓰기 권한이 있는 구성 요소가 변경합니다.
- 레코드별 슬롯은 페이지가 제공하는 콘텐츠를 반복하고, 레코드별 역할은 복합 컴포넌트가 소유한 구성 요소를 반복합니다.

### 컨테이너 패널 내부

`each`가 있는 역할의 `<x-role>`이 컨테이너 구성 요소의 패널(`role="tabpanel"` 요소, `<details>` 또는 `sf-accordion` 섹션) 안에 있으면 레코드와 함께 패널 전체가 반복됩니다. 패널은 목록과 같은 순서이며 `data-entry="<레코드 코드>"`을 가집니다. 컨테이너는 같은 목록을 항목으로 받아 선택된 레코드의 패널을 표시합니다.

```html
<x-role name="tabs">
  <div role="tabpanel"><x-role name="section"></x-role></div>
</x-role>
```

```json
"tabs":    {"part": "sf-tabs", "bind": {"settings.items": "sections", "values.selected": "current"}},
"section": {"part": "sf-field-group", "each": "sections", "start": "opened", "bind": {"settings.group": "entry.id"}}
```

- 레이아웃에는 패널을 한 번만 작성합니다. 검사 4는 컨테이너가 해당 역할의 목록을 받는지 확인합니다(`"settings.items": "<each 키>"`).
- 컨테이너가 닫은 패널에는 `hidden`이 적용되므로 내부의 `opened` 구성 요소는 탭을 열 때 시작됩니다.
- 테스트 환경의 레코드 패널은 이 방식으로 호스트에서 섹션을 받습니다. 섹션마다 탭 하나와 구성 요소 하나가 있습니다.

## 레이아웃

레이아웃은 `<x-role>` 태그로 역할을 배치하고 키를 표시할 수 있는 복합 컴포넌트의 HTML 템플릿입니다. 레이아웃을 바꾸면 구성 요소가 상태를 유지한 채 이동합니다. `each`이 있는 역할의 `<x-role>`는 레코드마다 반복됩니다.

```html
<section class="flex flex-column gap-1">
  <header class="flex items-cross-center gap-1">
    <x-role name="search"></x-role>
    <span class="text-on-surface-variant">{{total}}</span>
  </header>
  <x-role name="list"></x-role>
  <x-role name="source"></x-role>
</section>
```

## 복합 컴포넌트의 인터페이스

인터페이스의 각 부분을 다음과 같이 구성합니다.

| 부분 | 정의 방법 | 복합 컴포넌트 내부 |
|:---|:---|:---|
| `settings` | `parent`을 소유자로 지정한 키 선언 | 해당 키. 규칙은 `outside.<설정>`에 반응할 수 있음 |
| `values` | 값에 `"value": "<키>"` 지정 | 해당 키. 소유자는 한 명으로 유지됨 |
| `events` | 규칙의 `emit` 단계 | — |
| `actions` | 액션 선언 | 규칙이 `outside.<액션>`에 반응 |

부모는 다른 구성 요소와 같은 방식으로 복합 컴포넌트를 사용합니다. 설정과 값을 바인딩하고 이벤트에 반응하며 액션을 요청합니다. 내부 구현은 보이지 않습니다.

페이지는 최상위 복합 컴포넌트에 호스트 포트를 한 번만 전달합니다. 내부 구성 요소까지는 런타임이 전달합니다. [복합 컴포넌트 내부의 포트](/ko/guide/smart-components/data/#복합-컴포넌트-내부의-포트)를 참조하세요.

## 경계: 외부로 전달되는 항목

- 구성 요소의 인터페이스 이벤트는 복합 컴포넌트에서 멈춥니다. `emit` 단계가 보낸 이벤트만 외부에 전달합니다.
- 일반 페이지 이벤트는 경계를 통과합니다. 내부 폼 필드의 `change`, `input`, `click` 등은 인터페이스 이벤트가 아닌 DOM 이벤트입니다. `"carries": "native"`로 선언한 인터페이스 이벤트도 통과합니다.
- 어떤 규칙도 처리하지 않은 액션은 상위로 전달하지 않고 로그에 기록합니다.
- 페이지에는 복합 컴포넌트 자체의 이벤트만 보입니다.

## 인스턴스 코드

인스턴스 코드는 **역할을 따라 구성한 경로**입니다.

| 배치 위치 | 코드 |
|:---|:---|
| 페이지 | `page/<호스트 id 또는 data-sf-role>` |
| 복합 컴포넌트 내부 | `<부모 코드>/<역할>` |
| 레코드별 구성 요소 | `<부모 코드>/<역할>[<레코드 코드>]` |

- 템플릿이 `for`, `aria-controls`, `aria-labelledby`용으로 작성하는 식별자는 경로에서 만듭니다. 문자가 아닌 기호의 연속을 `-`로 바꾸고 `--<로컬 이름>`을 덧붙입니다. 카운터는 식별자로 사용할 수 없습니다. 두 인스턴스의 위치를 바꾸면 번호가 바뀌고 서버 마크업에서 재현할 수 없기 때문입니다.
- 최상위 인스턴스에 `id`와 `data-sf-role`가 모두 없으면 경고를 남기고 문서 순서에 따라 `<태그>[<n>]` 코드를 부여합니다.
- 같은 경로가 두 번 나오면 로그에 오류를 기록하고 두 번째 인스턴스를 시작하지 않습니다.
- 인스턴스는 아직 정의되지 않았더라도 DOM에서 가장 가까운 복합 컴포넌트 호스트를 부모로 찾습니다. 부모가 시작될 때까지 그 인스턴스의 처리는 대기합니다.

## 스크린 리더에 전달하는 정보

다른 컴포넌트와 마찬가지로 `accessibility`에 역할과 이름을 선언합니다. 알릴 값은 `accessibility.announces`에 나열하며 제목 수준은 `heading-level` 설정에서 가져옵니다. [접근성](/ko/guide/smart-components/accessibility/)에서 자세히 설명합니다.

## 인스턴스 범위

구성 요소, 복합 컴포넌트 및 레코드별 구성 요소 등 모든 인스턴스에 **범위**가 하나 있습니다. 런타임이 해당 인스턴스의 동작 코드와 복합 컴포넌트에 제공하는 취소 신호(abort signal)입니다.

- 인스턴스가 시작하는 모든 작업을 이 범위에 연결합니다. 페이지와 다른 노드의 핸들러, 타이머, 요청, 스트림, 옵서버 및 등록한 레이어도 포함합니다.
- 인스턴스를 페이지에서 제거하고 같은 프레임에 다시 넣지 않거나, 레코드별 역할에서 레코드가 빠지거나, 복합 컴포넌트 자체가 제거되면 범위가 끝납니다. 연결된 작업은 모두 즉시 취소합니다.
- 범위 종료 시 대기 중이던 단계는 `cancelled`을 반환합니다. 이미 호스트에 보낸 변경은 되돌리지 않습니다. 늦게 도착한 응답은 로그에 기록하고 폐기합니다.
- `if` 때문에 DOM 밖에 있는 구성 요소와 레이아웃 변경으로 이동한 구성 요소는 자신의 범위를 유지합니다.
- `behaviour.js`은 범위를 받아 자신이 시작하는 모든 작업에 전달합니다.

```js
// scope는 런타임이 인스턴스의 동작 코드에 전달한 취소 신호입니다.
window.addEventListener('resize', onResize, { signal: scope });
const answer = await fetch(url, { signal: scope });
```

검사 36은 인스턴스를 100회 배치하고 제거하면서 남은 리소스를 셉니다.

## 하나의 조립 모델

런타임의 조립 모델은 복합 컴포넌트 하나입니다. Docara와 Larena의 조립 문서인 Recipe 및 Document는 역할, 표준 타입 키, 바인딩 및 규칙으로 이루어진 복합 컴포넌트로 컴파일되거나 저장·게시 형식으로만 사용됩니다. 런타임에 별도의 범위, 바인딩, 이벤트 또는 규칙을 갖지 않습니다.

## 이력과 저장

운영 모드의 버스에는 현재 상태만 남습니다. 이력은 개발용 로그입니다. 키에 다음 플래그를 지정할 수 있습니다.

| 플래그 | 기능 |
|:---|:---|
| `"undoable": true` | 실행 취소 및 다시 실행 이력 |
| `"persist": "url"` | 직접 링크와 ‘뒤로’ 버튼 |
| `"persist": "local"` | 사용자가 저장한 뷰 |
| `"persist": "host"` | 애플리케이션이 보관하는 설정 |

- **최상위 복합 컴포넌트만 저장합니다.** 중첩된 복합 컴포넌트의 키는 메모리에 유지하며 로그에 이를 표시합니다.
- **현재 런타임에서 `undoable` 지원은 보류 중입니다.** 키에 선언할 수 있지만 이 기능 없이도 키는 작동합니다. 정의 시 이 사실을 기록합니다.
- **`persist: "host"`은 아직 연결되지 않았습니다.** `url` 및 `local` 이외의 저장 위치는 메모리에 보관하고 로그에 경고를 남깁니다.

## 기본 바인딩

구성 요소는 `bind`과 같은 형식으로 어휘 키와의 기본 바인딩을 선언할 수 있습니다.

```json
"connects": {"settings.items": "items", "settings.state": "state"}
```

- 구성 요소를 복합 컴포넌트에 넣으면 자동으로 연결됩니다.
- 역할에서 기본 바인딩을 재정의할 수 있습니다.
- 기본 바인딩은 고정된 키를 지정합니다. 런타임에 선택한 키를 허용하지 않으므로 빌드 시 연결을 검사할 수 있습니다.
- Studio에서는 자동 연결을 ‘자동’이라고 표시한 회색 연결선으로 보여 줍니다. 사용자가 열어 수정할 수 있습니다.

## 함께 보기

- [규칙](/ko/guide/smart-components/rules/) — 실행 계기, 단계 및 실행 순서
- [서버 데이터](/ko/guide/smart-components/data/) — `source` 역할 및 데이터 상태
- [슬롯](/ko/guide/smart-components/slots/) — 페이지가 삽입하는 구성 요소