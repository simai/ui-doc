---
title: "페이지 편집기"
description: "레이아웃과 텍스트를 한 문서에서 편집하는 통합 페이지 블록 편집기입니다. 모드를 전환하는 대신 블록의 중첩 단계에 따라 편집합니다."
---

# 페이지 편집기

:badge[sf-editor]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

`<sf-editor>` - SIMAI 페이지 블록의 단일 편집기 : 복잡성과 텍스트 - 하나의 문서와 하나의 편집기. 모드가 없습니다, 깊이가있다 : 텍스트를 클릭 - 인쇄, 옆에 클릭 - 블록 선택, `Esc` - 수준 위, `Enter` - 아래.

이 요소는 아무것도 저장하지 않습니다. 각 변경 사항이 발생할 때마다 `change`과 새로운 문서를 전송하고, 기존 호스트를 유지합니다. 새로운 페이지는 `<sf-editor>`에서 생성됩니다. 여기서는 레이아웃과 텍스트를 수정하고, 이전 편집자의 문서를 한 번에 불러옵니다. [콘텐츠 편집기](/ko/pro/editor/editor-content/). `<sf-editor>`는 [`editor`](/ko/sets/editor/)의 모음을 제공합니다. 편집자의 카탈로그를 위한 블록은 [사용자 정의 블록](/ko/sets/editor/blocks/) 페이지에서 설명합니다.

## 예제

텍스트를 클릭하여 인쇄하거나 블록을 선택하려면 그 옆에; `Esc` 위의 수준으로 올라갑니다. 잡지는 각 변경 후 `change`를 표시합니다: 문서는 페이지를 저장합니다.

:::example {id="smart-components/editor/overview" label="편집기의 배송 및 결제 페이지" preview=sandbox log="change" log_console=true log_open=false}
:::

## 데이터

```js
editor.document = doc;           // Composition Document, 프로필 ui-layout
editor.types = [cardsType];      // 호스트 블록의 종류
editor.renderers = {'site.cards': renderCards};
editor.editorManifests = [cardsEditor];
editor.siteBlocks = savedBlocks; // 디자이너의 웹사이트 블록
editor.words = {ru: {...}, en: {...}};
editor.rights = {layout: true, template: false, builder: true};
editor.theme = {name: 'brand', label: '회사', settings_url: '/admin/theme', defaults: {}};
editor.addEventListener('change', (event) => save(event.detail.document, event.detail.scope));
editor.addEventListener('sf-editor-block-save', (event) => keepBlock(event.detail.manifest, event.detail.words));
editor.connectPort({sources, fields, preview, saveBlock});
```

페이지 템플릿 - `layout.regions`와 영역 `banner`, `main` 및 `contentinfo`. 헤더와 바닥 - 템플릿 : 그들은 잠금으로 좁혀서 단지 명백하게 변경, 버튼 "템플릿을 변경" (`edit-template`). `change`와 `scope: 'template'` - 헤더 또는 바닥 모든 페이지를 변경.

## 패널과 호스트 영역

위에 하나의 라인 : 취소 및 반복, 중앙에 스크린 스위치, 참조 및 결과 - 표시 버튼. 주제 버튼이이 라인에 나타나면 호스트가 주제를 전달 (`theme`); 주제 예제에는 없으므로 버튼이 없습니다. 호스트 요소 (페이지 목록 스위치, 언어)는 장소 (슬롯)를 통해 같은 라인에 배치됩니다 - 두 번째 라인은 호스트가 없습니다 :

```html
<sf-editor>
  <sf-button-icon slot="start" icon="menu" aria-label="문서"></sf-button-icon>
  <sf-dropdown slot="actions" size="1/2" aria-label="언어"></sf-dropdown>
</sf-editor>
```

- `start` - 라인의 시작, 취소 및 반복 전에;
- `actions` — 줄의 끝, 확인, 결과 및 주제 앞에;
- `page` - 오른쪽 패널에 있는 페이지 설정은 블록 하나도 선택할 때까지 ([페이지 설정](#페이지-설정) 참조).

처음 요소가 연결되면 해당 위치의 요소들이 가져옵니다 (`sf-header-page`과 같습니다); 이후에 추가된 요소들은 `setSlot(name, element)`를 통해 추가됩니다. 요소의 크기는 `1/2`입니다.

페이지 제목과 그 아래에 있는 호스트는 `heading` 및 `caption` 설정을 전달합니다. 이 설정들은 줄의 시작 부분에 있습니다.

```html
<sf-editor heading="홈" caption="웹사이트 페이지 · 초안"></sf-editor>
```

“템플릿 변경”은 별도의 아이콘 없이, 화면에 숨겨진 텍스트 링크입니다.

왼쪽의 블록 라이브러리에는 아이콘과 블록 수가 있는 SIMAI Framework 섹션이 표시됩니다. 즐겨찾기와 최근 사용 블록은 맨 위에 두며 즐겨찾기가 비어 있으면 짧은 안내를 표시합니다. 섹션을 선택하면 같은 영역에서 열리며 ‘뒤로’로 돌아갈 수 있습니다. 검색 결과에는 소속 섹션을 표시합니다. 블록 변형은 변형의 구조에서 생성한 이미지를 카드로 보여 줍니다. ‘즐겨찾기에 추가’ 별표는 토글 버튼입니다. 켜면 부드러운 강조 배경과 가는 테두리를 사용하며 아이콘은 윤곽선을 유지합니다.

페이지는 조용한 배경에 그림자 잎입니다. 선택한 블록은 덮여있다, 그 위에 - 흐르는 패널 : 길, 핸드백, 위, 아래, 복사본, "더."오른쪽 패널은 블록의 표지판, 이름 및 섹션, "파라미터", "JSON", "HTML", 그룹의 필드 "콘텐츠", " 위치", " 추가"; 각 필드 - 값의 출처 지점, "제거"와 SIMAI 프레임 워크를 작은 단열 글꼴로 연결합니다. "제거"는 블록이 옵션으로 삽입 된 경우 옵션의 의미를 반환합니다, 다음 주제와 유형. 블록 사본은 사이트의 개방 된 단지 구성 요소, "제거" 클래스없이.

## 페이지 설정

아직 어떤 블록이 선택되지 않았지만, 오른쪽 패널은 페이지 자체의 설정을 보여줍니다. 호스트가 속성 `pageSettings` (속성 `page-settings`) 또는 `page` 위치의 마크업을 통해 설정을 전달한 경우입니다.

```js
editor.pageSettings = {
  name: '홈', address: '/', status: '초안 · 변경은 공개되지 않음',
  template: {value: 'main', options: [{value: 'main', text: '기본: 헤더와 푸터'}, {value: 'none', text: '헤더와 푸터 없음'}]},
  theme: {label: '일반적인', settings_url: '/admin/site'},
  publish: {note: '페이지가 게시되지 않은 동안, 방문자들은 이전 버전을 보게 됩니다..'},
  history: {count: 12},
};
editor.addEventListener('sf-editor-page-change', (event) => savePage(event.detail.key, event.detail.value));
editor.addEventListener('sf-editor-page-action', (event) => event.detail.action === 'publish' ? publish() : openHistory());
```

각 키는 필수적이지 않습니다 : 무엇이 없는지, 그것은 패널에 없습니다. 템플릿 목록 `options` - 떨어지는 목록, 그것이없는 - 단지 이름. 주제는 이름과 그것의 설정에 대한 링크입니다. 편집자는 아무것도 저장하지 않습니다 : 이름, 주소 또는 템플릿의 변경은 `sf-editor-page-change`에서 `{key, value}` (`key` - `name`, `address` 또는 `template`), "공개" 또는 "역사"를 클릭하면 `sf-editor-page-action`에서 `{action}` (`publish` 또는 `history`). 호스트는 변경을 유지하고 `pageSettings`를 다시 설정합니다. 설정없이 및 내용이없는 장소에서 `page` 패널은 짧은 팁을 표시합니다.

```html
<sf-editor>
  <div slot="page">…자신의 페이지 설정…</div>
</sf-editor>
```

## 권한과 테마

권리는 호스트에서 온다, 편집기에서 역할 스위치가 없습니다. `layout: false` - 저자는 텍스트 영역 내부 (`layout.area`)에만 글을 쓰고, 나머지는 잠금과 설명으로 덮여 있습니다. `reasons`는 호스트의 말로 잠금 설명을 대체합니다.

주제는 기본적으로 어떤 종류의 의미 수준을 나타내며, 해당 주제의 특성은 그림 위에 표시됩니다. `settings_url`은 주제를 변경하는 위치로 이동합니다.

## 블록 삽입, 이동, 열

하나의 카탈로그는 세 가지 방법으로 열립니다 : 블록 사이의 "+", 빈 라인에있는 "/"와 왼쪽 도서관 (전압 또는 눌러). "+"와 "/"는 도서관과 같은 섹션 목록을 표시합니다 : 표시 및 블록 수가있는 섹션이 위치에 열립니다, "다음" (또는 `←` 그리고 `Backspace` 빈 검색에서) 검색에서 찾은 섹션으로 반환합니다. "/" 텍스트에서 즉시 "텍스트" 섹션을 열어줍니다. `catalogue.also_in` (예를 들어, 버튼) 그것은 그것의 섹션에 서있다, 그리고 그것은 나열; 검색에서 - 한 번.

선택된 블록을 손잡이로 밀고, 선택된 블록의 경우 Alt+↑↓, 입력 중에는 Alt+Shift+↑↓을 사용합니다. 선택된 블록의 옆에 있는 블록으로 이동하여 공간을 열로 분할할 수 있습니다. "열로 분할" 기능은 손잡이 메뉴와 패널에서 사용할 수 있습니다.

## 설정과 데이터

오른쪽 패널은 각 값을 표시합니다 그것은 어디에서: 유형, 주제, 버전, 블록, 화면. 스크린 스위치 (컴퓨터, 태블릿, 전화)는 어떤 화면에 대한 값을 작성하고이 화면에 페이지를 표시합니다. "데이터" 탭은 출처 포트를 통해 호스트 출처와 블록을 연결합니다 : 출처, 필드 비교, 얼마나 많은, 빈 경우에 텍스트, 사전 보기 상태 (데이터, 빈, 오류, 다운로드) 및 같은 섹션의 블록과 연결.

## 블록 빌더

"자신의 블록을 만드십시오"또는 "사이트 블록을 만드십시오"는 디자이너가 열립니다 : 블록은 동일한 부분으로 수집되며, 작가에게 선택된 매개 변수가 열리고, 블록은 사이트 블록으로 저장됩니다 (`sf-editor-block-save`). 사이트 블록의 변경은 새 버전으로 저장되고 페이지에 모든 사본을 전송합니다 (`upgradeComposed`), 저자의 텍스트와 의미를 저장합니다.

## 결과

"결과"는 JSON 형식, 유틸리티 클래스를 가진 HTML 형식, 그리고 마크다운 텍스트 영역으로 페이지를 보여줍니다. 이 기능은 `output`을 제공합니다.

## 키보드 조작

다음과 같이 기록된 조합은, [키보드](/ko/components/content/kbd/#본문의-키-조합)의 `data-sf-shortcut` 속성에 있는 방식과 동일합니다: `mod` – `⌘` (Mac) 및 `Ctrl` (기타 시스템), `alt` – `⌥` (Mac) 및 `Alt` (기타). 편집기는 이 두 가지 기록을 모두 이해합니다.

| 어디에? | 키보드 | 동작 |
|:---|:---|:---|
| 페이지 | `enter` / `escape` | 아래와 깊은 곳으로 올라가 |
| 페이지 | `up`, `down` | 이웃 블록 |
| 페이지 | `alt+up`, `alt+down` | 블록을 옮기기 |
| 페이지 | `backspace` 또는 `delete`, `mod+d` | 삭제, 복제 |
| 텍스트 | `enter`, `backspace` 처음에 | 분리하고 연결 |
| 텍스트 | `/` | 카탈로그 |
| 텍스트 | `alt+shift+up`, `alt+shift+down` | 블록을 움직이면 세트를 끊지 않는다. |
| 어디서나 | `mod+z`, `mod+shift+z` | 단일 문서와 구조에 대한 이야기 |

## API 레퍼런스

이 절은 Framework 릴리스 `ui-da57c86bfa12`를 기반으로 한 `editor` 패키지의 `editor-bf638d73f3ea` 릴리스에 포함된 컴포넌트 매니페스트에서 생성되며 패키지 릴리스와 함께 갱신됩니다. 설명을 고치려면 매니페스트를 수정하세요.

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `search-placeholder` → `searchPlaceholder`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

| | |
|:---|:---|
| 태그 | `<sf-editor>` |
| 용도 | 단일 편집기 블록 페이지 SIMAI : 하나의 컴포지션 문서, 깊이에 링크. 텍스트에 대한 링크 - 인쇄, 옆에있는 링크 - 블록 선택, Esc - 위, Enter - 아래. 하나의 카탈로그 ("텍스트"와 "블록", 그룹, 이미지 옵션, 검색, 선택, 최근) 블록 사이에 "+"를 제공합니다, "/" 텍스트와 도서관; 블록은 위치 라인 또는 Alt + 샷과 함께 핸드백을 이동하고, 블록 근처의 링크는 열에 위치를 나누고 있습니다. 매개 변수 패널은 각각의 의미 (타입, 테마, 버전, 블록, 화면)를 나타내고 화면에 표시; "데이" 블록은 블록을 통해 출처를 연결합니다. |
| 계약 | `smart.editor`, 버전 `1.6.3` |
| 배포 | `editor` 패키지(`SF_BOOT_CONFIG.packages.editor`) |
| [수명 주기](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계: 릴리스 간에 API가 바뀔 수 있습니다. |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | `host-required` |

### 속성

- `template` – `string`, 기본적으로 `default`. 템플릿 그리기 이름; `default` – 기본.
- `root-class` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 CSS 클래스입니다.
- `root-style` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 스타일입니다. 예: `max-width: 20rem`.
- `screen` – `string`, 기본값은 `desktop`이며, 값은 `desktop`, `tablet`, `phone` 입니다. 페이지가 그려지는 화면 및 설정 값: 데스크탑 (lg), 태블릿 (md), 휴대폰 (xs).
- `readonly` — `boolean`, 기본값 `false`. 페이지를 읽기 전용으로 엽니다. 라이브러리, 삽입, 이동, 삭제, 설정, 업로드, 저장을 표시하지 않지만 선택, 구조, 화면 전환과 결과는 계속 제공합니다. 문서 포트가 `rights.save: false`로 응답하거나 현재 언어가 `rights.languages`에 없을 때도 읽기 전용으로 전환합니다.
- `preferences-key` – `string`, 기본적으로 비어 있습니다. 선택된 및 최근 블록은 SF.Preferences에서 저장됩니다 (sf-editor/&lt;key&gt;). – 세션 동안만 유효합니다.
- `heading` — `string`, 기본적으로 비어 있습니다. 편집 중인 페이지의 이름은 상단 줄의 시작 부분에 있으며 (애플리케이션 내의 페이지 이름).
- `caption` – `string`, 기본적으로 비어 있습니다. “페이지의 위치 또는 상태 (앱 용어)”라는 짧은 문구.
- `label` - `string`. 페이지 이름을 사용할 수 있습니다.
- `document` - `object`, 기본적으로 `null`. 페이지: Ui-layout 프로필의 Composition Document (바너, 메인 및 콘텐츠 정보 페이지를 가진 layout.page 또는 layout.regions). 새로운 문서는 새로운 방향으로 시작; 편집자가 변경에 직접 보낸 문서는 알게되고 저장됩니다.
- `types` – `array`, 기본적으로 `[]`. 애플리케이션의 블록 유형은 SIMAI 프레임워크의 유형과 함께 제공되며, 그 렌더기는 렌더기에 추가됩니다.
- `renderers` – `object`, 기본적으로 `null`. 애플리케이션 유형 렌더러: 페이지는 해당 웹사이트가 그리는 방식과 동일하게 그려집니다.
- `editor-manifests` – `array`은 `object`에서 기본적으로 `[]`로 설정됩니다. 블록의 유형에 대한 매개변수 설명 또는 내장 기능 대체: 이를 통해 매개변수 패널이 구성됩니다.
- `site-blocks` – `array`, 기본적으로 `[]`. 블록 빌더에서 제공하는 자체 블록; 카탈로그에는 각 최신 버전이 제공됩니다.
- `words` – `object`, 기본적으로 `null`. 앱 블록의 단어는 지역 설정에 따라 다릅니다.
- `rights` – `object`, 기본적으로 `null`으로 설정됩니다. 앱에 따르면, 다음 설정을 변경할 수 있습니다: ‘레이아웃 false’는 작가가 텍스트 영역 내에서만 작성하도록 합니다. ‘템플릿 false’는 사이트 템플릿을 숨깁니다. ‘빌더 false’는 블록 생성기를 숨깁니다. 편집기에는 역할 전환 기능이 없습니다.
- `theme` – `object`, 기본값은 `null`입니다. 이 웹사이트의 주제는 기본적으로 하나의 의미 발생 수준을 나타내며, 해당 속성은 그림으로 표시됩니다. 사용자는 이 값을 변경할 수 없습니다. settings_url은 이 값을 변경할 수 있는 위치로 연결됩니다.
- `media` - `object`, 기본적으로 `null`. 문서 포트 근처에 호스트를 다운로드 : 이미지 필드에 다운로드 버튼이 나타나고 파일은 `upload(file)`로 이동하고 필드는 그가 반환 한 미디어에 대한 링크를 취합니다; 홀스트는 `url(ref)`에 따라 미디어에 대한 링크를 그립니다.
- `page-settings` — `object`, 기본값 `null`. 선택한 블록이 없을 때 설정 패널에 페이지 이름과 주소(수정 가능), 사이트 템플릿(`options`이 전달된 경우의 목록), 테마 변경 링크, 게시와 이력을 표시합니다. 편집기는 저장을 수행하지 않고 변경과 클릭을 `page-change`와 `page-action` 이벤트로 알립니다. 애플리케이션에서 저장하고 설정을 다시 전달합니다. 설정이 없고 `page`에도 콘텐츠가 없으면 짧은 안내를 표시합니다.

### 메서드

- `select(args?: object)` - `object`를 반환합니다. 블록을 클릭하는 것과 동일하게 선택; ID 없이는 선택이 제거됩니다.
- `edit(args: object)` - `object`를 반환합니다. 텍스트 블록의 끝에 코어를 넣습니다.
- `insert(args: object)` - `object`를 반환합니다 블록 후 또는 그가 처음으로 적합한 곳에 블록 유형 (그리고 옵션)을 추가; 값은 새로운 블록의 ID입니다.
- `undo()` — `object`를 반환합니다. 직전 작업을 취소합니다(mod+Z, Apple 기기에서는 ⌘Z, 그 외에는 Ctrl+Z). 텍스트 입력과 구조 편집은 같은 변경 이력에 기록됩니다.
- `redo()` — `object`를 반환합니다. 취소한 작업을 다시 실행합니다(shift+mod+Z, Apple 기기에서는 ⇧⌘Z, 그 외에는 Ctrl+Shift+Z).
- `setParameter(args: object)` - 반환 `object`. 블록의 매개 변수를 설정, 화면에 - 값이 화면에 따라 다르다면.
- `editTemplate(args?: object)` — 원래 `object`을 되돌립니다. 사이트 템플릿의 수정 작업을 시작합니다 (또는, false인 경우, 작업을 중단합니다): 모든 페이지의 상단 및 하단 디자인 수정.
- `buildBlock(args?: object)` - 돌아오는 `object`블록 디자이너 : 새로운 사이트 블록, 선택한 블록 또는 어디서나 변경해야하는 사이트 블록을 열어줍니다.
- `output(args: object)` - 돌아오는 `object`JSON, HTML 또는 Framework 클래스의 페이지를 표시하는 문서; 의미는 텍스트입니다.

### 이벤트

모든 이벤트는 요소에서 발생하고 버블링합니다. 이벤트 이름의 동사는 [이름과 공통 용어](/ko/guide/smart-components/names/)에 정의되어 있습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델 → 기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)를 참고하세요.

- `change` — `detail`: `{ document: object, reason: string, scope: "page" | "template" }`. 페이지가 변경되었습니다: {문서, 변경 이유, 적용 범위}. 첨부 파일은 문서를 저장하며, 적용 범위 템플릿은 모든 페이지의 머리글 또는 바닥글을 의미합니다.
- `sf-editor-select` — `detail`: `{ ids: array }`. 선택된 블록: {ids}; 아무것도 선택되지 않은 경우 비어 있습니다.
- `sf-editor-block-save` — `detail`: `{ manifest: object, words: object, changes: array }`. 사이트 블록을 저장했습니다: {manifest, 단어, 변경}. manifest 파일을 site-blocks에 저장하세요.
- `sf-editor-page-change` - `detail`: `{ key: "name" | "address" | "template", value: string }`. 페이지 설정 변경: `{key: name | address | template, value}`. 페이지를 저장하고 `page-settings`를 다시 설정합니다.
- `sf-editor-page-action` — `detail`: `{ action: "publish" | "history" }`. 게시 버튼 또는 스토리 버튼을 누르면: `{action: publish | history}`. 앱이 작동합니다.

### 접근성

- 그룹 : 그룹 (`group`)
- 접근성 이름: 내부에서 제공됩니다.
- 키: `Tab`, `Enter`, `Escape`, `ArrowUp`, `ArrowDown`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Meta+Z`.
- 집중: 페이지는 하나의 정지; Enter와 Esc는 안으로, 바깥으로 이동하며, 화살표는 옆으로; 패널은 Tab으로 이동; 변경 사항은 상태 표시줄에 표시됩니다.

### 최소 마크업

```html
<sf-editor id="page"></sf-editor> <script>page.document = doc; page.addEventListener('change', (e) => save(e.detail.document));</script>
```

### 소스

- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor`
- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor/rule.js#name=cl-editor`

## 참고 항목

- [콘텐츠 편집기](/ko/pro/editor/editor-content/) - 이전 편집자 및 `<sf-editor>`로의 전환.
- [사용자 정의 블록](/ko/sets/editor/blocks/) - 편집자 카탈로그에 대한 블록을 만드는 방법.
- [편집기 녹음기](/ko/guide/layouts/editor/overview/) 편집자가 수집한 부분입니다.
