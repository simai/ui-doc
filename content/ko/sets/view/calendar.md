---
title: "캘린더"
description: "view 세트의 sf-view-calendar는 레코드를 날짜에 맞춰 월, 주, 일 또는 목록으로 표시합니다. 마우스, 터치, 키보드로 레코드를 이동하거나 기간을 조정할 수 있습니다."
---

# 캘린더

:badge[sf-view-calendar]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

캘린더는 레코드를 날짜별로 표시합니다. 6주 월간 그리드, 시간대별 주간 또는 일간 보기, 날짜별 목록을 제공하며 마우스, 터치, 키보드로 레코드의 날짜와 시간을 바꾸거나 가장자리를 움직여 기간을 조절할 수 있습니다. 캘린더는 변경된 위치를 즉시 표시합니다. 애플리케이션은 변경을 저장하거나 거부 이유를 설명합니다. 날짜를 중심으로 정리하는 레코드에 사용하세요.

**`view` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI View](/ko/sets/view/) 세트(`simai/ui-view`, npm `@simai-studio/view`)에 포함되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 세트 릴리스에 포함된 컴포넌트의 버전은 [데이터 뷰](/ko/sets/view/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

이 달 주문 배달. 배달을 다른 날로 전송하거나 열어보십시오; 네트워크 위의 스위치는 일주일과 목록을 표시합니다. 앱은 일요일에 실행되지 않습니다: 그러한 전송은 거부되며 배달이 현장으로 돌아갑니다.

:::example {id="smart-components/view-calendar/overview" label="한 달에 배달" preview=sandbox}
:::

## 마크업

캘린더는 [데이터 뷰](/ko/sets/view/view/)과 `layout="calendar"`로부터 데이터를 요청하여, 해당 날짜를 캘린더에 기록합니다. 캘린더 설정은 `options` 또는 앱의 `view_config.layouts.calendar`에서 확인할 수 있습니다.

```html
<sf-view layout="calendar" aria-label="배달">
  <sf-view-calendar slot="content"
    options='{"date_field":"start","end_field":"end","color_field":"status","event_fields":["client","amount"]}'>
  </sf-view-calendar>
</sf-view>
```

| 사용자 설정 | 설정 대상 |
|:---|:---|
| `date_field` | 시작 필드 : `date` 하루 종일, `datetime` - 시간과 함께 |
| `end_field` | 같은 유형의 종료 필드입니다. 기간을 늘리거나 줄일 때 이 값이 바뀝니다. |
| `mode`, `modes` | 어떤 모드를 실행하고 어떤 설정을 제안할지: `month`, `week`, `day`, `list` |
| `color_field` | 선택 필드 : 이벤트는 선택의 색을 취합니다. |
| `event_fields` | 3 개의 필드까지 목록 및 이벤트 팁을위한 라인 |
| `per_day` | ‘+N’까지 달의 날에 얼마나 많은 이벤트가 볼 수 있는지 |
| `hours`, `slot` | 일주일과 하루의 눈에 보이는 시간과 분간의 전송 단계 |
| `weekends` | `show` 또는 `hide` |
| `undated` | `button`, `panel` 또는 `none` - 날짜가 없는 기록을 표시하는 방법 |

## 요청과 응답

요청 `query.change` 날짜와 맥락을 보여주는 것:

```js
query.window   // {range: ['2026-10-26', '2026-12-07'], date_field: 'start', end_field: 'end'}
query.context  // {timeZone: 'Asia/Seoul', weekStart: 1, locale: 'ko'}
```

애플리케이션은 해당 날짜의 레코드와 날짜 필드 규칙을 `rules`로 반환합니다. 규칙은 `past`, `sunday` … `saturday`, `weekdays`, `min`, `max`, `dates`이며, 각 규칙에는 이유 `reason`가 있습니다. 레코드 이동이나 기간 조정은 날짜 필드 `patch`과 `revision`를 포함한 `record.set` 의도로 요청합니다. 애플리케이션이 응답하기 전에는 이벤트가 흐리게 표시됩니다. `message`를 포함한 `refused`으로 거부하면 이벤트를 원래 위치로 돌리고 달력에 이유를 안내합니다. `can: {update: false, reason}`가 설정된 레코드는 이동할 수 없습니다.

## 접근성

그리드는 Tab 순서의 한 지점입니다. 방향키는 날짜와 주를 이동하며 Home과 End는 주의 처음과 끝으로 이동합니다. PageUp과 PageDown은 기간을 옮기며 Shift와 함께 누르면 연도를 옮깁니다. T는 오늘로 이동합니다. Enter로 해당 날짜의 이벤트에 들어가고 이벤트에서 다시 Enter를 누르면 레코드를 엽니다. Shift+F10은 이벤트 메뉴를 엽니다. Ctrl+Shift+방향키는 이벤트를 하루 또는 한 시간 단계만큼 옮기며, 이동할 때마다 스크린 리더로 알립니다.

## 참고 항목

- [데이터 표시](/ko/sets/view/view/) - `layout="calendar"` 및 데이터 포트.
- [SIMAI 프레임 워크](/ko/smart/forms/datepicker/) - 양식 필드에서 날짜를 선택합니다.

## API 레퍼런스

이 절은 Framework 릴리스 `ui-22467e65a6a9`를 기반으로 한 `view` 패키지의 `view-b3726e054f88` 릴리스에 포함된 컴포넌트 매니페스트에서 생성되며 패키지 릴리스와 함께 갱신됩니다. 설명을 고치려면 매니페스트를 수정하세요.

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `search-placeholder` → `searchPlaceholder`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

| | |
|:---|:---|
| 태그 | `<sf-view-calendar>` |
| 용도 | `view`: 월, 주, 날짜 및 목록; 해당 날짜 필드의 기록, 이동 또는 늘리기 – 호스트가 적용하는 날짜 필드 변경. `<sf-view layout="calendar">`는 날짜 필드를 그립니다. |
| 계약 | `smart.view-calendar`, 버전 `1.3.3` |
| 배포 | `view` 패키지(`SF_BOOT_CONFIG.packages.view`) |
| [수명 주기](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계: 릴리스 간에 API가 바뀔 수 있습니다. |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | `host-required` |
| 코드가 도착하기 전에 준비 | 서버가 `data-sf-skeleton="block"`을 출력하고, 데이터를 로드할 때 자체적인 스켈톤이 없습니다 ([코드 상자](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)). |

### 속성

- `template` — `string`, 기본값 `default`, 허용값 `default`. 렌더링 템플릿 이름입니다. `default`는 내장 템플릿입니다.
- `root-class` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 CSS 클래스입니다.
- `root-style` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 스타일입니다. 예: `max-width: 20rem`.
- `size` – `string`, 기본값은 `1/2`이며, 값은 `1/2`, `1` 입니다. 패널 크기, 일 수, “+”, “+N”, 그리고 목록 행의 단계.
- `title-field` – `string`, 기본적으로 `title`. 이벤트의 이름을 가져오는 키 (그렇지 않으면 `title`, `name`, `id`).
- `mode` - `string`, 기본적으로 빈, 의미: `month`, `week`, `day`, `list`. 표시된 모드 (그렇지 않으면 `mode`에서 `layouts.calendar`, 그렇지 않으면 `month`). 전화에 일주일 - 3 일, 그리고 날은 제안되지 않습니다.
- `date` – `string`, 기본적으로 비어 있습니다. 표시된 기간의 날짜, `yyyy-mm-dd` (요청 시간대의 현재 날짜).
- `time-zone` – `string`은 기본적으로 비어 있습니다. 요청의 시간대 (`context.timeZone`): 날짜와 시간은 여기에 표시되고 기록됩니다. 비어 있는 경우, 사용자의 시간대(브라우저 시간대)를 나타냅니다.
- `week-start` – `integer`, 값: 0; 7까지. 요청한 요일 (`context.weekStart`): 0 또는 7 – 일요일, 6까지 – 토요일; 그렇지 않은 경우 – 페이지 언어에 따라 (`ru` – 월요일). 저장되지 않음.
- `locale` — `string`, 기본적으로 비어 있습니다. 월 및 날짜의 이름(Intl); 페이지 언어.
- `now` — `string`, 기본값은 비어 있음입니다. 한 시점을 보여 주는 페이지(`yyyy-mm-ddThh:mm`)에서 현재 시각을 지정하면 오늘 날짜와 현재 시각 표시선을 그립니다. 비워 두면 시스템 시계를 사용합니다.
- `selectable` – `boolean`, 기본적으로 `true`. 목록 모드에 있는 줄에는 선택 표시가 있습니다. 공백은 줄을 나타냅니다.
- `creatable` – `boolean`, 기본적으로 `false`. (호버 및 포커스, 터치 시 – 항상): `create` 이벤트와 날짜.
- `movable` – `boolean`, 기본적으로 `true`. 이동 및 크기 조절 기능이 제공됩니다. `false`는 각 단어의 변경을 금지합니다.
- `truncated` – `boolean`, 기본적으로 `false`. 호스트는 해당 기간의 처음 1000개의 기록만 표시했습니다: "모든 기록이 표시되지 않음 – 필터를 좁히세요."
- `undated-total` — `integer`, 의미: 0. 필터에 걸린 기록의 개수 (「날짜 없음」의 개수); 그렇지 않으면 날짜 없는 목록의 길이.
- `undated-open` – `boolean`, 기본적으로 `false`. “날짜 없음” 열이 활성화되어 있습니다 (이는 이벤트 `save`를 통해 유지됩니다).
- `current` — `string`, 기본적으로 비어 있습니다. 기록 내에서 열린 항목: 해당 항목이 기록되었습니다.
- `aria-label` — `string`빈 묵상에 따라
- `records` - `array`, 기본적으로 `[]`. 화면에 날짜 기록 (창 `{range}`), 1000까지; 각 `id`, 검토, 날짜 필드 및 `can {update, reason}`, 호스트가 제한.
- `undated` – `array`, 기본적으로 `[]`. 날짜 정보가 없는 기록은 (날짜 입력 창 `{undated}`)에 표시됩니다.
- `fields` – `array`, 기본적으로 `[]`으로 설정됩니다. 필드 설명 (열 `sf-view`): 날짜 필드 (전체 날짜 `date` – 하루 전체, `datetime` – 시간 포함; `timeZone` – 출처의 시간대), 색상 필드 옵션, “간단” 필드.
- `options` - `object`, 조건에 따라 `{}`. `layouts.calendar`에서 `simai.view-config/1`: `date_field`, `end_field`, `all_day_field`, `mode`, `modes`, `color_field`, `event_fields` (최대 3), `per_day` (3), `hours` (`["08:00", "20:00"]`), `slot` (30), `weekends` `show|hide`, `undated` `button|panel|none`, `span_days` (31, 366까지: 얼마나 멀리 후원자가 스크린에서 시작된 이벤트를 찾고 있습니까), `rules` (전송 규칙, 설정 `rules`).
- `rules` — `array`, 기본값 `[]`. 호스트의 이동 규칙입니다(날짜 필드의 `describe().rules`와 `simai.view-config/1` 안의 `layouts.calendar.rules`). `[{code, reason}]`은 `past`, `weekdays {days}`는 시작 가능한 ISO 요일 1~7, `locked {field, in}`은 필드에 지정한 값이 있는 레코드의 이동 금지, `ability {ability}`은 `can {update, code, reason}`에 담기는 레코드별 응답입니다. `sunday`부터 `saturday`까지와 `min {date}`, `max {date}`, `dates {dates}`도 사용할 수 있습니다. 이벤트를 끄는 동안 금지된 날짜는 흐리게 표시하고 이유를 알립니다. 규칙에 이유가 없거나 호스트가 `storage_calendar_update_*` 코드(`past`, `weekday`, `locked`, `denied`, `end_before_start`, `too_long`, `patch_invalid`)로 거부하면 언어 패키지에서 문구를 읽습니다. 나머지 코드는 서버가 정합니다.
- `actions` – `array`, 기본적으로 `[]`. 목록 보기 모드에서 선택된 항목에 대한 호스트의 동작, “이동하기…” 후.
- `selected` – `array`, 기본적으로 `[]`. `id`, 목록 보기 모드에서 표시됨.

### 메서드

- `settleMove(args: object)` - 반환 `object`. 호스트의 대답은 전송 : `{answer: applied, record?}`는 그것을 남기고; `refused` 또는 `conflict` (`{reason, message}`)는 이벤트를 현장으로 반환하고 이유를 말합니다.
- `setMode(args: object)` - `boolean`를 반환합니다.이 모드 (`month`, `week`, `day`, `list`)를 표시합니다.
- `goTo(args: object)` - `boolean`를 반환합니다. 날 주위의 기간을 표시합니다 (`yyyy-mm-dd`).
- `focusRecord(args: object)` - 반환 `boolean`. 기록 이벤트에 초점을 번역 (등록 카드 닫기 여기에서 그것을 반환).

### 이벤트

모든 이벤트는 요소에서 발생하고 버블링합니다. 이벤트 이름의 동사는 [이름과 공통 용어](/ko/guide/smart-components/names/)에 정의되어 있습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델 → 기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)를 참고하세요.

- `sf-view-calendar-move` - `detail`: `{ id: any, patch: object, from: object, revision: string|null, how: string }` 이벤트는 전송 또는 확장 (전송, 접촉, 키, 메뉴, "전송 ...", "일이 없음" 또는 "일이 없음"에서): `patch`는 자신의 형태로 날짜 필드를 유지; 전송은 호스트가 응답 할 때까지 즉시 볼 수 있고 빛나는 `settleMove`.
- `sf-view-calendar-open` – `detail`: `{ id: any }`. 이벤트 또는 “열기”를 클릭하면 (단어: `open`): 호스트는 기록 카드(`sf-view-properties` 목록 옆에)를 엽니다.
- `sf-view-calendar-create` — `detail`: `{ date: string, time?: string, field: string }`. 날짜와 시간에 맞춰 호스트가 새로운 기록을 생성합니다.
- `sf-view-calendar-range` - `detail` : `{ from: string, to: string, mode: string, window: object, context: object }`. 화면의 날짜가 변경되었습니다 (기간, 모드, 전화): 호스트는 `window.range [from, to)`의 기록에 응답합니다.
- `sf-view-calendar-select` - `detail` : `{ ids: array }`. 선택이 변경되었습니다 (소설: `select`).
- `sf-view-calendar-save` - `detail`: `{ mode: string, undated_open: boolean }`. "일이 없음"의 모드 또는 열이 변경되었습니다 : 종이 그것을 저장합니다 (`mode`에서 `layouts.calendar`, 사람의 선택).
- `sf-view-calendar-apply` — `detail`: `{ action: any, ids: array, scope: string }`. 선택된 호스트의 동작.

### 접근성

- 역할 : 지역 (`region`)
- 접근성 이름: 내부에서 제공됩니다.
- 키: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`, `Space`, `Escape`
- 초점: `aria-label` (다른 경우 "일기"에서 이름을 가진 영역); 먼저 패널 요소, 다음 네트워크 키가있는 네트워크에 하나의 탭이 W3C를 내부로 설정; 친절한 라이브 영역은 모든 전송 및 거부를 호출; 전송 후 초점은 이벤트에 남아있다.

### 소스

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar/rule.js#name=cl-view-calendar`
