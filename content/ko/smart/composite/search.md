---
title: "사이트 검색"
description: "헤더 버튼이나 단축키로 여는 사이트 검색 창입니다. 큰 검색 필드, 그룹 필터, 결과, 빠른 작업을 제공합니다."
---

# 사이트 검색

:badge[sf-search]{value=1.14.0 variant=outline scheme=on-surface size=1/2}

헤더 버튼 또는 `Command/Control+K`과 `/`로 사이트 검색을 엽니다. 살짝 어두워진 배경 위에 둥근 검색 필드와 결과 카드가 보입니다. 휴대전화에서는 검색 필드와 뒤로 가기 화살표가 있는 전체 화면으로 열립니다. 결과는 사이트가 정적 JSON 색인, 함수 또는 연결한 데이터 소스로 제공합니다.

## 예제

:::example {id="smart-components/search/overview" label="버튼"}
:::

## 마크업

`<sf-search>` 태그 안에 열기 버튼을 넣고 결과 출처(`index` 또는 `provider`)를 지정합니다.

```html
<sf-search index="/search-index.json">
  <sf-button icon-start="search" text="검색" appearance="tonal" scheme="on-surface" radius="rounded"></sf-button>
</sf-search>
```

- `slot`이 없는 자식(`trigger` 슬롯)은 클릭하면 창을 엽니다. 버튼은 페이지 자체 마크업이므로 코드 로딩 전후에 헤더 모양이 유지됩니다.
- 페이지 다른 위치의 버튼은 `for`에 해당 `id`를 지정합니다. 여럿이면 공백으로 구분합니다.
- `index`은 정적 색인 URL, `provider`는 검색어에 응답하는 함수입니다. [데이터](#데이터)를 참조하세요.

페이지의 다른 위치에 있는 전화 버튼:

```html
<sf-button-icon id="search-button" icon="search" aria-label="검색"></sf-button-icon>
<sf-search for="search-button" index="/search-index.json"></sf-search>
```

## 변형

### (그것은 마치 꽃과 비슷한 버튼)

[버튼](/ko/smart/actions/buttons/)에 `on-surface-variant` 스킴을 적용하고 시작에 레이블(`text-position="start"`), 끝에 단축키(`shortcut="mod+k"`)를 두면 검색 필드처럼 보입니다.

:::example {id="smart-components/search/field" label="버튼"}
:::

### 좁은 화면에서 보이는 아이콘

휴대전화 헤더에서는 아이콘 버튼이 공간을 절약합니다. `keys="false"`은 키 안내 푸터를, `popular="false"`는 자주 찾는 검색어를 숨깁니다.

:::example {id="smart-components/search/icon" label="아이콘"}
:::

### 결과만

창의 각 블록은 기본적으로 켜져 있습니다. 작은 사이트에서는 필터(`scopes`), 최근 검색어(`recent`), 빠른 작업(`actions`), 경로(`path`) 등 불필요한 블록을 끌 수 있습니다.

:::example {id="smart-components/search/quiet" label="창"}
:::

### 연결된 소스

데이터 소스가 지원 기능을 직접 선언할 수 있습니다. 이 예제는 ‘다음 검색어를 찾으셨나요?’와 미리 보기 패널도 표시합니다. 패널은 예제 창 너비에 따라 나타나므로 ‘반응형 보기’ 버튼으로 열어 보세요. 연결 방법은 [사용자 정의 검색 결과 소스](#사용자-정의-검색-결과-소스)를 참조하세요.

:::example {id="smart-components/search/host" label="연결된"}
:::

## 동작

### 창에 무엇이 표시되어 있습니까?

창은 공통 배경 위에 둥근 모서리와 그림자가 있는 단일 표면으로 표시됩니다. 검색 필드는 아래 구분선이 있는 헤더입니다. 그 아래 필터, 결과 행, 방향키를 처음 누른 뒤의 키 안내를 배치합니다. 행에는 20px 아이콘 또는 사람을 나타내는 1/2 크기 [아바타](/ko/smart/content/avatars/), 끝에는 유형과 시간이 있습니다. 일치하는 글자는 배경 없이 굵게 표시합니다.

검색어가 비어 있으면 최근 검색어와 자주 찾는 검색어 버튼, 빠른 작업을 표시합니다. 입력하면 필터 버튼 다음에 그룹 제목과 결과가 나타납니다.

| 사용자 설정 | 블록 |
|:---|:---|
| `scopes` | 필터 버튼: ‘전체’ 다음에 그룹별 버튼과 결과 수 |
| `recent` | 최근 검색어별 삭제 버튼과 ‘모두 지우기’ |
| `popular` | 빈 공간에서 빈번하게 나타나는 요청과 빈 결과 |
| `actions` | 팀이 제공하는 기능이나 단축키를 활용하여 얻는 결과들 |
| `path` | 결과라는 경로의 한 줄 |
| `keys` | 지하실: ↑↓ — 선택, ↵ — 열기, Esc — 지우거나 닫기 |

응답을 기다리는 동안 기존 행은 조금 흐려지고 1초 뒤 ‘검색 중…’과 스피너가 나타납니다. 빠른 응답은 곧바로 기존 결과를 교체합니다. 결과가 없으면 해당 검색어로 찾을 수 없다는 안내와 자주 찾는 검색어를 표시합니다. 소스가 응답하지 않으면 ‘다시 시도’, 접근이 거부되면 ‘접근 권한 없음’을 표시합니다.

예제에서 검색을 열고 단어를 입력해 보세요. ‘медленно’는 3초 뒤에 응답하고, ‘пусто’는 아무것도 찾지 못하며, ‘ошибка’는 ‘다시 시도’가 있는 사용할 수 없는 소스를, ‘закрыто’는 접근 권한 없음 상태를 보여 줍니다. 로그에는 소스에 대한 각 요청과 응답이 표시됩니다.

:::example {id="smart-components/search/states" label="대기, 빈 응답, 오류" preview=sandbox log="sf-search-intent" log_console=true log_open=false}
:::

60rem 미만의 휴대전화나 좁은 컨테이너에서는 창이 전체 화면을 채우고 필드 시작에 ‘뒤로’가 나타납니다.

### 데이터

`index`은 JSON 파일 주소입니다. 내장 소스는 한 번 읽고 검색어의 모든 단어가 제목·경로·본문에 포함된 항목을 대소문자 구분 없이 찾습니다. 제목이 검색어로 시작하는 항목, 제목에 포함된 항목, 기타 결과 순서입니다.

```json
{
  "groups": [
    {"id": "pages", "label": "페이지"},
    {"id": "components", "label": "컴포넌트"},
    {"id": "actions", "label": "액션"}
  ],
  "popular": ["스프레드시트", "테마", "버튼"],
  "items": [
    {"group": "pages", "title": "프레임 안의 표", "path": "유틸리티 › 표", "href": "/utilities/table/", "icon": "table", "text": "스크롤 프레임"},
    {"group": "components", "title": "sf-button", "path": "스마트 컴포넌트", "href": "/smart/button/", "icon": "widgets"},
    {"group": "actions", "title": "주제를 변경", "path": "팀", "action": "theme", "icon": "contrast", "shortcut": "⇧⌘L"}
  ]
}
```

색인은 레코드 배열만으로도 구성할 수 있습니다. 레코드의 `url`은 `href`로 읽고, `path`이 배열이면 각 부분을 ›로 연결합니다.

`provider`은 검색 결과를 반환하는 함수 속성입니다. 일반적으로 비동기 함수이며 이 페이지 예제에서 사용합니다.

```js
document.querySelector('sf-search').provider = async (query, {scope, signal}) => {
  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {signal});
  return response.json(); // {groups, items, popular}
};
```

- 창을 열면 빈 검색어가 전달됩니다. `action` 지정 항목인 빠른 작업과 `popular`를 반환하세요.
- 입력을 멈추고 120ms가 지나면 함수를 호출합니다. 이전 요청은 `signal`로 취소합니다.
- `scope`은 선택한 필터를 알려 주는 힌트입니다. 필터별 수가 맞도록 모든 그룹을 반환하세요. 실제 필터링은 컴포넌트가 담당합니다.
- 레코드 필드는 `id`, `group`, `title`, `path`, `href` 또는 `action`, `icon`(Material Symbols 이름), `shortcut`(작업 안내), `text`(정적 색인에서 검색하지만 화면에는 숨김)입니다.

### 데이터 소스 기반 검색

`data-sf-source` • `data-sf-fields` • `data-sf-scope-field` • `data-sf-more`

`data-sf-source` 속성이 있으면 페이지가 자체 포트를 연결하지 않은 경우 검색이 서버의 소스에 직접 요청합니다. 입력한 단어는 검색 요청으로 보내고, 레코드는 소스의 역할에 따라 결과가 됩니다. `data-sf-scope-field`는 필터 그룹 필드를 지정하고(소스가 `aggregate`를 지원하는 경우), `data-sf-more`는 전체 결과 페이지의 주소입니다. 소스가 `settings`를 지원하면 최근 검색어를 개인 설정에 저장합니다. 이런 검색에는 인기 검색어, 오타 교정, 미리 보기, 명령이 없습니다. 자세한 내용은 [소스 기반 검색](/ko/guide/smart-components/data/#소스-기반-검색)을 참고하세요.

```html
<sf-search data-sf-source="site-search" data-sf-endpoint="/data"
           data-sf-scope-field="section" data-sf-more="/search/"></sf-search>
```

### 사용자 정의 검색 결과 소스

검색은 `simai.search-port` 1.0.0 포트로 결과를 요청합니다. `index`와 `provider`은 같은 포트의 내장 소스입니다. `connectPort`로 서버 소스를 연결하면 둘을 대체합니다.

실제 예시는 [연결된 소스](#연결된-소스) 섹션에서 볼 수 있습니다.

```js
search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload, {signal} = {}) {
    if (intent === 'query.change') {
      const data = await askServer(payload, signal);
      return {answer: 'applied', sequence: payload.sequence, data};
    }
    return {answer: 'unavailable', reason: 'intent-unknown'};
  },
});
```

`raise`은 단일 응답 객체 `{answer, reason?, text?, data?, sequence?}`를 반환합니다. `answer`은 `applied`, `refused` 또는 `unavailable`입니다. 읽기 요청(`query.change`, `result.preview`)에는 각각 `sequence`가 있고 오래된 응답은 무시합니다. 요청과 응답은 `sf-search-intent` 이벤트로 알립니다.

| 문의 | 발생 시점 | 가능성 |
| --- | --- | --- |
| `query.change` | 세트, 필터, 선택된 검색어, 수정, 빈 검색 시 초기화 | 필요하지 않아요. |
| `result.open` | 페이지가 선택되었습니다. 오류 발생 시, 창이 열린 상태로 유지되며, 이유를 알려줍니다. | 필요하지 않아요. |
| `action.run` | 명령을 선택함 | `actions` |
| `recent.forget`, `recent.clear` | 원격 요청, 목록 삭제 | `recent` |
| `result.preview` | 결과 행에 머물고 창 안에 미리 보기 공간이 있음 | `preview` |

기능 선언은 소스가 지원하는 것, 설정은 페이지가 원하는 것을 나타냅니다. 소스가 선언하고 설정에서 끄지 않은 블록만 표시합니다.

미리 보기 패널과 ‘다음 검색어를 찾으셨나요?’에는 별도 설정이 없습니다. 소스가 `preview` 및 `spelling`를 선언하면 활성화합니다. 미리 보기에는 브라우저 창 너비 60rem 이상이 필요하며 패널이 보이면 검색 창도 넓어집니다. 수정 검색어는 제안만 합니다. 선택하면 새 검색을 실행하며 자동으로 검색어를 바꾸지 않습니다.

| 소스 | 공지합니다 | 최근 검색어는 어디인가요 |
| --- | --- | --- |
| `index` | `scopes`, `recent`, `popular`, `actions` | 사용자 보기 설정 |
| `provider` | `scopes`, `recent`, `popular`, `actions` | 사용자 보기 설정 |
| 어느 것도 없어요. | 무엇이나: 들판, 결과, 그리고 키보드 | 어디에도 |
| 연결된 | 자신이 직접 밝힐 것입니다. | 데이터 소스에서 관리하며 `recent-key`은 읽지 않음 |

### 결과 선택

`Enter`는 선택된 결과를, 클릭은 누른 결과를 엽니다. 창을 닫고 최근 검색어에 기록한 후 `{id, href, action, query, group}`을 담은 `sf-search-navigate`를 페이지로 보냅니다. 취소하지 않으면 브라우저가 `href`로 이동합니다. 작업 결과에는 `action`가 있고 `href`가 없으며 페이지가 실행합니다. 이 페이지의 예제는 탐색을 취소하고 버튼 아래에 선택 결과를 표시합니다.

```js
search.addEventListener('sf-search-navigate', (event) => {
  if (event.detail.action === 'theme') {
    event.preventDefault();
    toggleTheme();
  }
});
```

### 발신 키

`shortcut`에 창을 여는 키를 공백으로 구분합니다. `mod`는 Mac에서 `Command`, 다른 시스템에서 `Control`이며 둘 다 허용합니다. 인쇄 가능한 단일 키(`/`)는 텍스트 입력 필드 밖에서만 동작합니다. 기본값은 `mod+k /`이고 빈 값이면 단축키를 끕니다. 검색이 여러 개면 서로 다른 키를 지정하세요. 예제에서는 문서 사이트의 검색과 충돌하지 않도록 끕니다.

### 최근 검색

결과를 열면 해당 검색어를 최근 검색어에 추가합니다. `SF.Preferences`의 `sf-search/<recent-key>` 키로 저장하는 개인 보기 설정입니다(`recent-key` 기본값 `site`). 브라우저에서는 `localStorage` `sf-pref:sf-search/site`를 사용하고 서버가 사용자 설정을 보관하면 서버가 저장합니다. 검색마다 고유 키를 지정하세요. `recent-key`가 비어 있거나 브라우저가 저장을 막으면 페이지가 열려 있는 동안만 보관합니다.

### 창과 층

열린 검색 창은 [모달 창](/ko/smart/overlays/modal/) 및 [사이드 패널](/ko/smart/overlays/drawer/)와 같은 SIMAI Framework 공통 레이어 스택에 들어갑니다. 맨 위 레이어만 `Escape`과 `Tab`를 받고 페이지 스크롤은 잠깁니다. `[data-sf-overlay-container]` 안에서는 해당 블록 안에 머물고 페이지를 잠그지 않습니다. 이 페이지 예제가 그 방식입니다.

코드에서는 `open()`, `close({reason})`, `toggle()`을 사용합니다. `sf-search-open` 및 `sf-search-close`는 취소 가능하고 `sf-search-opened` 및 `sf-search-closed`은 완료를 알립니다. 닫기 `detail.reason`은 `close`, `escape`, `outside` 또는 `api`입니다.

### 외형

| 변수 | 변경 대상 |
|:---|:---|
| `--sf-search-inline-size` | 창의 폭은 (36rem, 시청 패널 48rem) |
| `--sf-search-inset-block-start` | 브라우저 창 상단에서 거리 (4rem) |
| `--sf-search-background-color` | 창의 표면 |
| `--sf-search-scrim-color` | (기본적으로 창의 전체적인 어두움) |
| `--sf-search-mark-color` | 일치하는 텍스트로 인한 채우기 (기본적으로는 적용되지 않음: 일치 부분은 굵게 표시됨) |
| `--sf-search-radius` | 창의 반올림 |
| `--sf-search-list-max-block-size` | 가장 넓은 줄 영역의 높이 |

사이트에서는 Framework 기본값을 자체 값으로 덮어쓰지 않습니다. 변수는 Framework의 테마 및 영역 수준에서 사용합니다.

## 접근성

- 열린 창은 `label`에서 이름을 가져오는 모달 대화 상자입니다. 기본값은 ‘사이트 검색’입니다.
- 입력 필드는 `combobox`입니다. 방향키로 결과를 이동해도 포커스는 입력 필드에 남습니다. 결과는 그룹 제목 아래 옵션이 있는 `listbox`이며 정중한 라이브 영역에서 결과 수를 알립니다.
- 열기 버튼에는 `aria-haspopup="dialog"`, `aria-expanded`, 창이 열려 있는 동안 `aria-controls`, 그리고 `aria-keyshortcuts`가 설정됩니다.
- 필드의 닫기 버튼은 `Escape`처럼 동작합니다. 검색어가 있으면 지우고 포커스를 유지하며 비어 있으면 창을 닫습니다. 배경 클릭으로도 닫힙니다.

| 키 | 동작 |
|:---|:---|
| `Command/Control+K`, `/` | 창문을 열고, 열린 창문에서 텍스트를 강조 표시합니다. |
| `↓` `↑` | 선택을 옮깁니다. |
| `Enter` | 선택된 결과를 표시합니다. 최근 검색을 검색창에 입력합니다. |
| `Escape` | 채워진 필드를 지우고, 비어있는 창을 닫고 포커스를 되돌려 줍니다. |
| `Tab` | 창문을 버튼으로만 열고 닫습니다. |

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `index` | 문자열 | 비어 있음 | — | 정적 JSON 색인 주소입니다(레코드 배열 또는 `{groups, items, popular}`). 내장 소스 `index`가 한 번 읽어 대소문자 구분 없이 검색하고 `scopes`, `recent`, `popular`, `actions`을 선언합니다. `provider` 또는 연결한 포트를 사용하면 읽지 않습니다. |
| `for` | 문자열 | 비어 있음 | — | 클릭하면 창을 열 페이지 요소의 `id`입니다. 여럿이면 공백으로 구분합니다. `trigger` 슬롯으로도 지정할 수 있습니다. |
| `shortcut` | 문자열 | `mod+k /` | — | 열기 단축키를 공백으로 구분합니다. `mod`은 Command 또는 Control입니다(Mac 기본 Command, 나머지 기본 Control이며 둘 다 지원). 인쇄 가능한 단일 키(`/`)는 텍스트 필드 밖에서만 동작합니다. 비우면 단축키가 없습니다. |
| `label` | 문자열 | — | — | 창의 접근 가능한 이름입니다. 생략하면 페이지 언어의 ‘사이트 검색’(영어: Site search)입니다. |
| `placeholder` | 문자열 | — | — | 필드의 플레이스홀더입니다. 기본값은 페이지 언어의 ‘사이트에서 검색’(영어: Search the site)입니다. |
| `scopes` | 예/아니요 | 예 | — | 검색어가 있을 때 결과 위에 sf-tag-group 단일 선택 필터를 표시합니다. ‘전체’와 그룹별 수를 표시하며 Tab 정지점 하나, 좌우 방향키 이동, 선택 표시를 제공합니다. 소스가 `scopes` 기능을 선언해야 사용할 수 있습니다. |
| `recent` | 예/아니요 | 예 | — | 빈 검색창에서 최근 검색어 최대 5개와 최근 연 페이지 최대 3개를 표시합니다. 항목별 삭제와 두 목록을 함께 비우는 버튼(`recent.forget`, `recent.clear`)이 있습니다. 소스가 `recent`을 선언해야 합니다. |
| `recent-key` | 문자열 | `site` | — | 내장 소스(`index`, `provider`)의 사용자별 최근 검색 저장 이름입니다(`SF.Preferences` 키 `sf-search/<recent-key>`, 브라우저에서는 `localStorage` `sf-pref:sf-search/<recent-key>`). 검색마다 고유 이름을 지정하고 비우면 페이지가 열려 있는 동안만 보관합니다. 연결한 소스가 직접 저장할 때는 키를 읽지 않습니다. |
| `popular` | 예/아니요 | 예 | — | 빈 검색창이나 검색 결과가 없을 때 데이터(`popular`)에서 자주 찾는 검색어 버튼을 표시합니다. 소스가 `popular`를 선언해야 합니다. |
| `actions` | 예/아니요 | 예 | — | 이동 대신 명령을 실행하는 결과입니다(kind `action`, 선택적 단축키). 빈 입력에서는 빠른 작업에, 검색 결과에서는 별도 그룹에 표시하고 `action.run`로 실행합니다. 소스가 `actions`을 지원하지 않으면 표시하지 않습니다. |
| `path` | 예/아니요 | 예 | — | 결과 제목 아래 두 번째 줄에 경로를 표시합니다. 경로는 결과 데이터에 있으므로 별도 소스 기능 선언이 필요 없는 패널 설정입니다. |
| `keys` | 예/아니요 | 예 | — | 창에서 처음 ↑ 또는 ↓를 누른 뒤 푸터에 최대 세 가지 키 안내를 한 줄로 표시합니다. 이동, 현재 상태의 Enter와 Escape 동작 순입니다. 좁은 창에서는 세 번째를 숨기고 터치 화면에서는 모두 숨깁니다. 패널 자체 설정입니다. |
| `provider` | 객체 | `null` | — | 비동기 함수 `(query, {scope, signal})`이 `{groups: [{id, label}], items: [{id, group, title, path, href \| action, icon, shortcut}], popular: [text]}`를 반환합니다. 빈 검색어로도 호출해 빠른 작업과 자주 찾는 검색어를 받습니다. 내장 `simai.search-port`이 감싸서 `scopes`, `recent`, `popular`, `actions`을 선언합니다. `connect-port`로 연결한 소스가 있으면 대신 응답합니다. DOM 속성 전용입니다. |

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
| `open()` | 객체 | 빈 검색창을 엽니다. 페이지가 `sf-search-open`을 취소하면 거부합니다. |
| `close(args: object)` | 객체 | 창을 닫습니다. 이미 닫혔거나 페이지가 `sf-search-close`을 취소하면 거부합니다. |
| `toggle()` | 객체 | 창문이 열려 있으면 닫고, 닫혀 있으면 여는 방식으로 작동합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-search-open` | 빈 객체 | 열기 직전의 요청으로 페이지가 취소할 수 있습니다. |
| `sf-search-opened` | 빈 객체 | 창문이 열리고, 화면이 그 안에 집중되었다. |
| `sf-search-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 닫기 직전에 원인을 알립니다. 닫기 버튼/뒤로(`close`), 빈 입력에서 Escape(`escape`), 배경 클릭(`outside`), 작업 또는 결과 선택(`api`)입니다. |
| `sf-search-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 창문이 닫혔는데, 왜 그런 걸까요. |
| `sf-search-navigate` | `{ id: string, href: string, action: string, query: string, group: string }` | Enter나 클릭으로 결과를 선택했습니다. 창이 닫히고 검색어가 기록됩니다. 페이지가 직접 탐색하거나 명령을 실행하면 이벤트를 취소하세요. 기본은 `href`로 이동합니다. 작업 결과에는 `action`가 있고 `href`은 없습니다. |
| `sf-search-intent` | `{ intent: "query.change" \| "result.open" \| "result.preview" \| "action.run" \| "recent.forget" \| "recent.clear", payload: object, answer: object }` | 포트의 단일 이벤트입니다(`simai.search-port`: 모든 요청에서 이름을 지정). 패널이 보낸 요청과 받은 응답(`applied`, `refused`, `unavailable` 및 자체 응답)을 알려 주므로 페이지가 흐름에 개입하지 않고 관찰할 수 있습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-search>`, 계약 `smart.search` 버전 `1.14.0` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 대화 상자로 읽으며 컴포넌트가 이름을 지정합니다. 텍스트 필드 밖에서 `Ctrl/Cmd+K` 또는 `/`로 열고 `↓`과 `↑`로 결과를 이동합니다. `Enter`로 선택 결과를 열고 `Esc`으로 검색어를 지웁니다. 비어 있으면 창을 닫고 포커스를 되돌립니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/search` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-search` |

## 함께 보기

- [사이트 헤더](/ko/smart/composite/site-header/) — `tools` 슬롯 안의 검색 버튼 위치
- [버튼](/ko/smart/actions/buttons/) — 단축키가 있는 열기 버튼
- 레시피: [사이트 헤더](/ko/recipes/navigate/site-header/)
