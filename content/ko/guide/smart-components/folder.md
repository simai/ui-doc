---
title: "컴포넌트 폴더와 매니페스트"
description: "스마트 컴포넌트의 개발 위치와 폴더 구조, 작성자가 관리하는 파일과 빌드 산출물, 예약 이름, 매니페스트 저장 형식, 인터페이스 지문 및 예제 파일을 설명합니다."
---

# 컴포넌트 폴더와 매니페스트

컴포넌트 작성자는 어떤 저장소와 파일에서 작업해야 할까요? 이 문서에서는 폴더 구조와 전체 `component.json` 예제를 살펴보고, 매니페스트를 저장할 때 지켜야 할 형식과 빌드가 인터페이스 변경을 추적하는 방법을 설명합니다.

## 컴포넌트 개발 위치

계층 간 의존성은 위에서 아래로 향합니다.

:::diagram {engine=mermaid title="컴포넌트 계층과 의존 방향: 제품은 세트와 프레임워크를 사용하고 세트는 프레임워크에 의존합니다"}
flowchart TB
    products["제품 및 참조 애플리케이션"]
    partners["파트너 및 프로젝트 패키지"]
    sets["컴포넌트 세트: view, chat, mail, editor, effects, chart, pro"]
    framework["SIMAI Framework 기본 블록"]
    products -->|사용| sets
    products -->|사용| framework
    partners -->|의존| sets
    sets -->|의존| framework
:::

제품에는 Larena, Bitrix 솔루션, 메일, 채팅이 있고 참조 애플리케이션에는 ui-admin과 ui-chat이 있습니다. SIMAI Framework의 라이선스는 Apache-2.0입니다.

- SIMAI 컴포넌트는 SIMAI Framework와 [컴포넌트 세트](/ko/sets/)(view, chat, mail, editor, effects, chart, pro)에서 개발합니다. 이곳의 컴포넌트만 `sf-` 접두사를 사용합니다.
- 제품이나 참조 애플리케이션은 자체 세트를 만들지 않습니다. 필요한 컴포넌트가 없으면 해당 세트에 추가하고 기본 컴포넌트는 SIMAI Framework에서 개발합니다.
- 제품 화면은 기존 컴포넌트로 구성한 **조립체**로 제품에서 정의합니다. 화면마다 새 태그를 만들지 않습니다. 재사용할 가치가 있는 화면은 컴포넌트로 만들어 세트로 옮깁니다.
- 세트는 SIMAI Framework에 의존하며 프레임워크는 상위 계층에 의존하지 않습니다.
- 파트너나 고객 프로젝트는 자체 접두사로 패키지를 배포할 수 있습니다. 이 패키지가 프레임워크 또는 세트에 의존합니다. [파트너 및 프로젝트 패키지](/ko/guide/smart-components/packages/)

## 컴포넌트 디렉터리

컴포넌트 하나는 접두사를 뺀 태그 이름의 폴더에 둡니다. 예를 들어 `sf-button`은 `button/`에 둡니다. 표준 1.4에서는 작성자가 **다섯 가지 파일**을 관리하고 나머지를 빌드에서 생성합니다.

:::diagram {engine=mermaid title="형식 1.4의 컴포넌트 폴더: 작성자가 관리하는 파일과 빌드에서 생성하는 파일"}
flowchart LR
    subgraph authored["작성자가 관리"]
        direction TB
        manifest["component.json — 계약"]
        examples["examples.json — 예제"]
        code["index.js 및 js — 코드"]
        words["lang — 언어별 문구"]
        text["docs.md — 문서 본문"]
    end
    build(["빌드"])
    subgraph generated["빌드에서 생성"]
        direction TB
        rule["rule.js 및 aliases.json"]
        registry["smart.manifest.json 및 meta.mjs"]
        studio["studio.fixture.json 및 studio.scenario.json"]
        probe["probe.json"]
        snapshots["static — 초기 화면 스냅샷"]
    end
    manifest ~~~ examples ~~~ code ~~~ words ~~~ text
    rule ~~~ registry ~~~ studio ~~~ probe ~~~ snapshots
    authored --> build
    build --> generated
:::

**작성자가 관리하는 파일**

| 파일 | 내용 |
|:---|:---|
| `component.json` | 컴포넌트 계약의 원본인 매니페스트. 로더 관계(`relations`), 이전 이름의 별칭(`aliases`), 로더 규칙(`x-rule`), 아직 레지스트리에서만 사용하는 정보(`x-registry`)도 여기에 둡니다. |
| `examples.json` | `{"examples": […]}` 형식의 예제, 스튜디오용 예제(`studio`), 적합성 검사용 페이지(`pages`) |
| `index.js` 및 `js/` 폴더 | 요소의 동작 및 템플릿 코드 |
| `lang/<언어>.json` | 사용자에게 표시하는 문구. 언어별로 파일을 하나씩 둡니다. |
| `docs.md` | 문서 언어로 작성한 본문 한 편 |

SIMAI Framework의 클래스와 토큰만으로 표현할 수 없는 스타일은 별도의 `scss/` 폴더에 둡니다. 스냅샷에서 자동 생성한 스켈레톤이 실제 화면과 맞지 않을 때만 `skeleton.html`을 직접 작성합니다. 현재 이 예외에 해당하는 컴포넌트는 `sf-profile-picker`입니다.

**빌드에서 생성하는 파일**

| 파일 | 입력 | 사용처 |
|:---|:---|:---|
| `rule.js` | `relations`, `x-rule` | 로더 |
| `aliases.json` | `aliases` | 날짜가 지정된 이전 이름의 별칭 |
| `smart.manifest.json` | `component.json`, `lang/`, `rule.js` | 레지스트리. 이 사이트의 참조 문서, 스튜디오 카탈로그, ui-vscode의 편집기 도움말에 쓰입니다. |
| `meta.mjs` | 설정과 해당 문구 | 스튜디오의 속성 설명 |
| `studio.fixture.json`, `studio.scenario.json` | `studio` 예제 | 스튜디오 |
| `probe.json` | `pages`에 지정한 적합성 검사용 페이지 | 브라우저 적합성 검사 |
| `static/<템플릿>/<예제>.html`, `static/sheets.json` | 브라우저에서 캡처한 예제 | 초기 화면. [빌드 시 스냅샷 생성](/ko/guide/smart-components/first-paint/#빌드-시-스냅샷-생성) |

- 현재 생성 파일도 소스와 같은 폴더에 두고 함께 커밋합니다. 빌드 검사는 각 파일을 다시 생성한 결과와 비교해 차이가 있으면 실패하므로 직접 수정하지 않습니다.
- 생성기는 simai/ui-source의 `scripts/generate-component-files.mjs`입니다. `--check`는 비교만 하고 `--write`는 결과를 기록합니다. 패키지의 폴더를 대상으로 실행하려면 `--package`를 사용합니다.
- 외형이 달라졌을 때는 명령 하나로 초기 화면 스냅샷을 다시 생성합니다. [작성자 지침](/ko/guide/smart-components/authors/)

조립체에는 `layout.<이름>.html` 레이아웃 파일과 매니페스트의 `rules` 항목이 추가됩니다.

문서 페이지에는 `docs.md` 본문에 이어 자동 생성한 참조 문서와 예제가 표시됩니다. 같은 설명을 별도 파일에 다시 작성할 필요가 없습니다.

진입점 역할만 하려고 다른 파일을 가져오는 전용 파일도 두지 않습니다.

**파일 수를 줄인 이유.** 참조 문서, 스튜디오, 브라우저 검사가 계약을 따로 관리하던 형식 1.3에서는 레지스트리와 `component.json`이 달라졌습니다. `sf-button`의 `press` 이벤트, `sf-tree` 2.0의 이벤트 여섯 개, `sf-view-table`의 목록 설정 열세 개가 누락되어 문서와 스튜디오 카탈로그, 편집기 도움말에도 표시되지 않았습니다. 1.4에서는 같은 원본에서 생성합니다. `sf-button` 작성자가 관리하는 계약 파일은 12개에서 5개로, 줄 수는 1,728줄에서 1,189줄로 줄었고 `sf-tree`의 계약 파일은 11개에서 5개로 줄었습니다.

**현재 구현 상태.** SIMAI Framework의 모든 스마트 컴포넌트는 형식 1.4를 사용하며 각 생성 파일을 바이트 단위까지 동일하게 재현할 수 있습니다. 마크업을 `template.html`로 옮기는 것은 표준의 목표입니다. 현재 대부분의 컴포넌트는 JavaScript(`js/templates/`)에서 마크업을 그립니다. 초기 화면은 실행 중인 요소의 렌더링 결과를 캡처하므로 마크업을 템플릿으로 옮겨도 결과가 같으면 같은 스냅샷을 유지합니다. 이는 별도의 마이그레이션으로 집계하지 않습니다.

## 예약 이름

설정, 값, 이벤트, 액션, 데이터 키 및 역할에는 다음 이름을 사용할 수 없습니다.

- `props`, `api`, `view`, `scope`, `parts`, `receive`, `render`, `connected`, `disconnected`, `updated`, `outside`, `data`
- `template`, `focus`, `blur` 등 기본 인터페이스에 있는 이름
- `_` 또는 `sf`로 시작하는 이름
- camelCase로 바꾸었을 때 `HTMLElement.prototype` 또는 상위 프로토타입의 프로퍼티와 같은 이름. 예를 들어 `id`, `role`, `title`, `hidden`, `slot`, `children`, `part`, `lang`, `dir`, `style`, `dataset`이 있습니다.

실제로 `id` 설정이 DOM 식별자를 가로채거나, `children`이 오류를 일으키는 게터와 충돌하거나, `role`이 ARIA 속성으로 처리되는 문제가 있었습니다. 매니페스트 검사는 브라우저의 실제 프로토타입에서 이름 목록을 가져옵니다.

**ARIA 속성.** `aria-*`와 `role`은 호스트 속성입니다. 공통 기반에서 접근 가능한 이름을 결정할 때 이를 읽고 역할을 담당하는 요소에 전달합니다. 매니페스트의 설정으로 선언하지 않습니다. 배포 매니페스트에 남아 있는 `title`, `prefix`, `blur`, `spellcheck` 같은 다른 프로토타입 이름은 이름을 바꾸고 이전 이름을 날짜가 지정된 별칭으로 제공합니다.

`state`는 예약 이름이 아닙니다. 데이터 상태를 나타내는 용어집의 이름입니다. 런타임은 자체 내부 필드를 비공개(`#fields`)로 관리하고 외부에는 기본 인터페이스만 제공합니다.

## 이름 표기법

| 위치 | 표기법 | 예 |
|:---|:---|:---|
| 매니페스트, HTML 속성, 데이터 키, 규칙 | kebab-case | `has-more`, `only-active` |
| JavaScript 프로퍼티 | camelCase | `hasMore` |
| 이벤트 `detail`의 필드 | 요소에서는 camelCase, 매니페스트에서는 kebab-case | `inheritedValue` / `inherited-value` |

작성자는 한 가지 형태만 기록합니다. 빌드가 나머지 형태를 생성합니다.

## 전체 매니페스트 예제

다음은 표준에서 제공하는 스위치 예제입니다. 배포된 `sf-switch`의 매니페스트(버전 1.3.4, CSS 변수 여덟 개)와 구별됩니다. 예제에는 계열, 접근 가능한 이름의 출처, 키별 동작, 공개 CSS 변수 하나가 있습니다. 실제 컴포넌트는 보통 CSS 변수 5~10개를 공개합니다.

```json
{
  "id": "smart.switch",
  "tag": "sf-switch",
  "version": "1.2.0",
  "kind": "leaf",
  "family": "switch",
  "traits": ["field-inherit@1"],
  "settings": {
    "size": {"type": "enum", "values": ["1/2", "1", "2"], "default": "1"},
    "label": {"type": "string", "slot": "label"},
    "help": {"type": "icon"},
    "name": {"type": "string"},
    "value": {"type": "string", "default": "on"}
  },
  "values": {
    "checked": {"type": "boolean", "optional": true, "default-from": "checked", "reflect": true},
    "effective-checked": {"type": "boolean", "summary": "상속 상태를 반영하여 사용자에게 표시되는 값"}
  },
  "events": {
    "change": {"carries": "native"}
  },
  "actions": {},
  "form": {"value": "checked", "submits": "value", "reset": "default"},
  "templates": {"default": {"file": "template.html"}},
  "styles": "styles.scss",
  "examples": "examples.json",
  "docs": "docs.md",
  "lang": "lang/",
  "accessibility": {"role": "switch", "name": {"from": ["label", "slot:label", "aria-label"]},
                    "keys": {"Tab": "reach", "Space": "toggle:checked"}},
  "host-states": {"data-inherited": "boolean"},
  "css-variables": {"--sf-switch-checked-background-color": {"type": "color", "state": "checked"}}
}
```

| 필드 | 지정하는 내용 | 자세히 보기 |
|:---|:---|:---|
| `id`, `tag`, `version`, `kind`, `family`, `package` | 식별 정보, 계열, 패키지, 인터페이스 버전 | [이름과 공통 용어](/ko/guide/smart-components/names/), [파트너 및 프로젝트 패키지](/ko/guide/smart-components/packages/) |
| `traits`, `implements` | 공통으로 적용하는 특성과 구현한 인터페이스 | [폼 필드](/ko/guide/smart-components/forms/), [슬롯](/ko/guide/smart-components/slots/) |
| `settings`, `values`, `events`, `actions` | 공개 인터페이스 | [컴포넌트 모델](/ko/guide/smart-components/model/) |
| `form`, `validity` | 폼에 참여하는 방식 | [폼 필드](/ko/guide/smart-components/forms/) |
| `templates`, `presentation`, `styles` | 마크업, 스켈레톤, 스타일 | [마크업과 템플릿](/ko/guide/smart-components/markup/) |
| `relations`, `aliases`, `x-rule`, `x-registry` | 로더 관계, 이전 이름의 별칭, 로더 규칙, 레지스트리 전용 정보. 빌드는 이 값에서 `rule.js`, `aliases.json`, `smart.manifest.json`을 생성합니다. | 위의 파일 목록과 [이름과 공통 용어](/ko/guide/smart-components/names/) |
| `examples`, `docs`, `lang` | 예제, 본문, 언어별 문구 | 아래 예제 설명과 [언어](/ko/guide/smart-components/language/) |
| `accessibility`, `keyboard` | 역할, 이름, 키별 동작, 요소 간 키보드 이동, 스크린 리더 알림 | [접근성](/ko/guide/smart-components/accessibility/) |
| `host-states`, `css-variables`, `parts` | 호스트에서 확인할 수 있는 상태 및 페이지에서 색을 변경할 수 있는 부분 | [외형](/ko/guide/smart-components/look/) |
| `side-effects`, `port`, `connects` | 컴포넌트 외부에 미치는 영향, 호스트 포트, 부품이 제안하는 연결 | [부수 효과](/ko/guide/smart-components/model/#부수-효과), [서버 데이터](/ko/guide/smart-components/data/) |

**최상위 필드는 정해진 목록에서 선택합니다.** 표준 순서는 다음과 같습니다. `id`, `tag`, `version`, `kind`, `family`, `package`, `traits`, `implements`, `settings`, `values`, `events`, `actions`, `keys`, `roles`, `rules`, `layouts`, `slots`, `form`, `validity`, `selection`, `entry-state`, `window`, `computed`, `layer`, `side-effects`, `keyboard`, `port`, `connects`, `templates`, `presentation`, `styles`, `examples`, `docs`, `lang`, `accessibility`, `host-states`, `css-variables`, `parts`.

- `keys`, `roles`, `rules`, `layouts`는 조립체에서만 사용합니다. `keys`에는 조립체 데이터를 두고 키보드 동작은 `keyboard`에 기록합니다.
- 폴더 형식 1.4는 기존의 `rule.js`와 `aliases.json`에 있던 정보를 매니페스트의 `relations`와 `aliases`에 추가합니다.
- 목록에 없고 `x-`로 시작하지 않는 필드는 오류입니다. `x-` 필드는 도구용입니다. 예를 들어 `x-studio`에는 캔버스 위치를 저장하고 빌드는 `x-rule`과 `x-registry`를 읽습니다. 도구는 이 필드를 보존하지만 표준 검사와 런타임에서는 읽지 않습니다.
- 모든 객체에서 `$comment`를 사용할 수 있습니다.

스위치에는 `set-checked` 액션이 없습니다. `checked`를 설정으로 쓰면 같은 동작을 수행합니다.

## 매니페스트 저장 형식

사람과 스튜디오, AI가 모두 매니페스트를 작성하므로 표준은 파일 저장 방식도 규정합니다.

- UTF-8 JSON, LF 줄바꿈을 사용합니다. BOM은 넣지 않고 파일 끝에 줄바꿈을 하나 둡니다.
- **새 파일**은 표준 형식으로 출력합니다. 들여쓰기는 공백 두 칸이며 최상위 필드는 표준 순서를 따릅니다. `settings`, `values`, `events`, `actions`, `keys`, `roles`의 멤버는 작성자가 지정한 순서를, `rules`는 목록 순서를 유지합니다. 두 도구가 같은 매니페스트를 출력하면 바이트까지 같아야 합니다.
- **기존 파일**은 변경하지 않은 바이트를 그대로 유지합니다. 공백, `0.50` 같은 숫자 표기, 이스케이프까지 보존합니다. 수정한 부분만 주변과 같은 들여쓰기로 출력합니다. 변경 없이 열고 저장하면 파일의 바이트가 그대로여야 합니다.
- **규칙의 순서를 보존합니다.** 새 규칙은 작성자가 지정한 위치에서 같은 이벤트의 규칙 옆에 둡니다. 규칙을 대조할 때는 목록 인덱스 대신 `id`를 사용합니다.
- **같은 객체에서 중복된 키는 거부합니다.** `JSON.parse`는 마지막 값만 남기므로 검사기는 원본 텍스트에서 중복을 찾습니다.

일반적인 파싱 후 재출력은 변경 없이 저장해도 수백 줄을 바꿀 수 있습니다. 바이트를 보존하면 불필요한 차이가 남지 않습니다.

## 계약 지문

빌드 도구는 `settings`, `values`, 전달 필드를 포함한 `events`, 매개변수를 포함한 `actions`, `slots`, `traits`, `implements`의 표준 표현을 SHA-256으로 해시해 **인터페이스 지문**을 계산합니다. 이름과 타입은 포함하고 기본값, 사용자 문구, 예제는 제외합니다. 빌드가 레지스트리 항목의 `version` 옆에 지문을 기록합니다.

- **빌드 잠금 파일**에는 조립체가 사용하는 각 부품의 빌드 당시 버전과 지문이 들어 있습니다.
- **로드 및 업데이트 시** 런타임과 스튜디오는 설치된 부품의 지문과 잠금 파일의 지문을 비교합니다.
  - 같으면 추가 작업이 없습니다.
  - 다르면 인터페이스 멤버를 대조해 멤버 추가·삭제, 타입 변경, 전달 필드와 매개변수 변경을 로그에 기록합니다.
  - 조립체가 사용하는 멤버(바인딩, 규칙의 `on` 트리거, 규칙이 읽는 전달 필드, 규칙이 요청하는 액션)가 바뀌었으면 부품을 거부합니다. 사유는 `missing-setting`, `missing-event`, `carries-mismatch`, `major-mismatch` 중 하나이며 두 버전을 함께 표시합니다.
  - 그 밖의 변경은 로그에 참고 사항으로 남깁니다.
- 부품을 로드할 때도 각 규칙의 트리거와 전달 필드를 부품이 선언한 이벤트와 대조합니다. 첫 이벤트가 발생하기 전부터 불일치를 발견할 수 있습니다.

역할은 `"part": "sf-view-table@2"`처럼 부품의 주 버전을 지정할 수 있습니다. 주 버전이 다른 부품은 로드 시 `major-mismatch`와 두 버전을 표시하고 거부합니다. 버전을 지정하지 않으면 잠금 파일의 버전을 사용합니다. [역할과 바인딩](/ko/guide/smart-components/assemblies/#역할과-바인딩)

## 예제 및 관련 파일

`examples.json`에는 이름이 있는 예제, 해당 설정, 예상 결과(`expect`)를 기록합니다. 스튜디오, 문서, 테스트 모두 이 파일을 사용합니다.

조립체 예제의 시나리오는 다음 세 종류의 단계를 조합해 작성합니다.

| 시나리오 단계 | 동작 |
|:---|:---|
| `{"fire": "<역할>.<이벤트>", "with": {…}}` | 부품에서 이벤트 발생 |
| `{"set": "<설정>", "to": …}` | 부모가 설정 지정 |
| `{"act": "<액션>", "with": {…}}` | 부모가 액션 요청 |

조립체 예제의 `expect`에는 시나리오 실행 후 조립체의 `values`와 외부로 보낸 이벤트 동사를 순서대로 담은 `events`가 들어갑니다.

```json
{"name": "open-a-record",
 "settings": {"collection": "orders"},
 "script": [{"fire": "list.open", "with": {"id": "42"}}],
 "expect": {"values": {"selected": "42"}, "events": ["open"]}}
```

컴포넌트 폴더에서 `examples.json`과 함께 사용하는 파일은 다음과 같습니다.

| 파일 | 용도 |
|:---|:---|
| `probe.json` | 브라우저에서 표준 테스트 환경과 같은 방식으로 컴포넌트 적합성을 검사합니다. 빌드가 `examples.json`의 `pages`에서 생성합니다. |
| 기록된 호스트 응답 | 포트를 사용하는 컴포넌트를 검사할 때 생성된 어댑터로 응답을 재생합니다. |
| `baseline.json` | 알려진 실패 사례가 있을 때 기록합니다. |

`baseline.json`의 각 항목에는 검사 이름, 예제 또는 테스트 사례, 그리고 이 예외의 근거가 되는 이슈나 표준 섹션의 링크를 넣습니다. 링크가 없는 실패는 알려진 예외로 인정하지 않습니다.

## 함께 보기

- [검사](/ko/guide/smart-components/quality/) — 컴포넌트 폴더를 대상으로 수행하는 검사
- [마크업과 템플릿](/ko/guide/smart-components/markup/) — `template.html` 작성 방법
- [조립체](/ko/guide/smart-components/assemblies/) — 조립체 매니페스트의 항목
- [스튜디오](/ko/guide/smart-components/studio/) — 매니페스트를 열고 저장하는 방법
