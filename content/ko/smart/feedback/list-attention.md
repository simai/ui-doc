---
title: "주의가 필요한 항목"
description: "사람이 조치해야 할 문제를 심각한 순서대로 보여 줍니다. 각 문제에는 상태, 설명, 작업 하나가 있습니다."
---

# 주의가 필요한 항목

:badge[sf-list-attention]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

개요 화면에서 서버 상태, 사이트 검사, 가져오기와 이전 오류, 업데이트 준비 상태, 저장소 무결성, 양식 오류 등 사람이 조치해야 할 문제를 모아 표시합니다. 제목 옆에 개수를, 각 행에는 상태, 이름, 설명 한 줄, 작업 하나를 표시하며 심각한 문제가 먼저 나옵니다. 문제가 없으면 목록을 표시하지 않아 공간을 차지하지 않습니다.

모든 페이지에 표시해야 하는 긴급한 상태에는 [알림 표시줄](/ko/smart/feedback/alert-bar/)를, 본문 안의 단일 메시지에는 [알림으로 표시](/ko/smart/feedback/alert/)를 사용하세요.

## 예제

:::example {id="smart-components/list-attention/overview" label="시스템 상태" preview=sandbox log_console=true log_open=false}
:::

## 마크업

서버가 출력하는 JSON 블록 또는 `items` 속성으로 문제 목록을 전달하세요. 별도 카드에 넣지 말고 목록을 바로 페이지에 배치하세요. 빈 목록은 공간을 차지하지 않습니다.

```html
<sf-list-attention label="서버 상태">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "down", "status": "error", "title": "shop.ru 응답 없음",
       "text": "12 분, 코드 502", "action": {"label": "다시 시작", "event": "restart"}},
      {"id": "cert", "status": "warning", "title": "인증서 만료까지 6 일",
       "action": {"label": "연장", "href": "/sites/posuda/ssl/"}}
    ]}
  </script>
</sf-list-attention>
```

문제 필드는 다음과 같습니다.

| 필드 | | 값 |
|:---|:---|:---|
| `id` | 필수 | 호스트가 사용하는 문제 이름입니다. 이벤트에 포함됩니다. |
| `title` | 필수 | 발생한 일을 짧게 설명합니다. |
| `status` | | `error`, `warning`, `info`, `success` 중 하나입니다. `danger`는 `error`로, 다른 값은 `info`로 처리합니다. |
| `text` | | 제목 아래에 표시할 한 줄 설명입니다. |
| `action` | | `{label, href}`는 링크이고 `{label, event}`는 누르면 이벤트를 보내는 버튼입니다. |

`id` 또는 `title`가 없는 문제는 건너뜁니다. 목록은 정렬, 집계, 표시를 담당합니다. 호스트는 문제를 검사하고 작업을 실행하며 문제가 생기거나 해소되면 전체 목록을 다시 제공합니다.

## 변형

### 제목

`label`, `heading-level` • 기본값 ‘확인 필요’, 제목 수준 `3` • [참조 문서](#속성)

`label`는 목록 제목이며 옆에 문제 개수가 표시됩니다. 생략하면 러시아어 페이지에는 ‘확인 필요’에 해당하는 문구가, 다른 페이지에는 ‘Needs attention’이 표시됩니다. `heading-level`는 페이지 구조에서 제목의 수준이며 `2`~`6`로 지정합니다.

:::example {id="smart-components/list-attention/heading" label="기본 제목과 사용자 지정 제목" preview=sandbox}
:::

### 밀도

컨테이너의 `data-sf-density` • [밀도](/ko/guide/size-and-type/density/)

목록에는 자체 크기가 없고 배치한 위치의 밀도를 따릅니다. 페이지 본문은 일반 밀도를 사용하고 사이드바나 요약 영역은 컨테이너에 `data-sf-density="compact"`를 설정하세요. 텍스트, 아이콘, 작업 버튼, 행이 인접 컴포넌트와 함께 작아집니다.

:::example {id="smart-components/list-attention/sizes" label="일반 밀도와 조밀한 밀도" preview=sandbox}
:::

## 상태

### 문제가 없을 때

`empty`, `empty-text` • 기본값 `none` • [참조 문서](#속성)

빈 목록에 `empty="none"`를 지정하면 아무것도 표시하지 않습니다. `empty="line"`는 체크 표시 한 줄에 ‘모두 정상’ 또는 `empty-text`의 텍스트를 차분하게 표시합니다.

:::example {id="smart-components/list-attention/empty" label="문제가 없을 때" preview=sandbox}
:::

## 동작

### 순서

문제는 오류, 경고, 정보, 성공 순서이며 같은 상태 안에서는 호스트의 순서를 따릅니다. 호스트는 요소의 `data-status` 속성으로 표시된 가장 심각한 상태를, `data-empty`로 목록이 비었는지 확인할 수 있습니다.

열 너비가 360px보다 좁으면 작업을 텍스트 아래에 놓습니다.

### 작업과 이벤트

작업 링크를 누르면 `{id, status, href}`를 담은 `sf-list-attention-navigate`를 보냅니다. 라우터를 사용하는 페이지는 이벤트를 취소하고 직접 이동할 수 있습니다. 취소하지 않으면 브라우저가 `href`로 이동합니다. 보조 키를 누르고 클릭하거나 가운데 버튼으로 클릭하면 다른 위치에서 링크를 열고 요청을 보내지 않습니다.

작업 버튼을 누르면 `{action, scope, ids, id, status}`를 담은 `sf-list-attention-apply`를 보냅니다. `action`는 작업의 `event`, `scope`는 `entry`, `ids`는 `[id]`입니다. 호스트가 작업을 수행하고 목록을 다시 지정합니다. 첫 예제에서는 두 링크의 기본 동작을 취소해 로그에 남기고 ‘다시 시작’을 누르면 목록에서 문제를 제거합니다.

```js
const list = document.querySelector('sf-list-attention');
list.addEventListener('sf-list-attention-apply', async (event) => {
  await restartSite(event.detail.id);
  list.items = await loadProblems();
});
```

## 접근성

- 목록은 자체 제목으로 이름을 지정한 페이지 영역이며 문제들은 목록으로 구성됩니다.
- 각 문제는 제목 앞에 ‘오류: …’처럼 상태를 텍스트로 표시하므로 아이콘 외에도 상태를 파악할 수 있습니다.
- `Tab`로 각 작업에 순서대로 이동합니다. `Enter`로 링크를 열고 `Enter` 또는 `스페이스`로 버튼을 누릅니다.
- 목록은 포커스를 가져오거나 새 문제를 자동으로 읽지 않습니다. 새 문제를 소리로 알려야 할 때는 호스트가 안내를 제공합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `label` | 문자열 | — | — | 제목입니다. 생략하면 페이지 언어에 해당하는 ‘확인 필요’ 또는 ‘Needs attention’을 사용합니다. 옆에 심각도별 요약 배지를 표시합니다. |
| `heading-level` | 정수 | `3` | 2~6 | 페이지 구조에서의 제목 수준입니다. |
| `frame` | 문자열 | `card` | `card`, `none` | `card`(기본값)는 목록을 카드로 표시합니다. 가는 테두리와 둥근 모서리를 사용하며 머리글과 바닥글이 카드의 띠를 이룹니다. `none`는 카드 없이 행을 페이지 텍스트의 가장자리에 맞춥니다. |
| `triage` | 예/아니요 | 아니요 | — | 각 문제의 ‘⋯’ 메뉴에 ‘하루 미루기’, ‘일주일 미루기’가 있고 권한이 있으면 ‘다시 알리지 않기’도 표시됩니다. 선택하면 `snooze {id, until}` 또는 `dismiss {id}`를 요청한 뒤 항목을 미루고 알림의 ‘되돌리기’ 버튼은 `undo`를 보냅니다. `help`가 있는 문제는 이 설정 없이도 ‘검사 자세히 보기’만 있는 메뉴가 표시됩니다. |
| `dismissible` | 예/아니요 | 아니요 | — | ‘다시 알리지 않기’ 권한입니다. 페이지에서만 부여할 수 있습니다. 항목의 `dismissible: false`는 해당 항목의 권한을 제거할 수 있지만 `dismissible: true`로 부여할 수는 없습니다. |
| `checked-at` | 문자열 | 비어 있음 | — | 마지막 검사 시각입니다(ISO 일시 또는 밀리초). 하단에 ‘5분 전 검사’, ‘14:05 검사’, ‘11월 9일 14:05 검사’처럼 표시하고 ‘다시 검사’ 버튼은 `recheck`를 보냅니다. 빈 행에는 ‘모두 정상 · 검사 시각 …’이 표시됩니다. |
| `limit` | 정수 | `5` | 0 이상 | 표시할 최대 행 수입니다. 나머지는 ‘전체 문제(N)’(`more-href`) 또는 현재 위치의 ‘모두 표시(N)’로 엽니다. `0`는 모든 행을 표시합니다. 그룹 모드에서도 항상 모든 행을 표시합니다. |
| `more-href` | 문자열 | 비어 있음 | — | 전체 문제 페이지입니다. 하단의 ‘전체 문제(N)’가 해당 페이지로 연결되며 누르면 취소 가능한 `all {href}` 요청을 보냅니다. |
| `group` | 문자열 | `none` | `none`, `severity` | `severity`는 전체 검사 페이지 형태입니다. ‘오류’, ‘경고’, ‘권장 사항’ 그룹은 펼쳐지고 ‘통과’는 접힙니다. 영향받은 객체 수가 같은 열에 정렬되며 검사 시각은 머리글에 표시됩니다. |
| `empty` | 문자열 | `line` | `none`, `line` | 항목이 없을 때 `line`(기본값)는 머리글과 체크 표시가 있는 한 줄의 `empty-text`를 표시합니다. `checked-at`가 있으면 뒤에 ‘· 검사 시각 …’과 ‘다시 검사’가 나타납니다. `none`는 아무것도 표시하지 않고 공간도 차지하지 않습니다. |
| `empty-text` | 문자열 | — | — | `empty="line"`일 때 표시할 문구입니다. 생략하면 러시아어 페이지는 ‘모두 정상’에 해당하는 러시아어, 그 밖의 페이지는 ‘All is well’을 사용합니다. |
| `items` | 목록 | `[]` | — | 사람이 확인할 문제 목록으로 각 문제는 `{id, status error\|warning\|info\|success, title, text?, object?: {label, href?}, since?, source?, affected?, help?, dismissible?, action?: {label, href} 또는 {label, event}}`입니다. `object`는 대상(`href`가 포함된 링크), `since`는 발생 시각(ISO 일시 또는 밀리초이며 행에 지속 시간을 표시), `source`는 출처 섹션이나 검사, `affected`는 영향받은 객체 수(그룹 모드의 열), `help`는 ‘⋯’ 메뉴의 검사 도움말 링크입니다. `dismissible: false`는 해당 항목에서 ‘다시 알리지 않기’를 제거합니다. 권한은 애플리케이션의 `dismissible`만 부여하고 항목은 제거만 할 수 있습니다. 속성 또는 서버가 출력한 JSON 블록으로 전달하며 문제가 생기거나 해소되면 앱이 전체 목록을 갱신합니다. 심각도(`error`, `warning`, `info`, `success`) 순으로 정렬하고 상태 안에서는 `since`가 지정된 오래된 문제부터 표시한 뒤 나머지는 앱의 순서를 따릅니다. `id` 또는 `title`가 없는 항목은 생략합니다. 그 밖의 상태는 `info`로 처리합니다. |
| `passed` | 목록 | `[]` | — | 그룹 모드의 ‘통과’ 항목입니다. 통과한 검사를 문자열 또는 `{id?, title, text?}`로 전달하면 문제들 뒤의 접힌 그룹에 표시됩니다. |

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
| `sf-list-attention-navigate` | `{ id: string, status: string, href: string, part: string }` | 사용자가 항목의 작업 링크(`action` 부분), 대상 링크(`object` 부분), 또는 ‘⋯’ 메뉴의 ‘검사 자세히 보기’(`help` 부분)를 눌렀습니다. 이벤트에는 `{id, href}`가 포함됩니다. 페이지가 요청을 취소하고 라우터로 이동하거나 취소하지 않으면 브라우저가 `href`로 이동합니다. 보조 키 또는 가운데 버튼으로 클릭하면 별도 위치에서 링크를 열고 요청을 보내지 않습니다. |
| `sf-list-attention-apply` | `{ action: string, scope: string, ids: array, id: string, status: string }` | 사용자가 문제의 작업 버튼(`href`가 없는 작업)을 눌렀습니다. `action`는 작업의 `event`, `ids`는 문제의 `id`입니다. 호스트는 작업을 다시 시작하거나 창을 여는 등 실제 동작을 수행한 뒤 목록을 다시 지정합니다. |
| `sf-list-attention-snooze` | `{ id: string, until: string }` | ‘⋯’ 메뉴에서 ‘하루 미루기’ 또는 ‘일주일 미루기’를 선택했습니다. `until`는 하루 또는 7일 후의 ISO 시각입니다. 요청을 취소하면 변경 사항이 없고 승인하면 즉시 미룬 뒤 ‘되돌리기’가 있는 알림을 표시합니다. 앱이 선택을 저장하고 기간이 끝날 때까지 항목을 목록에서 제외합니다. |
| `sf-list-attention-dismiss` | `{ id: string }` | 사용자가 ‘다시 알리지 않기’를 선택했습니다(`dismissible` 권한이 있을 때만 가능). 요청을 취소하면 아무것도 바뀌지 않고 승인하면 항목을 숨기고 ‘되돌리기’ 알림을 표시합니다. 앱이 선택을 저장합니다. |
| `sf-list-attention-undo` | `{ id: string, action: string }` | 사용자가 미루기 또는 알림 거부 메시지에서 ‘되돌리기’를 눌렀습니다(`action`는 `snooze` 또는 `dismiss`). 항목이 목록에 복원되며 앱은 저장한 선택을 삭제합니다. |
| `sf-list-attention-recheck` | 빈 객체 | 사용자가 ‘다시 검사’를 눌렀습니다(`checked-at`가 있으면 표시되는 버튼). 앱이 검사를 시작하고 `items` 및 `checked-at`를 갱신합니다. |
| `sf-list-attention-all` | `{ href: string }` | 사용자가 ‘전체 문제(N)’를 눌렀습니다. `more-href`가 있으면 링크이며 먼저 요청을 보냅니다(라우터가 취소할 수 있음). 없으면 ‘모두 표시(N)’가 되며 요청이 취소되지 않을 때 같은 위치에 모든 행을 표시합니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-list-attention>`, 계약 `smart.list-attention` 버전 `1.4.5` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 페이지 영역으로 읽고 컴포넌트가 이름을 지정합니다. Tab은 각 항목의 대상 링크, 작업, ‘⋯’를 차례대로 거쳐 하단의 ‘다시 검사’와 ‘전체 문제’로 이동합니다. Enter로 링크를 열고 Enter 또는 스페이스로 버튼을 실행합니다. ‘⋯’ 메뉴에서는 방향키로 항목을 이동하고 Enter로 선택하며 Escape로 닫고 포커스를 돌려보냅니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-attention` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-attention` |

## 함께 보기

- [알림 배너](/ko/smart/feedback/alert-bar/) — 즉시 조치가 필요한 상태를 헤더 위에 표시.
- [알림](/ko/smart/feedback/alert/) — 본문 안에 표시하는 단일 메시지.
- [빈 상태](/ko/smart/feedback/empty-state/) — 데이터가 없을 때 표시할 내용.
- 레시피: [‘타일형 개요’](/ko/recipes/notify/dashboard/)
