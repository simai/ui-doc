---
title: "카드"
description: "view 세트의 sf-view-cards는 표지, 제목과 최대 네 필드가 있는 카드 그리드로 레코드를 표시합니다. ‘더 보기’로 다음 묶음을 추가합니다."
---

# 카드

:badge[sf-view-cards]{variant=outline scheme=on-surface size=1/2} :badge[1.5.4]{variant=outline scheme=on-surface size=1/2}

`<sf-view-cards>`는 그리드로 기록을 보여줍니다. 각 카드에는 표지(파일 폴더의 이미지), 제목 및 최대 4개의 필드가 있습니다. 그리드의 열 수는 그리드의 너비에 따라 결정됩니다. 그리드 아래에는 "더 보기"가 표시됩니다. 앱은 다음 세트의 기록을 제공하고, 그리드는 이 기록을 그리드의 끝에 추가합니다.

**`view` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI View](/ko/sets/view/) 세트(`simai/ui-view`, npm `@simai-studio/view`)에 포함되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 세트 릴리스에 포함된 컴포넌트의 버전은 [데이터 뷰](/ko/sets/view/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

6개의 주문 카드가 한 세트로 구성되어 있습니다. 카드를 누르면 앱이 `record.open`을 받게 됩니다. "더 보기"는 앱에게 다음 세트를 요청하여, 그 세트를 목록의 끝에 추가합니다.

:::example {id="smart-components/view-cards/overview" label="카드 주문" preview=sandbox}
:::

## 마크업

일반적으로 카드 목록은 `layout="cards"`를 설정한 [데이터 뷰](/ko/sets/view/view/)이 렌더링합니다. 애플리케이션에 `{page, per_page}` 범위(기본값 레코드 24개)를 요청하고, 응답을 카드 목록에 전달하며, 레코드 열기, 선택과 선택한 항목에 작업을 수행하는 이벤트를 처리합니다. 카드를 누르면 목록 옆에 [카드 기록](/ko/sets/view/properties/)가 열립니다.

```html
<sf-view layout="cards" aria-label="상품" preferences-key="shop.products"></sf-view>
```

## 표시 범위 응답

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* 녹음의 필드, 테이블과 같은 */],
    records: [/* 이 부분의 기록 */],
    total: 240,
    view_config: {layouts: {cards: {/* 카드 설정 */}}},
  },
}
```

녹음이 없으면 녹음이 숫자로 녹음되면 `total` 그것은 대답한다 `has_next: true`“다시 보여주십시오”는 기록이 있을 때까지 남아 있습니다.

## 카드 설정

설정은 애플리케이션의 응답에서 `view_config.layouts.cards`로 전달됩니다.

| 열쇠 | 설정 대상 |
|:---|:---|
| `cover_field` | 이미지 파일 또는 `null` – 표지가 없는 경우; 필드가 지정되지 않은 경우, 첫 번째 이미지 필드 |
| `cover` | `fit`: `cover` - 프레임에 따라 절단, `contain` - 전체; `ratio`: `1:1`, `4:3`, `3:4`, `16:9` |
| `title_field` | 이름 필드 : 두 줄, 다음 "..." |
| `card_fields` | SIMAI 프레임워크에서, 최대 4개의 필드를 생성하는 데 사용되는 공통 필드 생성 도구를 활용합니다. |
| `card_labels` | 필드에 표시되는 설명; 설명이 없으면 화면 해설이 설명을 읽습니다. |
| `size` | `s`, `m`, `l` - 카드의 가장 작은 폭 |
| `density` | `default` 또는 `compact` |
| `more` | `button` 네트워크 아래에서 더 보기 |

카드에 집합이 없습니다 : 필드의 의미에 대한 기록은 [보드](/ko/sets/view/board/)입니다.

## 접근성

스틱이 격자 안을 행해, 엔터 키는 기록을 시작합니다. 공백은 항목을 표시하고, 쉬프트+F10은 메뉴를 엽니다. ESC 키는 표시를 해제합니다. "더 보기" 이후에는 커서가 같은 위치에 유지됩니다.

## 참고 항목

- [데이터 표시](/ko/sets/view/view/) - `layout="cards"` 및 데이터 포트.
- [보드](/ko/sets/view/board/) - 필드의 의미에 따라 열로 기록.

## API 레퍼런스

이 절은 Framework 릴리스 `ui-da57c86bfa12`를 기반으로 한 `view` 패키지의 `view-576ff3348e33` 릴리스에 포함된 컴포넌트 매니페스트에서 생성되며 패키지 릴리스와 함께 갱신됩니다. 설명을 고치려면 매니페스트를 수정하세요.

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `search-placeholder` → `searchPlaceholder`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

| | |
|:---|:---|
| 태그 | `<sf-view-cards>` |
| 용도 | `view`의 카드 : 네트워크에 카드 기록, 그 열은 그것의 폭을 따르고, 덮개는 스스로 그림, 이름과 필드 (최대 4 개)의 장소에서 "짧게"; "더 보기"는 다음 페이지를 추가합니다. `<sf-view layout="cards">`는 저자가 그들을 포함하는 곳에 그들을 그립니다. |
| 계약 | `smart.view-cards`, 버전 `1.5.4` |
| 배포 | `view` 패키지(`SF_BOOT_CONFIG.packages.view`) |
| [수명 주기](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계: 릴리스 간에 API가 바뀔 수 있습니다. |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | `host-required` |
| 코드가 도착하기 전에 준비 | 서버는 `data-sf-skeleton="block"`을 출력하고, 데이터를 기다리는 동안 자신의 구조를 그립니다 ([코드 상자](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)). |

### 속성

- `template` — `string`, 기본값 `default`, 허용값 `default`. 렌더링 템플릿 이름입니다. `default`는 내장 템플릿입니다.
- `root-class` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 CSS 클래스입니다.
- `root-style` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 스타일입니다. 예: `max-width: 20rem`.
- `size` – `string`, 기본값은 `1/2`이며, 텍스트 및 카드 요소의 크기 값은 `1/2`, `1` 입니다.
- `card-size` — `string`, 기본값은 비어 있습니다. 빈 값, `s`, `m`, `l`를 사용할 수 있습니다. `layouts.cards`의 `size`보다 우선하는 카드 크기입니다. `s`, `m`, `l`의 데스크톱 최소 너비는 각각 224px, 288px, 352px(`--sf-measure-28`, `--sf-measure-36`, `--sf-measure-44`)입니다. 열도 이 너비에 맞춥니다. 비워 두면 설정의 크기(`m`)를 사용합니다.
- `selectable` – `boolean`, 기본적으로 `true`입니다. 카드에는 선택 플래그가 있으며, 공백은 카드를 나타내고, Shift + 공백은 범위를 나타냅니다.
- `creatable` – `boolean`, 기본적으로 `false`. 빈 목록은 “생성” (이벤트 `create`)을 제공합니다.
- `total` – `integer`, 의미: 0개. 필터에 걸리는 레코드 수 (전체 호스트 수). 값이 지정되지 않았을 경우, 표시되는 레코드 수.
- `has-next` – `boolean`, 기본적으로 `false`. 다음 페이지가 있습니까? (`has_next` 답변). 설정되지 않았을 경우, `total`개의 더 표시되는 기록.
- `count-known` – `boolean`, 기본적으로 `true`. `false`, 호스트가 그렇지 않을 경우: "N 표시"로 "M에서"를 제외합니다.
- `keep-selection` - `boolean`, 기본적으로 `false`. 레코드의 메모는 화면에 남아 있지 않습니다 (`sf-view`는 속성을 설정합니다 : 메모는 카드의 모든 페이지에 보관; 각 방법은 자신의 메모를 표시): `selected`는 다른 페이지의 메모를 호출 할 수 있으며 패널은 각 메모를 고려합니다.
- `all-selected` - `boolean`, 기본적으로 `false`. 필터 아래의 모든 기록을 표시합니다 ("모든 N를 선택하십시오" 카드 패널에서; "모든 N를 선택하십시오" 테이블은 테이블에 남아있다): 각 카드는 표시 된 표시, 패널은 전체 숫자를 호출, 행동은 `scope: all`를 요청; 하나의 카드에서 표시를 제거하는 것은 끝납니다.
- `bulk-bar` – `boolean`, 기본적으로 `true`. 카드들이 자체적으로 선택 패널을 생성합니다. `sf-view`는 `false`를 설정합니다: 목록 패널이 카드의 뒤에 위치하므로, 표에서 이동할 때 두 개의 패널이 아닌 하나의 패널만 보입니다.
- `current` — `string`, 기본적으로 비어 있습니다. 기록 카드 페이지에서 기록 목록 옆에 표시되는 기록은, 해당 기록 카드가 표시됨.
- `aria-label` — `string`빈 묵상에 따라
- `records` – `array`, 기본적으로 `[]`. 지금까지 요청된 모든 페이지가 표시됩니다 (창 `{page, per_page}`).
- `fields` – `array`, 기본적으로 `[]`. 필드 설명 (열 `sf-view`): 여기에는 표지 필드, 제목 필드 및 카드 필드가 포함됩니다. 카드 필드는 SIMAI 프레임워크의 일반적인 필드 드로어를 사용합니다.
- `options` – `object`, 기본값 `{}`. `layouts.cards`에 대해 `simai.view-config/1`: `cover_field` (파일 필드 또는 `null`; 기본값 첫 번째 이미지 필드), `cover {fit: cover|contain, ratio: 1:1|4:3|3:4|16:9}`, `title_field`, `card_fields` (최대 4개), `card_labels`, `size` `s|m|l`, `density` `default|compact`, `more` (`button`), `per_page` (24). 그룹 기능 없음.
- `actions` – `array`, 기본적으로 `[]`. 해당 항목에 선택된 호스트의 동작 (그룹 동작 `sf-view`); 또한, 해당 항목의 카드 메뉴에서도 동일하게 적용됩니다.
- `selected` — `array`, 기본값은 `[]`입니다. 표시가 있는 항목에는 `id`가 적용됩니다.
- `empty-context` – `object`, 기본적으로 `{}`. 왜 목록이 비어있는지 `sf-view`가 알고 있습니다: `{kind: no-data|nothing-found|no-access|error, message?}`; `sf-empty-state`를 그립니다.

### 메서드

- `appendRecords(args: object)` - `object`를 반환합니다. `sf-view` 없이 호스트를위한 호스트의 다음 페이지 (`more`에 대한 응답) : 끝에 추가되며 이미 표시 된 기록은 반복되지 않습니다.

### 이벤트

모든 이벤트는 요소에서 발생하고 버블링합니다. 이벤트 이름의 동사는 [이름과 공통 용어](/ko/guide/smart-components/names/)에 정의되어 있습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델 → 기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)를 참고하세요.

- `sf-view-cards-open` - `detail`: `{ id: any, trigger: string }`. 메뉴에 카드를 누르거나 Enter 또는 "Open" (소설: `open`; `trigger` - `pointer|keyboard|menu|api`): 호스트는 레코드 카드를 열어 (`sf-view-properties` 목록 옆).
- `sf-view-cards-select` - `detail` : `{ ids: array, all: boolean }`. 선택이 변경되었습니다 (소설: `select`); `all` 똑같은 `true`, "모든 N 선택"는 필터 아래의 전체 목록을 유지하고, `false`, 그것이 끝났을 때.
- `sf-view-cards-more` — `detail`: `{ page: number, offset: number, per_page: number }`. “더 보이기”: 호스트는 다음 페이지로 응답하며, `sf-view` 이를 추가합니다 (`records`). 호스트는 소개 없이 `appendRecords`를 호출합니다.
- `sf-view-cards-menu` — `detail`: `{ id: any }`. 현재, 카드 메뉴가 열릴 것입니다 (오른쪽 버튼, Shift+F10, «⋯»); 이 이벤트를 취소하고, 본인의 호스트 메뉴를 그립니다.
- `sf-view-cards-apply` - `detail`: `{ action: any, ids: array, scope: string }`. 메모를 위해 선택한 호스트 행동 (`scope: selection`) 또는 카드 메뉴 (`scope: record`); `scope: all`, 필터 아래의 모든 레코드가 선택 될 때까지.
- `sf-view-cards-create` 빈 목록에 ‘창조’를 쓸 수 없음
- `sf-view-cards-reset` — 아무런 의미를 전달하지 못합니다. “필터 재설정”인데, 아무것도 찾을 수 없었습니다: 호스트가 검색 및 필터를 정리합니다.
- `sf-view-cards-refresh` — 값을 전달하지 않습니다. 로드 실패 후 ‘다시 시도’를 누르면 발생합니다.

### 접근성

- 역할 : 목록
- 접근성 이름: 내부에서 제공됩니다.
- 키: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`, `Space`, `Escape`
- 초점: `aria-label`의 이름과 숫자 (그렇지 않으면 "카드, N"); 네트워크에 하나의 탭 중지, 화살표 - 그들이 그려진 순서로; 엔터 열고, 격차를 표시; 친절한 살아있는 영역은 위치, 표시 및 제거를 호출; 카드를 닫은 후에 기록의 초점은 카드에 돌아갑니다.

### 소스

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-cards`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-cards/rule.js#name=cl-view-cards`
