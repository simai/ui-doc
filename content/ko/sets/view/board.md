---
title: "보드"
description: "view 세트의 sf-view-board는 레코드를 필드 하나의 값에 따라 열로 표시합니다. 카드를 옮기면 필드 값이 바뀌고 열 헤더에는 레코드 수와 합계가 표시됩니다."
---

# 보드

:badge[sf-view-board]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

보드는 주문 상태, 선택 항목, 담당자, 예·아니요 등 하나의 필드 값에 따라 레코드를 열로 나눕니다. 카드 한 장이 레코드 하나에 해당합니다. 카드를 다른 열로 옮기면 애플리케이션이 변경된 값을 저장합니다. 열 머리글에는 이름, 레코드 수, 금액 합계가 표시됩니다. 인터페이스에서는 이 보드를 ‘칸반’이라고 부릅니다. 레코드가 여러 단계를 거치는 경우에 사용하세요.

**`view` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI View](/ko/sets/view/) 세트(`simai/ui-view`, npm `@simai-studio/view`)에 포함되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 세트 릴리스에 포함된 컴포넌트의 버전은 [데이터 뷰](/ko/sets/view/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

카드 - 주문, 열 - 그들의 상태. 카드를 마우스, 손가락 또는 키로 옮기십시오 (Enter는 카드를 가져옵니다, 화살표를 가져옵니다): 카드는 즉시 새로운 위치를 보여주고 애플리케이션은 그것을 저장하거나 거부합니다. 여기서 그것은 지불되지 않은 주문을 보내지 않습니다 - 카드는 장소로 돌아와서 예제 아래의 라인은 왜 말할 것입니다.

:::example {id="smart-components/view-board/overview" label="상태에 따라 주문" preview=sandbox}
:::

## 마크업

일반적으로, 이 도시는 [데이터 뷰](/ko/sets/view/view/)과 `layout="board"`를 사용하여 그림을 그립니다. 이 도시는 앱에서 열을 요청하고, 도시에 응답을 전달하며, 도시에 대한 이벤트를 처리합니다.

```html
<sf-view layout="board" aria-label="주문" preferences-key="shop.orders"></sf-view>
```

이 화면을 단순히 놓아두고, 어떤 설명 없이, 화면의 변화에 페이지 코드를 사용하여 대응할 수 있습니다.

## 열 표시 범위

제시는 테이블과 같은 의도로 열을 요구합니다 `query.change`, 필드 `window`: `{lanes: "status", per_lane: 20, totals: ["count", {sum: "amount"}]}`. 첨부는 하나의 대답으로 대답합니다 : 각 열의 첫 번째 카드, 그것에 기록의 수와 그것의 금액.

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* 녹음의 필드, 테이블과 같은 */],
    records: [],
    total: 40,
    lanes: [
      {value: 'new', total: 12, records: [/* 처음 20 */], cursor: 'new:20',
       totals: {amount: {RUB: '418000.00'}}},
      {value: 'paid', total: 3, records: [/* … */], cursor: null,
       totals: {amount: {RUB: '214500.00'}}},
    ],
    view_config: {layouts: {board: {/* 보드 설정 */}}},
  },
}
```

`cursor` - 어디에서 계속 "더 보기" 열 (`null` - 카드 더 없습니다). "더 보기" - 창에서 `lane`와 `cursor`와 같은 요청.

## 보드 설정

설정은 애플리케이션의 응답에서 `view_config.layouts.board`로 전달됩니다.

| 열쇠 | 설정 대상 |
|:---|:---|
| `lane_field` | 필드의 값들이 컬럼을 나타내며, 이름, 순서 및 색상은 해당 필드의 옵션에서 가져옴 |
| `lanes` | 둥지, 숨겨진 둥지 및 둥지 |
| `empty_lanes` | 카드 없는 열을 보여주는 방법 |
| `card_fields` | SIMAI 프레임워크의 공통 필드 드로어들이 최대 4개의 "카드" 필드를 그립니다. |
| `totals` | 숫자와 헤더에 있는 금액의 수 |
| `limits` | 스피커의 최대 허용 한계: 캡션에서 "5 / 4" 표시, 공백 허용 |
| `order` | `sort` — 정렬 방식; `manual` — 수동 정렬, 소스에 정렬 순서가 있는 경우, 정렬 선택되지 않은 경우 |
| `per_lane` | 첫 번째 창에 있는 콜론 카드가 얼마나 많은지 |

## 카드 이동

전송 규칙이 적용됩니다. `board.moves`카드를 착용하는 동안, 할 수없는 열이 빛나고 원인을 지정합니다; 카드 메뉴에서 " 이동"이 열은 사용할 수 없습니다. `settleMove()`:

```js
board.moves = {sent: {from: ['paid'], reason: '‘보낸’은 ‘보낸’에 불과하다.»'}};
board.addEventListener('sf-view-board-move', async (event) => {
  const {id, field, to, revision} = event.detail;
  const answer = await save(id, field, to, revision);
  board.settleMove(id, answer.ok ? {answer: 'applied'} : {answer: 'refused', reason: answer.reason});
});
```

애플리케이션이 카드를 원래 위치로 돌려놓고, 그 이유를 알림으로 표시하며, 실시간 영역에서도 표시합니다. 카드의 초점이 유지됩니다.

## 접근성

탭은 하나의 멈추기 Tab. 왼쪽과 오른쪽의 화살표는 열 사이를 통과; 위, 아래, 홈 및 끝 - 열 내부. 문제는 카드를 표시, 엔터는 그것을 가져, 화살표는 착용; Shift+F10는 카드 메뉴를 열고, 탈출은 표시를 제거합니다. 이미 600 px 화면에 열은 숫자 열의 스위치 아래에 하나씩 서있다.

## 참고 항목

- [데이터 표시](/ko/sets/view/view/) - `layout="board"` 및 데이터 포트.
- [카드](/ko/sets/view/cards/) - 열이 없는 네트워크 기록.

## API 레퍼런스

이 절은 Framework 릴리스 `ui-22467e65a6a9`를 기반으로 한 `view` 패키지의 `view-b3726e054f88` 릴리스에 포함된 컴포넌트 매니페스트에서 생성되며 패키지 릴리스와 함께 갱신됩니다. 설명을 고치려면 매니페스트를 수정하세요.

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `search-placeholder` → `searchPlaceholder`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

| | |
|:---|:---|
| 태그 | `<sf-view-board>` |
| 용도 | `view`: 스피커를 한 줄에 배치하고, (최대 4개) 필드가 있는 카드들을 "간단히" 영역에 배치합니다. 필드는 호스트에서 변경 가능합니다. `<sf-view layout="board">` 이를 열의 위치에 그립니다. |
| 계약 | `smart.view-board`, 버전 `1.5.2` |
| 배포 | `view` 패키지(`SF_BOOT_CONFIG.packages.view`) |
| [수명 주기](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계: 릴리스 간에 API가 바뀔 수 있습니다. |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | `host-required` |
| 코드가 도착하기 전에 준비 | 서버가 `data-sf-skeleton="block"`을 출력하고, 데이터를 로드할 때 자체적인 스켈톤이 없습니다 ([코드 상자](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)). |

### 속성

- `template` — `string`, 기본값 `default`, 허용값 `default`. 렌더링 템플릿 이름입니다. `default`는 내장 템플릿입니다.
- `root-class` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 CSS 클래스입니다.
- `root-style` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 스타일입니다. 예: `max-width: 20rem`.
- `size` – `string`, 기본값은 `1/2`이며, 값은 `1/2`, `1` 입니다. 열, 카드 및 그 요소의 캡 사이즈 단계.
- `title-field` – `string`, 기본적으로 `title`. 카드에 제목을 가져오는 키(그렇지 않으면 `title`, `name`, `id`).
- `order-field` – `string`, 기본적으로 비어 있습니다. 수동으로 소스 원본 필드 (`describe().order_field`). 이를 사용하지 않으면 열은 정렬 방식에 따라 정렬됩니다.
- `sort-active` – `boolean`, 기본적으로 `false`으로 설정되어 있습니다. 정렬 기능이 포함되어 있으며, 열 내에서의 수동 정렬은 비활성화되어 있습니다.
- `selectable` – `boolean`, 기본적으로 `true`. 카드에는 선택 플래그가 있으며, 공백은 카드를 나타냅니다.
- `creatable` – `boolean`, 기본적으로 `false`. 열의 상단에 있는 "+", 그리고 열 메뉴의 "새 항목": 열의 값과 관련된 이벤트 `create`.
- `movable` - `boolean`, 조건에 따라 `true`. 전송이 제안됩니다; `false`는 각 단어에서 "변경할 권리가 없습니다."를 거부합니다.
- `sums-pending` - `boolean`, 기본적으로 `false`. 각 열의 헤더에있는 금액의 잔액은 `setLaneTotals`가 금액을 가져올 때까지 텅 비어있다 : 카드 후에 그들을 고려하는 페이지. `sf-view` 속성은 설정하지 않습니다 : 금액은 카드와 함께 온다.
- `aria-label` — `string`빈 묵상에 따라
- `lanes` – `array`, 기본적으로 `[]`. 열(column)의 정보를 호스트가 제공하는 것: 각 열의 첫 `per_lane` 항목, 열 전체의 항목 수 (필터 적용 시), 그리고 해당 열의 합계. “더 보기”의 탐색기.
- `fields` – `array`, 기본적으로 `[]`. 필드 설명 (열 `sf-view`): 열의 옵션은 열의 순서, 이름 및 색상을 설정합니다. SIMAI 프레임워크의 공통 필드 드로어를 사용하여 카드 필드를 그립니다.
- `options` - `object`, 조건에 따라 `{}`. `layouts.board`에서 `simai.view-config/1`: `lane_field`, `lanes {order, hidden, collapsed}`, `empty_lanes` `show|hide`, `card_fields` (최대 4), `totals` (`count`, `{sum: key}`), `limits {lane: n}` (소프트), `order` `sort|manual`, `per_lane` (20), `swimlane_field` (보장).
- `moves` – `object`, 기본적으로 `{}`입니다. 호스트 이동 규칙: `{<어디서>: {from: [...], reason}}`; 카드가 유지되는 동안, 거부되는 열은 숨겨지고, 이유를 설명하며, “이동” 옵션은 사용 불가능합니다.
- `actions` – `array`, 기본적으로 `[]`. 선택된 호스트의 동작, "이동하기…" 후.
- `selected` — `array`, 기본값은 `[]`입니다. 표시가 있는 항목에는 `id`가 적용됩니다.

### 메서드

- `settleMove(args: object)` - 반환 `object`. 호스트의 대답은 전송 : `{answer: applied, record?}`는 그를 떠나; `refused` 또는 `conflict` (`{reason, message}`)는 카드를 반환하고 왜 말합니다.
- `appendLane(args: object)` - 반환 `object`. 다음 호스트 기록은 하나의 열 (`more`에 대한 응답).
- `setLaneTotals(args: object)` - 반환 `object`. 호스트가 카드 후에 주어진 열의 결과 (`[{value, totals}]`, 통화 금액); 카드와 코어는 남아 있습니다.

### 이벤트

모든 이벤트는 요소에서 발생하고 버블링합니다. 이벤트 이름의 동사는 [이름과 공통 용어](/ko/guide/smart-components/names/)에 정의되어 있습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델 → 기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)를 참고하세요.

- `sf-view-board-move` — `detail`: `{ id: any, field: string, from: string, to: string, before: any, revision: string|null, how: string }`카드가 전송되었습니다 (전송, 키, 카드 메뉴, 행동 패널): 전송은 호스트가 응답 할 때까지 즉시 볼 수 있고 빛나게됩니다. `settleMove`즉시 이벤트를 취소하는 것은 전송을 거부합니다.
- `sf-view-board-open` — `detail`: `{ id: any }`. 이 카드 이름 또는 메뉴의 "열기" (사전: `open`): 호스트는 이 기록 카드를 엽니다 (`sf-view-properties`).
- `sf-view-board-create` — `detail`: `{ field: string, value: string }`. 열의 ‘+’를 누르면 호스트가 열의 값을 지정한 새 레코드를 엽니다.
- `sf-view-board-more` - `detail`: `{ lane: string, cursor: string|null, offset: number }`. "다시 보여주기" 열에서 호스트는 다음과 같은 녹음으로 `appendLane`를 응답합니다.
- `sf-view-board-select` - `detail` : `{ ids: array }`. 선택이 변경되었습니다 (소설: `select`).
- `sf-view-board-save` — `detail`: `{ collapsed: array, hidden: array, order: array }`. 화면의 설정(저장된 화면 정보 (`layouts.board.lanes`))을 회전, 펼치거나 숨깁니다.
- `sf-view-board-apply` — `detail`: `{ action: any, ids: array, scope: string }`. 선택된 호스트의 동작.

### 접근성

- 역할 : 지역 (`region`)
- 접근성 이름: 내부에서 제공됩니다.
- 키: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, `Escape`
- 초점 : `aria-label` (다른 경우 "Canban"); 테이블에 하나의 탭 중지, 내부 - 화살표 (열과 오른쪽으로, 위와 아래로 열 헤더, 카드 및 "더 보기"); 친절한 살아있는 영역은 모든 전송 및 거부; 전송 후 초점은 카드에 남아있다.

### 소스

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board/rule.js#name=cl-view-board`
