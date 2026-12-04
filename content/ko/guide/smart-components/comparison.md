---
title: "이전 구조와의 비교"
description: "SfBaseElement 기반 클래스와 smart.manifest.json 매니페스트를 쓰던 SIMAI Framework 스마트 컴포넌트의 개념이 현행 표준에서 무엇에 해당하는지 표로 정리합니다."
---

# 이전 구조와의 비교

표준이 도입되기 전의 스마트 컴포넌트는 `SfBaseElement`을 상속한 클래스와 작성자가 직접 작성한 `smart.manifest.json` 매니페스트로 이루어졌습니다. 아래 표에서 기존 개념이 현행 표준의 어디에 해당하는지 확인할 수 있습니다. SIMAI Framework 릴리스 쌍마다 한 계열씩 전환해 `ui-8e0b5505db8f`~`ui-363de49bdfa8` 릴리스에 걸쳐 모든 스마트 컴포넌트의 전환을 마쳤습니다. `ui-e84590925e63` 릴리스부터는 모든 스마트 컴포넌트가 형식 1.4의 폴더를 사용합니다. 이전 이벤트 및 메서드 이름은 별칭으로 계속 사용할 수 있습니다. 기한은 [이름과 공통 용어](/ko/guide/smart-components/names/)를 참조하세요.

새 컴포넌트는 첫 릴리스부터 표준을 따릅니다. 매니페스트가 아직 없는 컴포넌트에는 전환 기간 동안 어댑터가 인터페이스를 제공합니다. 어댑터의 역할은 여기에 한정됩니다.

## 구조와 인터페이스

| 이전 개념 | 현행 표준 | 관련 문서 |
|:---|:---|:---|
| HTML 속성과 객체 프로퍼티(`static props`, `inputs`) | **설정**(`settings`)과 **값**(`values`)으로 구분합니다. 사용자가 변경하는 값은 `values`에서 한 번만 지정합니다. | [컴포넌트 모델](/ko/guide/smart-components/model/) |
| 컴포넌트 상태 | 값을 외부에 제공하며 보이는 상태는 호스트 속성 `host-states`로 표현합니다. | [마크업과 템플릿](/ko/guide/smart-components/markup/#상태를-마크업에-반영하기) |
| 공개 메서드(`methods`) | **액션**(`actions`)은 `applied` 또는 `refused`을 반환합니다. 메서드는 자동 생성하며 읽기 전용 메서드는 없습니다. | [컴포넌트 모델](/ko/guide/smart-components/model/#액션과-실행-결과) |
| `SfBaseElement` 기반 클래스와 `index.js`, `rule.js`, `meta.mjs` | 한 폴더에 사람이 작성하는 다섯 파일을 둡니다. `component.json`, `examples.json`, `js/` 폴더가 딸린 `index.js`, `lang/<언어>.json` 및 `docs.md`입니다. 로더 규칙과 레지스트리 등은 빌드에서 생성합니다. | [컴포넌트 폴더와 매니페스트](/ko/guide/smart-components/folder/) |
| 재정의할 메서드(`onConnected`, `beforeRender` 등) | `behaviour.js`에 계산된 값과 액션 코드를 둡니다. 렌더링 이벤트는 기본 이벤트만 사용합니다. | [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스) |
| Lit 템플릿과 `templateContext()` | 표준의 목표는 `{{…}}`, `:attr`, `@event`, `if`, `each … key`를 사용하는 **HTML 템플릿**을 빌드에서 Lit으로 컴파일하는 것입니다. 현재 대부분의 컴포넌트는 JavaScript로 마크업을 렌더링합니다(`js/templates/`). | [마크업과 템플릿](/ko/guide/smart-components/markup/) |
| 외부 템플릿(`template="compact"`) | 컴포넌트 폴더의 `template.<이름>.html`. 템플릿에는 배치에 따라 이름을 붙입니다. | [외형](/ko/guide/smart-components/look/) |
| 기본 요소의 공개 `refresh(reason)`, `set()`, `state` | 어휘의 액션 이름 `refresh`를 확보하기 위해 `rerender`, `assign` 및 비공개 `#state`으로 이름을 변경하고 별칭을 제공합니다. | [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스) |
| 태그의 자식에서 가져오는 슬롯 | 콘텐츠를 복사하지 않고 배치합니다. 슬롯에 `accepts` 및 `each`를 지정할 수 있습니다. | [슬롯](/ko/guide/smart-components/slots/) |
| 코드 도착 전의 초기 형태와 스켈레톤 | 예제마다 정적 마크업을 제공하고 한 프레임 안에 인계합니다. | [마크업과 템플릿](/ko/guide/smart-components/markup/#정적-마크업) |
| 컴포넌트 버전과 화면 호환성 | 레지스트리와 잠금 파일에 **계약 지문**을 기록합니다. 역할은 `part@<주 버전>`을 고정할 수 있으며 사용하는 인터페이스 항목이 바뀌면 로드 시 구성 요소를 거부합니다. | [컴포넌트 폴더와 매니페스트](/ko/guide/smart-components/folder/#계약-지문) |
| 컴포넌트가 직접 해제하는 핸들러와 타이머 | **인스턴스 범위**. 시작한 작업을 모두 취소 신호에 연결해 인스턴스와 함께 종료합니다. | [복합 컴포넌트](/ko/guide/smart-components/assemblies/#인스턴스-범위) |
| 도구로 매니페스트 저장 | 새 파일은 표준 형식으로 저장하고 기존 파일은 바이트를 보존합니다. AI가 수정할 때는 JSON Patch를 사용합니다. | [컴포넌트 폴더와 매니페스트](/ko/guide/smart-components/folder/#매니페스트-저장-형식), [AI용 안내](/ko/guide/smart-components/ai/#매니페스트에-패치-적용하기) |

## 이벤트

| 이전 개념 | 현행 표준 | 관련 문서 |
|:---|:---|:---|
| 콜론이 있는 이벤트(`sf-menu:navigate`, `modal:after-close`) | `<태그>-<동사>` 및 `<태그>-<동사>ed`를 사용합니다. 이전 이름은 기한이 있는 별칭입니다. | [이름과 공통 용어](/ko/guide/smart-components/names/#이벤트-이름) |
| 매니페스트의 이벤트 이름을 DOM 이름으로 사용(`events.sf-modal-closed`) | 이벤트는 동사(`closed`)로 선언하고 DOM 이름은 빌드에서 도출합니다. | [페이지에서 사용하기](/ko/guide/smart-components/page/#이벤트-이름) |
| `-intent` 접미사(`sf-table-query-intent`) | 어휘의 동사(`sf-view-table-query`, `sf-view-table-apply`) | [이름과 공통 용어](/ko/guide/smart-components/names/#컴포넌트-자체의-동사) |
| `change` 규약 | `change`은 사용자의 변경만 알립니다. 외부에서 일어난 변경은 `data.<키>`로 수신합니다. | [페이지에서 사용하기](/ko/guide/smart-components/page/#change-이벤트) |
| `modal:before-close` 및 기타 사전 이벤트 | 거부 가능한 요청 `<태그>-close {reason, unsaved}` | [창과 패널](/ko/guide/smart-components/layers/#닫기-요청과-사유) |
| `sf-connected`, `sf-before-render`, `sf-disconnected` 단계 | 기본 이벤트 `sf-props-change`, `sf-updated`, `sf-after-render`, `sf-component-error`를 사용합니다. 단계를 복제하는 자체 이벤트를 만들지 않습니다. | [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스) |
| `data-sf-modal-*`, `data-sf-drawer-*` | `data-sf-action="<id>.<액션>"` 버튼 하나 | [페이지에서 사용하기](/ko/guide/smart-components/page/#data-sf-action-버튼) |

## 복합 컴포넌트와 데이터

| 이전 개념 | 현행 표준 | 관련 문서 |
|:---|:---|:---|
| 복합 컴포넌트(`kind: "composite"`) | **복합 컴포넌트**(`kind: "assembly"`). 역할별 구성 요소, 단일 소유자의 데이터 및 규칙으로 구성합니다. | [복합 컴포넌트](/ko/guide/smart-components/assemblies/) |
| 프로젝트 코드 없는 컴포넌트 연결, `composition` | `roles`과 `bind`로 상태를 연결합니다. 이벤트 시점에는 ‘언제 → 조건 → 실행’ 방식의 `rules`을 사용합니다. | [규칙](/ko/guide/smart-components/rules/) |
| 중첩 요소의 이벤트 버블링 | 구성 요소의 이벤트는 복합 컴포넌트 경계에서 멈추며 `emit`만 외부로 전달합니다. | [복합 컴포넌트](/ko/guide/smart-components/assemblies/#경계-외부로-전달되는-항목) |
| 제품별 컴포넌트 패키지(소유자 접두사) | SIMAI 컴포넌트는 SIMAI Framework와 그 세트(view, chat, mail, editor, effects, chart, pro)에서 개발하며 같은 `sf-` 접두사를 사용합니다. 제품의 화면은 복합 컴포넌트입니다. 파트너 또는 프로젝트는 자체 접두사로 패키지를 배포하고 인터페이스를 통해 복합 컴포넌트에 연결합니다. | [컴포넌트 폴더와 매니페스트](/ko/guide/smart-components/folder/#컴포넌트-개발-위치), [파트너 및 프로젝트 패키지](/ko/guide/smart-components/packages/) |
| 프로젝트 코드의 계산과 플래그 | 허용된 읽기와 조건으로 **파생 키**를 만들고 `append` 및 `remove` 단계를 사용합니다. 그 밖의 로직은 구성 요소 코드에 둡니다. | [복합 컴포넌트](/ko/guide/smart-components/assemblies/#파생-키), [규칙](/ko/guide/smart-components/rules/) |
| 스타일로 필드 숨기기 | `if`은 구성 요소를 DOM, 폼 및 검증에서 제외합니다. `hidden`는 DOM에 남겨 두고 내부 필드를 비활성화합니다. | [복합 컴포넌트](/ko/guide/smart-components/assemblies/#구성-요소-표시와-숨기기) |
| 변경 실패 후 호스트의 거부 처리 | `otherwise` 분기는 `{"outcome": "answer"}`, `"reason"` 또는 `"message"` 읽기로 결과를 가져옵니다. `from`는 이벤트를 읽습니다. | [규칙](/ko/guide/smart-components/rules/#대체-분기에서-읽을-수-있는-값) |
| 여러 이벤트에 하나의 핸들러 사용 | `on`에 트리거 목록을 지정합니다. `from`는 공통 필드만 읽습니다. | [규칙](/ko/guide/smart-components/rules/#트리거) |
| 코드로 만드는 알림 또는 질문 문구 | 규칙은 코드와 수량을 전달하고 어휘 파일의 `roles.<역할>.words`에 복수형을 포함한 문구를 둡니다. | [언어](/ko/guide/smart-components/language/#규칙에서-코드로-전달하는-문구) |
| 선택지·탭·열의 레이블을 설정에 지정 | 매니페스트에는 `value`과 `key`만 지정합니다. 문구는 어휘 파일의 `roles.<역할>.items` 및 `roles.<역할>.columns`에 둡니다. | [언어](/ko/guide/smart-components/language/#고정-목록의-레이블) |
| 메서드로 레코드 목록에서 탭 생성 | 컨테이너 패널 안의 레코드별 역할이 패널을 반복합니다. 컨테이너는 같은 목록을 받습니다. | [복합 컴포넌트](/ko/guide/smart-components/assemblies/#컨테이너-패널-내부) |
| 응답 대기 중 재전송 | `concurrency` 설정 하나에서 `parallel`, `queue`, `drop`, `latest` 중 하나를 선택하고 `timeout` 및 `retry`을 지정합니다. 결과는 `cancelled`입니다. | [규칙](/ko/guide/smart-components/rules/#동시-실행) |
| 생성 중인 채팅 답변과 파일 업로드(`upsert`, `file-complete`) | `begun`, `chunk`, `completed`, `failed`, `cancelled`로 구성된 같은 스트림 수명 주기와 레코드 키 `growing`을 사용합니다. | [서버 데이터](/ko/guide/smart-components/data/#스트림) |
| 일반 `<form>`으로만 전체 폼 검증 | 복합 컴포넌트를 폼으로 사용합니다. `form.aggregates`이 `valid`, `value`, `check-validity` 및 `reset`를 제공합니다. | [폼 필드](/ko/guide/smart-components/forms/#여러-필드를-폼으로-묶기) |
| Recipe와 Document를 별도 조립 모델로 사용 | 조립 모델은 복합 컴포넌트 하나입니다. Recipe와 Document는 복합 컴포넌트로 컴파일하거나 저장 형식으로만 사용합니다. | [복합 컴포넌트](/ko/guide/smart-components/assemblies/#하나의-조립-모델) |
| 호스트 포트와 의도 | 매니페스트의 `port`과 생성된 어댑터를 사용합니다. **소스** `sf-source`가 데이터를 가져오며 호스트는 **네 가지 응답**을 제공합니다. | [서버 데이터](/ko/guide/smart-components/data/) |
| 각 컴포넌트에 수동으로 전달하는 포트 | 최상위 복합 컴포넌트에 `connect-port`을 한 번 전달하면 런타임이 깊이에 관계없이 모든 하위 구성 요소에 포트를 전달합니다. | [서버 데이터](/ko/guide/smart-components/data/#복합-컴포넌트-내부의-포트) |
| 목록 요청: 뷰, 정렬, 페이지 | 키 `saved-view`, `[{key, direction}]` 목록 형태의 `sort`, 숫자 `page` 및 `page-size`를 사용합니다. 이전 형식은 2026-12-01까지 별칭으로 허용합니다. | [이름과 공통 용어](/ko/guide/smart-components/names/#화면-키) |
| 닫힌 탭 안에서 데이터 다시 읽기 | 닫힌 컨테이너 안의 실행 중인 구성 요소는 읽기를 보류했다가 열릴 때 한 번 읽습니다. | [첫 프레임과 지연 로딩](/ko/guide/smart-components/first-paint/) |
| 데이터 상태(`populated` 등) | 어휘의 일곱 상태를 사용합니다. `populated` 대신 `ready`을 씁니다. | [서버 데이터](/ko/guide/smart-components/data/#일곱-가지-데이터-상태) |
| 개인 뷰(`persistence.view_preference`) | 컴포넌트는 매니페스트의 `persistence.view_preference`을 유지합니다. 복합 컴포넌트의 키에는 `"persist": "local"` 또는 `"host"` 플래그를 지정합니다. | [복합 컴포넌트](/ko/guide/smart-components/assemblies/#이력과-저장) |
| 속성 타입별 필드와 표 셀 | 값을 표시할 때는 클래스 기반 마크업을, 편집할 때만 스마트 요소를 사용합니다. 셀에 쓸 때는 `settle`을 기다립니다. | [레코드: 행과 노드](/ko/guide/smart-components/entries/) |

## 매니페스트 `smart.manifest.json` → `component.json`

| 이전 | 현행 표준 |
|:---|:---|
| `inputs`(JSON 스키마) | `settings` 및 `values` |
| `events` | 어휘에 따른 이름을 사용하는 `events` |
| `methods` | `actions`. 읽기 전용 메서드는 제거합니다. |
| `state.machines` | 데이터 컴포넌트에는 데이터 상태 `state`, 필드에는 호스트 속성으로 표현한 표시 상태(`at-min`, `inherited`) |
| `persistence` | 키의 `persist` |
| `composition` | `roles` 및 `bind`. `uses`은 빌드에서 도출합니다. `declarative.slots` → `slots`, `declarative.host_port` → `port` |
| `capabilities`, `tags`, `reuse_mode`, `lifecycle` | `catalogue.json` 카탈로그 |
| `provenance`, `runtime_pair` | 빌드 잠금 파일 |
| Studio용 데이터 | `examples.json` |
| `readiness` | 표준 검사 |
| `contracts.*`(자유 텍스트) | `docs.md` 또는 예제 |
| `accessibility.keyboard`, `accessible_name` | 액션 및 `accessibility.name.from`를 포함한 `accessibility.keys` |
| 입력 설정으로 쓰던 `aria-label`, `role` | 설정 대신 호스트 속성 사용 |
| 숫자를 담은 문자열 설정(`min`, `max`, `step`, `heading-level`) | `integer`, `min`, `max` 및 `step`가 있는 `number` |
| 구성 요소의 키보드용 `keys` | `keyboard`. `keys`는 복합 컴포넌트의 데이터만 가리킵니다. |
| 자유 형식의 부수 효과 | `side-effects` |
| 최상위 `announces` | `accessibility.announces` |
| `security`, `ownership`, `presentation`, `ai_guidance` | 그대로 유지 |

폴더 형식 1.4에서는 `smart.manifest.json`을 직접 작성하지 않습니다. 빌드에서 `component.json`, `examples.json` 및 `lang/`을 이용해 이 파일과 함께 `rule.js`, `aliases.json`, `meta.mjs`, Studio 파일 및 `probe.json`를 생성합니다.

스크립트로 이전 형식의 매니페스트를 변환합니다. 자동으로 대응시키지 못한 항목을 컴포넌트별로 나열하고 변환한 매니페스트를 검사합니다. [컴포넌트 폴더와 매니페스트](/ko/guide/smart-components/folder/)를 참조하세요.

## 현재 배포본의 알려진 차이

표준에는 배포본이 아직 표준을 충족하지 못하는 부분이 나와 있습니다. 해당 계열을 이전하면서 각각 수정합니다.

이미 해결되어 표에서 제거된 항목은 다음과 같습니다.

- 코어는 페이지 전체를 숨기지 않으며 요소를 정적 자식 옆에 중복 렌더링하지 않습니다. 공통 기반에서 마크업을 인계합니다(simai/ui-source#39, #40, 릴리스 `ui-133dc02b833d`).
- `sf-tree`은 코드에 따라 클래스 기반 행으로 레코드를 평면 렌더링합니다. 표시 대상이 300건을 넘으면 현재 창의 행만 렌더링합니다(simai/ui-source#43, `sf-tree` 2.0, 릴리스 `ui-363de49bdfa8`).
- `sf-view-properties`은 레코드당 버전 하나를 유지하며 `group.load`로 섹션을 읽습니다(이전 항목 25 및 35, 릴리스 `ui-dde3ef154c34`의 포트 1.15.0, ui-pro `c6f3cfc`).
- 거짓인 `if` 아래에 있거나 닫힌 컨테이너에 있거나 `start`가 `opened` 또는 `visible`인 구성 요소는 코드를 로드하지 않습니다. `sf-view-properties` 필드 편집기는 지연 로드합니다(simai/ui-source#47, 릴리스 `ui-6d7ee4232223`, ui-pro `41956dc`).
- 모든 스마트 요소에 기본 액션 `connect-port`이 있으며 `SF.Assembly`가 포트를 구성 요소까지 전달합니다(릴리스 `ui-8ae9162049f4`).
- 검사 36은 후보 빌드에서 브라우저로 수행합니다. 제거된 컴포넌트가 핸들러, 타이머 및 요청을 남기지 않아야 합니다(이전 항목 36, 릴리스 `ui-5b5b8543358e`).
- 코드 도착 전에는 페이지에서 지정한 경계만 유지하고 자체 스타일 도착 후 렌더링합니다. 로더는 메인 스레드를 50ms 넘게 점유하지 않습니다(테스트 환경 25, 릴리스 `ui-f528fb4a3c0a`).
- 복합 컴포넌트마다 요소 계층을 복사하지 않고 페이지에서 하나의 스마트 요소 런타임을 공유합니다(릴리스 `ui-1fe369009512`).
- 요소에 선언한 포트를 이용해 컴포넌트 코드가 도착하기 전에 코어가 첫 행을 요청합니다(`SF.EarlyPort`, 릴리스 `ui-9d72994c3163`).
- `smart.manifest.json` 레지스트리 항목은 빌드에서 생성하므로 `component.json`와 일치합니다(표준 1.4, 릴리스 `ui-e84590925e63`부터 SIMAI Framework의 모든 스마트 컴포넌트).

남아 있는 항목은 다음과 같습니다.

| 항목 | 관련 작업 |
|:---|:---|
| `sf-modal`이 `outerHTML`로 슬롯 콘텐츠를 복사해 페이지의 핸들러가 사라집니다. | simai/ui-source#42 |
| 카운터에서 만든 식별자가 클래스 기반 필드와 스마트 필드에서 겹칩니다. | simai/ui-source#41 |
| 레이어 목록이 세 개이며 z-index 기준이 두 개입니다. | simai/ui-source#36, #37 |
| `sf-view-table`이 행마다 100개가 넘는 노드를 그리며 윈도잉을 지원하지 않습니다. | simai/ui-pro#2 |
| `sf-switch` 설명이 이름에 포함됩니다. `sf-menu`의 `Escape`가 모든 레이아웃에 선언되어 있습니다. | simai/ui-source#44 |
| `SF.language.use`이 `[lang]`에 우선하며 복수형이 없고 릴리스 쌍이 어휘 파일을 배포하지 않습니다. | simai/ui-source#45 |
| `body` 안의 `sf-modal`이 호스트 언어, 테마 및 변수를 잃습니다. 활성 `sf-switch`의 색상은 역할 토큰만 사용합니다. | simai/ui-source#46 |
| 활성 `sf-switch`에 `value`가 없으면 폼에 `on` 대신 빈 문자열을 보냅니다. | simai/ui-source#38 |
| 액션으로 설정한 필드 오류가 색상만 바꾸고 폼 제출을 막지 않습니다. | 표준의 A2 시나리오 |
| 일부 설정이 프로토타입 이름(`aria-label`, `title`, `role`, `blur`, `prefix`, `spellcheck`)을 사용합니다. `aria-label` 및 `role`은 설정에서 제거하며 나머지는 별칭을 유지해 이름을 변경합니다. | 이전 항목 26 |
| 매니페스트 변환기가 이벤트 키로 DOM 이름을 씁니다. 동사로 전환합니다. | 이전 항목 27 |
| `keys`(키보드), 부수 효과 및 `announces` 필드가 이전 위치에 있습니다. 이전 형식은 1.4.0까지 경고와 함께 읽습니다. | 이전 항목 28 |
| 일부 설정은 숫자를 문자열로 보관합니다. `number`으로 바꿉니다. | 이전 항목 29 |
| 일부 컴포넌트 문서에는 `docs.md` 외에 두 번째 본문이 있습니다. 참조 문서는 후보 빌드 대신 릴리스에서 생성합니다. | 이전 항목 30 |
| `sf-message-log`이 응답 조각마다 메시지 노드를 교체하면서 포커스가 `body`로 이동합니다. 피드는 메서드로만 설정할 수 있습니다. | 이전 항목 31 |
| `sf-chat-composer`은 제품에서 개발되었습니다. 해당 이벤트 `sf-chat-send`와 `sf-chat-stop`을 각각 `sf-chat-composer-submit`와 `sf-chat-composer-stop`로 바꿉니다. | 이전 항목 32 |
| Studio가 매니페스트를 열지 못하며 한 번 저장하면 `id`, `version`, `family`, 역할 이름, ‘자동’ 표시 및 어휘 파일의 일부가 사라집니다. | 이전 항목 33 |
| 모든 태그를 같은 요소 레지스트리에 정의하므로 한 페이지에 같은 태그의 두 주 버전을 함께 사용할 수 없습니다. | 이전 항목 34 |
| ui-admin은 각 컴포넌트에 포트를 직접 전달하고(`setHostPort`) `sf-host-port-request`에 직접 응답합니다. 복합 컴포넌트 런타임은 포트 전달, 패널 반복, 읽기 지연 및 코드별 문구 표시를 담당합니다. | 이전 항목 37 |
| 데이터 뷰 포트 1.12는 호스트가 확인을 요청해도 일괄 `bulk.apply_selected`에 `confirm`을 허용하지 않습니다. 포트 1.13.0에서 필드를 추가합니다. | simai/ui-source#48, 이전 항목 38 |
| `sf-view-properties`은 `saved`를 알리지 않고 닫힌 상태가 될 수 없어 페이지가 직접 패널을 생성하고 제거합니다. | simai/ui-pro#4, 이전 항목 39 |
| ui-admin 테스트 환경에서 시작 시 목록을 두 번 갱신합니다. 참조 호스트는 사유에 하이픈을 사용하고 Larena는 밑줄을 사용합니다. 참조 호스트가 `record.delete`에 응답하지 않습니다. | simai/ui-admin#1, 이전 항목 40 |
| `view` 키가 예약된 이름을 사용하며 정렬은 `{field, dir}`로 기록되어 있습니다. | 이전 항목 41 |
| `sf-tabs`은 `setItems` 메서드로 항목을 받고 `items`을 문자열로 선언합니다. `sf-modal`와 `sf-toast`는 `code` 및 `count`을 받지 않습니다. | 이전 항목 42 |
| 구성 요소 카탈로그의 일부 이벤트는 DOM 이름을 사용하고, 일부 이벤트 필드는 요소 자체를 보관합니다. 일부 설정은 호스트 속성이며 일부 항목은 프로토타입 이름을 사용하고 여러 문자열 설정에는 목록이 들어 있습니다. 스트림 사실 이벤트 `started`을 `begun`라고 부릅니다. | 이전 항목 43 |
| 구성 요소의 문자열 설정에 사용자 문구가 있습니다. 기본 문구는 어휘 파일의 `runtime`로 옮깁니다. `sf-source` 대체 요소는 `page`을 객체로 받았습니다. | 이전 항목 44 |

## 표준에서 아직 결정하지 않은 사항

다음 사항은 표준 1.3.12에서 결정하지 않았으며 이 표준의 범위에 답이 포함되지 않습니다.

- SIMAI Framework 릴리스 쌍에 대한 ui-pro의 주 버전
- 조립 문서 값 타입과 키 타입의 대응표. 방향은 정해졌으며 Docara 또는 Larena가 첫 문서를 컴파일할 때 표를 작성합니다.
- `sf-source` 이후의 동작 컴포넌트. `sf-form-state`(레이어의 `unsaved`이 읽는 ‘폼 변경됨’ 키) 및 단축키
- 행의 개별 키를 낙관적으로 변경할 때 Studio 검증 바에서 롤백하는 방법
- 한 페이지에 있는 같은 태그의 두 주 버전에 대한 정적 마크업
- `debounce` 이외의 바인딩 연산자 및 허용 목록 이외의 읽기. 각각 테스트 환경에서 필요성이 입증되어야 추가합니다.
- `do` 단계는 규칙에 아무것도 반환하지 않습니다. 호스트 확인의 요약과 지문은 소스 값으로 규칙에 전달됩니다. `ask`에서처럼 `do`에 선택적 `answer`를 두면 소스 인터페이스에서 이 항목들을 제거할 수 있습니다.
- `persist: "host"`의 연결 방식. 브라우저 대신 호스트가 설정을 보관하려면 무엇을 제공해야 하는가?
- 복합 컴포넌트 자체가 레이어인 경우 `layer`을 선언해 공통 레이어 스택에 참여하는가?
- 매니페스트에 지정한 `docs.md`, 레이아웃, 어휘 파일 등이 실제로 존재하는지 검사
- 트레이트의 문구. `field-inherit@1`이 여섯 필드에 문구 설정 `inherited-text` 및 `reset-label`을 제공할 때 트레이트 인터페이스에서 그 문구를 별도로 나열해야 하는지는 아직 정해지지 않았습니다.

## 함께 보기

- [스마트 컴포넌트](/ko/guide/smart-components/) — 이 장의 첫 페이지
- [이름과 공통 용어](/ko/guide/smart-components/names/#이전-이름의-별칭) — 이전 이름의 별칭과 지원 기한