---
title: "관리자 메뉴"
description: "탐색 포트를 통해 애플리케이션의 응답을 받아 관리 UI의 섹션 레일과 섹션 열, 검색, 즐겨찾기, 알림, 프로필을 표시합니다."
---

# 관리자 메뉴

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.18.0]{variant=outline scheme=on-surface size=1/2}

관리 메뉴는 섹션 탐색 표시줄과 현재 열린 섹션의 열을 제공합니다. 검색, 즐겨찾기, 알림, 프로필도 포함합니다. 표시할 정보와 허용할 작업은 애플리케이션이 결정합니다. 메뉴는 정보를 요청하고 받은 내용을 표시합니다. 관리 화면이나 사이드 메뉴가 있는 다른 애플리케이션에서 사용하세요. [페이지 헤더](/ko/smart/composite/page-header/)에는 페이지 제목, 레코드 수, 페이지 작업이 표시됩니다.

**`admin` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 `simai/ui-admin` 저장소의 [`admin`](/ko/sets/admin/) 세트에 포함되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 세트의 전체 문서, 관리자 셸, 알림은 [admin.simai.io](https://admin.simai.io/ru/components/admin-menu/)에서 확인할 수 있습니다.

## 예제

레일에서 섹션을 누르거나 돋보기 또는 `Cmd+K` / `Ctrl+K`로 검색을 여세요. 별표로 항목을 표시하고, 위쪽 사각형에서 서버를 전환하거나, 아래쪽에서 프로필을 열어 보세요. 예제 아래 로그에는 메뉴가 애플리케이션에 요청한 내용이 표시됩니다.

:::example {id="smart-components/admin-menu/overview" label="탐색 포트를 사용하는 메뉴" log="sf-admin-menu-navigate sf-admin-menu-query sf-admin-menu-toggle sf-admin-menu-open sf-admin-menu-save sf-admin-menu-read sf-admin-menu-sign-out sf-admin-menu-column-change"}
:::

예제에서 답변은 페이지 내의 데모 호스트에서 제공됩니다. 실제 페이지는 자체 서버에서 응답합니다.

## 사용 방법

### 세트 연결

요 요소는 페이지가 "`admin`"라는 스크립트 코드를 사용하여 로드됩니다.

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

버전을 고정하려면 이름 뒤에 입력합니다. 예: `data-sf-sets="admin@1.2.2"`. 자체 빌드의 주소는 Core 스크립트보다 먼저 `SF_BOOT_CONFIG.packages.admin`에서 지정합니다. 자세한 내용은 [세트 연결](/ko/sets/connect/)를 참고하세요.

### 탐색 포트

포트는 `port`, `version`, `capabilities` 필드와 애플리케이션의 응답을 반환하는 `raise(intent, payload)` 메서드가 있는 객체입니다. 메뉴는 `simai.admin-navigation-port` 포트 버전 `1.0.0`부터 `1.2.0`까지를 지원하며 `connectPort(port)` 작업으로 해당 포트를 받습니다. 지원하지 않는 포트는 거부됩니다. 포트가 연결되기 전에는 탐색 영역에 스켈레톤을 표시합니다.

`capabilities`는 애플리케이션이 할 수 있는 것을 기록합니다.이 기능이 없는 관리자는 메뉴를 그리지 않습니다.

| 지원 기능 | 무엇이 나타나고 있는가 | 의도 |
|:---|:---|:---|
| — | 메뉴 및 라인 전환 | `navigation.load`, `item.open` |
| `site-switch` | 웹사이트를 선택하면 1개 이상의 웹사이트가 있습니다. | `site.switch`, `sites.search` |
| `search` | 검색 창: [`sf-search`](/ko/smart/composite/search/)에 대해 `Cmd+K` 또는 `Ctrl+K`을 검색하거나, 앱 그룹을 필터로 사용하여, 최근 검색, 키보드 단축키 [`sf-kbd`](/ko/components/content/kbd/) | `search.query`, `search.choose` |
| `favourites` | 별과 블록의 선택 | `favourite.toggle` |
| `menu-profiles` | 메뉴 프로필 및 설정 모드 | `view.profile`, `view.create`, `view.rename`, `view.delete`, `view.save`, `view.reset` |
| `notifications` | 읽지 않은 숫자로 벨소리 | `notifications.load`, `notifications.read` |
| `preferences` | 주제와 언어는 사람의 설정과 같습니다. 주제는 프로필 메뉴의 [`sf-settings`](/ko/smart/navigation/settings/) 항목입니다. | `preference.theme`, `preference.language` |
| `sign-out` | 프로필 메뉴에 들어가기 | `session.sign-out` |

의도에 대한 응답은 `answer` 필드가 있는 객체이며 값은 `applied`, `refused`, `unavailable` 중 하나입니다. `raise`에서 예외가 발생하면 메뉴는 `unavailable` 응답으로 처리합니다. `navigation.load`에 대한 `applied` 응답에는 메뉴 전체가 포함됩니다. `revision`, `current`, `items`, `favourites`, `profiles`, `rights`, `person`와 열려 있는 객체의 메뉴 `context`입니다. `items` 안의 행은 `{key, kind, level, label, icon, href, children}`입니다. `kind`에는 `root`, `section`, `page`, `divider`, `heading`, `link`를 지정할 수 있습니다. `level="install"`은 모든 사이트에 공통인 행을 구분합니다. 행의 카운터는 읽지 않았거나 처리 대기 중인 항목만 세며, 전체 레코드 수는 [페이지 헤더](/ko/smart/composite/page-header/)에 표시합니다.

메뉴 라인으로 이동하지 않습니다 : 그것은 `item.open`를 올리고, `applied`의 응답 후에 `sf-admin-menu-navigate`를 보내 `{key, href}`. 라우터와 함께 첨부 파일이 이벤트를 통과합니다. 페이지는 떠날 준비가되지 않습니다 (변경이 저장되지 않습니다), 이벤트를 취소합니다 `preventDefault` : 현재 라인, 화면 및 초점은 위치에 남아 있습니다. 각 의도는 자신의 글자에 따라 이벤트로 복제됩니다 - `sf-admin-menu-open`, `-toggle`, `-save`, `-query` 및 다른 (리스트 - 아래의 참조에 포함되어 있습니다): 페이지는 사람이 요청 한 것을 볼 수 있지만 포트만 응답합니다.

만약 메뉴 외의 항목이나 섹션이 변경되었을 경우 – 예를 들어 페이지 상단에 있는 별을 통해 – 다음 `refresh()`을 호출합니다. 메뉴는 다시 `navigation.load`을 요청합니다.

```js
const menu = document.querySelector('sf-admin-menu');
await customElements.whenDefined('sf-admin-menu');
menu.connectPort({
  port: 'simai.admin-navigation-port',
  version: '1.0.0',
  capabilities: ['search', 'favourites', 'preferences'],
  raise: (intent, payload) => api.adminNavigation(intent, payload),
});

document.addEventListener('sf-admin-menu-navigate', (event) => {
  if (event.detail.href) router.push(event.detail.href);
});
```

### 객체 메뉴

객체가 열리면 – 서버, 웹사이트, 앱 –은 `context` 필드에서 메뉴를 제공하며, 이 메뉴는 기존의 섹션 대신 두 번째 열에 표시됩니다.

:::example {id="smart-components/admin-menu/object" label="오픈 서버 메뉴"}
:::

### 페이지의 초기 응답

서버는 `navigation.load` 섹션에서 `data-sf-settings`의 영역에서 첫 번째 응답을 출력할 수 있습니다 (설정 `first-answer`): 메뉴는 즉시 섹션을 생성하며, 프리뷰 없이, 그리고 포트가 뒤따라 응답합니다. 아래 예시는 포트 없이 완전히 작동합니다.

:::example {id="smart-components/admin-menu/first-answer" label="첫 번째 답변의 메뉴"}
:::

답변이 없을 때까지, 광장에 메뉴를 작성하는 것은 서버가 `expected-columns`에서 명명 한 것만큼 많은 열을 차지합니다 : `1` - 열려있는 섹션이없는 페이지에서, `2` - 열려 있습니다.

### 섹션 열

사람은 분할 열을 숨기고 자신을 보여주고, `Ctrl/Cmd+B`는 키보드에서 동일한 일을합니다; 선택은 [개인적인 모습](/ko/guide/smart-components/view-preferences/)에서 기억됩니다 `sf-admin-menu/main`의 열쇠. 페이지는 이를 위해 행동 `showColumn()`, `hideColumn()` 및 `toggleColumn()`, `sf-admin-menu-column-change`의 이벤트 `{open}`는 열이 열려 있거나 닫혔다고 말합니다.

좁은 화면에서 메뉴가 녹음하기 전까지 닫혀있다 `open`: 그래서 메뉴는 페이지 버튼을 열어.

## 접근성

- 메뉴 - 영역 `navigation`. 예를 들어, `aria-label`를 통해 페이지의 언어로 이름을 입력하십시오 "관리 분할": 기본 영어 의미.
- 링크와 버튼들이 일반적인 순서로 `Tab`, `Enter` 및 `Space`으로 표시되며, 이들을 클릭하면 해당 줄 또는 섹션으로 이동합니다.
- 컨텍스트 메뉴를 열어보기 후, 사용자의 시선은 가장 먼저 나타나는 항목으로 이동합니다. `Escape`은 메뉴를 열었던 버튼으로 다시 포커스를 돌려줍니다.
- `Cmd+K` 또는 `Ctrl+K` (`search-shortcut`)는 페이지 상단에서 검색 기능을 활성화하고, `Escape`는 순차적으로 검색, 사이트 선택 및 프로필 메뉴를 닫습니다.
- “제안”, `Escape` 및 “설정 완료”는 설정 모드를 닫고 열려 있는 버튼에 초점을 맞추고 있습니다.

## API 레퍼런스

이 절은 Framework 릴리스 `ui-22467e65a6a9`를 기반으로 한 `admin` 패키지의 `admin-5e9efe2d552a` 릴리스에 포함된 컴포넌트 매니페스트에서 생성되며 패키지 릴리스와 함께 갱신됩니다. 설명을 고치려면 매니페스트를 수정하세요.

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `search-placeholder` → `searchPlaceholder`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

| | |
|:---|:---|
| 태그 | `<sf-admin-menu>` |
| 용도 | 애드민 인터페이스 내 네비게이션: 아이콘 แถ브, 섹션 열, 검색, 즐겨찾기, 알림 및 설정 모드. |
| 계약 | `smart.admin-menu`, 버전 `1.18.0` |
| 배포 | `admin` 패키지(`SF_BOOT_CONFIG.packages.admin`) |
| [수명 주기](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계: 릴리스 간에 API가 바뀔 수 있습니다. |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | `host-required` |
| 코드가 도착하기 전에 준비 | 서버가 `data-sf-skeleton="menu"`을 출력하고, 데이터를 로드할 때 자체적인 스켈톤이 없습니다 ([코드 상자](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)). |

### 속성

- `template` — `string`, 기본값 `default`, 허용값 `default`. 렌더링 템플릿 이름입니다. `default`는 내장 템플릿입니다.
- `root-class` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 CSS 클래스입니다.
- `root-style` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 스타일입니다. 예: `max-width: 20rem`.
- `search-shortcut` – `string`, 기본적으로 `mod+k`. 페이지 어디에서든 검색을 실행하는 키. 값이 비어 있으면 작동하지 않습니다.
- `current` – `string`, 기본적으로 비어 있습니다. 페이지에 있는 문자열은 해당 키를 기준으로 합니다. 비어 있는 경우, 해당 주소에서 페이지가 열린 문자열입니다.
- `expected-columns` - `integer`, 기본적으로 `2`, 값: 1에서; 2까지 얼마나 많은 열은 애플리케이션이 응답 할 때까지 광장에 메뉴를 준비 : `1` - 페이지에 열려있는 섹션 (예 : 제어 패널), `2` - 열려 있습니다.
- `open` — 타입은 `boolean`, 기본값은 `false`입니다. 페이지 자체 버튼으로 메뉴를 여는 경우 페이지에서 지정합니다. 휴대전화에서는 `false`인 동안 메뉴가 숨겨집니다(`data-open`). `sf-admin-shell` 밖에서 값을 생략하면 메뉴 자체의 ‘메뉴’ 버튼과 드로어가 표시됩니다. `sf-admin-shell` 안에서는 셸 상단 바의 버튼으로 메뉴를 엽니다.
- `first-level` — 타입은 `string`, 기본값은 `overlay`입니다. 허용값은 `expanded`, `overlay`, `rail`입니다. 데스크톱에서 `overlay`는 아이콘 레일을 표시합니다. 포인터를 300밀리초 동안 올려 두거나 레일에 포커스를 주면 첫 번째 단계가 콘텐츠 위로 펼쳐집니다. 포인터가 벗어나면 150밀리초 뒤에 닫힙니다. `expanded`는 이름과 아이콘을 페이지 흐름에 표시합니다. `rail`은 아이콘만 표시하고 이름과 개수는 툴팁에 표시합니다. 프로필에서 선택한 ‘메뉴 보기’ 설정이 우선하며 `SF.Preferences`의 `sf-admin-menu/main`에 사용자별 `firstLevel` 값으로 저장됩니다. 태블릿에서 `adapt="auto"`이면 `expanded`가 `overlay`로 표시됩니다(R10). 휴대전화에서는 항상 드로어가 표시됩니다(R11). 터치 입력에서는 `overlay`가 `rail`처럼 동작합니다(R14). 결과는 `data-first-level`(`expanded`, `overlay`, `rail`, `drawer` 중 하나)과 `data-resolved`에 반영됩니다.
- `panels` — 타입은 `string`, 기본값은 `two`입니다. 허용값은 `one`, `two`입니다. `two`는 첫 번째 단계와 섹션 열을 나란히 보여 줍니다. `one`은 두 단계를 한 패널에 표시합니다. 최상위 항목을 여는 방식은 `branches`가 결정합니다. 열을 숨기는 버튼은 패널의 펼침 상태와 접힘 상태를 전환하는 고정 버튼이 됩니다. 사용자별 설정은 `sf-admin-menu/main`의 `collapsed`에 저장됩니다. 결과는 `data-panels`에 반영됩니다.
- `branches` — 타입은 `string`, 기본값은 `inline`입니다. 허용값은 `inline`, `flyout`, `drill`입니다. 패널이 하나일 때 최상위 항목을 여는 방식을 정합니다. `inline`은 제자리에서 엽니다. `flyout`은 아이콘 레일일 때 최상위 항목 옆에 팝아웃을 엽니다(R7). `expanded`와 `overlay`에서는 제자리에서 펼칩니다(R8). `drill`은 최상위 항목 안으로 들어가고 ‘뒤로’ 행으로 돌아올 수 있게 합니다. 휴대전화에서는 `flyout`이 `drill`로 바뀝니다(R12). 패널이 두 개일 때는 적용되지 않습니다. 결과는 `data-branches`에 반영됩니다.
- `side` — 타입은 `string`, 기본값은 `start`입니다. 허용값은 `start`, `end`입니다. 메뉴가 놓이는 페이지의 논리적 가장자리이며, 오른쪽에서 왼쪽으로 읽는 페이지에서는 반전됩니다. 오버레이와 팝아웃은 이 가장자리에서 안쪽으로 열립니다. 휴대전화의 드로어는 이 가장자리에서 나타납니다. `side="end"`이면 `sf-admin-shell`은 행의 끝에 메뉴를 배치합니다. 결과는 `data-side`에 반영됩니다.
- `adapt` — 타입은 `string`, 기본값은 `auto`입니다. 허용값은 `auto`, `none`입니다. `auto`이면 너비가 44rem에서 72rem인 태블릿에서 콘텐츠 공간을 확보하도록 `expanded`가 `overlay`로 표시됩니다(R10). `none`이면 휴대전화 너비에 이르기 전까지 구성한 표시 방식을 유지합니다. 휴대전화에서는 두 경우 모두 드로어를 표시합니다.
- `aria-label` - `string`, 기본적으로 `Admin menu`, 의미 : 1보다 짧지 않습니다.
- `first-answer` - `object`. `navigation.load`에 대한 응답의 첫 번째 응답은 페이지와 함께 인쇄 (JSON에서 `data-sf-settings`): 메뉴는 즉시 그것에서 그려지며, 포트는 흔적을 반응합니다.

### 레이아웃 문서의 속성

`smart.admin-menu`의 유형의 노드는 [메이크업 문서](/ko/guide/layouts/building/smart-component/) (`simai.composition.document.v1`)에서 다음을 받아 들일 수 있습니다 :

- 프로퍼티: `template`, `search-shortcut`, `current`, `expected-columns`, `open`, `first-level`, `panels`, `branches`, `side`, `adapt`, `aria-label`.

특성의 의미는 동일한 이름의 속성과 같은 유형의 속성 목록에: 라인 값은 라인으로 작성됩니다 (`"size": "1"`, 아니면 `1` - 숫자는 진단과 다르다 `schema_enum` 또는 `schema_type`), 논리 - `true` 또는 `false`.

### 메서드

- `refresh()` - `object`를 반환합니다. 메뉴 밖의 무언가가 내용을 변경 한 후에 애플리케이션의 탐색 메뉴를 다시 읽습니다 (페이지 제목의 별자리). 포트가 연결되기 전에 아무것도하지 않습니다.
- `toggle(args: object)` - 반환 `object`. 선택한 사람에 라인을 추가하거나 제거 (`favourite.toggle`). 포트 없이는 거부.
- `showColumn()` - 반환 `object`. 다시 섹션 열을 표시: 페이지의 개체 메뉴 또는 페이지가있는 섹션. 열에 표시 할 것이 없다면 아무것도 열리지 않습니다. 그것은 "열을 표시" 페이지 버튼으로 발생합니다.
- `hideColumn()` - 반환 `object`. 섹션 열을 숨기십시오 : 표지판의 줄이 남아 있으며 열은 빈 공간을 남기지 않습니다.
- `toggleColumn()` - 돌아오는 `object`열 열을 숨기거나 숨겨진 열을 Ctrl/Cmd+B로 표시합니다.
- `setHostPort(host: object)` - `object`를 반환합니다. `simai.admin-navigation-port` 포트에 응답하는 첨부 파일을 연결; 그 후 메뉴는 응답 대신 포트를 그립니다.
- `connectPort(port: object)` - 돌아오는 `object`기본 액션 SIMAI 프레임워크 `connect-port {port}`포트를 전송하고 포트는 포트로 보관됩니다. `sfPort`는 결과를 얻을 수 있습니다 (`refused other-port` 다른 포트에 대하여, `port-unsupported` 메뉴가 안 되는 것 같은데요~ `setHostPort`.

### 이벤트

모든 이벤트는 요소에서 발생하고 버블링합니다. 이벤트 이름의 동사는 [이름과 공통 용어](/ko/guide/smart-components/names/)에 정의되어 있습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델 → 기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)를 참고하세요.

- `sf-admin-menu-query` - `detail` : `{ kind: "site" | "search", query: string, requestId?: string, intent?: string, payload?: object }`. 요청: kind site 또는 search.
- `sf-admin-menu-reset` — `detail`: `{ kind: any, id?: any, intent?: string, payload?: object }`. kind view.
- `sf-admin-menu-navigate` - `detail` : `{ id: any, key: string, href: string|null, region?: boolean }`. 애플리케이션은 애플리케이션의 경우, `item.open`는 애플리케이션의 경우, 애플리케이션은 애플리케이션의 주소가 아닌 라우터로 이동합니다. 취소 할 수 있습니다: 벗어나지 않은 페이지 (변경이 저장되지 않았습니다)는 `preventDefault`를 유발합니다 - 현재 라인, 화면 및 초점은 남아있다, 메뉴는 어디에도 이동하지 않습니다, 개체 메뉴 링크는 열리지 않습니다; 나중에 동의하면, 페이지는 스스로 이동하고 `current`를 통해 라인을 호출합니다. 취소되지 않으면 라인이 현재됩니다.
- `sf-admin-menu-refresh` - `detail` : `{ kind: string, intent: string, payload: object, reason?: string|null, site?: any }`. 첨부에 `navigation.load` 또는 `notifications.load`가 요청되었습니다.
- `sf-admin-menu-open` - `detail` : `{ kind: string, intent: string, payload: object, id: any, href?: string|null, group?: string|null }`. 요청은 `item.open`, `site.switch`, `view.profile` 또는 `search.choose`입니다.
- `sf-admin-menu-toggle` — `detail`: `{ kind: string, intent: string, payload: object, id: any, on: boolean, layer?: "overlay" | "drawer" | "flyout" | "inline", open?: boolean, source?: "user" | "method" | "adapt" }`. `kind: "favourite"`로 `favourite.toggle`을 요청합니다. 레이어를 열거나 닫으면 `kind: "layer"`, 레이어 종류(`layer`), 열림 상태(`open`), 발생 원인(`source`), 팝아웃 또는 제자리에서 열린 분기의 최상위 항목 `id`를 전달합니다. 오버레이와 드로어의 `id`는 `null`입니다.
- `sf-admin-menu-save` - `detail` : `{ kind: string, intent: string, payload: object, values?: object, id?: any, revision?: number|null }`. 선호도 또는 `view.save`를 유지하도록 요청합니다.
- `sf-admin-menu-create` — `detail`: `{ kind: string, intent: string, payload: object }`요청한 `view.create`.
- `sf-admin-menu-rename` — `detail`: `{ kind: string, intent: string, payload: object, id: any, title: string }`요청한 `view.rename`.
- `sf-admin-menu-delete` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`요청한 `view.delete`.
- `sf-admin-menu-read` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`. `notifications.read`을 요청했습니다. `ids`는 읽은 항목의 키(비어 있으면 전체)이며, `payload`는 포트의 `{keys, all}`입니다.
- `sf-admin-menu-sign-out` — `detail`: `{ kind: string, intent: string, payload: object }`요청한 `session.sign-out`.
- `sf-admin-menu-column-change` — `detail`: `{ open: boolean }`. 사용자 또는 페이지가 섹션 열을 표시하거나 숨겼습니다. 어느 동작을 했는지는 `open`로 확인합니다. 사용자별로 저장됩니다(`SF.Preferences` `sf-admin-menu/main` `second`).
- `sf-admin-menu-layout` — `detail`: `{ firstLevel: "expanded" | "overlay" | "rail" | "drawer", branches: "inline" | "flyout" | "drill" | "column", panels: "one" | "two", side: "start" | "end", collapsed: boolean, resolved: array, source: "user" | "adapt" | "method" }`. 표시된 메뉴 레이아웃이 바뀌었음을 알립니다. `resolved`는 구성한 값을 바꾼 규칙의 ID 배열입니다. `source`는 프로필의 ‘메뉴 보기’, Cmd/Ctrl+B, 고정 버튼으로 바뀌었으면 `user`, 너비 구간 또는 입력 방법이 바뀌었으면 `adapt`, 페이지에서 `open`으로 드로어를 바꿨으면 `method`입니다. 최초 렌더링에서는 발행되지 않습니다.
- `sf-host-port-request` - `detail`: `{ component: object, context: object }`. 연결할 때 페이지에서 애플리케이션 포트를 요청합니다. `simai.admin-navigation-port` 포트로 응답하는 페이지는 메뉴를 받습니다. 아무것도 응답하지 않은 페이지는 포트가 연결될 때까지 메뉴 준비를 표시합니다. 이전 방법: 페이지는 `connectPort({port})`를 통해 포트를 전송합니다. 이벤트는 2026-12-01까지 전송됩니다.

### 접근성

- 탐색의 역할 : 항해 (`navigation`)
- 사용 가능한 이름 : 필수
- 키: `Tab`, `Enter`, `Space`, `Escape`
- 초점: 망설임 후 컨텍스트 메뉴는 첫 번째 접근 가능한 포인트에 초점을 맞추고 있습니다. 탈출은 메뉴를 열어 버튼에 초점을 맞추고 있습니다. Tab 및 Shift+Tab는 메뉴를 닫고 그 버튼에서 계속됩니다. 메뉴 밖의 초점은 터치되지 않습니다. " 준비", 탈출 및 설정 완료"는 설정 모드를 닫고 그것을 열어 버튼에 초점을 맞추고 있습니다.

### 최소 마크업

```html
<sf-admin-menu aria-label="Admin menu" expected-columns="2"></sf-admin-menu>
```

### 소스

- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu`
- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu/rule.js#name=cl-admin-menu`

## 참고 항목

- [페이지 헤더](/ko/smart/composite/page-header/) — 메뉴 옆에 놓이는 페이지 헤더입니다.
- [특성 소개](/ko/sets/view/properties/) - 숫자에서 녹음 카드 `view`.
- [관리자 화면](/ko/sets/admin/) - 세트 `admin` : 구성, 발행 및 연결.
- ['Admin'에 해당되는 글 1건](https://admin.simai.io/) - 관리자, 알림 및 메뉴의 프레임.
- [Admin Menu](/ko/components/internal/admin-menu/) - 메뉴를 구축하는 SIMAI 프레임 워크 클래스.
