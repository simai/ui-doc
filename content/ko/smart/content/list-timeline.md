---
title: "타임라인"
description: "최근 작업, 감사 로그, 레코드 이력 등 짧은 이벤트 기록을 날짜별 세로 타임라인으로 표시합니다."
---

# 타임라인

:badge[sf-list-timeline]{value=1.7.0 variant=outline scheme=on-surface size=1/2}

서버의 최근 작업, 감사 로그, 레코드 이력, 알림, 작업 기록처럼 위에서부터 읽는 짧은 이력에 사용합니다. 세로선의 각 이벤트에는 상태 표시, 제목, 시각, 작성자와 한 줄 설명이 있으며 같은 날짜의 이벤트는 날짜 제목 아래 묶습니다. 끝에는 ‘더 보기’ 버튼이 있습니다.

대화나 출력 로그처럼 최신 항목을 아래에서 읽는 목록에는 [피드](/ko/smart/content/list-feed/)를 사용하세요.

## 예제

:::example {id="smart-components/list-timeline/overview" label="액션" preview=sandbox log_console=true log_open=false}
:::

## 마크업

서버가 출력한 JSON 블록 또는 `items` 프로퍼티로 이벤트를 표시할 순서대로 전달하세요.

```html
<sf-list-timeline has-more>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "backup", "time": "2026-10-27T11:58:00+03:00", "status": "success",
       "title": "사이트 백업 생성", "actor": "스케줄러",
       "text": "1,2 GB, 보관 기간 30 일"},
      {"id": "update", "time": "2026-10-27T09:05:00+03:00", "icon": "system_update_alt",
       "title": "패널을 업데이트했습니다", "href": "/updates/"}
    ]}
  </script>
</sf-list-timeline>
```

이벤트 필드

| 필드 | | 값 |
|:---|:---|:---|
| `id` | 필수 | 이벤트 식별자입니다. 이미 사용된 `id`의 이벤트는 표시하지 않습니다. |
| `title` | 필수 | 발생한 일입니다. |
| `time` | | 오프셋을 포함한 ISO 8601(`2026-10-27T11:58:00+03:00`) 또는 밀리초 단위 시점입니다. 시간이 없는 이벤트는 이전 이벤트의 날짜에 포함됩니다. |
| `status` | | `success`, `warning`, `error`, `info` 중 하나로 표시의 색상을 정합니다. 기본값은 `neutral`입니다. |
| `icon` | | 점 대신 표시할 아이콘입니다(`add_circle`, `system_update_alt`). |
| `actor` | | 작업한 사람입니다. 이름 또는 `{name, avatar, hue, system}`로 지정하며 줄 시작에 아바타와 굵은 이름을 표시합니다. |
| `state` | | `done`, `current` 또는 `upcoming`를 지정하면 이벤트가 단계가 됩니다. [단계](#단계)을 참조하세요. |
| `text` | | 제목 아래에 표시할 문구입니다. |
| `href` | | 제목을 링크로 만듭니다. |

호스트가 순서를 지정하고 목록은 정렬하지 않습니다. 이력처럼 최신 항목이 먼저 오거나 로그처럼 가장 오래된 항목이 먼저 와도 연속된 같은 날짜의 이벤트는 날짜 제목 하나 아래 묶입니다.

## 변형

### 날짜별 그룹

`group` • 기본값 `day` • [참조 문서](#속성)

`day`은 독자의 시간대에서 날짜마다 제목을 표시합니다. ‘오늘’, ‘어제’, 최근 일주일의 요일 또는 더 이전 날짜입니다. `none`는 하나의 목록으로 표시하며 이때 `label`가 스크린 리더용 이름이 됩니다. `heading-level`는 날짜 제목의 페이지 내 제목 수준이며 기본값은 `3`입니다. 날짜 제목은 목록의 공통 [그룹 제목](/ko/smart/content/list/#그룹-제목)을 사용합니다. 자체 마크업용 클래스는 해당 문서를 참조하세요.

:::example {id="smart-components/list-timeline/group" label="날짜별 그룹과 단일 목록" preview=sandbox}
:::

### 시간

`time-format`, `now` • 기본값 `relative` • [참조 문서](#속성)

`relative`은 ‘2분 전’, `exact`는 ‘11:58’처럼 정확한 시각을 표시합니다. 날짜별 그룹이 없으면 날짜도 포함합니다. 마우스를 올리면 도움말에서 항상 정확한 일시를 확인할 수 있습니다.

`now`은 상대 시간과 날짜 그룹의 기준 시점입니다. 생략하면 독자의 시계로 매분 시간을, 자정에 날짜를 갱신합니다. 이 페이지의 예제는 날짜가 움직이지 않도록 `now`를 지정했습니다.

:::example {id="smart-components/list-timeline/time-format" label="상대 시간과 정확한 시각" preview=sandbox}
:::

### 단계

이벤트의 `state` • [이벤트 필드](#마크업)

타임라인으로 주문, 사이트 이전, 문서 심사 등 목표에 이르는 단계도 표시합니다. 각 이벤트에 `state`을 지정합니다. `done`는 완료, `current`은 진행 중, `upcoming`는 대기입니다. 표시의 모양은 진행 단계를, 색은 상태를 나타냅니다.

- 완료된 단계는 강조색으로 채운 점입니다.
- 현재 단계는 같은 점 둘레에 작은 간격을 두고 고리를 그립니다.
- 앞으로 진행할 단계는 차분한 색의 빈 원입니다.

아이콘(`icon`)도 같은 규칙에 따라 채운 원, 고리가 있는 원, 아이콘을 넣은 빈 원으로 표시합니다. `success`, `warning`, `error` 상태는 모양을 유지하면서 색만 바꿉니다. 따라서 현재 단계의 경고는 고리가 있는 노란 점입니다. 스크린 리더는 현재 단계를 현재 단계(`aria-current="step"`)로 읽습니다.

:::example {id="smart-components/list-timeline/steps" label="주문 및 사이트 이전 단계" preview=sandbox}
:::

### 밀도

`density` • 기본값 `normal` • [참조 문서](#속성)

`normal`는 텍스트를 모두 줄바꿈하고 이벤트 간격을 둡니다. `compact`는 같은 크기 필드 높이의 한 줄로 표시하고 넘치는 텍스트는 말줄임표로 자릅니다.

:::example {id="smart-components/list-timeline/density" label="일반 및 조밀한 레이아웃" preview=sandbox}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`1/2`은 사이드 패널용, `1`는 일반, `2`은 큰 크기입니다. 제목, 시각, 텍스트 및 표시에 적용됩니다.

:::example {id="smart-components/list-timeline/sizes" label="크기 1/2, 1 및 2" preview=sandbox}
:::

## 상태

### 이벤트 없음

`empty-text` • 기본값 ‘아직 이벤트가 없습니다’ • [참조 문서](#속성)

이벤트가 없으면 보조 텍스트 한 줄을 표시합니다.

:::example {id="smart-components/list-timeline/empty" label="빈 타임라인" preview=sandbox}
:::

### 다음 페이지 불러오기

`has-more`, `loading` • [참조 문서](#속성)

`has-more`이 있으면 마지막 이벤트 뒤에 ‘더 보기’ 버튼이 나타납니다. `loading`인 동안에는 로딩 상태를 표시하고 추가 요청을 보내지 않습니다.

:::example {id="smart-components/list-timeline/more" label="더 보기 버튼»" preview=sandbox}
:::

페이지 시작 부분의 예제에서 버튼을 누르면 다음 이벤트가 목록 끝에 추가되고 버튼이 사라집니다.

## 동작

### 다음 페이지

‘더 보기’를 누르면 `{direction: 'after', after}`을 담은 `sf-list-timeline-load-more`을 보냅니다. `after`은 마지막으로 표시한 이벤트의 `id`입니다. 호스트가 `loading`를 설정하고 `items`에 다음 페이지를 덧붙이며 더 불러올 페이지가 없으면 `has-more`을 해제합니다.

```js
const timeline = document.querySelector('sf-list-timeline');
timeline.addEventListener('sf-list-timeline-load-more', async (event) => {
  timeline.loading = true;
  const page = await loadEvents({after: event.detail.after});
  timeline.items = [...timeline.items, ...page.items];
  timeline.hasMore = page.hasMore;
  timeline.loading = false;
});
```

### 제목 링크

제목 링크를 누르면 먼저 `{id, href}`을 담은 `sf-list-timeline-navigate` 이벤트를 보냅니다. 라우터가 있는 페이지는 요청을 취소하고 직접 이동할 수 있습니다. 취소하지 않으면 브라우저가 `href`으로 이동합니다. 페이지 시작 부분의 예제에서 ‘패널 업데이트’ 이벤트가 링크를 제공합니다.

## 접근성

- 날짜 제목은 `heading-level` 수준의 제목입니다. 날짜에 속한 이벤트는 이 제목을 이름으로 사용하는 순서 있는 목록입니다.
- 상태는 단어로 읽고 표시는 장식 이미지로 처리합니다.
- 시각은 정확한 시점이 담긴 `time` 요소입니다.
- 목록은 새 이벤트를 자동으로 읽지 않습니다. 새 이벤트를 음성으로 알려야 하면 호스트가 직접 안내합니다.
- 목록 자체는 포커스를 받지 않습니다. `Tab`으로 링크와 ‘더 보기’ 버튼을 탐색하고 `Enter`로 링크를 열며 `Enter` 또는 `스페이스`로 버튼을 누릅니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `label` | 문자열 | 비어 있음 | — | 날짜별 그룹이 없고 목록 위에 이름을 제공할 제목도 없을 때 사용하는 스크린 리더용 목록 이름입니다. |
| `group` | 문자열 | `day` | `day`, `none` | `day`은 목록 시간대(`time-zone`, 없으면 독자의 시간대)의 달력 날짜에 따라 묶습니다. 제목은 오늘, 어제, 최근 일주일의 요일 또는 더 이전 날짜이며 날짜 순서는 이벤트 순서와 같습니다. `none`은 목록 하나로 표시합니다. |
| `time-format` | 문자열 | `auto` | `auto`, `relative`, `exact` | `auto`은 `sf-time`와 같은 방식입니다. 날짜 제목 아래에서는 첫 한 시간에도 ‘14:32’처럼 시각만 표시합니다. 그룹이 없으면 임계값 안의 ‘5분 전’, ‘어제 19:40’, ‘11월 5일’ 등 전체 규칙을 적용합니다. `relative`는 항상 상대 시간입니다. `exact`는 날짜 제목 아래에서는 시각만, 그룹이 없으면 날짜와 시각을 표시합니다. `sf-time`는 마우스 오버와 키보드 포커스 시 정확한 일시를 도움말로 보여 주고 `datetime`은 ISO 시점입니다. |
| `time-zone` | 문자열 | 비어 있음 | — | 제품이 알고 있는 사이트 또는 사용자의 IANA 시간대 이름(`Europe/Moscow`)입니다. `sf-time`의 `time-zone`처럼 목록의 모든 `sf-time`가 사용하며 날짜 제목, 오늘, 어제, 자정도 해당 시간대를 기준으로 합니다. 비어 있거나 브라우저가 모르는 이름이면 독자의 시간대를 사용합니다. |
| `now` | 문자열 | 비어 있음 | — | 상대 시간과 날짜 제목을 계산할 ISO 8601 기준 시점입니다. 각 `sf-time`에 전달됩니다. 비우면 독자의 시계를 사용하여 `sf-time`가 상대 시간을 갱신하고 목록은 자정에 날짜 제목을 갱신합니다. |
| `collapse` | 정수 | `5` | 0 이상 | 하루에 같은 작성자와 유형의 연속 이벤트가 이 수를 초과하면 앞부분만 표시하고 나머지는 ‘N개 더 보기’ 한 줄로 접습니다. 남은 항목이 하나면 그대로 표시합니다. 누르면 같은 자리에서 펼쳐지고 첫 새 항목으로 포커스가 이동하며 스크린 리더가 이를 알립니다. 작성자가 없는 이벤트와 단계는 묶지 않습니다. 0은 접지 않습니다. |
| `sticky-headings` | 예/아니요 | 아니요 | — | 목록을 스크롤해도 날짜 제목은 배경이 비치지 않게 고정되어 계속 표시됩니다. |
| `size` | 문자열 | `1` | `1/2`, `1`, `2` | 크기 단계입니다. 주 문구는 해당 단계의 글꼴과 줄 높이, 상세 정보와 댓글 레이블은 한 단계 작은 크기, 표시(`.sf-featured-icon`)와 아바타도 한 단계 작은 크기를 사용합니다. `1/2`는 사이드 패널용입니다. |
| `heading-level` | 정수 | `3` | 2~6 | 페이지 구조에서 날짜 제목의 제목 수준입니다. |
| `has-more` | 예/아니요 | 아니요 | — | 이벤트가 더 있으면 마지막에 ‘더 보기’ 버튼을 표시하고 누르면 `sf-list-timeline-load-more`을 보냅니다. |
| `loading` | 예/아니요 | 아니요 | — | 다음 페이지 진행 중: 버튼이 작업 중 상태를 표시하고 더 이상 요청하지 않습니다. 아직 이벤트가 없으면(첫 페이지) 목록에 자리 표시자 행 세 개를 두고 빈 행 대신 ‘불러오는 중…’을 알립니다(1.7). |
| `empty-text` | 문자열 | — | — | 이벤트가 없을 때 표시할 보조 문구입니다. 속성이 없으면 러시아어 페이지에서는 러시아어 기본 문구, 다른 페이지에서는 ‘No events yet’를 표시합니다. |
| `items` | 목록 | `[]` | — | 이벤트를 표시 순서대로 전달합니다(이력은 최신순, 로그는 오래된 순 등). 각 항목은 `{id, title, time?, text?, note?, actor?, status?, icon?, href?, kind?, state?, change?, changes?, items?, summary?, slot?}`입니다. `time`는 오프셋이 있는 ISO 8601 날짜·시간 또는 밀리초이며 sf-time가 표시합니다. `actor`는 이름 또는 `{name, avatar?, hue?, system?}`이며 문장 시작에 sf-avatar 행과 굵은 이름을 표시합니다(시스템 작성자는 이름만). `status`(success, warning, error, info, 기본은 중립)는 표시의 색조를 정합니다. error, warning, success는 색을 바꾸고 info는 말로 전달합니다. `icon`은 표시 위의 아이콘(`.sf-featured-icon`)이며 없으면 유형 아이콘(comment는 chat_bubble, sms는 phone_iphone), 없으면 점을 표시합니다. `comment` 유형은 `text`를 상세 정보 행 아래의 프레임에 넣습니다. `note`(1.7)는 어떤 이벤트에든 붙이는 호스트의 설명(필드 변경 이유 등)이며 같은 프레임에 표시합니다. `state`(done, current, upcoming)는 이벤트를 단계로 표시하며 current에는 `aria-current=step`이 붙습니다. `change {label, before, after}`(또는 목록 `changes`)는 sf-change를 표시합니다. `href`는 제목을 링크로 만듭니다. `items`는 같은 필드를 사용하는 최대 3단계 중첩 이벤트입니다. 전체 목록에서 id가 고유해야 합니다. `summary` 또는 ‘이벤트 N개 더 보기’라고 적힌 차분한 펼치기 행 아래에 접혀 있고 누르면 해당 자리에서 한 단계 작게 펼칩니다. 경로의 정거장, 소포 이동, 긴 로그 중간 구간에 적합합니다. `slot`은 이벤트 상세 아래에 호스트의 콘텐츠(배송 기사 카드, 버튼 등)를 놓는 요소 슬롯 이름입니다. 서버가 출력한 JSON 아일랜드 또는 프로퍼티로 전달하고 호스트가 다음 페이지를 덧붙입니다. id나 제목이 없거나 id가 중복된 이벤트는 건너뜁니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

공개 메서드가 없습니다.

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-list-timeline-navigate` | `{ id: string, href: string }` | 사용자가 이벤트 제목 링크를 눌렀습니다. 라우터가 있는 페이지는 요청을 취소하고 직접 이동할 수 있습니다. 취소하지 않으면 브라우저가 `href`로 이동합니다. 보조 키와 함께 클릭하거나 가운데 버튼을 누르면 별도 위치에서 링크를 열고 요청을 보내지 않습니다. |
| `sf-list-timeline-load-more` | `{ direction: string, after: string }` | ‘더 보기’를 눌렀습니다. `direction`은 `after`이고 `after`은 마지막으로 표시된 이벤트의 `id`입니다. 호스트가 `loading`를 설정하고 다음 페이지를 `items`에 더합니다. 페이지가 더 없으면 `has-more`을 해제합니다. |
| `sf-list-timeline-expand` | `{ run: string, ids: string, count: number }` | ‘N개 더 보기’를 눌러 접힌 이벤트가 같은 자리에서 펼쳐지고 첫 항목으로 포커스가 이동했습니다. `detail`에는 `run`(처음 접힌 이벤트 ID), `ids`(펼친 ID 목록), `count`가 있습니다. 응답은 필요하지 않습니다. 나중에 데이터를 가져오는 호스트는 로드 신호로 쓸 수 있습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-list-timeline>`, 계약 `smart.list-timeline` 버전 `1.7.0` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 목록으로 읽힙니다. 레이블 또는 `aria-label` 사용을 권장합니다. `Tab`으로 제목 링크, 도움말이 있는 각 `sf-time`, ‘N개 더 보기’ 행과 ‘더 보기’ 버튼을 순서대로 탐색합니다. `Enter`로 링크를 열고 `Enter` 또는 `스페이스`으로 버튼을 누르며 `Escape`로 시간 도움말을 닫습니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-timeline` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-timeline` |

## 함께 보기

- [피드](/ko/smart/content/list-feed/)는 맨 아래의 최신 항목부터 읽는 피드입니다.
- [목록](/ko/smart/content/list/)은 개별 작업을 제공하는 목록 행입니다.
- 레시피: [‘게시물 카드’](/ko/recipes/edit/record-card/), [‘타일형 개요’](/ko/recipes/notify/dashboard/), [‘주문 또는 신청 상태’](/ko/recipes/progress/order-status/)
