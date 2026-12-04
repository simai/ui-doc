---
title: "표"
description: "서버 컬렉션을 표로 표시합니다. 검색, 필터, 행 선택, 작업, 열 설정과 페이지 나누기를 지원합니다."
---

# 표

:badge[sf-view]{variant=outline scheme=on-surface size=1/2} :badge[1.41.1]{variant=outline scheme=on-surface size=1/2} :badge[sf-view-table]{variant=outline scheme=on-surface size=1/2} :badge[1.40.1]{variant=outline scheme=on-surface size=1/2}

데이터 뷰는 데이터베이스의 상품, 주문, 사용자 레코드를 표로 표시합니다. 표 위에서 검색과 필터를 적용하고, 각 행을 선택하거나 작업을 실행하고, 아래에서 페이지를 이동합니다. 사용자는 열을 설정할 수 있습니다. 레코드가 많고 열별 비교가 필요한 관리 화면의 목록에 적합합니다. 데이터, 권한과 실제 작업은 애플리케이션이 관리합니다. 표 `<sf-view-table>`은 받은 데이터를 표시하고 사용자의 의도를 이벤트로 알립니다. `<sf-view>`는 표를 감싸고 호스트 포트로 애플리케이션에 연결합니다. 두 요소는 `view` 세트에 포함됩니다.

**`view` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI View](/ko/sets/view/) 세트(`simai/ui-view`, npm `@simai-studio/view`)에 포함되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 세트 릴리스의 컴포넌트별 버전은 [데이터 뷰](/ko/sets/view/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

:::example {id="smart-components/table/overview" label="프로젝트 컬렉션"}
:::

## 사용 방법

### 세트 연결

`<sf-view-table>`과 `<sf-view>`는 Framework 릴리스와 별도로 `view` 세트에서 제공합니다. Pro 라이선스(PolyForm Small Business 1.0.0 또는 PolyForm Noncommercial 1.0.0)가 적용되며 요청하면 SIMAI 상업용 라이선스를 받을 수 있습니다. Core 스크립트에서 한 줄로 연결합니다.

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

세트에는 [`<sf-view-properties>`](/ko/sets/view/properties/), 보드, 카드 목록, 캘린더도 들어 있습니다. 자세한 내용은 [세트 연결](/ko/sets/connect/)를 참고하세요. 기존 `pro` 패키지를 고정한 프로젝트에서는 [Pro](/ko/pro/)의 설명에 따라 패키지 복사본을 연결합니다.

### 이름과 설정 키

`aria-label`은 표 영역의 필수 접근성 이름입니다. `table-settings-key`는 사용자의 열 설정을 어떤 키에 저장할지 지정합니다. 생략하면 요소의 `id`을 키로 사용하고, `id`도 없으면 페이지에 있는 인스턴스 순번을 사용합니다. 여러 페이지에서 사용하는 표에는 키를 명시하세요.

### 열과 행

데이터는 HTML 속성이 아닌 메서드로 전달합니다. `setColumns(columns)`은 애플리케이션에서 허용한 열, `setRows(rows)`는 현재 레코드를 설정합니다. `setTableData(patch)`은 여러 부분을 함께 갱신하며, `addRows(rows)`는 ‘더 보기’ 모드에서 다음 페이지를 추가합니다. 열에는 고정된 `key`, 행에는 고정된 `id`가 필요합니다.

`sortable: true`이 설정된 열은 헤더를 눌러 정렬합니다. 표는 행을 직접 재정렬하지 않습니다. `{key, direction}`(`asc`, `desc`, `null` 중 하나)를 담아 `sf-view-table-sort-change`를 보내면, 애플리케이션에서 정렬된 데이터를 로드하고 `setSort(key, direction)`로 현재 정렬을 표시합니다.

### 데이터 상태

`data-state` 또는 `setDataState(state)`는 데이터 상태 `loading`, `populated`, `empty`, `error`를 표시합니다. 기본값은 `auto`이며, 행이 있으면 표를 채우고 없으면 빈 표를 표시합니다. 기존 행을 다시 불러올 때는 행을 그대로 두되 흐리게 표시합니다. `error` 상태에서는 다시 시도 버튼을 표시하고, 누르면 `sf-view-table-refresh`를 보냅니다. 상태 문구는 `loading-text`, `empty-text`, `error-text`, `retry-text`으로 지정할 수 있습니다. 생략하면 페이지 언어의 문구를 사용합니다. `loading-text`는 화면에 표시되지 않으며, 스켈레톤이 보이는 동안 스크린 리더가 읽습니다.

### 셸의 영역

불리언 속성으로 각 영역을 켜거나 끕니다. `toolbar`은 도구 모음, `selectable`는 행 선택 및 일괄 작업, `settings`은 열 설정, `actions`는 행 작업과 ‘만들기’, `row-actions`는 행 작업 열만 제어합니다(‘만들기’는 유지). `pagin`은 내장 페이지 나누기를 켜고, `pagination-total`, `pagination-page-size`, `page-sizes`는 전체 레코드 수, 페이지 크기, 크기 선택 목록을 설정합니다. `sf-pagination-change`, `sf-pagination-size-change`, `sf-pagination-load-more` 이벤트는 [페이지 나누기](/ko/smart/navigation/pagination/)에서 발생합니다. `vertical-scroll="page"`는 표 자체 대신 페이지를 스크롤하게 합니다. `context-menu-columns`(1~4)는 설정 메뉴를 여러 열로 나눕니다.

`<sf-view>`의 `chrome` 속성에는 `toolbar`, `pagination`, `select`, `settings`을 지정할 수 있습니다. 속성이 없으면 모두 표시합니다. `toolbar`은 뷰의 기본 검색줄입니다. `content` 슬롯에 자체 도구 모음이 있는 `<sf-view-table>`를 넣으면 기본 검색줄은 표시하지 않습니다. `chrome`에 `toolbar`이 없으면 뷰에서 표에 `layout="table"`를 설정합니다. 좁은 화면의 목록은 표 자체에 지정된 `layout="auto"`을 유지합니다.

뷰 영역의 이름은 `<sf-view>`에 설정한 `aria-label`입니다. 지정하지 않으면 공통 이름 ‘데이터 뷰’를 사용합니다. ‘전체’가 표시되는 페이지 줄은 애플리케이션의 첫 응답 이후에 나타납니다. 목록을 불러오기 전이나 오류 또는 접근 거부 상태에서는 숨깁니다.

### 검색과 필터

입력이 잠시 멈추면 검색어를 `event.detail.search`에 담아 `sf-view-table-search-change`를 보냅니다. `setFilterFields(fields)`은 허용된 필드와 필터 연산자를 전달합니다. 필터를 적용하면 `sf-view-table-filter-change`를 보내며 `event.detail`에는 템플릿(`templateKey`, `templateLabel`), 값 `values`, 라벨 `tags`가 들어갑니다. `getFilterPayload()`은 언제든 같은 객체를 반환합니다.

`multi-select` 및 `single-select` 필드의 선택지는 셀과 같이 색상 태그로 표시할 수 있습니다. `templateParams: {badge: true}`을 사용하며, 색상은 `option.color`(Framework 스킴 또는 16진수), 아이콘은 `option.icon`에 지정합니다.

파일 필터는 이미지, 문서, 압축 파일, 기타 유형을 제공합니다. 색상 필터는 필드의 팔레트를 견본으로 표시합니다. 두 필터는 모두 `in` 연산자로 선택한 값을 전달하며, 각 유형에 속하는 파일은 애플리케이션이 결정합니다. 팔레트가 없는 색상은 텍스트로 검색합니다. 텍스트 필터에는 ‘포함…’이 표시됩니다.

열의 셀과 필터 요소는 속성 유형에 맞는 공통 렌더러로 표시합니다. [속성 유형별 필드](/ko/guide/smart-components/field-renderers/)을 참고하세요.

### 작업과 만들기

행 하나나 선택한 행에 작업을 실행하면 `{action, scope, ids, revisions}`를 담아 `sf-view-table-apply`를 보냅니다. `scope`은 행 하나에 `entry`, 선택한 행에는 `selection`이고, `revisions`은 레코드 ID별 리비전입니다. 내장 행 작업은 표 카탈로그의 `view`(눈), `edit`(연필), `delete`입니다. 호스트가 카탈로그에 삭제 작업을 명시하지 않아도 ‘삭제’에는 오류 색상을 적용합니다. `setBulkActions(actions)`은 일괄 작업을 설정하며 아무 행도 선택하지 않으면 비활성화됩니다. `getSelectedRecordIds()`은 선택한 ID를 반환합니다.

‘만들기’ 버튼을 누르면 `{item: null}`를 담아 `sf-view-table-create`를 보냅니다. `setCreateItems([{id, name}])`으로 버튼에 메뉴를 추가하면 메뉴 항목을 선택할 때 `{item: id}`를 받습니다. `setToolbarActions(items)`로 도구 모음 메뉴에 사용자 작업을 추가합니다. 작업을 선택하면 `{action, href}`을 담아 취소 가능한 `sf-view-table-toolbar-action`를 보내며, `preventDefault()`이 없으면 같은 사이트의 `href`로 이동합니다.

`<sf-view>`은 어댑터가 `create-record` 기능을 선언한 경우 ‘만들기’ 버튼을 표시합니다. 포트는 사용자의 만들기 권한을 별도 필드로 전달하지 않습니다. 호스트는 이 사용자를 위해 생성한 어댑터에 `create-record`을 선언하고, 실제 권한이 없는 `view.create_record` 요청에는 `refused`로 응답합니다.

### 표 또는 목록

`layout`는 레코드 표시 형태를 선택합니다. `table`는 표(기본값), `list`은 압축 목록입니다. `auto`는 표 컨테이너가 `list-below` 이상일 때 표를, 더 좁을 때 목록을 표시합니다. 브라우저 창이 아니라 컨테이너의 너비가 기준이므로 패널이 열려 표의 폭이 줄면 목록으로 바뀝니다. 도구 모음이 있는 `<sf-view>`은 표에 `auto`을 설정합니다. 도구 모음이 없는 내장 목록은 표로 유지되며, 애플리케이션이 `<sf-view-table>`에 명시한 `layout`은 변경하지 않습니다.

압축 목록의 각 레코드는 선택 체크박스(`selectable` 사용 시), 제목, 라벨이 있는 필드 몇 개, 행 메뉴로 구성됩니다. `role: 'title'`가 설정된 열을 제목으로 사용하며 없으면 첫 데이터 열을 사용합니다. `priority` 값이 낮은 열부터 필드를 고르고, `priority`가 없는 열은 원래 순서대로 뒤에 놓습니다. `list-fields`는 필드 수를 지정하며 기본값은 3개입니다. 나머지 레코드 내용은 표 행과 마찬가지로 해당 레코드를 열면 확인할 수 있습니다.

:::example {id="smart-components/table/list" label="우선순위에 따라 필드 두 개를 표시하는 압축 목록"}
:::

목록의 도구 모음은 한 줄에 들어갑니다. 검색 필드 옆에 필터, 정렬(정렬할 수 있는 열이 있을 때), 만들기 아이콘 버튼을 표시합니다. 필터 버튼은 적용한 조건 수를 보여 주며, 조건은 아래의 가로 스크롤 가능한 태그 줄에 표시됩니다. 조건은 개별 해제할 수 있습니다. 필터는 전체 화면 시트로 열립니다.

### 트리

`tree`을 지원하는 어댑터는 트리로 응답하고 `<sf-view>`는 레코드를 계층별로 표시합니다. 쿼리 응답에는 `tree: {mode: 'tree', parent: null}`과 첫 수준의 루트 레코드가 들어가며 각 레코드는 `has_children`을 알립니다. 노드를 열면 해당 노드의 `id`을 담아 `tree.expand`를 요청합니다. 어댑터는 그 노드의 자식을 `id`과 같은 `tree.parent`로 반환합니다. 긴 수준은 페이지로 받습니다. `tree.has_next`와 `tree.cursor`으로 수준의 끝에 ‘더 보기’ 행을 두고 같은 수준의 다음 페이지를 요청합니다. 트리에는 일반 페이지 나누기가 없습니다. `flat` 모드는 일반 목록이고 `flattened` 모드는 트리 검색 또는 필터 결과입니다. 각 레코드는 루트부터의 경로인 `path`을 담으며 압축 목록은 레코드 제목 아래에 경로를 표시합니다.

트리는 제목 열(`role: 'title'`) 또는 첫 데이터 열에서 시작합니다. 행은 깊이에 따라 들여쓰며, 하위 항목이 있으면 펼치기 버튼과 아이콘을 표시합니다. 레코드의 `icon`와 `icon_expanded`이 없으면 하위 항목이 있는 노드는 폴더, 최하위 노드는 문서 아이콘을 사용합니다. `icon`와 `icon_expanded` 필드는 포트 1.9.0에 포함됩니다.

노드를 이동하려면 `tree-move` 기능을 켭니다. 레코드의 `actions`에 있는 `move` 작업이 대상 선택기를 엽니다. 뷰는 허용되는 상위 노드를 `node.targets` 의도로 어댑터에 요청하며, 허용된 노드와 루트만 표시합니다. 새 `parent`, 순서를 변경할 수 있을 때의 `index` 위치와 레코드 리비전을 담아 `node.move`를 보냅니다. `create` 작업으로 노드 아래 레코드를 만들 때는 `parent`을 담아 `view.create_record`를 보냅니다. 각 작업은 레코드의 `actions`에 선언된 경우에만 표시됩니다.

`<sf-view-table>`은 트리를 표시합니다. `__tree`가 있는 행은 `<sf-view>`이 씁니다. 노드 버튼을 누르면 `{id, expanded}`를 담아 `sf-view-table-expand`를 보내고, ‘더 보기’ 행을 누르면 `{direction, parent, cursor}`을 담아 `sf-view-table-load-more`를 보냅니다. 두 요청에 모두 뷰가 응답합니다. 뷰가 발생시키는 트리 의도는 `{intent, payload}`를 담은 `sf-data-view-tree` 이벤트로 전달됩니다. `expandNode(id)`, `collapseNode(id)`, `loadMoreNodes(parent, cursor)`, `openMoveDialog(record)` 메서드로도 같은 동작을 실행할 수 있습니다.

### 열 너비와 순서

**너비.** 헤더 사이 경계선 주변의 투명한 핸들을 끌어 열 너비를 변경합니다. 커서가 `col-resize`로 바뀌며 마우스를 올리거나 끄는 동안 행을 따라 열 경계가 표시됩니다. 이 핸들은 ‘열 너비 조정: …’이라는 접근성 이름이 있는 버튼입니다. 키보드에서는 `Tab`로 포커스를 옮기고 `ArrowLeft`과 `ArrowRight`로 너비를 바꿉니다. 열의 `minWidth`와 `maxWidth`이 조정 범위를 정합니다.

**순서.** 열 헤더를 끌어 순서를 바꿉니다. 끄는 동안 해당 열은 모든 행에서 흐려지고 놓을 위치에는 표의 전체 높이만큼 점선 윤곽이 표시됩니다. 고정 열은 고정 열 사이에서, 다른 열은 다른 열 사이에서만 움직입니다. 끌다가 놓아도 헤더 클릭으로 처리하지 않으므로 정렬되지 않습니다. 키보드에서는 표 설정의 열 목록을 사용합니다. 시스템 작업 열은 크기를 바꾸거나 옮길 수 없습니다.

헤더 끌어 놓기는 `SF.Sortable.attach`를 사용합니다([표의 열](/ko/smart/editor/sortable/#표-열-sf-sortable-attach) 참고). 첫 끌기 동작에서 표가 `sf-sortable` 스크립트를 로드합니다. 너비나 순서를 바꾸면 아래 설명과 같이 `kind: 'columns'`를 담은 `sf-view-table-save` 이벤트가 애플리케이션에 전달됩니다.

### 행과 파일 끌어 놓기

- `drag-rows` — 표의 행을 레코드로 끌어낼 수 있습니다. 행 하나를 끌거나, 선택한 행을 끌기 시작해 선택한 레코드 전체를 옮깁니다. 시작 시 `{ids, source}`을 포함한 `sf-view-table-rows-drag`로 알립니다. 예를 들어 `accept-records`를 지정한 [나무](/ko/smart/navigation/tree/)가 레코드를 받아 폴더에 넣을 수 있습니다.
- `row-reorder` — 목록 내부에서 행을 끌어 순서를 바꿉니다. 끌 때 놓을 위치를 표시하고, 놓은 뒤에는 `{ids, before, order}`을 담아 `sf-view-table-move`를 보냅니다. 데이터에는 옮긴 ID, 그 앞에 삽입된 행(맨 끝이면 `null`), 바뀐 전체 순서가 들어갑니다. 순서가 바뀌지 않으면 이벤트를 보내지 않습니다. 애플리케이션이 순서를 저장하며 `<sf-view>`에서는 호스트 포트([행 순서 변경과 셀에 저장](#행-순서-변경과-셀에-저장))를 사용합니다.
- `accept-files`에서 `<sf-view>` - 프레젠테이션은 컴퓨터에서 파일을 끌 수 있습니다 : 그 위에있는 동안, 다운로드 영역이 표시되고, 출시 후 `sf-data-view-files-drop`에서 `{files}`.

### 셀의 체크박스

`inline-edit`을 지정하면 `type: 'boolean'`가 있는 열의 불리언 셀을 체크박스로 표시할 수 있습니다. 레코드의 `editable` 목록에 해당 열의 필드가 있어야 합니다. 이 방식으로 애플리케이션은 사용자에게 레코드별 편집 권한을 부여합니다.

```js
table.setColumns([
  {key: 'title', label: '이름'},
  {key: 'published', label: '게시됨', type: 'boolean'}
]);
table.setRows([
  {id: 7, title: '분기 보고서', published: true, editable: ['published'], revision: 'r12'},
  {id: 8, title: '초안', published: false, editable: []}
]);
```

체크박스를 누르면 `{id, key, value, revision}`를 담아 `sf-view-table-cell-set`를 보냅니다. 애플리케이션이 응답할 때까지 체크박스는 비활성화됩니다. 표는 값을 자체 저장하지 않고 애플리케이션 응답으로 행을 다시 그립니다. `<sf-view>`에서는 호스트 포트([행 순서 변경과 셀에 저장](#행-순서-변경과-셀에-저장))를 통해 셀 값을 저장합니다.

기본적으로 행동의 단추는 표시자 아래, 초점 또는 현재 (`row-actions-visible="hover"`) 라인에서 볼 수 있습니다; `always`는 모든 라인에 표시됩니다.

### 빈 상태

응답을 받았는데 행이 없으면 표는 자신의 크기에 맞는 [빈 상태](/ko/smart/feedback/empty-state/)을 표시하고 원인을 구분합니다. 권한 없음(`refused`), ‘다시 시도’가 있는 오류, 활성 검색이나 필터를 초기화하는 버튼이 있는 ‘검색 결과 없음’, 또는 만들기가 허용된 경우 ‘만들기’가 포함된 ‘레코드 없음’입니다. 요청 중에는 스켈레톤을 유지합니다. `empty-text`과 `error-text`는 ‘레코드 없음’ 및 오류 상태의 제목입니다. `empty` 슬롯은 오류를 포함한 모든 상태에서 기본 블록을 대체하며, 이 경우 내장 문구와 ‘다시 시도’ 버튼은 표시하지 않습니다.

표는 첫 렌더링 때 슬롯 요소를 문서에서 꺼냅니다. 그 이후 `id`로 검색하면 `customElements.whenDefined('sf-view')` 이후에도 `null`를 반환합니다. `body` 끝에서 패키지 코드가 도착하기 전에 스크립트 최상위에서 블록 참조를 얻고, `sf-data-view-state` 이벤트에 따라 블록을 수정하세요. 뷰가 이벤트를 보내기 전에 표는 상태의 원인을 `emptyContext` 프로퍼티에 기록합니다.

| `detail.state` | `table.emptyContext`의 내용 |
|:---|:---|
| `empty` | `{kind, reset}`: `kind` — `no-access`, `nothing-found` 또는 `no-data`; `reset`은 `nothing-found` — `search`, `filters` 또는 `both` |
| `error` | `{caused}`: `true`, 오류가 사람의 검색 또는 필터에 의해 발생하는 경우 |

슬롯 블록의 `id` `retry`, `create`, `reset-query` 작업은 표가 직접 실행합니다. 요청을 다시 보내거나, 도구 모음 버튼과 같이 `create-record` 지원 여부를 먼저 확인해 만들기 의도를 보내거나, `reset`에 지정된 값을 지웁니다. 페이지 코드에서 요청을 중복으로 보낼 필요가 없습니다.

```html
<sf-view id="solutions" preferences-key="cms.solutions" aria-label="해결책">
  <sf-view-table slot="content" aria-label="해결책">
    <sf-empty-state slot="empty" id="solutions-empty" heading-level="2"></sf-empty-state>
  </sf-view-table>
</sf-view>
<script>
  const view = document.getElementById('solutions');
  const empty = document.getElementById('solutions-empty'); // 코드가 도착하기 전에
  const words = {
    'no-data': ['아직 해결책은 없어요.', [{id: 'create', text: '만들기'}]],
    'nothing-found': ['해결책은 찾지 못했습니다.', [{id: 'reset-query', text: '검색어 지우기', appearance: 'outline'}]],
    'no-access': ['해결책에 접근할 수 없음', []],
    error: ['해결책을 충전할 수 없었다.', [{id: 'retry', text: '다시 시도', appearance: 'outline'}]],
  };
  view.addEventListener('sf-data-view-state', ({detail}) => {
    if (detail.state !== 'empty' && detail.state !== 'error') return;
    const context = view.querySelector('sf-view-table').emptyContext ?? {};
    const kind = detail.state === 'error' ? 'error' : context.kind;
    const [heading, actions] = words[kind] ?? words['no-data'];
    empty.setAttribute('kind', kind);
    empty.setAttribute('title', heading);
    empty.setAttribute('live', context.caused ? 'alert' : 'auto');
    empty.actions = actions;
  });
</script>
```

`<sf-view>` 없이 단독으로 사용하는 표는 ‘레코드 없음’과 오류만 표시합니다. 자세한 내용은 [텅 빈 상태](/ko/guide/smart-components/data/#빈-상태)를 참고하세요.

### 목록 페이지의 스크롤

`<sf-view-table>`의 `vertical-scroll`은 세로 스크롤의 범위를 선택합니다. `self`이면 표의 프레임 안에서, `page`이면 페이지 자체에서 스크롤합니다. 애플리케이션이 다른 값을 지정하지 않으면 데이터 뷰는 표에 `page`를 설정합니다. 이때 표 높이는 행 수에 맞춰 늘어나고 목록 화면에서는 페이지 자체가 스크롤됩니다. 가로 스크롤은 표 안에서 이루어지며, 스크롤바 대신 창 하단에 고정한 컨트롤을 표시합니다. 도구 모음은 위쪽에 고정하고 표 헤더는 바로 아래에 배치합니다. 표 설정의 ‘뷰’ 탭에서 ‘필터와 헤더 고정’을 전환할 수 있으며 기본값은 켜짐입니다.

### 개인 뷰

`<sf-view>`에 `preferences-key`(보통 컬렉션 이름)을 지정하면 표 배치, 정렬, 페이지 크기를 `sf-table/<preferences-key>` 키 아래에 [개인적인 모습](/ko/guide/smart-components/view-preferences/)로 저장하고 첫 요청부터 적용합니다. 첫 요청에 사용자의 정렬과 페이지 크기가 담기며, 데이터 열을 처음 표시할 때 사용자 배치를 사용합니다. 응답 전 스켈레톤에는 데이터 열이 보이지 않습니다. 키가 없으면 이 설정을 저장하지 않습니다. 값의 필드 `columnSettings`, `widths`, `view`, `sort`, `pageSize`는 표 매니페스트(`persistence.view_preference`)에 선언되어 있습니다. 서버는 다섯 필드를 모두 첫 렌더링용으로 페이지에 전달할 수 있습니다. 아래 `<sf-view-table>` 레퍼런스와 [개인적인 의미의 영역](/ko/guide/smart-components/view-preferences/#값의-필드)를 참고하세요.

### 열 프리셋과 설정

열의 너비, 순서, 표시 여부, 고정은 뷰 설정입니다. 변경하면 `kind: 'columns'`, `reason`, `tableSettingsKey`와 전체 설정 `columnSettings`를 담아 `sf-view-table-save`를 보냅니다. 독립형 표는 값을 애플리케이션에 전달하고, 애플리케이션은 다음 로드에서 `setTableSettings(settings)`으로 적용합니다. `<sf-view>`에서는 항상 사용자의 개인 레이어에 기록합니다. `settings.save_personal` 의도와 `base_revision`로 `data.column_settings.layers.personal`의 리비전을 보내며, 호스트가 레이어를 아직 전달하지 않았다면 `data.column_settings.target`의 리비전을 사용합니다. 둘 다 없으면 뷰가 자체적으로 `unavailable`로 응답하며 호스트에 의도를 전달하지 않습니다. 쿼리 응답에 현재 리비전을 담은 개인 레이어 또는 해당 리비전이 있는 `target`을 전달하세요.

`conflict` 응답에는 `answer`와 함께 레이어의 현재 리비전 `current_revision` 및 변경된 레이어의 열 `columns`가 들어갑니다. 뷰는 `message`를 알림으로 표시하고 다음 쓰기에 사용할 리비전을 갱신합니다. 호스트가 `data.column_settings`을 보냈으면 해당 열 설정을, 아니면 `current_revision`과 `columns`을 사용합니다. 이 값도 없으면 목록을 다시 요청하며 쿼리 응답에 현재 리비전의 레이어가 담깁니다. 이후 이 기기에서 열 설정을 저장할 때는 새 리비전을 사용합니다.

`saveColumnSettings(columnSettings, {shared, base_revision})`으로 페이지 코드에서 배치를 저장합니다. `shared: true`가 있으면 `shared-column-settings` 기능과 `settings.save_shared` 의도를 통해 공용 레이어에 저장하고, 없으면 개인 레이어에 저장합니다. 표에서 사용자에게 레이어 선택 기능을 제공하지 않으므로 공용 레이어는 페이지 코드에서 이 호출로만 쓸 수 있습니다. `base_revision`는 레이어에서 읽은 리비전을 대체합니다. `resetColumnSettings()`은 표 설정의 ‘초기화’와 같습니다. 개인 레이어의 리비전을 기준으로 빈 배치 `{}`을 저장하고 기본값은 호스트에서 결정합니다. 배치 저장 위치는 [개인적인 모습은 테이블의 붕괴](/ko/guide/smart-components/view-preferences/#표의-열-레이아웃과-포트의-개인-설정)에 설명되어 있습니다. 저장된 뷰는 `setTemplates(templates)`로 전달합니다. ‘프리셋’ 탭의 변경은 `sf-view-table-template-save`, `sf-view-table-template-select`(`{key}`), `sf-view-table-template-delete`(프리셋별 `{key}`) 이벤트로 전달됩니다. `sf-view-table-template-save`에는 양식의 프리셋 하나가 들어갑니다. ‘프리셋’ 탭에서 ‘적용’을 눌러 여러 프리셋의 순서, 고정 또는 기본값을 바꾸면 배열을 받습니다. `<sf-view>`은 `key`이 설정된 프리셋마다 별도의 `view.save` 의도로 저장합니다.

공용 뷰를 저장하려면 페이지 코드에서 `{key, label, revision, roles}`을 담아 `<sf-view>`에 `sf-data-view-saved-view-intent` 이벤트를 보냅니다(`revision`와 `roles`는 선택 사항). 뷰는 현재 쿼리, 열과 설정을 담아 호스트에 `view.save_shared`을 요청합니다. `shared-saved-views`을 지원하고 포트 버전이 1.1.0 이상이어야 합니다. 포트 1.0.0에서는 뷰가 자체적으로 `unavailable`로 응답합니다. `saveView({key, label, level: 'shared'})`도 같은 일을 합니다.

```js
view.dispatchEvent(new CustomEvent('sf-data-view-saved-view-intent', {
  detail: {key: 'overdue', label: '지연된'},
}));
```

### 호스트 포트

`<sf-view-table>`은 메서드로 데이터를 받고 이벤트로 의도를 알립니다. `setHostPort()` 메서드는 없습니다. 애플리케이션의 어댑터를 `<sf-view>`에 연결합니다. `setHostPort(host)`는 `version`와 `capabilities` 필드와 `{answer: 'applied' | 'conflict' | 'refused' | 'unavailable', …}`로 응답하는 `raise(intent, payload, {signal})` 메서드를 가진 객체를 받습니다. `<sf-view>`는 `simai.dataview-port` 포트 1.16.0을 사용하며, 버전 1.0.0부터 1.16.0까지 어댑터를 수용합니다. `<sf-view-table>` 매니페스트의 포트 버전은 1.0.0입니다. 어댑터가 없으면 `<sf-view>`이 `sf-host-port-request` 이벤트로 한 번 요청합니다.

호스트는 `capabilities`에 지원 기능을 선언하며, 뷰는 선언된 기능만 제공합니다. 레코드 만들기(`create-record`)와 개인 열 설정(`personal-column-settings`)도 지원 기능입니다. 포트 1.10.0에서 이 기능을 선언하지 않으면 ‘만들기’ 버튼과 열 설정 버튼이 표시되지 않습니다. 이전 포트 버전에서는 선언하지 않아도 두 기능을 제공합니다. 불리언 셀 저장(`inline-edit`)과 행 순서 변경(`row-reorder`)은 포트 1.11.0에 도입되었고 선언한 호스트에만 제공됩니다. 포트 1.12.0에는 새 의도나 기능이 없습니다. `sequence`, 충돌 응답의 내용, 알려진 사유를 더 자세히 설명하며, `personal-column-settings` 또는 `shared-column-settings`를 선언한 호스트에만 `column_settings`을 요구합니다. 두 기능이 없으면 호스트는 `column_settings`을 생략할 수 있으며 뷰는 열을 받은 그대로 표시합니다. 포트 1.16.0은 저장된 뷰의 레벨과 개인 상태를 추가합니다. 저장된 각 뷰는 `system`(제품 뷰), `shared`(공용), `personal`(개인) 레벨을 지정합니다. 메뉴는 이 레벨에 따라 뷰를 묶습니다. 시스템 뷰는 포트를 통해 저장할 수 없으며 사용자의 변경은 새 개인 뷰로 저장합니다. `personal-preferences`를 선언한 호스트는 `query.change`의 첫 응답에 `data.preferences`(페이지당 행 수, 뷰 영역 열림 여부, 마지막으로 연 뷰, 리비전)을 보내고, `preferences.save`에는 바뀐 값만 담깁니다. 기능이 없는 게스트의 상태는 브라우저에 저장합니다. 모든 추가 기능은 선택 사항입니다. 표의 `creatable`, `settings-menu`, `filter-templates`도 해당 기능을 켜거나 끕니다.

어댑터는 응답 봉투를 반환하며 실제 데이터는 `data` 필드에 있습니다. 포트에는 봉투(`answer`)와 각 의도의 응답 데이터(`answer_data`)가 정의되어 있습니다. 어댑터는 의도를 서버에 전달하고 응답을 그대로 반환합니다. 서버가 `applied`, `conflict`, `refused` 가운데 응답 유형을 정합니다. HTTP 오류는 어댑터가 `unavailable`로 변환하며, 지원하지 않는 의도는 서버가 사유 `capability-not-provided`를 담은 `unavailable`로 거부합니다.

```js
const host = {
  version: '1.12.0',
  capabilities: ['row-actions', 'create-record'],
  async raise(intent, payload, {signal}) {
    const response = await fetch('/api/projects/port', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({intent, payload}),
      signal,
    });
    if (!response.ok) {
      return {answer: 'unavailable', reason: `http-${response.status}`, sequence: payload.sequence};
    }
    return response.json();   // {answer, reason?, message?, sequence?, data?}
  },
};
document.querySelector('sf-view').setHostPort(host);
```

수송, 세션 및 사기 방지 (CSRF) - 애플리케이션의 문제 : 포트는 의도, 그것의 `payload` 및 대답 컨버트만 설명합니다.

- `answer`는 `applied`, `conflict`, `refused`, `unavailable` 중 하나이며 `message`은 사용자 안내 문구입니다. 목록이 거부되었거나(`refused`) 사용할 수 없고(`unavailable`) `query.change` 응답에 비어 있지 않은 `message`이 있으면, 이 문구를 표의 빈 상태(‘권한 없음’) 또는 오류 상태의 제목으로 쓰고 상태 영역에서 읽어 줍니다. 마크업으로 해석하지 않고 일반 텍스트로 표시합니다. `unavailable`에 `message`이 있으면 별도 오류 알림을 표시하지 않습니다. 예를 들어 상태에 이미 ‘목록 준비 중…’이라는 이유가 포함됩니다. `message`이 없으면 뷰가 기본 문구 ‘데이터를 일시적으로 사용할 수 없습니다’와 알림을 표시합니다.

`refused`은 접근이 원인인 경우에만 ‘권한 없음’을 뜻합니다. `reason`가 없거나 `forbidden`, `access_denied`, `scope_denied` 중 하나이거나, `_access_denied` 또는 `_scope_denied`로 끝나는 호스트 사유가 해당합니다. 이 경우 행, 도구 모음, 선택, ‘만들기’를 숨깁니다. 그 외에는 요청에 문제가 있다는 뜻입니다. 예를 들어 `query_invalid`은 검색어가 너무 길거나 필터가 허용되지 않았을 때 사용할 수 있습니다. 목록에는 호스트의 `message`로 오류 상태를 표시하고, 없으면 ‘요청을 완료하지 못했습니다’를 사용합니다. 검색어와 필터, 도구 모음을 유지해 즉시 요청을 수정할 수 있게 합니다. 별도 오버레이 알림은 표시하지 않습니다.
- `reason`은 거부나 사용 불가 상태를 기계적으로 식별하는 사유입니다. 호스트는 자유 형식 문자열을 추가할 수 있습니다. 호스트가 `message`를 보내지 않으면 뷰는 포트에 정의된 사유를 페이지 언어로 표시합니다. 호스트가 제공한 `message`이 우선합니다.

  | `reason` | 뷰의 문구 |
  |:---|:---|
  | `capability-not-provided` | 호스트에서 이 작업을 지원하지 않습니다. |
  | `confirm_required` | 먼저 작업을 확인하세요. |
  | `not-confirmed` | 작업을 취소했습니다. |
  | `port-not-connected` | 데이터 원본이 연결되지 않았습니다. |
  | `no-base-revision` | 뷰에 현재 설정 버전이 없어서 저장할 수 없습니다. 뷰를 새로고침하세요. |
  | `record_invalid` | 레코드를 찾을 수 없습니다. |
  | `forbidden` | 이 작업을 수행할 권한이 없습니다. |
  | `stale-revision` | 데이터가 이미 변경되었습니다. 뷰를 새로고침하고 다시 시도하세요. |

다른 이유로, 제출은 대답의 형태에 대한 일반적인 텍스트를 보여줍니다, 예를 들어, "행동이 거부되었다." `refused`.
- `query.change`와 `query.count` 응답의 `sequence`에는 요청 번호를 그대로 넣습니다. 뷰는 이전 요청에 대한 응답을 버립니다. 세트의 `query-answer-names-its-sequence` 검증 사례에서 이 동작을 확인합니다.
- 충돌 응답에는 `data` 안이 아닌 `answer` 옆에 `current_revision`을 넣어 쓰기에 사용했어야 할 리비전을 알립니다. 열 설정을 쓸 때 충돌하면 레이어의 변경된 열 `columns`를 추가합니다. 일괄 작업이 충돌하면 `conflicts`와 함께 리비전이 지난 각 레코드에 대한 `{id, current_revision}`을 추가합니다. `current_revision`이 없으면 뷰가 목록을 다시 읽습니다.
- `data`은 포트 데이터입니다. `columns`, `records`, `total`, `has_next`, `echo`, `column_settings`(개인 또는 공용 열 설정을 제공하는 호스트에만 필수) 외에 포트 명세의 필드가 포함됩니다. 쿼리(`query.change`)에 대한 응답에 `data`가 없으면 뷰는 오류로 처리합니다. 모든 쿼리 응답에는 `records`과 `echo`이 필요합니다. 첫 응답에 `columns`를 보내야 뷰가 열을 렌더링합니다. 다음 응답에서 새 열을 전달할 때까지 이 열을 유지합니다. `count-on-request`를 선언하지 않은 호스트는 `total`을 보내야 합니다. 해당 기능이 있으면 레코드를 세지 않고 `total` 대신 `has_next`을 보낼 수 있습니다. 레코드 변경 응답의 `data.records`에는 변경된 레코드만 담을 수 있습니다. `data`을 생략하면 뷰는 목록을 다시 요청합니다.
- 사유가 `confirm_required`인 거부 응답은 `digest`와 `summary`를 포함한 `data.confirm`을 전달합니다. 뷰는 사용자에게 확인한 뒤 확인 정보와 함께 의도를 다시 보냅니다.

어댑터를 `setHostPort()`에 전달하면 첫 요청 `query.change`에 `reason: 'host-connected'`을 담아 자동으로 보냅니다. `payload`는 `{sequence, query, reason}`이며 뷰의 `query`은 항상 다섯 필드를 포함합니다. 검증 세트의 개별 사례에서는 `page`과 `per_page` 같은 필요한 필드만 보내므로, 호스트는 빠진 값에 아래 표의 기본값을 적용합니다.

| `query` 필드 | 무엇이 그 안에 있습니까? |
|:---|:---|
| `search` | 검색 라인, 사전 빈 |
| `filters` | 필터의 가치의 대상, 사전 `{}` |
| `sort` | `[{key, direction}]` 배열입니다. 정렬하지 않으면 빈 배열입니다. |
| `page` | 페이지 번호 1 |
| `per_page` | 페이지 크기, 기본 25 |

페이지 나누기는 자체 `page-sizes`의 크기를 제안하며 기본값은 10, 20, 30, 40입니다. 뷰는 현재 페이지 크기를 목록에 추가하므로 현재 값이 25라면 25도 선택할 수 있습니다. 슬롯에 넣은 사용자 페이지 나누기의 `<sf-pagination slot="pagination" page-sizes="25,50,100">`로 크기를 따로 지정하세요. 뷰 안쪽의 `<sf-view-table>`에 지정한 `page-sizes`은 적용되지 않습니다.

검색, 필터 및 분류는 `page`에서 1 `reason`로 반환합니다 요청의 원인 : `search`, `filter`, `sort`, `page-change`, `page-size-change`, `show-more`, `retry`, `after-write` (등록 변경 후 재검토).

행동은 다음과 같이 의도로 변한다 :

| 사람이 선택한 것 | 의도 |
|:---|:---|
| 레코드 하나에 대한 `view` 작업 | `record.open` |
| 다른 하나의 기록에 대한 | `record.mutate`에는 `revisions`의 레코드 리비전을 포함합니다. 키에 레코드 ID 문자열을 쓰는 객체입니다. 예: `{"1": "r1"}`. |
| 선택된 레코드에 대한 행동 - 선택 패널에서 또는 여러 개의 동시에 | `bulk.apply_selected` |
| 창조 버튼 | `view.create_record` |
| 셀 체크박스(`inline-edit` 기능) | `record.set` |
| 평면 목록 내에서 행 이동 (`row-reorder`) | `record.reorder` |

레코드의 `actions` 목록에 없는 행 작업(`sf-view-table-apply`)은 호스트로 전달하지 않습니다. 뷰가 자체적으로 `action-not-allowed`을 반환합니다. 선택한 레코드에 일괄 작업(선택 도구 모음의 `sf-pagination-apply`)을 실행하면 선택 항목이 하나여도 항상 `bulk.apply_selected`로 전달합니다. 일괄 작업은 레코드의 `actions`에 없는 `bulk_delete` 같은 별도의 ID를 가질 수 있으며, 호스트가 권한을 확인합니다. 뷰는 선택한 각 레코드가 현재 응답에 있는지만 확인해 리비전을 포함합니다. 없는 레코드는 호스트에 보내지 않고 거부합니다. `view`, `edit`, `delete`에만 기본 라벨이 있습니다. 사용자 작업의 라벨과 아이콘은 애플리케이션이 쿼리 응답의 `data.row_actions: [{id, label, icon}]` 카탈로그로 전달합니다. 카탈로그에 없는 작업에는 ‘작업’을 표시하고 콘솔에 ID가 담긴 경고를 남깁니다. `record.open`와 `view.create_record` 이후에 다른 화면으로 이동하는 일은 애플리케이션이 담당합니다.

포트는 필터 필드를 전달하지 않습니다. 페이지가 필터 필드를 제공했거나, 저장된 프리셋이 있거나, 이미 필터를 적용한 경우에만 표에 ‘필터’ 버튼이 표시됩니다. 필드를 정의하려면 페이지에서 자체 `<sf-view-table>`를 뷰의 `content` 슬롯에 넣고 `setFilterFields(fields)`를 호출합니다([검색과 필터](#검색과-필터) 참고). 뷰는 적용된 필터를 `query.filters`에 담아 호스트에 보냅니다.

`setHostPort()`을 다시 호출하면 어댑터를 바꾸고 목록을 다시 요청합니다. `raise`에서 오류가 발생하거나 `signal`으로 요청을 중단하면 뷰가 오류를 표시하며, 이전 요청에 대한 응답은 버립니다. `query.change`에 대한 `refused` 응답은 ‘접근 권한 없음’을 뜻합니다. 이전 행과 페이지 줄, 도구 모음(검색, 필터, ‘만들기’)과 행 선택을 숨깁니다. `message` 문구는 알림으로 전달하고 ‘접근 권한 없음’ 블록에는 넣지 않습니다. 다음 `applied` 응답으로 도구 모음과 선택을 작성자가 설정한 대로 복원합니다. `unavailable`인 경우 뷰가 자체 오류를 표시하고 `message`는 읽지 않습니다. 쿼리 응답은 `refused` 또는 `unavailable`인 경우에도 `sequence`을 표시합니다. 이 값이 없으면 뷰는 현재 쿼리에 대한 응답으로 처리합니다.

포트 카드 기록 (`<sf-view-properties>`) 자신의 형식 : 기록은 `data` 없이 대답에 있습니다.

포트는 구성 요소와 별도로 접착제를 설명합니다 :

| 포트의 일부 | 그 안에 있는 것 |
|:---|:---|
| 데이터 | 열, 검토 기록, 허용된 행동 및 현장 기록 필드 (`editable`), 전체 숫자, 요청 에코 및 레이어에 따라 열 설정 |
| 에코 요청 | 사람이 선택한 것, 애플리케이션이 적용 한 것, 거부 된 것, 검색, 분류, 창 및 이미지 변경으로 잃어버린 것 |
| 의도 | 요청, 기록에 대한 행동, 상자에 필드 기록, 기록을 재설정, 선택 및 필터 패키지, 개인 및 모든 사람을위한 설정을 저장, 템플릿, 만들기 |
| 기회 | 보존 된 프레젠테이션, 일반 열 설정, 필터 패키지, 레코드에 대한 행동, 창조, 개인 열 설정, 상자에 기록, 라인 재설정 - 애플리케이션은 무엇을 제공하는지 발표 |
| 설정 | 층 `package`, `shared`, `personal`; 기록은 항상 반대 층 검토, 삭제 - 기록은 빈 층에 대 한 `{}` 반대 검토 |
| 콜론의 단어 | 시야, 순서, 폭, 최소 폭, 우선 순위가 부족한 경우, 고정 |

권한은 데이터와 함께 받습니다. 각 레코드에는 애플리케이션이 그 레코드에 허용한 작업의 목록이 있고, 뷰는 그 작업만 제공합니다. 현재 버전은 [포트 1.12.0](/ai/ports/simai.dataview-port/1.12.0/port.json)과 해당 [검사 세트](/ai/ports/simai.dataview-port/1.12.0/kit/manifest.json)입니다. 이전 버전도 같은 위치에 배포합니다. 애플리케이션이 버전별 검증 세트를 모두 통과하면 해당 포트 버전을 지원한다고 선언할 수 있습니다. 연동 규칙은 [호스트 포트 표준](/ko/guide/standards/map/#호스트-포트-simai-composite-host-port)을 참고하세요.

### 페이지 코드의 요청과 이벤트

`changeQuery(patch, reason)`은 `patch`를 현재 쿼리에 병합하고 목록을 요청합니다. `patch`에는 `query`의 필드 `search`, `filters`, `sort`, `page`, `per_page`가 있습니다. `reason`은 `payload.reason`로 호스트에 전달하며 기본값은 `query-change`입니다. 사유가 `page-change`, `page-size-change`, `show-more`인 경우에만 `page`을 유지합니다. 다른 사유에서는 1로 돌아갑니다. `search`과 `filter`은 사용자 작업에서 발생한 요청임을 표시하며, 이에 대한 응답이 오류일 경우에는 즉시 알립니다. 검색 필드에는 설정 주체와 무관하게 쿼리의 검색어가 표시됩니다. `changeQuery({search: '계약'})` 뒤에는 ‘계약서’가 표시됩니다. `refresh(reason)`은 현재 쿼리를 반환합니다.

| 이벤트 | `detail` |
|:---|:---|
| `sf-data-view-state` | `{state, message, instance_id}`: `state`는 `loading`, `populated`, `empty`, `error` 중 하나입니다. `message`은 로드, 오류 또는 호스트 알림을 스크린 리더에 알리는 문구입니다. |
| `sf-data-view-answer` | 호스트의 응답은 어떤 의도에 대 한: `{intent, answer, reason, message, data, sequence, effects, instance_id}` - 응답이 없었다 필드가 없습니다 |
| `sf-view-table-column-settings-reset` | `{target: 'personal', tableSettingsKey}`. 뷰는 `resetColumnSettings()`로 응답합니다. |

### 예제: 애플리케이션에 연결

이 예제는 호스트 포트로 `<sf-view>`을 애플리케이션에 연결합니다. 애플리케이션은 레코드 배열과 응답 지연을 구현한 짧은 JavaScript 코드입니다. 실제 페이지에서는 `raise()`가 같은 의도를 서버에 보내고 서버 응답을 같은 봉투 형식으로 반환합니다. 표 위 스위치로 정상 데이터, 접근 거부 또는 서버 오류 응답을 선택합니다. 접근이 거부되면 뷰가 행, 페이지 줄, 도구 모음을 숨기고 ‘접근 권한 없음’ 블록을 표시하며, `message` 문구는 알림으로 전달합니다. 오류가 나면 ‘다시 시도’를 제공합니다.

:::example {id="smart-components/table/application" label="애플리케이션에 연결한 데이터 뷰"}
:::

어댑터는 다음과 같이 사용됩니다:

- 포트의 버전 `1.12.0` 및 가능성 `row-actions` 및 `personal-column-settings`를 발표; 선언 된 가능성이 없으면 의도는 애플리케이션에 도달하지 않으며 인터페이스의 일부는 표시되지 않습니다;
- 첨부에 의해 지원되지 않은 의도는 `unavailable`의 이유와 `capability-not-provided`에 대답하고, 거부 및 실패를 포함하여 요청에 대한 응답은 `sequence`의 요청으로 불립니다.
- `query.change`에 대답 `applied`에서 `data` : 열, 페이지 기록, `total`, 요청 에코, 행동 카탈로그 `row_actions` 및 개인 층을 가진 열 설정;
- 레코드 값은 열 키 아래에 바로 배치합니다. `{id, revision, actions, name, owner, status, updated_at}`.
- `record.mutate`에 변경 된 기록만 반환 - 소개는 이러한 라인을 정확하게 재구성;
- `settings.save_personal`에 개인 층의 검토와 `base_revision`를 합류하고 분리 할 때 `conflict`를 대답;
- 세포의 날짜는 같은 물체의 `formatFieldValue(field, value)` 방법으로 작성됩니다 ( 참조 [속성 유형별 필드](/ko/guide/smart-components/field-renderers/)); 그 없이는 세포에서 시작 값은 `2026-10-01T09:00:00Z` 남아 있습니다.

녹음 및 에카 필드:

| 필드 | 무엇이 그 안에 있습니까? |
|:---|:---|
| `id`, `revision` | 기록 식별자 및 해당 버전; 버전은 `revisions` 의도 `record.mutate` 에 대한 참조 |
| `actions` | 이 기록을 위해 허용하는 행동 |
| `<열의 열>` | 셀의 의미; 유형은 콜로나 `property_type`를 지정합니다. |
| `echo.search`, `echo.sort`, `echo.page`, `echo.per_page` | 요청에 따라 적용되는 내용 |
| `echo.filters_chosen`, `echo.filters`, `echo.filters_rejected` | 선택 필터, 적용 필터, 그리고 제외된 필드 |

### 행 순서 변경과 셀에 저장

두 기능은 기존 계약에 추가만 하는 마이너 버전인 포트 1.11.0에 정의되어 있습니다. 1.10.0을 선언한 호스트는 계속 작동하며 뷰는 두 기능을 표시하지 않습니다. 포트 1.11.0 호스트는 `capabilities`에 기능을 선언한 경우에만 제공받습니다.

**셀에서 값 쓰기(`inline-edit`).** 레코드의 `editable` 목록은 사용자가 해당 위치에서 편집할 수 있는 필드 키를 지정합니다. 목록이 없으면 셀에서 바로 바꿀 수 있는 필드가 없습니다. 뷰가 표에 `inline-edit`을 지정하면 `editable`의 불리언 필드가 체크박스로 표시됩니다. 누르면 `record.set` 의도를 발생시킵니다.

| 필드 | 무엇이 그 안에 있습니까? |
|:---|:---|
| `record_id` | 기록, 라인 또는 전체 숫자 |
| `key` | 필드 열쇠 |
| `value` | 새로운 의미, 단지 `true` 또는 `false` |
| `revision` | 마지막으로 보고된 기록 |
| `confirm` | 주인공이 요청한 경우에 확인 |

호스트는 저장된 값을 다시 읽고 리비전을 비교합니다. `applied` 응답은 현재 레코드를 `data.records`에 담을 수 있습니다. 뷰는 해당 행만 다시 그리며, 레코드가 없으면 목록을 다시 요청합니다. 다른 레코드에도 영향을 주는 쓰기 작업(예: 필드를 필수로 지정)은 호스트가 `data.confirm`와 사유 `confirm_required`으로 먼저 거부할 수 있습니다. 뷰는 사용자에게 확인한 뒤 `confirm`를 포함해 의도를 반복합니다. `applied`이 아닌 응답(`conflict`, `refused`, `unavailable`)을 받으면 셀에 이미 저장된 값을 유지합니다.

**행 재정렬(`row-reorder`).** 평면 목록에만 적용합니다. 트리에서는 `node.move`로 노드를 이동합니다. 뷰는 표에 `row-reorder`을 설정하고 새 순서를 즉시 표시한 뒤 `record.reorder`를 발생시킵니다.

| 필드 | 무엇이 그 안에 있습니까? |
|:---|:---|
| `record_ids` | 녹음은 반복되지 않고, 적어도 하나의 녹음으로 옮겨진다. |
| `before` | 그들이 서있는 기록 또는 `null` - 끝에 |
| `revision` | 첫 번째 움직이는 기록의 검토 |
| `confirm` | 주인공이 요청한 경우에 확인 |

`applied`의 답변은 `data.records`로 이동 된 기록을 가져올 수 있습니다, 그렇지 않으면 목록이 다시 요청됩니다. 예를 들어, `conflict` 현재 검토와 함께 다른 응답에 대한 제출은 이전 순서를 반환합니다.

포트 검사 세트 1.12.0 - 44 사례; 그 중 3 개는 응답 기록, 확인 및 퇴보 기록을 가진 상자에 기록을 검사하고, `query-answer-names-its-sequence` - 요청에 대한 응답은 그것을 `sequence`라고합니다.

### 서버에서 검증

레코드, 액션, 분류, 필터 및 제한은 구성 요소가 보낸 이유로만 신뢰할 수 없습니다: 애플리케이션은 서버에서 다시 검사합니다.

```js
const table = document.querySelector('sf-view-table');
table.setDataState('loading');
const page = await api.listProjects({sort: table.getSort()});
table.setTableData({columns: page.columns, rows: page.rows});
table.setDataState('auto');

table.addEventListener('sf-view-table-apply', async (event) => {
  const {action, ids, revisions} = event.detail;
  await api.runAction(action, ids, revisions);
});
```

## 접근성

- 표 - 이름 영역 (`role="region"`): 컬렉션을 호출하는 `aria-label`를 입력합니다. `<sf-view>`는 의무 이름입니다.
- 모든 작업은 아이콘과 모든 메뉴에만 사용할 수있는 이름이 있습니다. 메뉴, 필터 및 설정 창은 `Escape`로 닫히고 열려있는 버튼에 초점을 반환합니다.
- 키보드에서 열의 폭은 `ArrowLeft` 및 `ArrowRight`에 변경된 폭 버튼; 초점은 버튼에 남아있다.
- 나무 - 역할을 가진 테이블 `treegrid` : 라인은 수준, 이웃의 위치를보고 그들이 열려 있는지 여부. `ArrowRight` 라인에 닫힌 노드를 열고, `ArrowLeft`는 열려 있습니다.
- 컴팩트한 목록은 테이블 이름을 가진 목록; 그것의 패널 아이콘 버튼은 사용할 수있는 이름, 필터 버튼은 활성 조건의 숫자를 호출합니다.
- 데이터 업데이트는 초점을 옮기지 않습니다. 다운로드 상태는 상태로 발표되며 오류는 긴급 메시지로 발표됩니다.
- 좁은 화면에서는 텍스트와 상호 작용하는 목표를 줄이지 않고 열의 시야와 우선 순위를 설정합니다.

## API 레퍼런스

팩의 구성 요소 `view` 출판 `view-576ff3348e33`에서 Framework `ui-da57c86bfa12` 출판을 통해 수집 된 섹션은 출판과 함께 업데이트됩니다.

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `search-placeholder` → `searchPlaceholder`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### `<sf-view>`

| | |
|:---|:---|
| 태그 | `<sf-view>` |
| 용도 | 데이터 제어 항목: 도구 패널, 콘텐츠 및 개별 데이터 포트 주위의 탐색. |
| 계약 | `smart.view`, 버전 `1.41.1` |
| 배포 | `view` 패키지(`SF_BOOT_CONFIG.packages.view`) |
| [수명 주기](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계: 릴리스 간에 API가 바뀔 수 있습니다. |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | `host-required` |
| 코드가 도착하기 전에 준비 | 서버는 `data-sf-skeleton="rows"`을 출력하고, 데이터를 기다리는 동안 자신의 구조를 그립니다 ([코드 상자](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)). |

#### 속성

- `template` – `string`, 기본적으로 `default`. 템플릿 그리기 이름; `default` – 기본.
- `root-class` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 CSS 클래스입니다.
- `root-style` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 스타일입니다. 예: `max-width: 20rem`.
- `chrome` — `string`, 기본값 `toolbar pagination select settings`. 목록의 표시 영역을 공백으로 구분해 지정합니다. `toolbar`와 `pagination`는 이 요소의 영역입니다. `select`과 `settings`은 표의 보조 열입니다. 체크박스 열은 일괄 작업 줄에 연결되고 톱니바퀴 열은 열 설정을 엽니다. 내장 목록에는 두 열이 없습니다. 비어 있으면 이 영역들을 표시하지 않으므로 이미 제목이 있는 컨테이너 안에 목록을 사용할 때 적합합니다. 표시할 영역을 개별 지정하므로 내장 목록의 선택 기능만 켤 수도 있습니다. `status`은 목록 영역에 포함되지 않으며 비활성화할 수 없습니다. 로드 오류를 표시하지 않으면 잘못된 상태가 빈 목록처럼 보이기 때문입니다. `sf-view` 1.32.0부터는 행 안의 영역도 지원합니다. `toolbar` 안의 `search`, `filter`(북마크와 필터 필드 포함), `look`(‘뷰’와 표의 ‘열’), `pagination` 안의 `page-size`(‘10개씩 ▾’)입니다. 이러한 내부 영역을 하나도 지정하지 않은 기존 설정은 모든 영역을 그대로 표시합니다. 하나라도 지정하면 지정한 영역만 표시합니다. 예를 들어 `chrome="toolbar search pagination"`은 헤더 줄에 검색만 표시하고 푸터에는 크기 선택을 표시하지 않습니다. 같은 목록은 뷰 문서에 `head.chrome`(영역만)로 전달되며 `view.chrome = [...]` 또는 `view.setChrome([...])`로도 전달할 수 있습니다. 호스트가 필터 필드를 하나도 제공하지 않으면 ‘필터’를 표시하지 않습니다.
- `head` — `string`, 기본값은 비어 있습니다. 허용값은 빈 값과 `list`입니다. 빈 값이면 이전과 같이 표 자체 도구 모음을 사용합니다. `list`는 목록 헤더를 사용합니다. 제목 줄에는 목록 이름, 뷰 메뉴, `sf-segmented`를 통한 표시 방식, 표의 ‘열’과 ‘뷰’, `describe().permissions`에서 허용한 경우 ‘⋯’ 메뉴가 있습니다. 헤더 줄에는 북마크가 있는 ‘필터’, 필터 필드, ‘지우기’, 최대 20rem 검색 필드, 메뉴가 있는 ‘만들기’가 있습니다. 휴대전화에서는 아이콘 메뉴로 표시 방식을 선택하고 헤더 줄에는 ‘필터’, 검색, ‘+’를 표시합니다. 필터 필드는 가로로 스크롤하는 한 줄이며, 각 대화상자는 하단 패널에서 열립니다. `chrome`이 `toolbar`을 포함할 때 표시합니다. 이 경우 표 자체 헤더의 도구 모음과 설정 버튼은 숨기고 행 메뉴는 유지합니다.
- `heading` — `string`, 기본값은 비어 있습니다. 목록 헤더(`head="list"`)의 제목 줄에 표시할 이름입니다. 생략하면 뷰의 `aria-label`를 사용합니다.
- `row-cap` — `integer`, 기본값 `0`, 최솟값 0입니다. 내장 목록에서 표시할 최대 행 수입니다. 숨긴 행이 있으면 아래에 ‘모두 보기’를 표시합니다. 0이면 페이지의 일반 목록과 같이 제한하지 않습니다. 이미 받은 페이지에서 몇 행을 표시할지만 제한하므로, 애플리케이션의 페이지 나누기인 `page-size`와는 별개입니다.
- `expected-columns` — `integer`, 기본값 `4`, 최솟값 1입니다. 애플리케이션의 첫 응답 전에 스켈레톤이 표시할 열 수입니다. 실제 열 수를 제한하지 않으며 응답에는 고유한 열이 들어옵니다. 컬렉션을 렌더링하는 페이지나 서버가 이 수를 알고 있으며, 올바른 수를 설정하면 데이터 로드 시 목록이 밀리지 않습니다.
- `list-shape` — `string`, 기본값은 비어 있습니다. 휴대전화의 압축 목록에서 호스트가 레코드 형태를 알려 줍니다. 레코드의 각 부분이 차지할 줄 수를 제목부터 공백 또는 쉼표로 구분합니다. ‘1 1 2 1’은 제목 한 줄과 필드 세 개 중 하나가 두 줄인 형태입니다. 스켈레톤이 이 형태로 렌더링되어 데이터가 들어와도 목록 위치가 움직이지 않습니다. 생략하면 제목과 `list-fields` 필드를 줄마다 하나씩 표시하는 형태를 예상합니다. 값이 짧으면 목록이 한 줄에 2~3개의 필드를 배치하므로, 상태·금액·도시처럼 짧은 값을 사용하는 목록에서는 이를 명시하세요. 제목과 짧은 필드 3개를 두 줄로 표시하는 ‘1 1 1’ 예에서는 너비 390px에서 85px 높이를 사용하고 힌트가 없으면 109px입니다. 부분은 최대 12개, 부분당 1~8줄입니다. `resource`는 리소스 목록의 두 줄 행(이름과 아래쪽 줄)입니다. 다른 값은 힌트가 없는 것으로 처리합니다. 뷰에서 먼저 읽고 없으면 해당 뷰의 `sf-view-table`에서 읽습니다.
- `port-owner` — `string`, 기본값은 비어 있습니다. 이 목록을 포함하는 복합 컴포넌트입니다. 애플리케이션이 어느 요청에 응답하는지 알 수 있게 포트 요청과 함께 전달합니다. 개별 요소가 아닌 복합 컴포넌트를 지정하므로 목록을 다른 위치에 내장해도 값을 바꿀 필요가 없습니다.
- `port-record` - `string`, 기본적으로 빈. 구성 요소의 내장에 표시되는 기록; 요청으로 애플리케이션 포트로 전송됩니다.
- `port-group` - `string`, 기본적으로 빈.이 목록에 포함된 구성 요소 내의 그룹; 요청으로 첨부 포트로 전송됩니다.
- `size` - `string`, 기본적으로 `1`, 의미: `1/2`, `1`. 키와 필드의 크기; 그것은 테이블, 페이지 라인 및 선택 줄을 얻습니다 : `1` 또는 얇은 `1/2`, 관리자와 같이.
- `layout` — `string`, 기본값 `auto`, 허용값 `auto`, `table`, `list`, `board`, `cards`, `calendar`입니다. 레코드 표시 방식입니다. `auto`은 공간이 충분하면 표를, `list-below`보다 좁으면 목록을 표시하며 `table` 및 `list`과 함께 표에 전달합니다. `board`는 `sf-view-board`의 열을 표시합니다(`kanban`은 `board`로 처리). `cards`은 `sf-view-cards` 그리드, `calendar`은 `sf-view-calendar`의 월·주·일 또는 목록을 표시합니다. 호스트가 표에 `layout`을 직접 지정하면 그대로 유지합니다. 도구 모음이 없는 내장 뷰에서 이 속성을 생략하면 이전과 같이 표를 표시합니다.
- `layout-switch` — `boolean`, 기본값 `false`. 표의 도구 모음에 ‘목록/표’ 전환을 표시합니다(`sf-view-table`의 `layout-switch`). 사용자 선택을 `preferences-key`과 저장된 뷰의 설정(`settings.layout`)에 기록하고, 저장된 뷰를 열면 해당 값을 복원합니다. `list-below`보다 좁을 때는 전환 없이 목록만 표시합니다. 도구 모음이 없는 뷰에는 이 전환도 없습니다.
- `list-below` - `number`, 기본적으로 `600`. 픽셀 테이블의 컨테이너 폭은 이미 `auto` 목록을 그려 (`list-below`에서 `sf-view-table`); 지정된 경우 전달됩니다.
- `quick-actions` - `string`, 기본적으로 빈. 목록이 아이콘 버튼으로 표시하는 행의 행동은 식별자에 따라 3 개 이상 (`quick-actions`에서 `sf-view-table`); 나머지는 메뉴 "더." 식별자는 애플리케이션 라인의 행동; 아이콘은 녹음 `row_actions`에서 가져옵니다.
- `row-open` - `string`, 기본적으로 `title`, 의미: `title`, `row`. `row` : 그것의 관리 요소를 제외하고 라인의 어느 곳에서든 눌러서, 제목의 참조로 `record.open`를 통해 기록을 열어 (`row-open`에서 `sf-view-table`).
- `column-search-placeholder` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 표에 `column-search-placeholder`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `column-search-empty-text` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 표에 `column-search-empty-text`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `column-move-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 표에 `column-move-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `filter-apply-text` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 표에 `filter-apply-text`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `show-more-text` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `show-more-text`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `selected-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `selected-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `total-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `total-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `pages-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `pages-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `first-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `first-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `previous-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `previous-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `page-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `page-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `next-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `next-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `last-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `last-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `page-field-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `page-field-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `action-choose-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `action-choose-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `actions-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `actions-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `actions-region-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `actions-region-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `clear-selection-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `clear-selection-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `page-size-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 `page-size-label`로 전달합니다. 지정하지 않으면 페이지 언어의 기본 문구를 사용합니다.
- `pagination-aria-label` — `string`, 기본값은 비어 있습니다. 뷰가 렌더링하는 페이지 나누기에 aria-label로 전달합니다. 뷰 자체의 aria-label은 뷰의 이름을 지정합니다.
- `paging` — `string`, 기본값 `both`, 허용값 `pages`, `more`, `both`, `endless`입니다. 표 행을 페이지별로 가져오는 방식을 지정합니다. `pages`은 페이지 번호만, `more`는 마지막 행 아래에 전체 너비 ‘더 보기’ 버튼을, `both`(기본값)은 버튼 아래에 페이지 번호와 ‘48개 중 1~20개’를 표시합니다. `endless`은 목록 끝이 보이면 다음 페이지를 로드하며 표에는 권장하지 않습니다. ‘뷰’ 메뉴의 사용자 선택은 뷰별로 저장합니다. 뷰의 `layouts.table.paging`는 이 속성보다 우선합니다.
- `preferences-key` - `string`, 기본적으로 빈.이 목록의 개인적인 모양을 보관하는 열쇠 (SF.Preferences, `sf-table/<key>`): 테이블의 구성, 분류 및 페이지 크기; 첫 번째 부정 및 첫 번째 요청까지 적용됩니다.
- `accept-files` - `boolean`, 기본적으로 `false`. 컴퓨터에서 프레젠테이션으로 전송 된 파일은 애플리케이션을 다운로드합니다 : 그 위에 파일이있는 동안, 삭제 영역이 표시되고, sf-data-view-files-drop {files}는 그들이 풀려났다고보고합니다.
- `collection` - `string`, 기본적으로 빈.ID 애플리케이션 컬렉션; 기본적으로 유형 선호의 열쇠는 그것에서 얻을 (component.json settings.collection).
- `current` - `string`, 기본적으로 빈. 페이지에 열려있는 기록의 ID: 그것의 라인은 `aria-current`입니다.이 값의 기록은 아무것도 보내지 않습니다 (component.json settings.current).
- `record-card` - `string`, 기본적으로 빈. `id` 패널 `sf-view-properties` 페이지: 목록 또는 보드에서 열려있는 기록은 목록 근처에 열리고, 그것의 단계는 종류 순서 (`recordBeside`), 닫기 초점을 반환; 빈 - `record.open` 호스트 이전과 같이.
- `aria-label` — `string`, 기본값 `데이터 표시`입니다.
- `bulk-actions` — `array`.
- `first-answer` — `object`.

#### 레이아웃 문서의 속성

`smart.view`의 유형의 노드는 [메이크업 문서](/ko/guide/layouts/building/smart-component/) (`simai.composition.document.v1`)에서 다음을 받아 들일 수 있습니다 :

- 프로퍼티: `template`, `chrome`, `head`, `heading`, `row-cap`, `expected-columns`, `list-shape`, `port-owner`, `port-record`, `port-group`, `size`, `layout`, `layout-switch`, `list-below`, `quick-actions`, `row-open`, `list-roles`, `column-search-placeholder`, `column-search-empty-text`, `column-move-label`, `filter-apply-text`, `show-more-text`, `selected-label`, `total-label`, `pages-label`, `first-label`, `previous-label`, `page-label`, `next-label`, `last-label`, `page-field-label`, `action-choose-label`, `actions-label`, `actions-region-label`, `clear-selection-label`, `page-size-label`, `pagination-aria-label`, `paging`, `preferences-key`, `accept-files`, `collection`, `current`, `record-card`, `aria-label`.

특성의 의미는 동일한 이름의 속성과 같은 유형의 속성 목록에: 라인 값은 라인으로 작성됩니다 (`"size": "1"`, 아니면 `1` - 숫자는 진단과 다르다 `schema_enum` 또는 `schema_type`), 논리 - `true` 또는 `false`.

#### 메서드

- `refresh(args?: object|string)` - `object`를 반환합니다. 새 순서 번호와 함께 현재 샘플을 요청합니다.
- `changeQuery(args: object)` - `object`를 반환합니다. 검색, 필터, 분류 또는 창을 변경합니다.
- `openView(args: object|string)` — `object`를 반환합니다. 저장한 뷰를 엽니다.
- `saveView(args: object)` - `object`를 반환합니다. view.save 또는 view.save_shared 포트 1.1.0 및 새로 개인 또는 일반 프레젠테이션을 저장합니다. 키와 라벨이없는 TypeError 또는 다른 레벨을 위해 삭제합니다.
- `deleteView(args: object|string)` — `object`를 반환합니다. 저장한 뷰를 삭제합니다.
- `applyUnderFilter(args: object)` - `object`를 반환합니다. 현재 필터에 따라 전체 필터 (bulk.apply_under_filter)에 대한 확인된 작용을 수행합니다. confirmedTotal이 현재 총 숫자와 동일하지 않은 경우 TypeError를 삭제합니다.
- `resetColumnSettings()` — `object`를 반환합니다. 사용자의 열 배치를 초기화합니다. 포트를 통해 개인 레이어의 리비전을 기준으로 빈 레이어를 쓰며, 레이어를 삭제하지 않습니다. 기본값은 애플리케이션이 제공합니다.
- `clearSelection()` — `object`를 반환합니다. `clear-selection` 작업입니다.
- `notify(args: object)` - 반환 `object`. 카드 위에 하나의 알림을 표시하거나 빈 텍스트로 삭제합니다. 거부, 갈등 및 접근 불가능성은 그것을 스스로 제거합니다.
- `applyProjection(data: object)` - 반환 `null`. 모든 세 슬롯에서 응답을 표시합니다.
- `saveColumnSettings(columnSettings: object, options?: object)` — `object`를 반환합니다. 개인 또는 공용 열 설정 레이어의 현재 리비전을 기준으로 `settings.save_personal` 또는 `settings.save_shared`로 저장합니다. 전달된 리비전이 우선이며, 없으면 레이어 리비전, 그것도 없으면 포트 대상의 리비전을 사용합니다. 충돌이 발생하면 `simai.dataview-port` 1.12.0에 따라 `answer` 옆에 전달된 `current_revision`와 레이어의 열을 읽습니다. `data.current_revision`과 `data.column_settings`도 읽으며 응답에 리비전이 없으면 목록을 다시 불러옵니다.
- `setHostPort(host: object)` - 반환 `object`. 구체적인 어댑터를 연결합니다.
- `updateRecord(id: string|integer, patch?: object)` - 반환 `boolean`. 장소에 하나의 기록을 기록 : 라인은 다시 기록하고, 첨부 파일은 아무것도 요청하지 않습니다.
- `expandNode(id: string|integer)` - 반환 `object`. 첨부에 따르면 자손이있는 노드를 열어 : 이미 제시 또는 tree.expand를 통해 첨부 요청을 통해.
- `collapseNode(id: string|integer)` - 반환 `null`. 열려있는 노드를 닫습니다.이것은 제시 자체의 문제입니다, 애플리케이션은 요청되지 않습니다.
- `loadMoreNodes(parent: string|integer|null, cursor?: string|null)` - 반환 `object` 다음 페이지는 단일 수준 : 뿌리 - 요청을 통해, 노드의 후손 - 그것의 코어와 tree.expand를 통해.
- `openMoveDialog(record: object)` - `object`를 반환합니다.Node.targets (노드 녹음)을 이동할 수 있는 곳에 애플리케이션을 요청하고,이 장소에서 정확히 선택하고, node.move (노드 녹음)로 이동합니다.

#### 이벤트

모든 이벤트는 요소에서 발생하고 버블링합니다. 이벤트 이름의 동사는 [이름과 공통 용어](/ko/guide/smart-components/names/)에 정의되어 있습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델 → 기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)를 참고하세요.

- `sf-view-open` — `detail`: `{ id: any }`. 행의 ‘보기’ 작업은 레코드 `{id}`를 열도록 요청합니다. 취소할 수 있으며 처리기가 거부하지 않으면 애플리케이션의 `record.open`가 이어집니다.
- `sf-view-deleted` — `detail`: `{ ids: array }`. 삭제가 적용된 뒤 사실을 알립니다. `{ids}`.
- `sf-view-answer` — `detail`: `{ intent: string, answer: string, reason?: string, message?: string, data?: object, sequence?: integer, effects?: array, instance_id: string }`. 뷰에서 처리하는 모든 포트 응답 뒤에 발생합니다. 포트 미연결, 기능 미선언, 작업 미허용 같은 뷰 자체 응답도 포함하므로 페이지가 포트를 감싸지 않고도 결과를 볼 수 있습니다. 애플리케이션 응답 객체는 모든 추가 필드와 함께 그대로 전달합니다.
- `sf-view-state` - `detail` : `{ state: string, message: string, instance_id: string }`. 그것은 그것의 라이브 영역에서 발표하는 라인과 함께 (loading, populated, empty, error) 데이터 상태를 변경할 때마다; 상태를 다른 곳에 표시하는 페이지에 대 한.
- `sf-view-tree` - `detail`: `{ intent: string, payload?: object }`. 나무 포트의 의도, `{intent, payload}`; 이전 `sf-table-tree-intent`는 2027-01-01 (aliases.json)까지 한 번에 올 것입니다.
- `sf-view-files-drop` - `detail`: `{ files: array }`. accept-files에서 프레젠테이션에 컴퓨터에서 파일을 릴리스. 프레젠테이션은 아무것도 다운로드하지 않으며 파일은 포트를 통과하지 않습니다; 그들은 애플리케이션에 의해 다운로드됩니다.
- `sf-pagination-count` - `detail`: `{ component: object, tagName: string, template: string, reason: string, current: integer, pageSize: integer }`. 숫자가 알려지지 않을 때까지 사람은 전체 숫자, 마지막 페이지 또는 필터 위의 행동을 요청할 때 프레젠테이션을 보내십시오. 프레젠테이션은 query.count 의도로 응답합니다; 애플리케이션이 듣는 것이 필요하지 않습니다.
- `sf-view-save` — `detail`: `{ kind?: any, key: string, label: string, revision?: string|integer, roles?: object }`. 페이지에서 뷰에 이 이벤트를 발생시켜 공용 뷰를 저장합니다(사전 1.1.5, §9 `save`, `kind: view`, 포트 1.1.0 이상). 뷰는 이벤트 데이터의 키와 이름을 담아 `view.save_shared`을 보냅니다. 다른 뷰의 데이터는 수정하지 않습니다. 이전 이름 `sf-view-saved-view-intent`과 `sf-data-view-saved-view-intent`도 2027년 1월 1일까지 수신하며 `SF.deprecations`에 기록합니다.
- `sf-table-action-intent` — `detail`: `{ action_id: string, record_ids: array }`. 표에서 행 작업이나 일괄 작업을 선택하면 뷰가 이 이벤트를 수신합니다. 뷰는 행에 허용된 작업인지 확인한 뒤 레코드 리비전을 포함해 record.open(보기), record.mutate(행 하나), bulk.apply_selected를 보냅니다. 트리의 이동 또는 만들기 작업은 이동 대화상자나 view.create_record를 엽니다.
- `sf-table-column-settings-change` — `detail`: `{ reason: string, columnSettings: object, tableSettingsKey: string, target?: string, base_revision?: string|number }`. 사용자가 열 너비, 순서, 고정 또는 표시 여부를 바꾸면 뷰가 표의 이벤트를 수신합니다. 표에는 레이어 선택 기능이 없고 target을 전달하지 않으므로 뷰는 settings.save_personal로 사용자의 개인 레이어에 저장합니다. 공용 레이어는 페이지 코드에서 saveColumnSettings(settings, {shared: true})로 저장합니다.
- `sf-table-column-settings-reset` - `detail`: `{ target: string, tableSettingsKey: string|null }`. 그림을 듣는 테이블의 이벤트 : 사람은 기본으로 열을 반환하도록 요청했습니다. 그림은 resetColumnSettings를 유발합니다.
- `sf-table-create-intent` - `detail`: `{ item: string|null }`. 소개를 듣는 테이블의 이벤트 : 창조 버튼 또는 메뉴 포인트를 누릅니다. 소개는 view.create_record를 그가 왔던 형태로 세부 사항으로 보내집니다.
- `sf-table-query-intent` - `detail` : `{ reason: any, context: object, sequence: integer }`. 소개를 듣는 테이블의 이벤트 : 그의 테이블의 컨텍스트 입력 포트가 변경되었습니다. 소개는 테이블의 순서 번호를 취하지 않고 자신의 query.change 목록을 다시 읽습니다.
- `sf-table-template-delete` - `detail`: `{ key: string }`. 템플릿을 듣는 테이블의 이벤트 : 템플릿 탭에서 저장된 템플릿, 템플릿에 하나의 이벤트가 표시됩니다.
- `sf-table-template-save` — `detail`: `{ templates: array }`. 필터 프리셋을 저장하면 뷰가 detail {templates}와 함께 표의 이벤트를 수신합니다. 뷰는 각 프리셋의 key, label, revision, level, roles, layout, settings를 사용해 saveView(view.save)로 변환합니다. 프리셋마다 별도 view.save를 실행하며 key가 없는 항목은 건너뜁니다.
- `sf-table-template-select` - `detail` : `{ key: string }`. 템플릿을 듣는 테이블의 이벤트: 템플릿 탭에 다른 저장된 템플릿이 적용됩니다. 템플릿은 view.open 키를 보내고 템플릿을 저장한 필터 필드를 복구합니다.
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`. 요소에 애플리케이션 포트가 없는 경우 페이지에 포트를 요청합니다. 연결할 때 한 번만 요청합니다. `setHostPort`를 받는 모든 컴포넌트의 공통 규약이므로 다른 컴포넌트에 내장할 때 요소를 찾아 메서드를 직접 호출할 필요가 없습니다. 이벤트 대상에서 `setHostPort`를 바로 또는 나중에 호출해 응답합니다.
- `sf-view-list-open` - `detail`: `{ reason: "row-cap", query: object }`. 사용자는 라인의 한계로 인해 표시되는 전체 목록을 요청합니다. 애플리케이션이 동일한 기록으로 완전한 프레젠테이션을 열어주도록 요청합니다. 구성 요소는 자신의 주소를 구축하지 않습니다.
- `sf-table-cell-set` - `detail`: `{ id: string|integer, key: string, value: any, revision: string|integer|null }`. 소개를 듣는 테이블의 이벤트 : 세포에 깃발을 눌러. 소개는 record.set 포트 simai.dataview-port 1.11.0 (inline-edit 가능성)에서 record_id, key, value 및 revision로 보내고 응답이 적용되지 않은 경우 깃발을 반환합니다.
- `sf-table-rows-reorder` — `detail`: `{ ids: array, before: string|null, order: array }`. 행을 끌어 순서를 바꾸면 뷰가 표의 이벤트를 수신합니다. 뷰는 새 순서를 즉시 표시하고 simai.dataview-port 1.11.0의 record.reorder(row-reorder 기능)를 보냅니다. 호스트가 거부하거나 충돌이 나면 이전 순서를 복원합니다.
- `sf-view-display-change` — `detail`: `{ kind: "table" | "board" | "cards" | "calendar" | "list" | "tree", previous: string }`. 목록 헤더(`head="list"`)에서 사용자가 다른 표시 방식을 선택했습니다. 이 이벤트는 취소할 수 있습니다. 취소하지 않으면 뷰는 `data-display`를 쓰고 표시 배치를 바꿉니다(`switchLayout`, 표와 보드 전환 시 선택 상태와 레코드 카드를 유지). 배치 쿼리와 `query.view {id, type}`을 담아 호스트에 한 번 요청합니다. 세트에서 지원하는 배치가 없는 방식은 비활성화하고 선택 항목으로 제공하지 않습니다.
- `sf-view-settings-open` - `detail`: `{ id: "rights" | "export" | "record-field-add" }`. 사람은 헤더 목록에서 호스트가 자신의 페이지에 보관하는 설정을 요청했습니다 : 액세스 권한 또는 "<"에서 수출 또는 "필드 추가" 레코드 필드 설정을 설정합니다.

#### 접근성

- 역할 : 지역 (`region`)
- 사용 가능한 이름 : 필수
- 키: 일반적인 양식 요소 및 내장된 구성 요소.
- 데이터 업데이트: 데이터 업데이트를 통해 초점이 움직이지 않습니다.

#### 최소 마크업

```html
<sf-view aria-label="기록"><sf-view-table slot="content" aria-label="기록"></sf-view-table><sf-pagination slot="pagination"></sf-pagination></sf-view>
```

#### 소스

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view/rule.js#name=cl-view`

### `<sf-view-table>`

| | |
|:---|:---|
| 태그 | `<sf-view-table>` |
| 용도 | 서버 데이터 컬렉션의 전체 프레젠테이션 : 검색, 필터, 테이블 설정, 행동 위와 대량 행동, 패기화. |
| 계약 | `smart.view-table`, 버전 `1.40.1` |
| 배포 | `view` 패키지(`SF_BOOT_CONFIG.packages.view`) |
| [수명 주기](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계: 릴리스 간에 API가 바뀔 수 있습니다. |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | `host-required` |
| 코드가 도착하기 전에 준비 | 서버는 `data-sf-skeleton="rows"`을 출력하고, 데이터를 기다리는 동안 자신의 구조를 그립니다 ([코드 상자](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)). |

#### 속성

- `template` — `string`, 기본값 `default`, 허용값 `default`. 렌더링 템플릿 이름입니다. `default`는 내장 템플릿입니다.
- `root-class` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 CSS 클래스입니다.
- `root-style` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 스타일입니다. 예: `max-width: 20rem`.
- `selectable` — `boolean`, 기본값 `true`입니다.
- `settings` — `boolean`, 기본값 `true`입니다.
- `actions` — `boolean`, 기본값 `true`입니다.
- `row-actions` — `boolean`, 기본값 `true`입니다.
- `creatable` — `boolean`, 기본값 `true`. `actions` 안의 ‘만들기’ 버튼과 연결된 유형 메뉴입니다. 포트 1.10.0 호스트가 `create-record`를 선언하지 않으면 뷰에서 이 버튼을 비활성화합니다. 지원 기한이 있는 이전 표 설정이며 컨테이너의 `sf-view`, `sf-pagination`, `sf-bulk-actions`이 담당합니다. 2027년 1월 1일까지는 기존 방식으로도 작동하며 독립형 표에서는 `SF.deprecations`에 한 번 기록합니다.
- `filter-templates` — `boolean`, 기본값 `true`. 필터를 프리셋으로 저장하는 버튼입니다. 호스트가 저장된 뷰를 관리하지 않으면 데이터 뷰는 버튼을 비활성화합니다. 지원 기한이 있는 이전 표 설정이며 컨테이너의 `sf-view`, `sf-pagination`, `sf-bulk-actions`이 담당합니다. 2027년 1월 1일까지는 기존 방식으로도 작동하며 독립형 표에서는 `SF.deprecations`에 한 번 기록합니다.
- `settings-menu` — `boolean`, 기본값 `true`. 열 설정을 여는 설정 열 헤더의 톱니바퀴 버튼입니다. 버튼이 없어도 열에는 각 행의 메뉴가 있습니다. 포트 1.10.0 애플리케이션이 `personal-column-settings`를 선언하지 않으면 뷰에서 버튼을 비활성화합니다.
- `pagin` - `boolean`, 기본적으로 `false`. 시간표의 이전 설정: 이것은 컨테이너 작업입니다 - `sf-view`, `sf-pagination`, `sf-bulk-actions`. 2027-01-01까지 그것은 이전처럼 작동; 스스로 서있는 테이블은 한 번 `SF.deprecations`에 표시됩니다.
- `filter-text` — `string`. 지원 기한이 있는 기존 표 설정입니다. 이 기능은 컨테이너의 `sf-view`, `sf-pagination`, `sf-bulk-actions`가 담당합니다. 2027년 1월 1일까지는 기존 방식으로도 작동하며 단독으로 쓰는 표에서는 `SF.deprecations`에 한 번 기록합니다.
- `clear-text` — `string`. 지원 기한이 있는 기존 표 설정입니다. 이 기능은 컨테이너의 `sf-view`, `sf-pagination`, `sf-bulk-actions`가 담당합니다. 2027년 1월 1일까지는 기존 방식으로도 작동하며 단독으로 쓰는 표에서는 `SF.deprecations`에 한 번 기록합니다.
- `search-placeholder` — `string`. 지원 기한이 있는 기존 표 설정입니다. 이 기능은 컨테이너의 `sf-view`, `sf-pagination`, `sf-bulk-actions`가 담당합니다. 2027년 1월 1일까지는 기존 방식으로도 작동하며 단독으로 쓰는 표에서는 `SF.deprecations`에 한 번 기록합니다.
- `create-text` — `string`. 지원 기한이 있는 기존 표 설정입니다. 이 기능은 컨테이너의 `sf-view`, `sf-pagination`, `sf-bulk-actions`가 담당합니다. 2027년 1월 1일까지는 기존 방식으로도 작동하며 단독으로 쓰는 표에서는 `SF.deprecations`에 한 번 기록합니다.
- `pagination-total` - `integer`, 기본적으로 `10`, 값: 0에서 이전 설정 테이블 시간 : 이것은 컨테이너의 작업입니다 - `sf-view`, `sf-pagination`, `sf-bulk-actions`. 2027-01-01까지 그것은 이전처럼 작동; 테이블 자체에있는 경우, 한 번은 `SF.deprecations`에 표시됩니다.
- `pagination-page-size` - `integer`, 기본적으로 `10`, 값: 1에서 100까지.이 테이블의 이전 설정은 시간 : 이것은 컨테이너의 작업입니다 - `sf-view`, `sf-pagination`, `sf-bulk-actions`. 2027-01-01까지 그것은 이전처럼 작동; 테이블 자체가있는 경우에 한 번은 `SF.deprecations`에 표시됩니다.
- `page-sizes` - `string`, 기본적으로 `10,20,30,40`. 시간표의 이전 설정: 이것은 컨테이너 작업입니다 - `sf-view`, `sf-pagination`, `sf-bulk-actions`. 2027-01-01까지 그것은 이전처럼 작동; 스스로 서있는 테이블은 한 번 `SF.deprecations`에 표시됩니다.
- `context-menu-columns` — `integer`, 기본값 `1`, 허용 범위는 1~4입니다. 설정 메뉴의 항목을 몇 열로 나눌지 지정합니다. 애플리케이션이 열을 더 많이 요청할 때까지는 한 열입니다. 이전에는 해당 값을 직접 읽었기 때문에 선언된 기본값과 애플리케이션이 전달한 값이 모두 메뉴에 반영되지 않았습니다.
- `remember-widths` - `boolean`, 기본적으로 `false`. 폴의 폭을 개인적인 모양으로 기억 (SF.Preferences, preferences-key 또는 table-settings-key 키 아래) 테이블에 대한 설정 애플리케이션은 저장되지 않습니다; 두 개의 슬롯 옆에 열의 폭을 잊어 버립니다.
- `table-settings-key` — `string`, 기본값은 비어 있으며 최단 길이는 1자입니다. 표가 사용할 저장 설정을 지정합니다. 비어 있으면 요소 ID를 사용하며, 없으면 인스턴스 ID를 사용해 페이지의 각 표가 별도의 설정을 저장합니다. 공통 기본값을 지정하면 모든 표가 하나의 키를 써서 서로 덮어쓰게 됩니다.
- `data-state` - `string`, 기본적으로 `auto`, 의미: `auto`, `loading`, `ready`, `populated`, `empty`, `error`.
- `loading-text` — `string`.
- `empty-text` — `string`.
- `empty-description` — `string`빈 묵상에 따라
- `error-text` — `string`.
- `retry-text` — `string`.
- `toolbar` — `boolean`, 기본값 `true`. 내장 도구 모음을 표시합니다. 복합 컴포넌트는 자체 도구 모음 슬롯을 제공할 수 있습니다. 지원 기한이 있는 이전 표 설정이며 컨테이너의 `sf-view`, `sf-pagination`, `sf-bulk-actions`이 담당합니다. 2027년 1월 1일까지는 기존 방식으로도 작동하며 독립형 표에서는 `SF.deprecations`에 한 번 기록합니다.
- `stripes` — `boolean`, 기본값 `false`. 읽기 전용의 넓은 표에서 보고서 작성자가 교차 행 배경색을 지정할 수 있습니다. 사용자의 뷰 설정에는 이 옵션을 더 이상 표시하지 않습니다. 행 구분선과 포인터 아래 행, 선택된 행의 배경은 표 자체에서 처리합니다.
- `pin-column-label` - `string`. 열을 붙이는 버튼의 이름과 힌트.
- `unpin-column-label` - `string`. 열을 고정하는 버튼의 이름과 힌트.
- `column-move-label` — `string`. 설정 목록에서 열을 옮기는 핸들의 접근성 이름입니다. 여기에 열 라벨을 덧붙입니다.
- `column-search-placeholder` - `string`. Placeholder 및 열 설정 목록 위에 검색 필드 이름이 있습니다.
- `column-search-empty-text` - `string`. 검색이 하나의 필드를 찾지 못한 경우 열 설정 목록 대신 추출됩니다.
- `vertical-scroll` - `string`, 기본적으로 `self`, 의미: `self`, `page`. 테이블 내부로 회전하거나 페이지로 회전하는지 여부.
- `filter-apply-text` — `string`. 필터 창의 ‘적용’ 버튼 문구입니다. 편집 중인 값이 있으면 적용할 때 바뀌는 조건 수를 덧붙입니다. 지원 기한이 있는 이전 표 설정이며 컨테이너의 `sf-view`, `sf-pagination`, `sf-bulk-actions`가 담당합니다. 2027년 1월 1일까지는 기존 방식으로도 작동하며 독립형 표에서는 `SF.deprecations`에 한 번 기록합니다.
- `layout` — `string`, 기본값 `auto`, 허용값 `auto`, `table`, `list`. 표, 압축 목록 또는 `auto`(1.19.0부터 기본값)으로 레코드를 표시합니다. 자동 모드는 표 컨테이너가 `list-below`픽셀 이상이면 표, 더 좁으면 목록을 표시합니다. `table`는 너비와 무관하게 표를 유지합니다. 좁은 프레임에서는 가로 스크롤을 할 수 있으며 첫 번째 열은 고정됩니다. `layout-switch`이 있으면 사용자의 선택이 우선합니다.
- `layout-switch` — `boolean`, 기본값 `false`. 도구 모음에서 ‘만들기’ 버튼 앞에 두 아이콘으로 된 ‘목록/표’ 전환(`sf-segmented`)을 표시합니다. 사용자의 선택을 표 설정(`preferences-key`, `table-settings-key`, `remember-widths` 또는 페이지별 설정)과 저장된 뷰의 설정에 기록합니다. 선택에 따라 `layout="table"`을 `auto`로 처리합니다. `list-below`보다 좁으면 목록만 제공하고 전환을 숨깁니다. 지원 기한이 있는 이전 표 설정이며 컨테이너의 `sf-view`, `sf-pagination`, `sf-bulk-actions`이 담당합니다. 2027년 1월 1일까지는 이전 방식으로도 작동하며 독립형 표에서는 `SF.deprecations`에 한 번 기록합니다.
- `list-below` - `number`, 기본적으로 `600`. 픽셀 컨테이너의 폭은 이미 자동차 모드가 컴팩트한 목록을 그린다.
- `list-fields` - `number`, 기본적으로 `3`. 컴팩트 목록의 제목 아래에 기록 필드가 얼마나 많은지; 필드는 우선 순위로 열을 선택합니다.
- `quick-actions` — `string`, 기본값은 비어 있습니다. 목록에서 항상 보이는 아이콘 버튼으로 표시할 행 작업의 ID를 쉼표로 구분합니다. 최대 세 개입니다. 나머지 작업은 행 메뉴에 남습니다. 목록에서는 메뉴 아이콘 대신 ‘더 보기’ 버튼(`more_horiz`)으로 행 메뉴를 엽니다. 37.5rem보다 좁으면 빠른 작업도 메뉴에 들어갑니다. 아이콘이 없는 작업은 텍스트 버튼으로 표시됩니다.
- `row-open` - `string`, 기본적으로 `title`, 의미: `title`, `row`. 라인에 누르기를 열어주는 것 : `title` - 단지 제목의 링크 (그리고 이중 누르기, Enter); `row` - 라인의 어느 곳에서나 누르기, 그것의 관리 요소를 제외하고, 같은 종류의 의도 (`sf-view-table-apply view`)로 기록을 열어 테이블과 목록.
- `size` - `string`, 기본적으로 `1`, 의미: `1/2`, `1`. 테이블의 버튼과 줄의 크기: `1` 또는 얇은 `1/2` - 32 px 높이의 버튼, 텍스트 14/20. `size="1"` 테이블 내부 요소에 테이블의 크기를 얻습니다.
- `preferences-key` — `string`, 기본값은 비어 있습니다. 열 순서, 표시 여부, 고정, 너비와 같은 표 배치를 개인 뷰(SF.Preferences, `sf-table/<key>`)에 저장하는 키입니다. 데이터 뷰는 자체 키를 전달합니다. 값이 없으면 table-settings-key를 사용하며, 둘 다 없으면 저장하지 않습니다.
- `row-actions-visible` - `string`, 기본적으로 `hover`, 의미: `hover`, `always`. 행동 버튼이 표시되는 곳 : 표시자 아래의 라인, 초점 또는 현재 (hover, 기본적으로) 또는 모든 라인 (always).
- `drag-rows` - `boolean`, 기본적으로 `false`. 라인은 목록에서 기록으로 끌어 올릴 수 있습니다 (application/x-sf-records+json): 라인의 기록 또는 그 중에 라인이 있는 경우 선택된 모든 기록.
- `row-reorder` - `boolean`, 기본적으로 `false`. 문자는 목록 내에 그들을 눌러 재설정할 수 있습니다; 배출은 sf-table-rows-reorder {ids, before, order}를 보내고 있습니다.
- `inline-edit` — `boolean`, 기본값 `false`. 작성자가 사용자의 셀 내 편집을 허용합니다. 레코드가 `editable`에 선언한 불리언 필드는 체크박스입니다. 선택형, 후보가 있는 사용자 필드, 날짜, 숫자, 금액과 같은 짧은 필드는 두 번 누르거나 F2를 눌러 셀에서 엽니다. 선택 메뉴나 해당 유형의 필드 및 ‘저장’과 ‘취소’ 버튼을 갖춘 작은 팝업을 표시합니다. 두 방식 모두 `sf-view-table-cell-set {id, key, value, revision}`를 보내고 셀에서 호스트 응답을 기다립니다. 긴 필드는 레코드 카드에서 편집합니다. 호스트가 `inline-edit`을 제공하면 데이터 뷰가 이 속성을 설정합니다.
- `total` - `number`, 기본적으로 `0`. 호스트가 알고있는 필터 아래의 기록이 얼마나 많은지: `aria-rowcount` 네트워크는 `total + 1` (모두와 함께)를 지정하고 행동 패널은 "모든 N"를 제공합니다. 0 또는 아무런 의미가 없습니다 - 그려진 라인과 전체 목록이 있습니다.
- `row-offset` — `number`, 기본값 `0`. 데이터 뷰의 두 번째 이후 페이지에서 첫 번째 렌더링 행의 앞에 있는 필터 결과의 레코드 수입니다. 각 행의 `total` `aria-rowindex`와 함께 전체 목록의 위치를 나타냅니다. 0은 렌더링한 행이 목록의 시작이라는 뜻입니다. `sf-view`은 `total`과 함께 기록합니다.
- `current` - `string`, 기본적으로 빈. id 라인 페이지에 열려있다 : 이 라인은 `aria-current` 및 `data-current`를 가지고 있습니다. 의미 기록은 라인을 표시하지만 초점을 번역하지 않고 이벤트를 보내지 않습니다 (component.json settings.current).
- `aria-label` - `string`, 기본적으로 `Data table`, 의미 : 1보다 짧지 않습니다. 사용 가능한 테이블 이름 항목이 아닌 프로프스의 맥락에서 읽으십시오 : `aria-label`는 플랫폼에 의해 반영되므로 element.ariaLabel은 지정된 속성없이 null을 반환하고 구성 요소를 계산하는 값을 덮습니다.
- `active-filter-fields` — `object`에 포함된 `array`입니다.
- `bulk-actions` — `array`. 독립형 표(`{id, name}`)의 일괄 작업입니다. 페이지에서 `sf-bulk-actions`를 함께 제공하면 표는 행 아래에 선택 수, 선택 해제, ‘N개 모두’를 담은 패널을 배치합니다. 없으면 기존처럼 행 위에 윤곽선 버튼을 표시합니다. `sf-view` 내부에서는 뷰가 패널을 렌더링합니다. `setBulkActions`은 2027년 1월 1일까지 사용하는 패널 작업의 이전 이름입니다.
- `columns` — `array`.
- `create-items` — `array`.
- `filter-fields` — `array`.
- `rows` — `object`에 포함된 `array`입니다.
- `table-data` — `object`.
- `table-settings` — `object`.
- `templates` — `array`.
- `toolbar-actions` — `array`.
- `sort` — `array`.
- `totals` — `object`. 호스트가 제공하는 하단 요약 행입니다.
- `selection` - `array`, 조건에 따라 `[]`. 라인의 순서로 표시 된 라인의 식별자.

#### 레이아웃 문서의 속성

`smart.view-table`의 유형의 노드는 [메이크업 문서](/ko/guide/layouts/building/smart-component/) (`simai.composition.document.v1`)에서 다음을 받아 들일 수 있습니다 :

- 프로퍼티: `template`, `selectable`, `settings`, `actions`, `row-actions`, `creatable`, `filter-templates`, `settings-menu`, `pagin`, `filter-text`, `clear-text`, `search-placeholder`, `create-text`, `pagination-total`, `pagination-page-size`, `page-sizes`, `context-menu-columns`, `remember-widths`, `table-settings-key`, `data-state`, `loading-text`, `empty-text`, `empty-description`, `error-text`, `retry-text`, `toolbar`, `stripes`, `pin-column-label`, `unpin-column-label`, `column-move-label`, `column-search-placeholder`, `column-search-empty-text`, `vertical-scroll`, `filter-apply-text`, `layout`, `layout-switch`, `list-below`, `list-fields`, `quick-actions`, `row-open`, `size`, `preferences-key`, `row-actions-visible`, `drag-rows`, `row-reorder`, `inline-edit`, `total`, `row-offset`, `current`, `aria-label`;
- 데이터: `columns`, `rows`.

특성의 의미는 동일한 이름의 속성과 같은 유형의 속성 목록에: 라인 값은 라인으로 작성됩니다 (`"size": "1"`, 아니면 `1` - 숫자는 진단과 다르다 `schema_enum` 또는 `schema_type`), 논리 - `true` 또는 `false`.

#### 메서드

- `addRows(args: object|list)` - `object`를 반환합니다. "다시 보여주기" 모드에서 뒷면에서 또 다른 페이지를 추가합니다.
- `applyQueryResult(args: object)` - `boolean`를 반환합니다.이 문서의 마지막 기다리는 요청에 응답하는 라인을 적용합니다. 낡은, 반복 또는 알려지지 않은 순서를 위해 `false`를 반환하고 아무것도 변경하지 않습니다.
- `clearSelection()` — `object`를 반환합니다. 이 인스턴스에서 명시적으로 선택한 항목을 해제합니다. 선택 상태가 바뀌면 선택 포트로 한 번 알립니다.
- `requestActionIntent(args: object)` — `object`를 반환합니다. 행 작업 또는 일괄 작업을 타입이 있는 요청으로 보냅니다. 작업 실행과 권한 검사는 애플리케이션이 수행합니다. 인수가 올바르지 않으면 요청 전에 `TypeError`을 던집니다.
- `requestCreateIntent(args?: object|string)` - `object`를 반환합니다. 기본 버튼 (`null`) 또는 창조 지점의 ID에 대한 `sf-table-create-intent`를 보내십시오.
- `requestRetry()` — `object`를 반환합니다. 데이터 요청이 실패한 뒤 재시도 의도를 보냅니다.
- `setSort(args: object)` - `object`를 반환합니다. 이벤트를 보내지 않고 현재 애플리케이션 분류를 제목으로 표시; (null, null) 그것을 삭제합니다.
- `toggleTreeRow(args: object)` — `object`를 반환합니다. 트리 행을 펼치거나 접었음을 알립니다(sf-table-tree-toggle).
- `requestTreeMore(args: object)` — `object`를 반환합니다. 해당 트리 수준의 다음 페이지를 요청합니다(sf-table-tree-more).
- `focusRow(args: object|string)` - `object`를 반환합니다. 라인을 표시하고 초점을 제공합니다 (망트에있는 유일한 Tab 스탠드).
- `setLayout(args: object|string)` - `object`를 반환합니다. 사람을위한 목록이나 테이블을 스위치로 선택합니다 : 선택은 테이블 설정에 저장되고 즉시 그려집니다. 다른 값은 거부됩니다; 선택이 이미 그러한 경우 아무것도 변경되지 않습니다.
- `scrollToRow(args: object)` — `object`를 반환합니다. 표 내부 스크롤에서 행이 보이게 합니다. 표시 범위에 행이 아직 렌더링되지 않았다면 먼저 렌더링합니다. 포커스는 그대로 유지합니다. `applied`을 반환하며 `id`가 알려져 있지 않으면 `rejected`를 반환합니다.
- `getActiveFilterFieldKeys()` - 반환 `array` 어떤 필터 필드는 첨부 필드 순서에 표시됩니다.
- `getColumnSettings()` - 반환 `object`. 현재의 둥지 설정 변경을 읽습니다.
- `getFilterPayload()` - 반환 `object`. 첨부 페이지에서 요청을 확인하기 위해 필터의 현재 블록을 읽습니다.
- `getInstanceId()` - 반환 `string`. 사본 식별자: `id` 저자는, 그렇지 않으면 자신의 계산기. 그것은 ID, 설정의 예비 키 및 포털을 추출합니다.
- `getQueryContext()` — `object` 또는 `null`을 반환합니다. 컨텍스트 입력 포트에서 마지막으로 받은 변경 불가 컨텍스트를 읽습니다. 해당 값이 없으면 `null`입니다.
- `getSelectedRecordIds()` - `string` 에서 `array`를 반환합니다 `integer`. 이 결과에 의해 선택된 기록의 표준화 된 식별자를 읽고 DOM을 이해하지 않습니다.
- `getSort()` - `object`를 반환합니다. 제목에 표시된 분류를 읽습니다.
- `getToolbarActions()` - 반환 `array`. 광고 형태의 도구 패널의 행동, 복사본.
- `requestContextQuery(sequence: integer)` — `object`를 반환합니다. 컨텍스트 포트 내부 메서드입니다. 현재 컨텍스트의 `sf-table-query-intent`을 새 대기 순번으로 보냅니다.
- `setActiveFilterFields(keys: array)` - 반환 `object`. 선택한 필터 템플릿에서 필터 필드를 정확히 표시합니다. 저장된 이미지를 열 때 사용됩니다: settings.filter_fields는 그에 표시된 필드를 나열합니다.
- `setBulkActions(actions: array)` — `object`를 반환합니다. 선택된 행의 작업마다 라벨과 코드를 반환하며 선택한 행이 없으면 버튼은 비활성화됩니다.
- `setColumns(columns: array)` - 반환 `object`. 베켄드에서 얻은 캐논 열을 대체합니다.
- `setCreateItems(items: array)` - `object`를 반환합니다. 분리된 작업을 가진 창조 버튼 메뉴 포인트 ( {id, name})를 지정합니다. 창조 버튼의 포인트가 없으면 화살표가 없습니다.
- `setDataState(state: string)` - 반환 `object`. 표시 상태를 변경: 자동, 다운로드, 채워진, 빈 및 오류.
- `setFilterFields(fields: array)` — `object`를 반환합니다. 서버에서 허용한 목록을 바탕으로 필터 필드와 버튼을 설정합니다.
- `setRows(rows: array)` - 반환 `object`. 베켄드 결과의 현재 라인을 대체합니다.
- `setTableData(patch: object)` - `object`를 반환합니다. 첨부에 의해 전달 된 테이블의 열, 라인 또는 관련 상태를 업데이트합니다.
- `setTableSettings(settings: object)` — `object`를 반환합니다. 열 설정 변경을 적용하되 저장을 요청하지 않습니다.
- `setTemplates(templates: array)` - 반환 `object`. 필터 및 프레젠테이션의 저장된 템플릿을 적용합니다.
- `setToolbarActions(items: array)` - 반환 `object`. 도구 패널 메뉴에서 자신의 행동: `{id, label, icon?, href?}`; `href` - 같은 사이트에만.
- `sfPortInput(port: any, value: array, meta: object)` - `null`를 반환합니다. `sf-composition-scope`에서 선택한 기록을 수락합니다 (`record-ids.v1`). 잘못된 포트 또는 값은 `TypeError`의 오류이며, 아무것도 변경되지 않습니다.
- `isTree()` — `boolean`를 반환합니다. 행이 트리를 이루는지 확인합니다. 데이터 뷰가 애플리케이션에서 받은 수준에 따라 행에 __tree를 설정했다면 트리입니다.
- `treeColumnKey(columns?: array)` — `string` 또는 `null`을 반환합니다. 트리가 시작하는 열인 제목 열 또는 첫 데이터 열을 반환합니다.

#### 이벤트

모든 이벤트는 요소에서 발생하고 버블링합니다. 이벤트 이름의 동사는 [이름과 공통 용어](/ko/guide/smart-components/names/)에 정의되어 있습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델 → 기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)를 참고하세요.

- `sf-view-table-select` — `detail`: `{ ids: array }`. 명시적으로 행을 선택하거나 해제할 때마다 한 번 발생합니다. 이벤트 사전 §5 `select {ids}`에 정의되어 있습니다. 2027년 1월 1일까지는 이전 이름 `sf-port-output`와 이전 데이터도 한 번 전달합니다(aliases.json).
- `sf-view-table-apply` — `detail`: `{ action: string, scope: "entry" | "selection" | "filter", ids: array, revisions?: object }`. 행 또는 선택한 행의 작업입니다(이벤트 사전 §5 `apply`: `{action, scope: entry | selection, ids, revisions}`). 작업 결과는 호스트가 결정하며, 이벤트 발생만으로 성공을 뜻하지 않습니다. 2027년 1월 1일까지는 이전 이름 `sf-table-action-intent`과 이전 데이터도 한 번 전달합니다(aliases.json).
- `sf-view-table-save` — `detail`: `{ kind: any, reason: string, columnSettings: object, tableSettingsKey: string }`. 사용자의 열 설정을 알립니다. 이벤트 사전 §5 `save {kind: columns, reason, columnSettings, tableSettingsKey}`를 참고하세요. 2027년 1월 1일까지 이전 이름 `sf-table-column-settings-change`와 이전 데이터도 한 번 전달합니다(aliases.json).
- `sf-view-table-column-settings-reset` - `detail` : `{ target: any, tableSettingsKey: string|null }`. 사람은 기본적으로 열을 반환하도록 요청했습니다. 테이블은 보존 된 구성 요소를 삭제하고 기본적으로 값을 호출하지 않습니다: 개인 레이어는 첨부 파일 (또는 데이터 프레젠테이션)을 제거하고 그 값에 맞게합니다.
- `sf-view-table-create` — `detail`: `{ item?: string|null }`. ‘만들기’ 버튼이나 해당 메뉴 항목을 선택했습니다. 이벤트 사전 §5 `create {item}`를 참고하세요. 2027년 1월 1일까지 이전 이름 `sf-table-create-intent`와 이전 데이터도 한 번 전달합니다(aliases.json).
- `sf-view-table-filter-change` — `detail`: `{ templateKey: string, templateLabel: string, values: object, tags: object }`. 필터 창의 ‘적용’, 태그의 개별 해제, 필터 초기화로 활성 필터가 바뀌면 새 결과를 요청합니다. 데이터 뷰는 values의 filters로 query.change를 보냅니다. detail에는 표의 getFilterPayload() 결과가 들어갑니다. 선택한 프리셋의 자체 데이터 필드가 먼저 나오고 이어서 이 네 필드가 옵니다.
- `sf-view-table-query` - `detail`: `{ reason: string, context: object, sequence: integer }`. 문구의 컨텍스트 요청, `query {reason, context, sequence}`. 이전 이름 `sf-table-query-intent`는 2027-01-01 (aliases.json)까지 이전 데이터와 함께 한 번에 있습니다.
- `sf-view-table-refresh` — 값을 전달하지 않습니다. 목록을 가져오지 못했을 때 ‘다시 시도’ 버튼을 누르면 발생합니다(이벤트 사전 §5 `refresh`). 2027년 1월 1일까지 이전 이름 `sf-table-retry`과 이전 데이터도 한 번 전달합니다(aliases.json).
- `sf-view-table-search-change` - `detail`: `{ search: string }`. 검색 값을 변경한 후 샘플을 요청합니다 (debounce 지연).
- `sf-view-table-sort-change` - `detail`: `{ key: string, direction: "asc" | "desc" | null }`. 사용자가 분류 가능한 제목을 활성화했습니다. 방향은 주기적으로 변경됩니다 : asc, desc, null (분류 없음). 단지 의도 : 테이블은 제목을 표시하지만 라인을 다시 정렬하지 않습니다; 애플리케이션을 다시 정렬하거나 재로드합니다.
- `sf-view-table-template-delete` - `detail`: `{ key: string }`. 사용자는 "템플릿" 탭에서 저장된 템플릿을 삭제하고 "사용하십시오"를 누릅니다. 의도 : 애플리케이션은 저장된 프레젠테이션을 삭제합니다.
- `sf-view-table-template-save` — `detail`: `{ templates: array }`. 필터 프리셋 한 개 이상에 대해 순서, 고정, 삭제, 기본값 또는 선택 여부, 데이터를 저장하도록 요청합니다. detail {templates}는 레코드 하나 또는 여러 개를 담습니다. 저장한 뷰를 불러오면 sf-table-template-select로 알립니다.
- `sf-view-table-template-select` - `detail`: `{ key: string }`. 사용자는 "템플릿" 탭에 다른 저장된 템플릿을 적용했습니다.
- `sf-view-table-toolbar-action` - `detail`: `{ action: string, href?: string|null }`. 사용자는 도구 패널 메뉴에서 자신의 행동 중 하나를 선택했습니다. 단지 의도, 이벤트는 취소 할 수 있습니다 : 구성 요소가 동일한 사이트의 href 포인트를 통해 이동하는 경우 애플리케이션은 preventDefault를 통해 전환을 캡처하지 않습니다.
- `sf-view-table-reference-open` — `detail`: `{ field: string, value: object, href: string }`.
- `sf-view-table-expand` — `detail`: `{ id: any, expanded?: boolean }`. 트리 행을 펼치거나 접었습니다. 이벤트 사전 §5 `expand {id, expanded}`를 참고하세요. 2027년 1월 1일까지 이전 이름 `sf-table-tree-toggle`와 이전 데이터도 한 번 전달합니다(aliases.json).
- `sf-view-table-load-more` — `detail`: `{ direction: any, parent: any, cursor: string|null }`. 같은 트리 수준의 다음 페이지를 요청했습니다. 이벤트 사전 §5 `load-more {direction: after, parent, cursor}`를 참고하세요. 2027년 1월 1일까지 이전 이름 `sf-table-tree-more`와 이전 데이터도 한 번 전달합니다(aliases.json).
- `sf-view-table-rows-drag` - `detail`: `{ ids: array, source: string|null }`. drag-rows의 스트립은 나무와 같은 목적지로 목록에서 옮기기 시작; 같은 {ids, source}는 application/x-sf-records+json과 같은 옮기기 데이터에 있습니다.
- `sf-view-table-move` — `detail`: `{ ids: array, before: any, order: array }`. 행의 순서를 변경했습니다. 이벤트 사전 §5 `move {ids, before, order}`를 참고하세요. 2027년 1월 1일까지 이전 이름 `sf-table-rows-reorder`와 이전 데이터도 한 번 전달합니다(aliases.json).
- `sf-view-table-cell-set` — `detail`: `{ id: object, key: string, value: object, revision: object }`. 체크박스를 누르거나 짧은 필드의 메뉴에서 값을 선택하거나 팝업에서 저장해 셀을 편집했음을 알립니다. 레코드, 필드, 새 값과 레코드 리비전을 전달합니다.
- `sf-view-table-view-change` - `detail` : `{ view: object, everywhere: boolean }`. 테이블의 종류가 변경 (밀도, 한 줄, 라인): `view` - 전체 종류, `everywhere` 동일한 `true`, 그것은 모든 목록에 저장 (일반 개인 설정; 기본적으로), 그리고 `false`, 만이 목록을 위해.
- `sf-view-table-window` - `detail` : `{ first: integer, last: integer }`. 긴 목록의 그림 라인 변경: `{first, last}`, 목록에있는 라인의 번호.
- `sf-view-table-layout-change` - `detail` : `{ layout: "list" | "table" }`. 사람은 스위치로 목록이나 테이블을 선택했습니다 (또는 `set-layout`를 호출); 선택은 이미 보존되었습니다. `sf-view`는 시야와 함께 보관합니다.
- `sf-view-table-open` — `detail`: `{ id: any, newTab: boolean }`. 이름을 누르거나 행을 두 번 누르거나 Enter(`newTab: false`)를 눌러 레코드를 열었습니다. 레코드에 주소가 있으면 보조 키를 누른 채 이름을 클릭하거나 가운데 버튼(`newTab: true`)을 사용할 수도 있습니다. 뷰의 의도와 함께 전달되며 호스트가 레코드 카드를 열거나 주소로 이동합니다.

#### 개인 뷰

이 유형의 모든 요소에 공통 `sf-table/<preferences-key>` 키 - `sf-table/*`; 형식 버전 - `v: 1`. "첫 번째 부정"에서 "예"는 서버가 페이지의 `data-sf-preferences` 블록에 필드를 넣을 수 있음을 의미합니다.

| 필드 | 종류 | 글을 씁니다. | 첫 번째 그리기 | 무엇이 그 안에 있습니까? |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | 예 예 | 콜론의 열에 따라 사람의 열의 복합 : `visible` ( 논리적), `width` (CSS 길이), `order` (숫자), `pinned` (`start` 또는 `end`). 애플리케이션의 열 설정에 적용, 그래서 그것에 포함되지 않은 열은 애플리케이션과 같은 남아있다. |
| `widths` | `object` | `sf-view-table` | 예 예 | 둥지의 폭은 사람이 둥지 열에 따라 흔들리면, `"<N>px"` 형태로. `preferences-key` 없이 저장, 테이블이 `remember-widths`가 있다면 - 그 다음 자신의 테이블 열 아래. |
| `view` | `object` | `sf-view-table` | 예 예 | 테이블의 종류 : 밀도 (`normal` 또는 `compact`, 전체 목록에 대 한; 1.30.0 `spacious`까지 보존 된 경우 `normal`), 라인, `singleLine`, `stickyHead`. `sf-table/*` 아래는 모든 테이블에 대 한 사람의 종류, 그것은 자신의 열쇠 이 테이블에서 읽을 수 있습니다. |
| `sort` | `array` | `sf-view` | 예 예 | 사람이 선택한 분류: `[{key, direction}]`. 테이블이있는 데이터 표현을 작성하고 읽으므로 첫 번째 요청은 이미 그 순서로 나옵니다. |
| `pageSize` | `integer` | `sf-view` | 예 예 | 사람이 선택한 페이지 크기 데이터 프레젠테이션을 작성하고 읽으므로 첫 번째 요청은 이미이 크기를 요구합니다. |

#### 접근성

- 역할 : 네트워크
- 사용 가능한 이름 : 필수
- 키: `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, 화살표, `ArrowLeft` 및 `ArrowRight`는 초점 열의 폭을 변경할 수 있다면.
- 포커스: 각 아이콘 버튼과 팝업 패널에는 스크린 리더에 전달할 이름이 있습니다. 패널은 화면 경계를 넘지 않으며 Escape로 닫으면 열기 버튼으로 포커스가 돌아갑니다. 열 너비를 바꿀 때는 너비 조정 버튼에 포커스가 남습니다.

#### 최소 마크업

```html
<sf-view-table aria-label="기록" table-settings-key="package.records"></sf-view-table>
```

#### 소스

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table/rule.js#name=cl-view-table`

## 참고 항목

- 조리법 : [선택된 줄과 일반적인 행동](/ko/recipes/remove/bulk-actions/), ["목록 상의 패널"](/ko/recipes/find/list-toolbar/)
