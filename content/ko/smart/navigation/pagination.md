---
title: "페이지네이션"
description: "긴 목록의 페이지를 전환합니다. 화살표 사이의 번호 입력란, 페이지 크기 변경과 추가 로딩을 지원합니다."
---

# 페이지네이션

:badge[sf-pagination]{value=1.11.0 variant=outline scheme=on-surface size=1/2}

카탈로그, 검색 결과, 관리자 표처럼 긴 목록의 현재 위치를 표시하고 다른 페이지로 이동합니다. 앱이 개수를 전달하고 이동 이벤트에 맞춰 레코드를 불러옵니다.

다음 글이나 레코드처럼 내용상 인접한 페이지는 [이전·다음 페이지 이동](/ko/smart/navigation/pager/)로 엽니다. 클래스 기반 구현은 [페이지네이션](/ko/components/navigation/pagination/)을 참조하세요.

## 예제

:::example {id="smart-components/pagination/overview" label="결과" preview=sandbox log="sf-pagination-change sf-pagination-count sf-pagination-load-more" log_console=true log_open=false}
:::

## 마크업

목록의 수치, 보기 유형, 탐색 랜드마크 이름을 지정하세요.

```html
<sf-pagination appearance="numbers" aria-label="카탈로그 페이지"
  current="1" total="240" page-size="20"></sf-pagination>
```

`total`은 전체 레코드 수, `page-size`는 페이지당 수, `current`는 1부터 시작하는 현재 페이지입니다. 컴포넌트가 페이지 수를 계산하고 `current`을 그 범위에 맞춥니다.

## 변형

`appearance`로 보기를 선택합니다. 목록 끝에서 버튼은 비활성화되지만 사라지지 않으므로 페이지를 넘겨도 행 너비가 그대로입니다.

### 번호 입력란

`appearance` • 기본값 `field` • [참조 문서](#속성)

`appearance="field"`는 조밀한 관리자 표에서 ‘|‹ ‹ [3] / 12 › ›|’처럼 표시합니다. 번호를 입력한 뒤 `Enter`를 누르세요. 범위를 벗어나면 첫 페이지나 마지막 페이지로 맞춥니다. 필드는 가장 긴 페이지 번호 너비를 확보합니다.

:::example {id="smart-components/pagination/field" label="번호 입력란"}
:::

### 페이지 번호

`appearance` • 기본값 `field` • [참조 문서](#속성)

`appearance="numbers"`는 사이트, 카탈로그 및 검색 결과에서 ‘‹ 1 … 4 [5] 6 … 12 ›’로 표시합니다. 한 줄에 최대 일곱 자리, 모바일에서는 다섯 자리입니다. 첫 페이지와 마지막 페이지는 항상 보이고 중간에 생략한 페이지는 말줄임표로 나타냅니다.

:::example {id="smart-components/pagination/numbers" label="페이지 번호"}
:::

### 이전과 다음

`appearance` • 기본값 `field` • [참조 문서](#속성)

`appearance="arrows"`는 총 페이지 수가 미정이거나 추정치일 때 ‘‹ 이전 · 3페이지 · 다음 ›’을 표시합니다. 마지막 페이지 버튼과 번호 입력란은 없습니다. `has-next`가 다음 페이지가 있음을 나타내는 동안 ‘다음’이 활성화됩니다.

:::example {id="smart-components/pagination/arrows" label="이전과 다음"}
:::

### 처음과 다음

`appearance` • 기본값 `field` • [참조 문서](#속성)

`appearance="cursor"`는 데이터를 묶음으로 반환하고 다음 묶음의 존재 여부(`has-next`)만 아는 목록에 ‘처음으로 · 다음 ›’을 표시합니다. 현재 번호와 마지막 페이지는 표시하지 않습니다.

:::example {id="smart-components/pagination/cursor" label="처음과 다음"}
:::

### 더 보기

`appearance` • 기본값 `field` • [참조 문서](#속성)

`appearance="more"`는 ‘20개 더 보기’ 버튼 아래에 ‘240개 중 40개 표시’와 가는 막대를 둡니다. 누르면 목록 끝에 묶음을 추가합니다(`sf-pagination-load-more`). `current`은 표시한 묶음 수입니다. 모두 표시하면 버튼은 사라지고 문구는 남습니다. 항상 별도 행에 두며 화살표와 같은 행에 놓지 않습니다.

:::example {id="smart-components/pagination/more" label="더 보기" log="sf-pagination-load-more" log_open=false}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`은 필드, 버튼, 페이지 번호의 크기 단계입니다. 기본 `1` 또는 `1/2`입니다. 관리자 화면의 밀도는 `size`가 아니라 영역이 정합니다(아래 ‘밀도’ 참조).

:::example {id="smart-components/pagination/sizes" label="두 가지 크기"}
:::

### 밀도

`data-sf-density` • [밀도](/ko/guide/size-and-type/density/)

조밀한 밀도(화면 또는 패널의 루트에 `data-sf-density="compact"`)에서는 필드, 버튼, 페이지 번호가 버튼, 필드와 함께 한 단계 내려갑니다. 별도의 밀도 속성은 없으며, 명시한 `size`가 밀도보다 우선합니다. 휴대전화에서는 밀도가 적용되지 않으므로 두 예시가 같습니다.

:::example {id="smart-components/pagination/density" label="기본과 조밀" preview=inline}
:::

## 상태

### 목록의 끝

첫 페이지에서는 ‘처음으로’와 ‘이전’, 마지막 페이지에서는 ‘다음’과 ‘마지막’이 비활성화됩니다. 버튼의 위치는 유지됩니다.

:::example {id="smart-components/pagination/ends" label="첫 페이지와 마지막 페이지"}
:::

### 추가 로딩

`show-more-busy` • [참조 문서](#속성)

`show-more-busy`은 앱이 레코드를 불러오는 동안 ‘더 보기’ 버튼을 처리 중으로 표시합니다.

:::example {id="smart-components/pagination/show-more-busy" label="«추가 로딩 중인 더 보기 버튼"}
:::

### 전체 수를 모를 때

`count-known`, `has-next`, `can-count` • [참조 문서](#속성)

요청마다 레코드 수를 세지 않는 목록은 `count-known="false"`을 지정하고 `has-next`로 다음 페이지 유무를 알립니다. 번호 입력란에는 전체 페이지 수를 표시하지 않습니다. `can-count`가 있으면 ‘마지막’ 화살표를 누를 때 먼저 집계를 요청합니다. `sf-pagination-count` 이벤트의 `detail.reason`에 사유가 들어 있습니다. 기다리는 동안 짧은 대기 문구를 표시합니다. 앱은 `total`, `count-known`을 설정하고 `counting`을 해제하여 결과를 전달합니다.

:::example {id="smart-components/pagination/unknown-count" label="전체 수를 모를 때"}
:::

## 동작

### 소스의 데이터

`data-sf-source` • `data-sf-for`

페이지네이션은 소스를 직접 읽거나(`data-sf-source`) 옆의 목록을 따릅니다. `data-sf-for="<id>"`는 해당 id 요소의 소스를 가져와 그 페이지를 표시하고, 페이지 이동, ‘더 보기’, 크기 변경도 같은 소스를 읽습니다. 페이지네이션의 `page-size`와 현재 페이지가 목록의 첫 읽기를 정하며, 새 요청이 오면 첫 페이지로 돌아갑니다. 페이지 데이터가 없는 동안에는 페이지를 그리지 않고 `aria-busy`를 설정합니다. 오류와 ‘다시 시도’는 페이지네이션이 따르는 목록이 표시합니다. 자세한 내용은 [페이지 데이터](/ko/guide/smart-components/data/#페이지-데이터-data-sf-source)를 참고하세요.

```html
<sf-list id="orders" label="주문" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

### 이동과 이벤트

컴포넌트가 `current`을 갱신한 뒤 버블링 이벤트를 보내면 앱이 레코드를 불러옵니다. `event.detail`에는 요소 자체 없이 데이터만 들어 있습니다.

| 이벤트 | 발생 시점 | `event.detail` 필드 |
|:---|:---|:---|
| `sf-pagination-change` | 다른 페이지를 열었습니다 | `previous`, `current`, `total`, `pageCount`, `pageSize` |
| `sf-pagination-load-more` | 더 보기를 눌렀습니다 | `direction`(항상 `after`), `current`, `total`, `pageSize`, `pageCount`, `hasNext` |
| `sf-pagination-count` | 전체 수 집계를 요청했습니다 | `reason`, `current`, `pageSize` |

코드에서는 `goToPage(n)`과 `showMore()`로 같은 작업을 수행합니다. `onPageChange(handler)`은 새 페이지 번호를 핸들러의 첫 번째 인수로 전달합니다.

```js
const pagination = document.querySelector('sf-pagination');

pagination.addEventListener('sf-pagination-change', async (event) => {
  const {current, pageSize} = event.detail;
  renderRows(await loadOrders({page: current, size: pageSize}));
});
```

### 링크와 페이지 주소

`href`, `page-param`, `page-in-title` • [참조 문서](#속성)

`href`은 페이지 주소 템플릿입니다. `{page}`는 번호, `{page-size}`는 페이지 크기입니다(`?page={page}`). 번호와 화살표는 `rel="prev"` 및 `rel="next"`가 포함된 링크가 되므로 서버가 출력한 목록은 스크립트 없이도 이동할 수 있습니다. `sf-pagination-change` 이벤트를 취소한 핸들러가 제자리에서 데이터를 불러오면 링크로 이동하지 않습니다. `page-param`은 주소에 번호를 저장해 브라우저의 뒤로·앞으로 이동을 지원합니다. `page-in-title`는 ‘뉴스 — 3페이지’처럼 문서 제목에 번호를 붙입니다.

```html
<sf-pagination appearance="numbers" aria-label="뉴스 페이지"
  current="3" total="240" page-size="20"
  href="/news/?page={page}" page-param="page" page-in-title></sf-pagination>
```

### 관리자 목록 바닥글

‘240개 중 41–60’과 페이지당 크기 선택 ‘20개씩 ▾’는 목록에서 제공합니다. [데이터 표](/ko/sets/view/table/)의 바닥글에서 `field` 보기의 페이지 탐색 옆에 배치합니다. 선택한 행에 대한 작업도 같은 곳에 놓습니다.

### 레이블

‘이전’, ‘다음’, ‘처음으로’, ‘계속’, ‘더 보기’, ‘페이지:’ 등의 레이블과 접근성 이름은 페이지 언어를 따릅니다. `previous-label`, `next-label`, `first-label`, `last-label`, `page-field-label` 등 참조 문서의 속성으로 각 문구를 바꿀 수 있습니다.

## 접근성

- 루트는 `nav` 랜드마크입니다. 기본 이름은 ‘결과 페이지’입니다. 한 페이지에 목록이 여럿이면 `aria-label`로 각각의 이름을 지정하세요.
- 화살표는 접근성 이름과 도움말이 있는 아이콘 버튼 또는 링크입니다. `numbers` 보기에서 현재 페이지에는 `aria-current="page"`가 지정됩니다.
- 번호 입력란의 레이블은 ‘페이지:’이며 `Enter`로 이동합니다. 화살표와 필드는 일반 `Tab` 순서에 포함됩니다.
- 목록 끝의 비활성 버튼은 자리를 유지하고 사용 불가 상태를 알립니다. 링크는 주소를 제거하고 `aria-disabled`가 됩니다.
- `arrows`은 스크린 리더가 새 페이지를 읽을 수 있는 라이브 영역입니다. 레코드가 페이지 번호와 동시에 나타나지 않으면 새 데이터는 `role="status"` 영역에서 안내하세요.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `appearance` | 문자열 | `field` | `field`, `numbers`, `arrows`, `cursor`, `more` | field는 조밀한 표에서 ‘‹ ‹ [3] / 12 › ›’를 표시합니다. numbers는 사이트, 카탈로그, 검색에 ‘‹ 1 … 4 [5] 6 … 12 ›’를 최대 일곱 자리(sm 미만에서는 다섯 자리)로 표시하며 href가 있으면 링크입니다. arrows는 총 페이지 수가 미정일 때 ‘이전 · 3페이지 · 다음’, cursor는 마지막 페이지를 모르는 커서 목록에 ‘처음으로 · 다음 ›’를 표시합니다. more는 ‘20개 더 보기’, ‘240개 중 40개 표시’와 가는 막대를 표시합니다. 끝 버튼만 비활성화해 행 너비를 유지합니다. 값을 생략하면 2027-01-01까지 이전 바닥글(‘240개 중 41–60’, ‘20개씩 ▾’, 필드, 별도 ‘더 보기’ 행, 막대)을 사용합니다. 새 목록은 이 요소를 직접 구성합니다. |
| `middle` | 예/아니요 | 예 | — | 페이지 탐색과 컬렉션 요약을 표시합니다. |
| `main-class` | 문자열 | 비어 있음 | — | 탐색 블록에 추가할 CSS 클래스입니다. |
| `page-label` | 문자열 | — | — | 페이지 번호 앞의 접근성 문구입니다. 비우면 페이지 언어를 사용합니다(영어는 ‘Page’). |
| `previous-label` | 문자열 | — | — | 이전 페이지 작업의 접근성 이름입니다. 비우면 페이지 언어를 사용합니다(영어는 ‘Previous page’). |
| `next-label` | 문자열 | — | — | 다음 페이지 작업의 접근성 이름입니다. 비우면 페이지 언어를 사용합니다(영어는 ‘Next page’). |
| `last-label` | 문자열 | — | — | 마지막 페이지 작업의 이름입니다. 비우면 페이지 언어를 사용합니다(영어는 ‘Last’). |
| `show-more-text` | 문자열 | — | — | 추가 로딩 버튼의 이름입니다. 비우면 페이지 언어를 사용합니다(영어는 ‘Show more’). |
| `total` | 정수 | `10` | 0 이상 | 0 이상의 전체 항목 수입니다. |
| `page-size` | 정수 | `10` | 1부터 | 양의 정수인 페이지당 항목 수입니다. |
| `page-size-label` | 문자열 | — | — | 페이지 크기 선택의 표시 레이블 및 접근성 이름입니다. 비우면 페이지 언어를 사용합니다(영어는 ‘Per page:’). |
| `count-known` | 예/아니요 | 예 | — | 전체 레코드 수를 아는지 나타냅니다. 요청마다 집계하지 않는 앱이 false로 지정하면 수치 대신 집계 작업을 제안합니다. |
| `total-exact` | 예/아니요 | 예 | — | total이 추정값이면 false입니다. ‘~N’으로 표시하며 마지막 페이지나 총 페이지 수가 정확하다고 표시하지 않습니다. 카운터 링크는 집계를 요청합니다(검사 29). |
| `can-count` | 예/아니요 | 아니요 | — | 요청 시 앱이 전체 수를 집계할 수 있는지 나타냅니다. 이 기능이 없으면 집계를 제안하거나 요청하지 않습니다. |
| `counting` | 예/아니요 | 아니요 | — | 집계 중입니다. 숫자 대신 짧은 대기 문구를 표시합니다. |
| `has-next` | 예/아니요 | 아니요 | — | 다음 페이지의 유무입니다. 전체 수가 없을 때 앞으로 이동과 ‘더 보기’의 활성 상태를 결정합니다. |
| `loading` | 예/아니요 | 아니요 | — | 첫 페이지 진행 중: 페이지네이션은 페이지를 그리지 않고(페이지 수를 모르는 상태에서 기본 전체 개수로 ‘1 2’를 추측하면 존재하지 않는 페이지를 보여 줄 수 있음) `aria-busy`를 설정합니다. 자체 소스가 있으면 로딩 표시를 보여 주고, 다른 요소를 따를 때는 그 요소가 표시합니다. 어떤 값이든 오류(`load-failed`)를 해제합니다. sf.data 소스(`data-sf-source` 또는 `data-sf-for`)는 직접 이 상태를 설정하고 첫 페이지가 오면 해제합니다. |
| `show-count-label` | 문자열 | — | — | 앱에 전체 레코드 수를 요청하는 요소의 문구입니다. 비우면 페이지 언어를 사용합니다(영어는 ‘Show the number’). |
| `counting-label` | 문자열 | — | — | 집계 중에 표시할 짧은 문구입니다. 비우면 페이지 언어를 사용합니다(영어는 ‘Counting’). |
| `first-label` | 문자열 | — | — | 첫 페이지로 이동하는 요소의 접근성 이름과 도움말입니다. 비우면 페이지 언어를 사용합니다(영어는 ‘First’). |
| `page-field-label` | 문자열 | — | — | 페이지 번호 입력란의 레이블입니다. 비우면 페이지 언어를 사용합니다(영어는 ‘Page:’). |
| `show-more-busy` | 예/아니요 | 아니요 | — | 다음 묶음을 불러오는 동안 ‘더 보기’ 버튼을 비활성화하고 로딩 표시를 붙입니다. |
| `shown-label` | 문자열 | — | — | ‘더 보기’ 버튼 아래 문구입니다(C167 (1)). `{shown}`은 표시한 항목 수, `{total}`는 전체 수입니다. 비우면 페이지 언어의 기본값(한국어 표기 예: ‘{total}개 중 {shown}개 표시’, 영어 ‘Showing {shown} of {total}’)을 사용합니다. 정중한 상태 영역이므로 로딩 뒤 스크린 리더가 읽습니다. |
| `load` | 문자열 | `button` | `button`, `auto` | `more` 보기에서 다음 묶음을 요청하는 방식입니다(C167 (1)). `button`는 사용자가 ‘20개 더 보기’를 눌러야 합니다. `auto`는 사용자가 스크롤해 버튼에 도달할 때도 요청합니다. 초기 로드만으로는 요청하지 않으며 사이드 패널과 선택 목록에 적합합니다. 키보드 및 `IntersectionObserver`가 없는 브라우저를 위해 어느 방식에서나 버튼을 유지하고 `sf-pagination-load-more`를 보냅니다. |
| `size` | 문자열 | `1` | `1/2`, `1` | 필드, 버튼, 레이블과 페이지 번호의 크기입니다. `1` 또는 관리자 화면의 조밀한 `1/2`입니다. |
| `href` | 문자열 | 비어 있음 | — | 페이지 주소 템플릿입니다. {page}는 번호, {page-size}는 크기입니다(예: ‘?page={page}’). 번호와 앞뒤 버튼이 링크가 되고 번호 필드도 입력한 주소로 이동합니다. sf-pagination-change을 취소한 핸들러는 제자리에서 처리하며 이동하지 않습니다. 비우면 버튼을 사용합니다. |
| `page-param` | 문자열 | 비어 있음 | — | 주소에 페이지를 저장할 매개변수 이름입니다(예: page). 요소를 추가하거나 브라우저에서 뒤로·앞으로 이동할 때 주소에서 읽어 sf-pagination-change로 알리며 새 페이지로 이동할 때 브라우저 기록을 추가합니다. 1페이지는 매개변수를 생략합니다. 비우면 주소를 변경하지 않습니다. |
| `page-in-title` | 예/아니요 | 아니요 | — | ‘뉴스 — 3페이지’처럼 문서 제목에 페이지를 추가합니다. 1페이지이거나 요소가 제거되면 원래 제목으로 둡니다. 문서에서 한 페이지 탐색 요소만 제목을 관리합니다. |
| `current` | 정수 | `1` | 1부터 | 현재 페이지 번호입니다. 1부터 시작합니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 탐색 영역의 접근성 이름입니다. 비우면 페이지 언어를 사용합니다(영어는 ‘Result pages’). |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 템플릿 이름 |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `goToPage(args: object\|number)` | 객체 | 지정한 페이지로 이동합니다. 번호를 정수로 변환하고 전체 페이지 수를 알면 1과 마지막 페이지 사이로 제한합니다. 실제로 바뀌면 sf-pagination-change을 보냅니다. 페이지가 0개이면 동작하지 않습니다. |
| `showMore()` | 객체 | 현재 페이지 탐색 매개변수와 전달받은 항목을 담아 sf-pagination-load-more을 보냅니다. 요청을 실행하거나 상태를 바꾸지 않습니다. |
| `loadFailed(args: object)` | 객체 | 첫 읽기에 실패해 표시할 내용이 없습니다. 페이지네이션은 페이지를 그리지 않고 로딩을 해제합니다. 자체 소스가 있으면 오류를 표시하고, 소스를 사용할 수 없을 때는 ‘다시 시도’도 표시합니다. 따르는 요소가 있으면 그 요소가 자신의 오류와 ‘다시 시도’를 표시합니다. 호스트가 쓰는 페이지 데이터(`total`, `has-next`, `count-known`, `current` 또는 `page-size` 변경)나 `loading` 설정이 오류를 없앱니다. sf.data 소스(`data-sf-source` 또는 `data-sf-for`)는 직접 이 메서드를 호출합니다. |
| `getTopSection()` | 객체 또는 비어 있음 | 상단 영역 요소(.sf-pagination-top) 또는 렌더링되지 않은 경우 null을 반환합니다. |
| `getMainSection()` | 객체 또는 비어 있음 | 기본 영역 요소(.sf-pagination-main) 또는 렌더링되지 않은 경우 null을 반환합니다. |
| `getBottomSection()` | 객체 또는 비어 있음 | 하단 영역 요소(.sf-pagination-bottom) 또는 렌더링되지 않은 경우 null을 반환합니다. |
| `setPageSize(size: number\|string)` | 객체 | 양의 페이지 크기를 설정하고 현재 번호를 새 범위 안으로 맞춘 뒤 sf-pagination-size-change을 보냅니다. 양수가 아니거나 숫자가 아니거나 기존과 같은 크기는 무시합니다. |
| `setAction(action: string)` | 객체 | 값으로 일괄 작업을 선택하고 기존 값과 다르면 sf-pagination-action-change을 보냅니다. 빈 값은 선택을 해제합니다. |
| `setActionForAll(value: boolean)` | 객체 | 일괄 작업을 현재 필터의 모든 레코드에 적용할지 설정하고 sf-pagination-action-for-all-change을 보냅니다. 켰을 때 전체 수가 아직 미정이면 sf-pagination-count와 reason action-for-all로 집계도 요청합니다. |
| `setState(nextState: object)` | 객체 | 각 키를 kebab-case 속성으로 기록합니다. false, null, undefined, 빈 문자열은 제거하고 true는 빈 속성을 추가합니다. 나머지는 문자열로 변환합니다. |
| `onPageChange(handler: function, options?: object\|boolean)` | 객체 | sf-pagination-change 핸들러를 등록합니다. 핸들러는 (current, detail, event)를 인수로 받습니다. 함수가 아닌 값은 무시합니다. |
| `onShowMore(handler: function, options?: object\|boolean)` | 객체 | sf-pagination-load-more 핸들러를 추가하며 (detail, event)를 전달합니다. 함수가 아니면 무시합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-pagination-retry` | 빈 객체 | 페이지네이션 자체 소스 오류의 ‘다시 시도’(`load-failed error`, 용어집 §5, `retry`): 페이지네이션이 로딩 표시를 보여 주고 호스트가 같은 요청을 다시 보냅니다(sf.data 소스는 직접 처리). 이벤트를 취소하면 오류가 그대로 남습니다. 다른 요소를 따르는 페이지네이션(`data-sf-for`)은 오류와 ‘다시 시도’를 그 요소에 맡기고 아무것도 보내지 않습니다. |
| `sf-pagination-change` | `{ previous: number, current: number, total: number, pageCount: number\|null, pageSize: number }` | — |
| `sf-pagination-count` | `{ reason: "total" \| "last-page" \| "action-for-all", current: number, pageSize: number }` | — |
| `sf-pagination-load-more` | `{ direction: any, current: number, total: number, pageSize: number, pageCount: number\|null, hasNext: boolean }` | — |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-pagination>`, 계약 `smart.pagination` 버전 `1.11.0` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 다음 릴리스에서 변경될 수 있으며 제품에서 사용 중입니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 탐색 영역으로 읽힙니다. 레이블 또는 `aria-label` 사용을 권장합니다. 키보드에서는 `Tab`를 사용합니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/pagination` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-pagination` |

## 함께 보기

- [클래스 기반 페이지네이션](/ko/components/navigation/pagination/)은 같은 배치를 정적 마크업으로 구현합니다.
- [드롭다운 목록](/ko/smart/navigation/dropdown/)에서도 같은 방식으로 페이지당 크기를 선택합니다.
- 레시피: [‘목록 하단’](/ko/recipes/find/list-bottom/)
