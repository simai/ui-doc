---
title: "목록"
description: "데이터에서 행을 만들고 날짜 또는 키별 그룹, 열린 행, 행 작업, 제자리 이름 변경, 다음 페이지를 제공하는 목록입니다."
---

# 목록

:badge[sf-list]{value=1.27.0 variant=outline scheme=on-surface size=1/2}

대화, 메일, 템플릿, 파일, 구성원, 버전처럼 개별 항목에 작업을 수행하는 목록입니다. 데이터에서 제목과 보조 텍스트가 있는 행을 만들고, 열린 행을 표시하며, 행 작업을 공통 메뉴로 모읍니다. 목록 안에서 이름을 바꾸거나 다음 페이지를 요청할 수 있습니다. 사이트가 행을 불러오고 정렬하며 목록은 전달된 순서를 유지하고 요청을 이벤트로 보냅니다.

목록의 각 행은 [목록 행](/ko/smart/content/list-item/)(`sf-list-item`)입니다. 최신 항목이 아래에 있는 피드를 읽을 때는 [피드](/ko/smart/content/list-feed/)을 사용하세요.

## 예제

:::example {id="smart-components/list/overview" label="메일" preview=sandbox log="sf-list-open sf-list-apply sf-list-rename" log_console=true log_open=false}
:::

## 마크업

마크업에는 접근성 이름이 있는 태그를 두고 스크립트로 행을 전달합니다.

```html
<sf-list label="메일" renamable></sf-list>
```

```js
const list = document.querySelector('sf-list');
list.actions = [
  {id: 'copy', text: '복사', icon: 'content_copy'},
  {id: 'delete', text: '삭제', icon: 'delete', destructive: true},
];
list.setItems({items: await api.letters(), options: {hasMore: true}});
```

행은 일반 데이터 `{id, text, supporting?, icon?, date?, group?, disabled?, actions?}`입니다. `text`는 제목, `supporting`은 둘째 줄, `date`는 날짜별 그룹에 사용할 날짜, `group`는 그룹 키입니다. 행의 `actions`에 `id` 목록을 지정해 공통 작업을 제한하거나 `false`으로 숨길 수 있습니다.

`empty` 슬롯은 빈 상태 전체를 교체합니다.

## 변형

### 날짜별 그룹

`group-by` • 기본값 `none` • [참조 문서](#속성)

`group-by="day"`는 독자의 시간대에서 `date`의 날짜에 따라 오늘, 어제, 요일, 날짜로 묶습니다. 독자 시간대의 자정에 그룹을 다시 그립니다.

:::example {id="smart-components/list/group-day" label="날짜별 대화"}
:::

### 키별 그룹

`group-by`, `groups`, `heading-level` • [참조 문서](#속성)

`group-by="key"`는 `group` 필드를 기준으로 `groups`(`[{key, text}]`) 순서로 그룹을 만듭니다. `groups`에 없는 키는 마지막에 배치하고 키 자체를 제목으로 사용합니다. `heading-level`은 페이지 내 그룹 제목 수준이며 기본값은 `3`입니다.

:::example {id="smart-components/list/group-key" label="그룹별 파일"}
:::

### 그룹 제목

`sf-group-heading` • 클래스 기반, 스크립트 없음

그룹 제목은 목록, 타임라인, 알림 패널과 대화 피드 내부에서 사용하므로 독립된 페이지가 없습니다. 스크립트 없는 자체 마크업에서는 다음 클래스를 사용하세요.

- `sf-group-heading`은 행 텍스트와 같은 크기의 굵은 그룹 이름입니다. 옆에 `sf-group-heading-date`로 날짜를 은은하게 표시할 수 있습니다. 첫 제목을 제외하고 위쪽 여백을 둡니다.
- `sf-group-heading--size-1/2`과 `sf-group-heading--size-2`는 다른 크기 단계의 목록에 사용합니다. 이름은 행과 같은 크기, 날짜는 한 단계 작게 표시합니다.
- `sf-group-heading--sticky`은 목록을 스크롤해도 제목이 계속 보이게 합니다.
- `sf-group-heading--divider`은 대화의 날짜 구분선입니다. 얇은 선 두 개 사이에 날짜를 가운데 정렬하고 마크업에 `role="separator"`를 지정합니다.

페이지 구조에 맞는 `role="heading"`과 `aria-level`를 제목에 지정하세요.

:::example {id="smart-components/list/group-heading" label="그룹 제목의 클래스 기반 구현"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`은 `sf-list-item`와 같은 행 크기 단계입니다. `1/2`, 기본 `1`, `2` 중 선택합니다. ⋯ 버튼과 이름 변경 필드도 같은 크기를 사용합니다.

:::example {id="smart-components/list/sizes" label="크기 단계 1/2, 1 및 2"}
:::

## 상태

### 로딩

`loading` • [참조 문서](#속성)

`loading`은 첫 페이지를 불러오는 중임을 나타냅니다. 텍스트 대신 행의 윤곽을 표시합니다.

:::example {id="smart-components/list/state-loading" label="로딩 중인 목록"}
:::

### 빈 상태

`empty-text` • [참조 문서](#속성)

행이 없으면 [빈 상태](/ko/smart/feedback/empty-state/)을 표시합니다. `empty-text`로 제목을 설정하며 기본값은 ‘아직 항목이 없습니다’입니다.

:::example {id="smart-components/list/state-empty" label="아직 메일이 없습니다"}
:::

### 로딩 오류

`loadFailed()` • `sf-list-retry` • [참조](#메서드)

첫 페이지가 도착하지 않으면 목록은 빈 상태 대신 오류를 표시합니다. ‘다시 시도’ 버튼이 있는 ‘목록을 불러오지 못했습니다’(`kind: 'error'`), 다시 시도 없는 ‘접근 권한이 없습니다’(`no-access`) 또는 호스트의 문구(`refused`)입니다. ‘다시 시도’를 누르면 다시 로딩을 표시하고 `sf-list-retry`를 보냅니다. 다음 `setItems`가 오류를 없앱니다.

:::example {id="smart-components/list/state-failed" label="다시 시도가 있는 오류와 접근 권한 없음"}
:::

## 동작

### 소스의 데이터

`data-sf-source` • `data-sf-fields`

`data-sf-source` 속성이 있으면 목록이 서버의 소스를 직접 읽습니다. 로딩, 행, 빈 상태 또는 ‘다시 시도’가 있는 오류를 표시하고 읽기도 직접 다시 시도합니다. 레코드의 어떤 필드가 이름, 주소, 이미지가 될지는 소스의 역할이 정하며 `data-sf-fields`로 재정의할 수 있습니다. 옆에 둔 `data-sf-for` 속성의 `sf-pagination`이 같은 소스를 넘깁니다. 자세한 내용은 [페이지 데이터](/ko/guide/smart-components/data/#페이지-데이터-data-sf-source)를 참고하세요.

서버는 첫 응답을 `data-sf-data` 아일랜드로 목록 안에 직접 출력할 수 있습니다. 그러면 목록은 행을 바로 표시하고 첫 요청을 보내지 않습니다.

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

### 열린 행

행을 클릭하거나 `Enter`을 누르면 `{id, trigger}`과 함께 `sf-list-open` 이벤트를 보냅니다. `trigger`는 `pointer` 또는 `keyboard`입니다. 호스트가 열 행을 결정해 해당 `id`을 `selected`에 기록합니다. 열린 행에는 `aria-current`와 배경색이 적용됩니다.

```js
list.addEventListener('sf-list-open', (event) => {
  openLetter(event.detail.id);
  list.selected = event.detail.id;
});
```

메일을 클릭하거나 방향키와 `Enter`로 여세요. 로그에 `sf-list-open`이 나타나고 행이 열린 상태가 됩니다.

:::example {id="smart-components/list/open" label="열린 메일" preview=sandbox log="sf-list-open" log_console=true log_open=false}
:::

### 행 작업

`actions`은 전체 목록에 하나뿐인 행 메뉴의 작업이며 형식은 `[{id, text, icon?, destructive?}]`입니다. `renamable`이면 ‘이름 변경’이 첫 항목입니다. 작업을 선택하면 `{action, scope: 'entry', ids}`가 포함된 `sf-list-apply` 이벤트가 발생합니다. 삭제 후 `detach(id)`으로 행을 제거하면 인접 행으로 포커스가 이동합니다.

행의 ⋯를 열거나 `Shift+F10`을 누른 뒤 ‘삭제’를 선택하면 페이지가 행을 제거합니다.

:::example {id="smart-components/list/actions" label="파일 작업" preview=sandbox log="sf-list-apply" log_console=true log_open=false}
:::

### 이름 변경

`renamable`이면 행 안에서 이름을 바꿀 수 있습니다. `F2` 또는 메뉴 항목으로 필드를 열고 `Enter`로 저장하거나 `Escape`로 취소합니다. 새 이름은 즉시 표시되고 `{id, text}`을 담은 `sf-list-rename` 이벤트로 전달됩니다. 이벤트를 취소하면 이전 이름이 복원됩니다. 저장에 실패하면 `upsert()`로 이전 이름을 복원하세요.

폴더를 선택하고 `F2`를 누르세요. 예제에서 빈 이름은 저장되지 않으며 원래 이름이 돌아옵니다.

:::example {id="smart-components/list/rename" label="폴더 이름 변경" preview=sandbox log="sf-list-rename" log_console=true log_open=false}
:::

### 다음 페이지

목록 바로 뒤에 `appearance="more"`을 지정한 [페이지 탐색](/ko/smart/navigation/pagination/#더-보기) `sf-pagination`를 배치합니다. ‘더 보기’ 버튼, ‘전체 Y개 중 X개 표시’ 문구, 버튼 클릭 또는 자동 스크롤 로딩(`load="button"` 또는 `load="auto"`)을 제공합니다. 클릭하면 `sf-pagination-load-more` 이벤트가 발생합니다. 다음 항목은 `appendItems({items})`로 목록에 전달하고 페이지 탐색에는 새 `current`을 지정하세요.

:::example {id="smart-components/list/more" label="버전" log="sf-pagination-load-more" log_open=false}
:::

### 메서드

각 메서드는 `{outcome: 'applied'}` 또는 `{outcome: 'refused', reason}`로 처리 결과를 반환합니다.

| 메서드 | 동작 |
|:---|:---|
| `setItems({items, options: {hasMore}})` | 전체 목록과 다음 페이지 유무를 함께 설정하고 페이지 요청을 마칩니다. |
| `appendItems({items, options: {hasMore}})` | 표시된 행 다음에 새 페이지를 추가합니다. |
| `upsert({item})` | 새 행은 맨 앞에 넣고 기존 행은 원래 위치에서 갱신합니다. |
| `detach(id)` | 행을 제거합니다. |
| `rename(id)` | `F2`처럼 이름 변경을 시작합니다. 거부 사유는 `not-renamable`, `unknown`, `disabled`입니다. |
| `openMenu(id)` | ⋯ 또는 `Shift+F10`처럼 행 작업 메뉴를 엽니다. 거부 사유는 `no-actions`와 `unknown`입니다. |

## 접근성

- 전체 목록은 `Tab` 정지점 하나입니다. 마지막으로 포커스가 있던 행, 열린 행, 첫 행 순으로 진입합니다. 방향키, `Home`, `End`로 모든 그룹의 행 사이를 이동하고 `Enter`로 엽니다.
- `Shift+F10` 또는 컨텍스트 메뉴 키로 행 작업 메뉴를 엽니다. ⋯ 버튼은 별도 `Tab` 정지점이 아닙니다. 키보드에서는 `Shift+F10`으로, 마우스에서는 클릭으로 접근합니다.
- `F2`로 이름 변경 필드를 열고 포커스를 옮깁니다. `Enter` 또는 `Escape`을 누르면 행으로 돌아갑니다.
- 그룹이 없으면 `label`이 목록 이름입니다. 기본값은 러시아어 페이지에서 러시아어 ‘목록’, 그 밖에는 ‘List’입니다. 그룹이 있으면 전체 컨테이너가 `label` 이름의 그룹이고 각 그룹의 행은 해당 그룹 제목을 이름으로 갖는 목록입니다.
- 열린 행에는 배경색과 함께 `aria-current`도 지정됩니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `selected` | 문자열 | 비어 있음 | — | 열린 행의 `id`입니다. `aria-current`와 열린 행의 색상으로 표시합니다. 앱이 제어하는 값으로, 클릭은 open `{id}`을 요청하고 앱이 값을 기록합니다. |
| `group-by` | 문자열 | `none` | `none`, `day`, `key` | none은 단일 목록입니다. day는 독자의 시간대에서 행 날짜를 오늘, 어제, 요일, 날짜로 묶습니다. key는 각 행의 그룹을 `groups` 순서로 묶습니다. |
| `selection` | 문자열 | `none` | `none`, `many` | 여러 행을 선택합니다. `many`에서는 각 행 시작에 체크박스를 표시합니다. 포인터나 포커스가 있는 행에 보이며 하나를 선택하면 모든 행에서 보입니다. 선택 모드에서 클릭하면 행이 선택되고 Enter는 여전히 열기입니다. Shift로 범위 선택, 스페이스바로 포커스 행 선택, 모바일에서는 길게 누르기를 사용합니다. 행 작업은 여전히 ⋯에서 열 수 있습니다. 목록 아래의 선택 막대는 `sf-bulk-actions`이며 `selection-actions`의 작업을 표시합니다. × 또는 Escape로 해제합니다. 선택 결과는 `value-chosen` 및 `select` 이벤트로 전달합니다. |
| `renamable` | 예/아니요 | 아니요 | — | F2 또는 메뉴의 ‘이름 변경’으로 행 안에서 이름을 편집합니다. rename `{id, text}` 이벤트가 새 이름을 전달합니다. |
| `loading` | 예/아니요 | 아니요 | — | 첫 페이지 로딩 중에 목록 크기의 스켈레톤 행 세 개를 표시합니다. 각 행은 실제 행과 같은 높이를 유지합니다. 이전 데이터가 없으면 레이블 한 줄, 있으면 이전 행의 모양과 앞쪽 아이콘 또는 아바타 공간을 반영해 제목이 최종 위치에서 시작합니다. 텍스트 대신 Core 초기 렌더링의 맥동하는 막대를 사용합니다(C130, C136, C148 (1)). |
| `leading` | 문자열 | `auto` | `auto`, `none`, `icon`, `avatar` | 첫 프레임부터 스켈레톤 행의 앞에 둘 공간을 정합니다. `auto`는 기존 행 모양을 사용하고 없으면 비웁니다. `icon`는 아이콘 자리(줄 높이의 정사각형, 컨트롤 반경)를 확보합니다. `avatar`는 목록 단계의 독립된 sf-avatar 블록을 비웁니다. 둘째 줄이 있으면 컨트롤 높이, 없으면 줄 높이이며 기본은 원형이지만 이전 행이 정사각형이면 모양을 유지합니다. `none`는 공간을 확보하지 않습니다. 따라서 실제 아이콘이나 아바타가 올 자리 뒤에서 제목 막대가 시작합니다. 이 설정은 스켈레톤에만 적용되고 실제 행은 항목의 데이터에 따릅니다(C130, C148 (1)). |
| `lines` | 문자열 | `auto` | `auto`, `1`, `2` | 첫 프레임부터 스켈레톤의 줄 수를 지정합니다. `auto`는 이전 행 또는 기본 레이블 한 줄, `1`는 한 줄 행(줄 높이, 아바타도 같은 높이), `2`는 두 줄 행(레이블 행, 컨트롤 높이의 아바타)을 사용합니다. `leading` 설정과 무관하게 첫 스켈레톤부터 실제 행 높이와 제목 위치에 맞게 됩니다. 실제 행은 항목 데이터를 따릅니다(C130). |
| `size` | 문자열 | `1` | `1/2`, `1`, `2` | `sf-list-item`과 같은 행 크기입니다. ⋯와 이름 변경 필드도 같은 크기를 사용합니다. |
| `no-wrap` | 예/아니요 | 아니요 | — | 텍스트가 잘리지 않아도 전체 행 텍스트를 도움말(`title`)로 표시합니다. 이 속성과 관계없이 제목과 보조 문구는 각각 한 줄에서 말줄임표로 자릅니다(C148 (5)). 잘리면 전체 내용을 도움말로 표시하며 스크린 리더에는 행 전체 텍스트를 제공합니다. 이 속성을 사용하는 기존 목록을 위해 유지됩니다. |
| `divided` | 예/아니요 | 아니요 | — | 그룹의 마지막 행을 제외하고 각 행의 텍스트 시작점부터 ⋯ 아래 목록 끝까지 들여쓴 구분선을 표시합니다(sf-list-item의 `divided`, C148 (4)). 생략하면 행 사이 선이 없고 그룹 제목으로 구분합니다(C40). |
| `time-format` | 문자열 | `none` | `none`, `auto`, `relative`, `exact` | 항목 날짜를 sf-time으로 행 끝에 표시합니다(C40). 행만 목록의 포커스 정지점이므로 시간에는 독립된 도움말이나 Tab 정지점이 없습니다. 두 줄 행에서는 제목과 같은 줄의 카운터 및 배지 위(끝 열 sf-list-item, C148 (2))에 레이블 글꼴과 보조색을 사용하며 읽지 않은 행은 기본색을 사용합니다. 기본 `none`은 시간을 숨깁니다. `auto`에서는 날짜 제목(`group-by` `day`) 아래에 ‘11:20’처럼 시각만 표시합니다. 그룹 없음, 키별 그룹, 고정 그룹에서는 sf-time의 `auto` 형식(‘28분 전’, ‘11:20’, ‘어제 19:40’, ‘11월 5일’)입니다. `relative`는 항상 상대 시간이고 `exact`은 날짜 제목 아래에 시각, 그 밖에는 날짜와 시각을 표시합니다. 값은 sf-list-timeline의 `time-format`에 `none`을 더한 것입니다. |
| `label` | 문자열 | — | — | 목록의 접근성 이름입니다. 비어 있으면 페이지 언어의 ‘목록’을 사용합니다. |
| `heading-level` | 정수 | `3` | 2~6 | 페이지 구조에서 그룹 제목의 수준입니다. |
| `sticky-headings` | 예/아니요 | 아니요 | — | 스크롤 중에 불투명한 배경의 그룹 제목을 고정합니다. |
| `rows-window` | 문자열 | `auto` | `auto`, `off` | `auto`은 항목 1,000개 미만(그룹 목록에서는 행과 제목 포함)이면 모든 행을 문서에 유지합니다. 100개 이상에서는 `content-visibility`를 사용해 브라우저 페이지 검색과 인쇄가 계속 동작합니다. 1,000개 이상 또는 `rows-window-from` 이상이면 보이는 항목만 렌더링하고 나머지 공간은 앞뒤 간격 요소 두 개로 유지합니다. `off`는 길이에 관계없이 모든 행을 문서에 둡니다. |
| `rows-window-from` | 숫자 | `1000` | — | `rows-window="auto"`에서 보이는 항목만 렌더링하기 시작하는 개수입니다. 기본값은 1,000이며 양의 정수로 재정의할 수 있습니다. |
| `accept-files` | 예/아니요 | 아니요 | — | 목록 전체에 컴퓨터 파일을 끌어 놓을 수 있습니다(폴더, 채팅, 첨부 파일 등). 파일을 올리면 페이지 공통 드롭 배경에 ‘놓아서 {label}에 업로드’가 나타납니다. 놓으면 `attach` 작업을 통해 앱에 요청합니다. 기본값은 꺼짐입니다. |
| `empty-text` | 문자열 | — | — | 빈 상태 제목(`sf-empty-state` no-data)입니다. `empty` 슬롯은 빈 상태 전체를 교체합니다. |
| `items` | 목록: 객체 | `[]` | — | 앱의 순서로 정렬된 행입니다(`{id, text, supporting?, icon?, avatar?, date?, group?, count?, badge?, pinned?, disabled?, actions?}`). |
| `groups` | 목록 | `[]` | — | `group-by` key에서 `[{key, text}]` 형식으로 그룹 순서를 지정합니다. 목록에 없는 키는 끝에 놓고 키 자체를 제목으로 사용합니다. |
| `actions` | 목록 | `[]` | — | 공통 메뉴에서 ‘이름 변경’ 뒤에 둘 행 작업입니다(`[{id, text, icon?, destructive?}]`). 선택한 작업은 apply `{action, scope: entry, ids}` 이벤트로 보냅니다. |
| `selection-actions` | 목록 | `[]` | — | `selection` `many`일 때 선택 막대에 표시할 작업이며 형식은 `sf-bulk-actions` `[{id, text, icon?, status?, confirm?, undo?}]`입니다. 최대 세 개를 버튼으로 두고 나머지는 ⋯에 넣습니다. 위험 작업은 끝에 두고 확인을 요청합니다. 선택한 작업은 `{action, scope: selection, ids}`을 담은 `apply`로 전달합니다. |
| `chosen` | 목록 | `[]` | — | `selection` `many`일 때 목록 순서대로 정렬한 선택 행 ID입니다. 페이지가 ID 목록을 지정해 선택할 수 있으며 목록에서 사라진 행은 선택에서도 제거됩니다. `selected`은 열린 행 하나를 나타내는 별도 값입니다. |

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
| `setItems(args: object)` | 객체 | 전체 목록과 다음 페이지 유무를 함께 설정하고 페이지 요청을 마칩니다. |
| `appendItems(args: object)` | 객체 | 표시된 행 뒤에 다음 페이지를 추가하고 페이지 요청을 마칩니다. |
| `upsert(args: object)` | 객체 | 새 행은 맨 앞에 넣고 기존 행은 원래 위치에서 갱신합니다. |
| `detach(args: object\|string)` | 객체 | 행 하나를 제거하고 포커스를 인접 행으로 옮깁니다. |
| `rename(args: object\|string)` | 객체 | F2처럼 목록 안에서 행 이름 변경을 시작합니다. |
| `openMenu(args: object\|string)` | 객체 | 행의 ⋯ 또는 Shift+F10처럼 작업 메뉴를 엽니다. |
| `loadFailed(args: object)` | 객체 | 첫 읽기에 실패해 표시할 내용이 없습니다. 빈 상태 대신 sf-search와 같은 오류(sf-empty-state)를 표시합니다. `error`: 소스를 사용할 수 없음, ‘다시 시도’가 `retry`를 보냄. `no-access`: 접근 권한 없음. `refused`: 호스트의 문구(`text`), 누를 버튼 없음. 다음 `set-items`가 오류를 없앱니다. sf.data 소스(`data-sf-source`)는 직접 이 메서드를 호출합니다. |
| `clearSelection()` | 객체 | 모든 행의 선택(`selection` `many`)을 해제하고 `select`을 보냅니다. 선택된 행이 없으면 거부합니다(`empty`). |
| `toggleChosen(args: object)` | 객체 | 선택 모드에서 클릭한 것처럼 행을 선택하거나 해제합니다. `range`은 마지막 클릭 행부터 범위를 선택합니다(Shift). `selection`가 `many`이 아니거나 알 수 없는 행, 비활성 행이면 거부합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-list-open` | `{ id: any, trigger: "pointer" \| "keyboard" }` | 클릭 또는 Enter로 행 열기를 요청했습니다. 앱이 행을 열고 `selected`을 설정합니다. |
| `sf-list-apply` | `{ action: string, scope: "entry" \| "selection", ids: array }` | 행 작업 하나(`{action, scope: entry, ids}`) 또는 선택 막대 작업(`selection` `many`)을 선택했습니다. 후자는 선택한 행과 함께 `{action, scope: selection, ids}`를 보냅니다. |
| `sf-list-rename` | `{ id: any, text: string }` | 행의 이름이 바뀌었고 새 이름이 즉시 표시됩니다. 이벤트를 취소하면 원래 이름으로 돌아갑니다. |
| `sf-list-retry` | 빈 객체 | 오류의 ‘다시 시도’(`load-failed error`, 용어집 §5, `retry`): 컴포넌트가 로딩 표시를 보여 주고 호스트가 같은 요청을 다시 보냅니다(sf.data 소스는 직접 처리). 이벤트를 취소하면 오류가 그대로 남습니다. |
| `sf-list-attach` | `{ files: array, skipped: array }` | 파일을 목록에 끌어 놓았습니다(`accept-files`). 첨부 요청이며 `skipped`는 건너뛴 폴더를 알려 줍니다. 실제 업로드는 앱이 담당합니다. |
| `sf-list-select` | `{ chosen: array, count: number, total: number }` | 선택이 바뀌었습니다(`selection` `many`). 선택된 행 ID, 선택 수, 전체 행 수를 전달합니다. DOM 이벤트 이름은 `sf-list-select`입니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-list>`, 계약 `smart.list` 버전 `1.27.0` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 기능으로 향후 버전에서 변경될 수 있습니다. 포트를 통해 연결된 앱에서만 작동합니다. |
| 코드 로드 전 | 코드 로딩 중에는 컴포넌트 위치에 ‘블록’ 자리표시자가 보입니다(서버에서 `data-sf-skeleton="block"` 출력). 데이터를 기다리는 동안에는 컴포넌트의 자체 자리표시자를 표시합니다. 자세한 내용은 [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)를 참고하세요. |
| 접근성 | 목록으로 읽히며 이름은 컴포넌트가 지정합니다. 키보드에서는 `Tab`, `↑`, `↓`, `Home`, `End`, `Enter`, `F2`, `Shift+F10`, `메뉴 키`를 사용합니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list` |

## 함께 보기

- [목록 행](/ko/smart/content/list-item/)은 목록을 구성하는 행입니다.
- [피드](/ko/smart/content/list-feed/)는 읽기용 항목을 담는 세로 피드입니다.
- [빈 상태](/ko/smart/feedback/empty-state/)는 행이 없을 때 표시할 빈 상태입니다.
- 레시피: [‘첫걸음’](/ko/recipes/progress/onboarding-checklist/), [‘페이지의 첫 화면’](/ko/recipes/progress/first-paint/), [‘빈 섹션에서 시작하기’](/ko/recipes/progress/empty-state/), [‘레코드 목록’](/ko/recipes/find/resource-list/), [‘메일 및 대화 목록’](/ko/recipes/find/mail-chat-list/), [‘알림 목록’](/ko/recipes/notify/notifications/), [‘삭제’](/ko/recipes/remove/delete/)
