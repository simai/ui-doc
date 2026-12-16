---
title: "이름과 공통 용어"
description: "스마트 컴포넌트와 계열의 명명법, 이름 레지스트리, 공통 어휘 simai.smart-vocabulary를 설명합니다. 레코드 화면의 역할, 키, 러시아어 표시 문구가 있는 동사, 데이터 용어, 이벤트 이름 패턴 및 이전 이름별 별칭과 지원 기한을 다룹니다."
---

# 이름과 공통 용어

컴포넌트와 이벤트 이름에는 공통 규칙을 적용하며 동사, 키 및 데이터 용어는 공통 어휘 `simai.smart-vocabulary` 1.1.5에서 가져옵니다. 따라서 모든 컴포넌트가 같은 동작에 같은 이름을 쓰며 Studio와 호스트 포트가 같은 기준을 사용합니다.

## 태그 이름으로 종류 나타내기

- 태그는 일반적인 이름에서 구체적인 이름 순서로 씁니다(`sf-[세트]-<계열>[-<변형>]`). **계열을 먼저 쓰고** 변형을 붙입니다. 예: `sf-button-icon`, `sf-input-date`, `sf-menu-context`, `sf-header-page`, `sf-view-table`.
- **계열**은 `button`, `input`, `menu`, `header`, `view`, `slider`처럼 구성 요소의 종류입니다. 계열의 대표 요소는 `sf-button`, `sf-input`, `sf-menu`, `sf-view`처럼 계열 이름만 씁니다. 나머지는 변형을 덧붙입니다. 예를 들면 `sf-button`, `sf-button-icon`, `sf-button-copy`, `sf-button-close`입니다.
- **세트** 이름은 해당 세트 안에서만 쓰는 컴포넌트에 한해 앞에 붙입니다(`sf-admin-menu`, `sf-chat-threads`, `sf-chat-composer`). 공통 구성 요소에는 세트 이름을 붙이지 않습니다.
- 관련 요소가 따로 없다면 `sf-modal` 또는 `sf-tabs`처럼 한 단어로 된 독립 계열입니다. 이동 경로, 단계, 페이지 이동처럼 역할만 유사한 요소는 서로 다른 계열입니다.
- 같은 구성 요소의 모양은 설정으로 바꿉니다. 다르게 보이는 표도 여전히 `sf-view-table`입니다.
- 접두사 뒤에는 단어를 세 개까지 씁니다.

## 이름에서 제외할 내용

| 피해야 할 이름 | 이유 | 대신 사용할 방식 |
|:---|:---|:---|
| 모양 또는 배치: compact, horizontal, dark, big | 설정과 템플릿으로 다룹니다. | `sf-admin-menu-compact` 대신 `sf-admin-menu`에 `compact` 사용 |
| 위치나 제품: `larena`, `bitrix`, `simai`, 화면 이름 | 컴포넌트는 여러 화면과 제품에서 쓰일 수 있습니다. | 용도에 따른 이름 |
| `--`, `__`, `.` | 클래스 마크업에서 수정자와 요소를 표기하는 방식입니다(`.sf-menu--compact`). | 하이픈으로 구분한 하나의 이름 |
| 버전 | 버전은 매니페스트에 둡니다. | `version` 필드 |

## 계열, 접두사 및 레지스트리

- 매니페스트에 컴포넌트 계열을 지정합니다(`"family": "menu"`). 카탈로그, 문서 및 Studio는 계열별로 그룹화하므로 이름에 관계없이 모든 메뉴를 함께 볼 수 있습니다.
- SIMAI Framework와 SIMAI의 모든 [컴포넌트 세트](/ko/sets/)에는 **공통 접두사 `sf-`**을 사용합니다.
- **한 계열의 소유자는 하나입니다.** 세트 명세에는 소유한 계열(`admin`, `chat`, `mail`, `view` 등)을 나열합니다. 공통 레지스트리는 두 세트가 같은 계열을 선언하거나 이미 사용 중인 이름을 등록하는 것을 거부합니다. [세트의 이름](/ko/sets/names/)을 참조하세요.
- **공통 구성 요소는 SIMAI Framework에 둡니다.** 여러 세트에서 쓰는 구성 요소는 SIMAI Framework로 옮겨 공통 스마트 컴포넌트로 만들고, 세트는 이를 조립해 자신의 화면을 만듭니다.
- 제품에서 만든 컴포넌트는 `sf-` 이름으로 세트 또는 SIMAI Framework에 옮기며 기존 이름을 기한이 명시된 별칭으로 유지합니다. 예를 들어 `sf-chat-composer`는 UI Chat에서 만들어 `chat` 세트로 옮겼습니다.
- **파트너 또는 프로젝트 패키지**는 자체 접두사를 사용하며 `sf-`을 쓰지 않습니다. [파트너 및 프로젝트 패키지](/ko/guide/smart-components/packages/)를 참조하세요.
- 검사기는 이름에서 제외할 제품, 위치 및 모양 용어를 표준에 포함된 `naming-words.json` 목록에서 가져옵니다.
- 복합 컴포넌트 안에서는 구성 요소를 **역할**(`search`, `list`, `source`)로 지칭합니다. 역할 이름은 해당 복합 컴포넌트 안에서만 사용하므로 태그와 겹치지 않습니다.

## 레코드 화면의 역할

Larena 관리 화면의 한 섹션, 채팅 창, 메일함처럼 레코드를 다루는 화면은 다음 역할을 조합합니다. 제품은 필요한 역할을 선택합니다.

| 역할 | 기능 | 현재 사용처 |
|:---|:---|:---|
| `source` | `collection`, `query`, `filters`, `sort` 및 `page`를 기준으로 포트를 통해 호스트에 데이터를 요청합니다. 가장 최근 응답만 적용하며(`concurrency: latest`) 데이터 상태를 계산합니다. 푸시 데이터와 스트림은 사실 이벤트로 알립니다. | 데이터 뷰·속성 뷰 포트, 채팅 포트 |
| `search` | 텍스트 검색어 | 표 및 관리 메뉴 검색 |
| `filter` | 레코드에 적용할 조건 | 표 필터 |
| `list` | 레코드를 표시하고, 한 건을 열거나 여러 건을 선택합니다. | `sf-view-table`, `sf-view`, `sf-chat-threads` |
| `pagination` | 페이지, 페이지 크기, 일괄 액션 도구 모음 | `sf-pagination` |
| `feed` | 새 항목은 아래에 표시하고 이전 항목은 요청할 때 불러오는 피드 | `sf-list-feed` |
| `record` | 레코드 한 건을 표시하고 편집합니다. | `sf-view-properties` |
| `actions` | 선택 항목 또는 개별 레코드에 대한 명령 | 도구 모음, 행 액션 |
| `composer` | 새 레코드를 작성합니다. | UI Chat 입력란 |
| `confirm` | 변경 전에 확인을 요청하고 지문으로 응답합니다. | `sf-confirm-change` |
| `navigation` | 사용자의 현재 위치 표시 및 섹션 간 이동 | `sf-admin-menu` |

## 화면 키

| 키 | 타입 | 표시 문구 | 일반적인 소유자 |
|:---|:---|:---|:---|
| `query` | string | 검색어 | search |
| `filters` | object | 필터 | filter |
| `sort` | `[{key, direction}]` 목록. `direction`는 `asc` 또는 `desc`이며 기본 열이 첫 번째입니다. | 정렬 순서 | list. 사용자의 변경은 요청이며 순서를 쓰는 주체는 호스트입니다. |
| `sort-hint` | object | 정렬 힌트 | source |
| `page` | number, 1부터 시작 | 페이지 | pagination. 새 쿼리가 페이지를 자동으로 바꾸지 않습니다. `data.query` 규칙이 첫 페이지로 되돌립니다. 연속 탐색은 레코드 키 `cursor`를 읽습니다. |
| `page-size` | number | 페이지당 레코드 수 | pagination |
| `items` | list | 레코드 목록 | source |
| `total` | number 또는 null | 레코드 수 | source |
| `total-exact` | boolean | 정확한 개수 | source |
| `has-more` | boolean | 다음 항목 있음 | source |
| `state` | state | 상태 | source |
| `capabilities` | list | 기능 | source. 호스트가 해당 기능을 선언한 경우에만 컨트롤을 표시합니다. |
| `selected` | string | 레코드 코드 | list |
| `selection` | list of string | 레코드 코드 목록 | list |
| `record` | object | 레코드 | source |
| `address` | string | 주소 | source |
| `saved-view` | `{id, layer, target}` | 저장된 뷰 | list. 계층은 `package`, `shared`, `personal`이며 `view` 이름은 표준에서 예약했습니다. |
| `settings` | `{layer, …}` | 설정 | list |
| `draft` | object | 초안 | composer 또는 record |
| `unread` | number | 읽지 않음 | source |
| `caption` | string | 레이블 | source |
| `message` | string | 서버 메시지 | source |
| `reason` | string | 사유 | source |

개별 레코드의 키는 [레코드: 행과 노드](/ko/guide/smart-components/entries/)를 참조하세요.

## 이벤트 이름

- 요청은 `<태그>-<동사>`, 사실 이벤트는 `<태그>-<동사>ed`입니다. 이름에는 **컴포넌트 태그**가 들어갑니다(`sf-view-properties-close`, `sf-view-table-apply`, `sf-chat-threads-open`, `sf-view-properties-saved`). 태그를 바꾸면 이벤트 이름도 함께 바꾸고, 이전 태그와 같은 기한까지 새 이벤트 뒤에 이전 이벤트도 보냅니다. 파트너 패키지 컴포넌트는 자체 태그를 넣습니다(`acme-map-pick`).
- 매니페스트에서는 이벤트를 동사(`close`, `saved`)로 선언하고 DOM 이름은 빌드에서 도출합니다.
- 스트림의 사실 이벤트는 기존 이름을 유지합니다. `chunk`은 과거형(`sf-message-log-chunk`)이 아니지만 사실 이벤트입니다.
- 역할 이름(`list`, `record`)은 매니페스트와 Studio에서만 사용하며 DOM 이벤트 이름에 넣지 않습니다. 호스트가 코드를 검색해 컴포넌트를 찾을 수 있어야 합니다.
- `-intent` 접미사와 콜론을 사용하지 않습니다.
- 트레이트가 여러 컴포넌트에 제공하는 이벤트에는 트레이트 이름을 사용합니다. `detail`의 `tag`를 포함한 `sf-field-reset`이 그 예입니다.
- 호스트 포트로 통신하는 컴포넌트에는 사실 이벤트가 필수가 아닙니다. 결과는 호스트 응답으로 오므로 페이지 스크립트에 필요한 곳에서만 사실 이벤트를 보냅니다.

## 동사

동사는 ‘삭제하기’처럼 **요청**을 뜻합니다. 완료 사실은 결과를 담아 과거형으로 표현합니다(`deleted`, `saved`). 컴포넌트가 요청을 보내고 소스 또는 호스트가 작업을 수행합니다.

| 동사 | 페이로드 | 표시 문구 | 포트 의도 |
|:---|:---|:---|:---|
| `open` | `{id}` | 열기 | `record.open`, `conversation.open`, `view.open` |
| `open-full` | `{id}` | 전체 열기 | `list.open`. 포트가 없으면 `address`를 따릅니다. |
| `close` | `{reason, unsaved}`, 거부 가능 | 닫기 | — |
| `cancel` | — 또는 스트림의 경우 `{id}` | 취소 | —. 패널에서는 `close {reason: cancelled}`. 스트림에서는 호스트에 작성을 중지하도록 요청합니다(채팅 포트의 `reply-cancel`). |
| `toggle` | `{id?}` | 전환 | — |
| `expand` | `{id}` | 펼치기 | `tree.expand` |
| `select` | `{ids}` | 선택 | — |
| `refresh` | — | 새로 고침 | `query.change` |
| `count` | — | 개수 계산 | `query.count` |
| `load-more` | `{direction: after 또는 before, parent?}` | 더 보기 | `query.change`, `tree.expand {cursor}`, `history.older` |
| `save` | `{id?, values, revision}` | 저장 | `record.mutate {action_id: edit}`, `group.save`, `record.save` 등 |
| `delete` | `{ids, revisions}` | 삭제 | `record.mutate {action_id: delete}`, `record.delete` 등 |
| `targets` | `{id}` | 이동 가능한 위치 | `node.targets` |
| `create` | `{kind?, parent?}` | 생성 | `view.create_record`, `record.create`, `conversation.create` |
| `rename` | `{id, title}` | 이름 변경 | `conversation.rename` |
| `archive` | `{ids}` | 보관 | `conversation.archive` |
| `restore` | `{ids}` | 복원 | `conversation.archive`(끄기) |
| `move` | `{ids, parent, before, revisions}` | 이동 | `tree.move_targets` |
| `apply` | `{action, scope: entry, selection 또는 filter, ids?, revisions?}` | 적용 | `bulk.apply_selected`, `bulk.apply_under_filter` |
| `reset` | — | 초기화 | — |
| `query` | `{query}`은 필터, 검색, 정렬 및 페이지를 포함한 전체 쿼리입니다. | 쿼리 변경 | `query.change` |
| `navigate` | `{id, href}` | 이동하기 | `admin-navigation-port` 탐색 |
| `download` | `{id}` | 다운로드 | 파일 다운로드 |
| `rejected`(사실 이벤트) | `{files, reason}` | 거부됨 | —. 구성 요소가 쓰기 전에 파일을 거부했습니다. |
| `submit` | `{values, client-key}` | 보내기 | `message.send` |
| `retry` | `{key}` | 재시도 | `message.retry`, `file.retry` |
| `read` | `{id}` | 읽음 | `message.read` |
| `rate` | `{id, value, reason?}` | 평가 | `message.rate` |
| `attach` | `{files}` | 첨부 | 파일 업로드 |
| `detach` | `{id 또는 key}` | 첨부 해제 | 파일 제거 |
| `answer` | `{accepted, digest?}` | 답장 | `proposal.decide` |
| `settle` | `{id, answer, record?}` | 녹음 완료 | —. 레코드 변경에 대한 호스트 응답 |
| `minimize` | — | 접기 | — |
| 필드의 `reset` | `{tag, value, inherited-value, name}`, 이벤트 `sf-field-reset`, 거부 가능 | 상속값으로 초기화 | — |

`refresh`은 다시 읽고 `retry`는 같은 키로 하나의 변경을 재시도합니다. 호스트 데이터를 바꾸는 동사와 각 변경이 전달하는 값은 [서버 데이터](/ko/guide/smart-components/data/#변경과-충돌)에서 설명합니다.

AI 답변, 파일 업로드 및 장기 실행 작업은 `begun`(시작됨), `chunk`(조각), `completed`(완료됨), `failed`(실패함), `cancelled`(취소됨) 스트림 사실 이벤트를 공통으로 사용합니다. 순서는 같은 페이지의 [스트림](/ko/guide/smart-components/data/#스트림)을 참조하세요.

## 컴포넌트 자체의 동사

어휘에 같은 의미의 동사가 없으면 컴포넌트가 자체 동사를 이벤트 이름으로 쓸 수 있습니다. 매니페스트에서 동사와 그 문구를 선언하며 기존 동사의 동의어는 검사에서 거부합니다. 사실은 과거형(`-ed`), 요청은 동사 원형을 씁니다. 렌더링 단계(`ready`, `update`)를 복제한 이벤트는 인터페이스 이벤트가 아닙니다.

| 이전 이름 | 새 이름 |
|:---|:---|
| `sf-table-query-intent` | `sf-view-table-query` |
| `sf-table-tree-toggle`, `sf-table-tree-more` | `sf-view-table-expand`, `sf-view-table-load-more` |
| `sf-table-tree-intent` | `sf-view-tree` |
| `sf-table:column-settings-change` | `sf-view-table-save {kind: columns}` |
| `sf-sortable-intent` | `sf-sortable-move` |
| `sf-tree:activate`, `sf-tree:selection-change` | `sf-tree-open`, `sf-tree-select` |
| `sf-menu:navigate` | `sf-menu-navigate` |
| `sf-download-file:click` | `sf-file-download-download` |
| `sf-file-upload:select`, `:remove`, `:reject` | `sf-file-upload-attach`, `-detach`, `-rejected` |
| `sf-file-upload:file-complete`, `:file-error`, `:complete` | `sf-file-upload-completed {id}`(스트림 끝), `-failed {id, reason}`, `-finished` |
| `sf-image-field:reject`, `:remove` | `sf-input-image-rejected`, `-detach` |
| `sf-code-input:complete` | `sf-input-code-completed` |
| `sf-hide-show:change`, `sf-theme-change` | `change` |
| `drawer:snap` | `sf-drawer-snapped {point}` |
| `drawer:ready`, `drawer:update` | 대체 없이 제거 |
| `sf-admin-menu-intent` | `detail.intent`에 따른 `sf-admin-menu-<동사>` |
| `sf-chat-send`, `sf-chat-stop` | `sf-chat-composer-submit`, `sf-chat-composer-stop` — 입력 필드 태그에 따름 |

채팅에는 공통 어휘에 없는 자체 용어 `check`, `stop` 및 레코드 필드 `wait`이 있습니다. `simai.chat-port` 포트 1.0.0을 따르며 `stop {conversation, id?}`는 ‘대기 중지’를 뜻합니다. `wait`은 `delayed`, `stopped`, `network` 또는 `none`을 받습니다.

## 데이터 용어

전달되는 필드와 매개변수에는 용어집의 문구를 붙이며 Studio는 그 문구로 연결 대상을 대응시킵니다.

텍스트, 검색어, 숫자, 레코드 수, 정확한 개수, 예/아니요, 날짜, 값, 레코드 코드, 레코드 코드 목록, 레코드, 레코드 목록, 상태, 페이지, 정렬 순서, 정렬 힌트, 필터, 뷰, 설정, 기능, 주소, 메시지, 메시지 목록, 서버 메시지, 사유, 대화, 대화 목록, 파일, 파일 목록, 사용자, 초안, 레코드 키, 버전, 전송, 삭제됨, 읽지 않음, 레이블, 부모, 위치, 자식 있음, 펼쳐짐, 다음 항목 있음, 켜짐, 폼의 이름, 상속값, 상속됨, 변경 수단, 사용 불가, 읽기 전용, 필드 오류, 현재 레코드, 선택 항목, 허용된 액션, 변경 가능, 수준, 경로, 연속 탐색, 녹음 완료, 닫기 사유, 저장하지 않은 내용, 사용자 응답, 저장된 뷰, 문구 코드, 방향, 페이지당 레코드 수.

## 이전 이름의 별칭

**태그.** 2026년 11월에 변경한 태그(`sf-table` → `sf-view-table`, `sf-datepicker` → `sf-input-date` 등)는 [업데이트](/ko/guide/connection/updating/) 페이지의 표를 참조하세요. 예전 태그는 **2027-01-01**까지 작동하며 대체 태그를 콘솔에 표시합니다.

**어휘 키.** 언어 파일과 `SF.language.register()`의 어휘 키는 `pages-label`, `show-more-text`처럼 하이픈으로 씁니다. `sf-pagination`는 **2026-12-01**까지 기존 camelCase 키(`pagesLabel`)도 허용합니다. 다른 컴포넌트에서는 기존 키로 문구를 바꿀 수 없습니다.

**그림자.** 그림자는 번호 대신 위치(`shadow-raised`, `--sf-shadow-overlay`)로 명명합니다. 이전 이름은 **2027-01-01**까지 작동합니다. [업데이트](/ko/guide/connection/updating/#새-그림자-이름) 페이지의 ‘이전 이름 → 위치’ 표를 참조하세요.

**이벤트 및 키**의 첫 번째 변경(2026년 10월)은 다음과 같습니다.

계열이 이 이름으로 전환할 때 모든 이전 이름은 기한이 있는 별칭으로 동작합니다. 호환 계층은 하나의 `detail`과 하나의 취소 동작을 공유해 새 이름을 먼저 보내고 그다음 이전 이름을 보냅니다. 각각 `since` 및 `remove_after`를 기록하며 기한을 넘긴 이전 이름은 `expired`로 간주합니다.

| 항목 | 값 |
|:---|:---|
| 이름 변경 건수 | 72건. 52건은 결정 완료, 10건은 이미 SIMAI Framework에 반영, 8건은 계획에 없었으나 어휘로 해결, 2건은 대체 없이 제거합니다. |
| 동일한 `detail` | 61건. 나머지 8건은 필드를 추가하고 3건은 한 이름을 여러 이름으로 나눕니다. |
| 거부 가능한 항목 | 12건. 이전 이름과 새 이름이 하나의 취소를 공유합니다. |
| `since` | 2026-10-26 |
| `remove_after` | 2026-12-01. 최소 30일을 보장하고 매월 1일에 정리합니다. |

호스트 코드에서 ui-admin, bx-simai.main, bx-simai.property 및 Larena가 수신하는 기존 이름은 총 16개입니다. 별칭 기한이 끝나기 전에 호스트에 알립니다. `populated`은 `ready`의 별칭으로 유지합니다.

키와 사실 이벤트에도 날짜가 명시된 별칭(`since` 2026-10-27, `remove_after` 2026-12-01)이 있습니다. 소스와 표는 두 형식을 모두 읽으며 매니페스트는 새 이름만 선언합니다.

| 이전 형식 | 새 형식 |
|:---|:---|
| 키 `view` | `saved-view` |
| 정렬 항목 `{field, dir}` | `{key, direction}` |
| `page`을 `{number, size}` 객체로 지정 | 숫자 `page` 및 `page-size` |
| `page`을 `{cursor}` 객체로 지정 | 레코드 키 `cursor` |
| 스트림 사실 이벤트 `started` | `begun` |

레코드 화면의 동사가 아닌 `sf-updated`, `sf-after-render`, `sf-region-load`, `sf-props-change`, `sf-notification`는 어휘 밖에 둡니다. 입력 중, 접속 상태, 상대방의 읽음 확인 및 반응은 향후 사용을 위해 예약되어 있습니다. 장기 실행 작업의 진행은 스트림의 `chunk {id, done, total}`으로 전달하며 `progress` 이름은 사용하지 않습니다.

**픽셀 단위 스피너 크기.** `<sf-spinner>`의 `width`, `height`, `stroke-width`, `dot-radius` 속성 및 클래스 기반 스피너의 `data-width`, `data-height`, `data-stroke-width`, `data-dot-radius`(생성자 매개변수 `width`, `height`, `strokeWidth`, `dotRadius` 포함)는 2026-12-01까지 읽습니다. 하나라도 지정하면 스피너를 픽셀 단위로 그리고 `SF.deprecations.list()`에 기록합니다. 대신 크기 단계 `size` 또는 `sf-loader--size-…` 클래스를 지정하세요.

**매니페스트에 없는 이름.** `<sf-admin-menu>`의 `setHostPort` 메서드는 `connectPort`의 별칭입니다. 페이지가 포트로 응답하던 `sf-host-port-request` 요청과 메뉴 설정 이벤트에서 `baseRevision` 대신 쓰던 `base_revision` 필드는 2026-12-01까지 전달됩니다. `data-sf-drawer-container` 속성은 2026-12-01까지 `data-sf-overlay-container`로 읽습니다(로그 항목 `attribute-overlay-container`).

**제거 예정인 컴포넌트.** `<sf-theme-generator>`은 **2027-01-01**까지 동작합니다. ‘모양’ 화면에서는 [색상 필드](/ko/smart/forms/color/#브랜드-색) `<sf-input-color variant="brand">`을, 사이트 헤더에서는 `variant="theme"`를 사용하세요. 색상 필드의 `change` 이벤트는 생성기 이벤트와 같은 `theme`, `variables` 및 `css`을 전달합니다. 생성기 자체의 `sf-theme-generator-change` 및 `sf-theme-change`은 `change`의 이전 이름이고 `sf-theme-generator-apply` 및 `sf-theme-apply`은 `sf-theme-generator-committed`의 이전 이름입니다. 이들은 2026-12-01까지 전달됩니다.

### 메시지 피드 `sf-message-log`

`pro` 패키지의 `<sf-message-log>`은 [피드](/ko/smart/content/list-feed/) `<sf-list-feed>`의 이전 이름입니다. 각 이전 이름은 2027-01-01까지 동작하며 `SF.deprecations`에 기록됩니다. 페이지에서 처음 발견한 `<sf-message-log>`을 콘솔에 한 번 표시합니다.

| 이전 이름 | 피드의 이름 |
|:---|:---|
| `<sf-message-log>` | `<sf-list-feed>` |
| `messages` | `items` |
| `setMessages(messages, {hasMore})` | `setItems(items, {hasMore})` |
| `prependMessages(messages, {hasMore})` | `prependItems(items, {hasMore})` |
| `renderMessage(message, context)` | `renderItem(entry, context)`. `context`에서 `log` 대신 `feed` 사용 |
| `announceMessage(message, context)` | `announceItem(entry, context)` |
| `sf-message-log-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` | `sf-list-feed-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` |
| `setHasMore(value)` | `has-more` 설정(`hasMore`) |
| `isNearBottom()` | `isAtLatest()` |
| `cl-message-log` | `cl-list-feed` |
| `--sf-message-log-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` | `--sf-list-feed-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` |

피드의 각 이벤트는 같은 `detail`을 사용해 이전 이름으로도 보내며 `preventDefault()` 한 번으로 양쪽을 취소합니다. 더 오래된 이름도 2026-12-01까지 동작합니다. `sf-message-log-load-earlier` 이벤트는 `-load-more`이고 `pending` 및 `author_name` 메시지 필드는 각각 `growing` 및 `author-name`이며 `remove(id)`는 `detach(id)`입니다. 페이지 스타일에서 `.sf-message-log`, `.sf-message-log__*` 및 `--sf-message-log--*`을 각각 `.sf-list-feed`, `.sf-list-feed__*` 및 `--sf-list-feed--*`으로 옮깁니다.

### 컴포넌트별 이전 이름

이 섹션은 `ui-22467e65a6a9` 릴리스 및 패키지 매니페스트에서 생성하며 매니페스트와 함께 갱신합니다. 이전 이름은 마지막 열의 날짜까지 작동하며 `SF.deprecations`에 기록됩니다. 새 마크업에서는 첫 번째 열의 이름을 사용하세요.

#### `<sf-accordion>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-accordion-toggle` | `sf-accordion:toggle` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-admin-menu>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-admin-menu-refresh` | `sf-admin-menu-intent` | 별칭으로 동작 | — |

#### `<sf-alert>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `appearance` | `variant` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status` | `type` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="neutral"` | `status="clear"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `sf-alert--error` | `sf-alert--danger` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `sf-alert--neutral` | `sf-alert--clear` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `heading` | `title` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 메서드 `dismiss()` | `close()` | 별칭으로 동작 | — |

#### `<sf-alert-bar>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `items.level="error"` | `items.level="danger"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `sf-alert-bar--error` | `sf-alert-bar--danger` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `--sf-alert-bar-error-background-color` | `--sf-alert-bar-danger-background` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-avatar>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `hue` | `tone` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `tone="pink"` | `tone="rose"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `hue="pink"` | `hue="rose"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `tone="purple"` | `tone="violet"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `--sf-avatar-offline-background-color="var(--sf-on-surface-variant)"` | `--sf-avatar-offline-background-color="var(--sf-surface-place)"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `--sf-avatar-offline-overlay="none"` | `--sf-avatar-offline-overlay="linear-gradient(var(--sf-on-surface-disabled) 0 0)"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `heading` | `title` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-avatar-group>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `sf-avatar-group--size-1/4` | `sf-avatar-group--size-xs` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `sf-avatar-group--size-1/3` | `sf-avatar-group--size-sm` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `sf-avatar-group--size-1/2` | `sf-avatar-group--size-md` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `fields` | `data` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-badge>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `appearance` | `type` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status` | `scheme` — `info`, `success`, `warning`, `error` 값만 허용 | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `icon-start` | `icon-left` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `icon-end` | `icon-right` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `sf-badge--error` | `sf-badge--danger` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `icon-only` | `compact` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `sf-badge--icon-only` | `sf-badge--compact` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance="tonal" (or no appearance: tonal is the default)` | `appearance="main" (with a colour other than error)` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-breadcrumbs>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-breadcrumbs-press` | `sf-breadcrumb-click` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-button>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `appearance` | `type` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `icon-start` | `icon-left` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `icon-end` | `icon-right` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `spacing` | `tightness` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `sf-button--link` | `sf-button--ghost` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `appearance="link"` | `appearance="ghost"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="danger"` | `status="error"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `status="danger"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `height` | `spacing` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `scheme="on-surface"` | `scheme="on-surface-variant"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `sf-button--danger` | `sf-button--error` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `sf-button--ghost` | `sf-button--link` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `scheme="on-surface"` | `scheme="secondary"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `sf-button--on-surface` | `sf-button--secondary` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `sf-button--tonal sf-button--on-surface` | `sf-button--surface` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-button-copy>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `appearance="ghost"` | `appearance="link"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-button-copy-copied` | `sf-copy` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-button-copy-copy-failed` | `sf-copy-error` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-button-copy-copied` | `sf-copy-button-copied` | 별칭으로 동작 | — |
| 이벤트 `sf-button-copy-copy-failed` | `sf-copy-button-copy-failed` | 별칭으로 동작 | — |

#### `<sf-button-icon>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `appearance` | `type` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `kind` | `variant` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `spacing` | `tightness` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="danger"` | `status="error"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `scheme="on-surface-variant"` | `scheme="secondary"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-chat-composer>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-chat-composer-submit` | `sf-chat-send` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-composer-stop` | `sf-chat-stop` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-composer-attach` | `sf-chat-files` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-composer-detach` | `sf-chat-action` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-chat-interlocutor>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-chat-interlocutor-select` | `sf-chat-interlocutor` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-chat-message>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-chat-message-retry` | `sf-chat-action` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `display` | `view` | 별칭으로 동작 | 2026-12-01 |

#### `<sf-chat-threads>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-threads-open` | `sf-thread-list-select` | 별칭으로 동작 | — |
| 이벤트 `sf-chat-threads-restore` | `sf-thread-list-unarchive` | 별칭으로 동작 | — |
| 이벤트 `sf-chat-threads-apply` | `sf-thread-list-action` | 별칭으로 동작 | — |
| 이벤트 `sf-chat-threads-toggle` | `sf-thread-list-view` | 별칭으로 동작 | — |
| 이벤트 `sf-chat-threads-create` | `sf-thread-list-create` | 별칭으로 동작 | — |
| 이벤트 `sf-chat-threads-open` | `sf-thread-list-open` | 별칭으로 동작 | — |
| 이벤트 `sf-chat-threads-rename` | `sf-thread-list-rename` | 별칭으로 동작 | — |
| 이벤트 `sf-chat-threads-archive` | `sf-thread-list-archive` | 별칭으로 동작 | — |
| 이벤트 `sf-chat-threads-restore` | `sf-thread-list-restore` | 별칭으로 동작 | — |
| 이벤트 `sf-chat-threads-apply` | `sf-thread-list-apply` | 별칭으로 동작 | — |
| 이벤트 `sf-chat-threads-load-more` | `sf-thread-list-load-more` | 별칭으로 동작 | — |
| 이벤트 `sf-chat-threads-toggle` | `sf-thread-list-toggle` | 별칭으로 동작 | — |

#### `<sf-chat-window>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-chat-window-open` | `chat-port:open` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-load-more` | `chat-port:older` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-submit` | `chat-port:send` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-retry` | `chat-port:retry` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-save` | `chat-port:edit` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-delete` | `chat-port:delete` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-read` | `chat-port:read` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-rate` | `chat-port:rate` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-retry` | `chat-port:file-retry` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-answer` | `chat-port:decide` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-check` | `chat-port:check` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-stop` | `chat-port:stop` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-create` | `chat-port:create` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-rename` | `chat-port:rename` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-archive` | `chat-port:archive` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-select` | `chat-port:interlocutor` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-open` | `chat-window:view` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-load-more` | `chat-window:more` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-query` | `chat-window:search` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-pin` | `chat-window:pin` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-attach` | `chat-window:attach` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-detach` | `chat-window:detach` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-open` | `chat-window:files` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-chat-window-delete` | `chat-window:file-remove` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-checkbox>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `invalid` | `error` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-confirm>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status` | `destructive` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `state="waiting"` 및 `waiting-text` 속성 추가 | 기존 상태: `open`, `pending`, `accepted`, `declined`, `expired` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-confirm-change>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `state="waiting"` 및 `waiting-text` 속성 추가 | 기존 상태: `open`, `pending`, `accepted`, `declined`, `expired` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-confirm-change-answer` | `sf-change-confirm-accept` | 별칭으로 동작 | — |
| 이벤트 `sf-confirm-change-answer` | `sf-change-confirm-decline` | 별칭으로 동작 | — |
| 이벤트 `sf-confirm-change-expired` | `sf-change-confirm-expire` | 별칭으로 동작 | — |
| 이벤트 `sf-confirm-change-answer` | `sf-change-confirm-answer` | 별칭으로 동작 | — |
| 이벤트 `sf-confirm-change-expired` | `sf-change-confirm-expired` | 별칭으로 동작 | — |

#### `<sf-contents>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `layout="sheet"` | `layout="compact"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-drawer>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `size="1/2"` | `size="small"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `size="1"` | `size="medium"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `size="2"` | `size="large"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `placement="inline-start"` | `placement="left"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `placement="inline-end"` | `placement="right"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-drawer-open` | `drawer:before-open` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-drawer-opened` | `drawer:after-open` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-drawer-close` | `drawer:before-close` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-drawer-closed` | `drawer:after-close` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-drawer-snapped` | `drawer:snap` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `heading` | `title` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-dropdown>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `appearance` | `type` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `size="2"` | `size="3"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `appearance="bordered"` | `appearance="outlined"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance=band fill="--sf-surface-container-low (8)"` | `appearance=band fill="--sf-surface-container (12)"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `change` | `sf-dropdown:change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-field-reset` | `sf-field:reset` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-editor-inline>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-editor-inline-input` | `sf-inline-edit-input` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-editor-inline-change` | `sf-inline-edit-commit` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-editor-inline-cancel` | `sf-inline-edit-cancel` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-editor-inline-input` | `sf-inline-editor-input` | 별칭으로 동작 | — |
| 이벤트 `sf-editor-inline-change` | `sf-inline-editor-change` | 별칭으로 동작 | — |
| 이벤트 `sf-editor-inline-cancel` | `sf-inline-editor-cancel` | 별칭으로 동작 | — |

#### `<sf-editor-overlay>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-editor-overlay-apply` | `sf-composition-overlay-action` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-editor-overlay-change` | `sf-composition-overlay-edit` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-editor-overlay-select` | `sf-composition-overlay-select` | 별칭으로 동작 | — |
| 이벤트 `sf-editor-overlay-apply` | `sf-composition-overlay-apply` | 별칭으로 동작 | — |
| 이벤트 `sf-editor-overlay-insert` | `sf-composition-overlay-insert` | 별칭으로 동작 | — |
| 이벤트 `sf-editor-overlay-move` | `sf-composition-overlay-move` | 별칭으로 동작 | — |
| 이벤트 `sf-editor-overlay-change` | `sf-composition-overlay-change` | 별칭으로 동작 | — |
| 이벤트 `sf-editor-overlay-open` | `sf-composition-overlay-open` | 별칭으로 동작 | — |

#### `<sf-empty-state>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `heading` | `title` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-file-download>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `file-type` | `icon` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-file-download-request` | `sf-download-file:click` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-file-download-request` | `sf-download-file-download` | 별칭으로 동작 | — |
| 이벤트 `sf-file-download-retry` | `sf-download-file-retry` | 별칭으로 동작 | — |
| 이벤트 `sf-file-download-request` | `sf-file-download-download` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-file-download-request` | `sf-download-file-request` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-file-download-cancel` | `sf-download-file-cancel` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-file-preview>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `kind` | `type` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `file-size` | `size` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `kind="auto"` | `kind="default"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `target=""" (default, same tab)"` | `target="_blank (default)"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-file-preview-download` | `sf-file-preview:download` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-file-preview-detach` | `sf-file-preview:remove` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `file-name` | `name` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-file-upload>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `size="1/2"` | `size="1/3"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `size="2"` | `size="3"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-file-upload-finished` | `sf-file-upload:complete` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-file-upload-attached` | `sf-file-upload:file-add` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-file-upload-completed` | `sf-file-upload:file-complete` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-file-upload-failed` | `sf-file-upload:file-error` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-file-upload-rejected` | `sf-file-upload:reject` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-file-upload-detach` | `sf-file-upload:remove` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-file-upload-retry` | `sf-file-upload:retry` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-file-upload-attach` | `sf-file-upload:select` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-form>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `fields[].width="short"` | `fields[].width="s"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `fields[].width="medium"` | `fields[].width="m"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-gallery>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `lightbox-class` | `root-class` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `dots-type="primary-container"` | `dots-type="primary-dark"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `change` | `sf-change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-gallery-closed` | `sf-close` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-gallery-opened` | `sf-open` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `heading` | `title` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `backdrop-blur` | `blur` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| — | `modal-id` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `text` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `arrows` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `dots` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `thumbs` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `space-between` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `speed` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `button-type` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `button-size` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `dots-type` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `dots-size` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `thumbs-class` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `thumb-class` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `slide-class` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `inline-class` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `overlay` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `show-header` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `show-close` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `close-on-esc` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `close-on-overlay` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `preserve-scroll-gap` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `position` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `fullscreen` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `width` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `height` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `blur-type` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `overlay-class` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `close-class` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `surface-class` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `surface-padding` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `panel-class` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `header-class` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `body-class` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `content-class` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `footer-class` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `getModal()` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2026-12-01 |
| — | `getInlineSlider()` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2026-12-01 |
| — | `getLightboxSlider()` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-header-page>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-header-page-toggle` | `sf-page-header-star` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-header-page-toggle` | `sf-page-header-toggle` | 별칭으로 동작 | — |

#### `<sf-header-site>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `collapse <step> fit: from the step up the bar fits its row in the C372 order` | `collapse <step>: the nav's sf-menu moves sections into “더 보기” by itself, the tools stay whole` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-header-site-open` | `sf-site-header-open` | 별칭으로 동작 | — |
| 이벤트 `sf-header-site-opened` | `sf-site-header-opened` | 별칭으로 동작 | — |
| 이벤트 `sf-header-site-close` | `sf-site-header-close` | 별칭으로 동작 | — |
| 이벤트 `sf-header-site-closed` | `sf-site-header-closed` | 별칭으로 동작 | — |

#### `<sf-help-mark>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-help-mark-opened` | `sf-help-mark-open` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-help-mark-closed` | `sf-help-mark-close` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `heading` | `title` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-icon>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `type="outlined"` | `type="rounded"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `type="outlined"` | `type="sharp"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `type="outlined"` | `type="shape"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3""` | `size="1"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/2""` | `size="2"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1""` | `size="3"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (14 has no ladder step; 16 is the smallest)"` | `size="1/2"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (12 has no ladder step; 16 is the smallest)"` | `size="1/3"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/4" (12, kept)"` | `size="1/4"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-input>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `appearance` | `type` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `size="2"` | `size="3"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-field-reset` | `sf-field:reset` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `invalid` | `error` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `icon-start` | `left-icon` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `text-end` | `right-text` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-input-code>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-input-code-completed` | `sf-code-input:complete` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-input-code-completed` | `sf-code-input-completed` | 별칭으로 동작 | — |
| `invalid` | `error` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-input-color>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-field-reset` | `sf-field:reset` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-input-country>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `fixed-country` | `multi-country="false"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `fixed-mask` | `use-country-masks="false"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `hide-code` | `show-code="false"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `eager-flags` | `lazy-flags="false"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-input-date>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `icon-start` | `left-icon` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `size` | `input-size` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance` | `input-type` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `change` | `sf-datepicker-change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `change` | `sf-change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-input-image>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-input-image-attach` | `sf-image-field:select` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-input-image-detach` | `sf-image-field:remove` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-input-image-rejected` | `sf-image-field:reject` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-input-image-attach` | `sf-image-field-attach` | 별칭으로 동작 | — |
| 이벤트 `sf-input-image-detach` | `sf-image-field-detach` | 별칭으로 동작 | — |
| 이벤트 `sf-input-image-library` | `sf-image-field-library` | 별칭으로 동작 | — |
| 이벤트 `sf-input-image-rejected` | `sf-image-field-rejected` | 별칭으로 동작 | — |
| `invalid` | `error` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-input-lookup>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-input-lookup-create` | `sf-lookup-create` | 별칭으로 동작 | — |

#### `<sf-input-quantity>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-field-reset` | `sf-field:reset` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-input-quantity-remove` | `sf-quantity-remove` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `invalid` | `error` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-input-textarea>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `appearance` | `type` | 호환성을 위해 허용 | — |
| 이벤트 `sf-field-reset` | `sf-field:reset` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `spell-check` | `spellcheck` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `invalid` | `error` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-language>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `labels="code"` | `compact` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `shrink="code": code and arrow while data-shrunk` | `the code trigger never shrinks` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-list>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `sf-pagination appearance="more"` | `has-more` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `requestMore()` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `moreFailed()` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `sf-list-load-more` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-list-attention>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `data-sf-density` | `size` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-list-description>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `.sf-list-description-empty in --sf-on-surface-not-set` | `.sf-list-description-empty in the label's colour` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-list-item>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `kind` | `type` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-list-item-open` | `sf-list-item-activate` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-list-timeline>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `data-sf-density` | `density` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-mail-library>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-menu>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `appearance="rail"` | `appearance="compact"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `sf-menu--rail` | `sf-menu--compact` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `first-level="rail"` | `appearance="rail"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-menu-navigate` | `sf-menu:navigate` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-menu-toggle` | `sf-menu:toggle` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-menu-context>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `entries.status="danger"` | `entries.status="error"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-menu-context-select` | `sf-context-menu-select` | 별칭으로 동작 | — |
| 이벤트 `sf-menu-context-change` | `sf-context-menu-change` | 별칭으로 동작 | — |
| 이벤트 `sf-menu-context-changed` | `sf-context-menu-changed` | 별칭으로 동작 | — |
| 이벤트 `sf-menu-context-reset` | `sf-context-menu-reset` | 별칭으로 동작 | — |
| 이벤트 `sf-menu-context-open` | `sf-context-menu-open` | 별칭으로 동작 | — |
| 이벤트 `sf-menu-context-opened` | `sf-context-menu-opened` | 별칭으로 동작 | — |
| 이벤트 `sf-menu-context-close` | `sf-context-menu-close` | 별칭으로 동작 | — |
| 이벤트 `sf-menu-context-closed` | `sf-context-menu-closed` | 별칭으로 동작 | — |
| 이벤트 `sf-menu-context-search` | `sf-context-menu-search` | 별칭으로 동작 | — |
| 이벤트 `sf-menu-context-tab` | `sf-context-menu-tab` | 별칭으로 동작 | — |
| — | `position` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | — |
| — | `tooltip` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | — |
| — | `tabs` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-modal>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `sf-modal--position-center` | `sf-modal--positon-center` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `sf-modal--position-left` | `sf-modal--positon-left` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `sf-modal--position-right` | `sf-modal--positon-right` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `sf-modal--position-inline-start` | `sf-modal--positon-inline-start` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `sf-modal--position-inline-end` | `sf-modal--positon-inline-end` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `sf-modal--position-top` | `sf-modal--positon-top` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `sf-modal--position-bottom` | `sf-modal--positon-bottom` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-modal-closed` | `modal:after-close` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-modal-minimized` | `modal:after-hide` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-modal-opened` | `modal:after-open` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-modal-expanded` | `modal:after-show` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-modal-close` | `modal:before-close` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-modal-minimize` | `modal:before-hide` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-modal-open` | `modal:before-open` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-modal-expand` | `modal:before-show` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-modal-content-upload` | `modal:before-content-upload` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-modal-content-uploaded` | `modal:after-content-upload` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `heading` | `title` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `backdrop-blur` | `blur` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `minimizable` | `hide` | 별칭으로 동작 | 2026-12-01 |
| `dismissible` | `unclose` | 별칭으로 동작 | 2026-12-01 |

#### `<sf-pager>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `appearance="sf-wizard"` | `appearance="steps"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-pagination>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `appearance="field"` | `appearance="(none)"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance="more"` | `top` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-pagination-apply` | `sf-action-apply` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-pagination-action-change` | `sf-action-change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-pagination-action-for-all-change` | `sf-action-for-all-change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-pagination-count` | `sf-count-request` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-pagination-change` | `sf-page-change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-pagination-size-change` | `sf-page-size-change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-pagination-selection-clear` | `sf-selection-clear` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-pagination-load-more` | `sf-show-more` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| — | `bottom` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `top-class` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `bottom-class` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `pages-label` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `total-label` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `selected-label` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `selected-count` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `page-sizes` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `show-page-size` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `show-actions` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `actions` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `action` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `action-apply-text` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `show-action-for-all` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `action-for-all` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `action-for-all-label` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `actions-label` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `action-choose-label` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `actions-region-label` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `clear-selection-label` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `sf-pagination-size-change` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `sf-pagination-selection-clear` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `sf-pagination-action-change` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `sf-pagination-action-for-all-change` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |
| — | `sf-pagination-apply` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-popover>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `surface-role` | `role` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-profile-picker>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-profile-picker-select` | `sf-profile-select` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-profile-picker-create` | `sf-profile-create` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-profile-picker-rename` | `sf-profile-rename` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-profile-picker-delete` | `sf-profile-delete` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-profile-picker-reset` | `sf-profile-reset` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-progress-bar>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `status` | `tone` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="neutral"` | `status="primary"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `text-position="top"` | `text-position="bottom"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `text-position="inline-end"` | `text-position="right"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-progress-ring>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="(no status)"` | `status="primary"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-progress-run>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `look="row"` | `look="compact"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-progress-scale>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `status` | `tone` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="neutral"` | `status="primary"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-radio>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `invalid` | `error` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-resizer>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-resizer-resize` | `sf-resize` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-segmented>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `appearance="track"` | `appearance="segmented"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance="buttons"` | `appearance="default"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `height` | `spacing` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `change` | `sf-button-group-change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `spacing` | `tightness` | 별칭으로 동작 | — |

#### `<sf-settings>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `head = search (48 / 40 / 40), close in the checks' column` | `head 45 / 41 / 37, close 8 px past the checks` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-skeleton>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `kind` | `variant` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-slider>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `dots-type="primary-container"` | `dots-type="primary-dark"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `change` | `sf-slide-change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-slider-range>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `value-display` | `label="none\|text\|tooltip"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `precision` | `decimals` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `change` | `sf-range-slider-change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `change` | `onSliderChange` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `prefix-text` | `prefix` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| — | `text-position` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | — |

#### `<sf-sortable>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-sortable-move` | `sf-sortable-intent` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-spinner>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `kind` | `variant` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `size` | `width` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `size` | `height` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `size` | `stroke-width` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `size` | `dot-radius` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `kind="arc"` | `kind="breathing"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `kind="arc"` | `kind="comet"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `kind="arc"` | `kind="dots"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-steps>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `items.state="done"` | `items.state="completed"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `items.state="ahead"` | `items.state="default"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `items="items as JSON [{label, state}]"` | `items="label::flag\|label"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `items[i].state = "error"` | `error-step` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-steps-change` | `sf-step-change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| — | `separator-icon` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | — |

#### `<sf-switch>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-field-reset` | `sf-field:reset` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-tabs>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `type="underline"` | `type="full"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `scheme="(none)"` | `scheme="outline"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `scheme="(none)"` | `scheme="link"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-tabs-change` | `sf-tab-change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| — | `scheme` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-tag>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `kind` | `type` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status` | `type` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `kind="default"` | `kind="quantity"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `height` | `spacing` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `sf-tag--appearance-outline` | `sf-tag--appearance-surface` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| `kind="checkbox"` | `kind="(none) as a toggle"` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-tag-close` | `close` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-tile-metric>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-toast>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `status` | `type` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="danger"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="error"` | `status="critical"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="neutral"` | `status="default"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `status="info"` | `status="primary"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `sf-toast--neutral` | `sf-toast--default` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `sf-toast--info` | `sf-toast--primary` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `heading` | `title` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-tooltip>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `appearance` | `type` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-tree>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `selection="one"` | `selection="single"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `selection="many"` | `selection="multiple"` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-tree-select` | `sf-tree-selection-change` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-tree-move` | `sf-tree-records-drop` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-tree-attach` | `sf-tree-files-drop` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-tree-open` | `sf-tree-item-click` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-tree-toggle` | `sf-tree-item-toggle` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-tree-item>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `kind` | `type` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| 이벤트 `sf-tree-item-open` | `sf-tree-item-click` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |
| `label` | `text` | 동작하며 `SF.deprecations`에 기록 | 2026-12-01 |

#### `<sf-view>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| `columns[].list` | `list-roles` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-view-tree` | `sf-table-tree-intent` | 별칭으로 동작 | — |
| 이벤트 `sf-view-open` | `sf-data-view-open` | 별칭으로 동작 | — |
| 이벤트 `sf-view-deleted` | `sf-data-view-deleted` | 별칭으로 동작 | — |
| 이벤트 `sf-view-answer` | `sf-data-view-answer` | 별칭으로 동작 | — |
| 이벤트 `sf-view-state` | `sf-data-view-state` | 별칭으로 동작 | — |
| 이벤트 `sf-view-tree` | `sf-data-view-tree` | 별칭으로 동작 | — |
| 이벤트 `sf-view-files-drop` | `sf-data-view-files-drop` | 별칭으로 동작 | — |
| 이벤트 `sf-view-save` | `sf-data-view-saved-view-intent` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-view-save` | `sf-view-saved-view-intent` | 동작하며 `SF.deprecations`에 기록 | 2027-01-01 |
| 이벤트 `sf-view-list-open` | `sf-data-view-list-open` | 별칭으로 동작 | — |

#### `<sf-view-properties>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-view-properties-delete` | `sf-property-view-delete-record` | 별칭으로 동작 | — |
| 이벤트 `sf-view-properties-open` | `sf-property-view-open-record` | 별칭으로 동작 | — |
| 이벤트 `sf-view-properties-close` | `sf-property-view-close` | 별칭으로 동작 | — |
| 이벤트 `sf-view-properties-open-full` | `sf-property-view-open-full` | 별칭으로 동작 | — |
| 이벤트 `sf-view-properties-saved` | `sf-property-view-saved` | 별칭으로 동작 | — |
| 이벤트 `sf-view-properties-failed` | `sf-property-view-failed` | 별칭으로 동작 | — |
| 이벤트 `sf-view-properties-open` | `sf-property-view-open` | 별칭으로 동작 | — |
| 이벤트 `sf-view-properties-delete` | `sf-property-view-delete` | 별칭으로 동작 | — |
| 이벤트 `sf-view-properties-created` | `sf-property-view-created` | 별칭으로 동작 | — |
| 이벤트 `sf-view-properties-cancel` | `sf-property-view-cancel` | 별칭으로 동작 | — |
| 이벤트 `sf-view-properties-state` | `sf-property-view-state` | 별칭으로 동작 | — |
| 이벤트 `sf-view-properties-address-copy` | `sf-property-view-address-copy` | 별칭으로 동작 | — |
| 이벤트 `sf-view-properties-favourite` | `sf-property-view-favourite` | 별칭으로 동작 | — |
| — | `unplaced-hint-text` | 제거됨. 동작 없이 `SF.deprecations`에 기록 | — |
| — | `panel-width` | 이전 형식. 호환성을 위해 읽고 `SF.deprecations`에 기록 | 2027-01-01 |

#### `<sf-view-table>`

| 이름 | 이전 이름 | 상태 | 제거 기준일 |
|:---|:---|:---|:---|
| 이벤트 `sf-view-table-select` | `sf-port-output` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-apply` | `sf-table-action-intent` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-save` | `sf-table-column-settings-change` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-create` | `sf-table-create-intent` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-query` | `sf-table-query-intent` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-refresh` | `sf-table-retry` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-expand` | `sf-table-tree-toggle` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-load-more` | `sf-table-tree-more` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-move` | `sf-table-rows-reorder` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-save` | `sf-table:column-settings-change` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-save` | `onColumnSettingsChange` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-search-change` | `onSearchEnd` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-template-save` | `onTemplateSave` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-filter-change` | `onFilterUpdate` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-select` | `sf-table-select` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-apply` | `sf-table-apply` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-save` | `sf-table-save` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-column-settings-reset` | `sf-table-column-settings-reset` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-create` | `sf-table-create` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-filter-change` | `sf-table-filter-change` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-query` | `sf-table-query` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-refresh` | `sf-table-refresh` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-search-change` | `sf-table-search-change` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-sort-change` | `sf-table-sort-change` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-template-delete` | `sf-table-template-delete` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-template-save` | `sf-table-template-save` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-template-select` | `sf-table-template-select` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-toolbar-action` | `sf-table-toolbar-action` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-reference-open` | `sf-table-reference-open` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-expand` | `sf-table-expand` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-load-more` | `sf-table-load-more` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-rows-drag` | `sf-table-rows-drag` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-move` | `sf-table-move` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-cell-set` | `sf-table-cell-set` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-view-change` | `sf-table-view-change` | 별칭으로 동작 | — |
| 이벤트 `sf-view-table-window` | `sf-table-window` | 별칭으로 동작 | — |

## 함께 보기

- [페이지에서 사용하기](/ko/guide/smart-components/page/) — 요소에서 이벤트가 나타나는 방식
- [서버 데이터](/ko/guide/smart-components/data/) — 호스트 응답과 상태
- [검사](/ko/guide/smart-components/quality/) — 이름 검사