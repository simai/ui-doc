---
title: "일괄 액션"
description: "목록에서 항목을 선택하면 선택 수, 일괄 작업, 필터 결과 전체 선택, 위험 작업 확인, 처리 결과를 표시하는 작업 막대입니다."
---

# 일괄 액션

:badge[sf-bulk-actions]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

항목을 선택하면 ‘N개 선택됨’, 최대 세 개의 작업 버튼, 나머지 작업을 담은 ⋯ 메뉴, 선택 해제 버튼이 나타납니다. 표, 카드, 갤러리, 트리, 일반 목록에 같은 막대를 사용합니다. 선택 관리와 작업 실행은 목록이 담당하고 막대는 선택 상태, 위험 작업 확인과 결과를 표시합니다.

## 예제

주문을 여러 개 선택하고 작업을 실행해 보세요. ‘보관’은 알림에서 취소할 수 있으며 ⋯ 메뉴의 ‘삭제’는 먼저 확인을 요청합니다. 코드는 JavaScript 탭에서 볼 수 있습니다.

:::example {id="smart-components/bulk-actions/overview" label="주문 선택과 일괄 작업" preview=sandbox log="sf-bulk-actions-action sf-bulk-actions-undo sf-bulk-actions-clear" log_console=true log_open=false}
:::

## 마크업

목록 뒤에 막대를 두고 선택 개수를 전달합니다.

```html
<sf-bulk-actions count="2" page-count="12" total="240"></sf-bulk-actions>
```

- `count`은 현재 선택한 수입니다. `0`이면 막대가 숨겨집니다. 목록이 선택을 변경할 때마다 이 값을 갱신합니다.
- `page-count`은 현재 화면에 보이는 수, `total`는 필터와 일치하는 전체 수입니다. 현재 페이지를 모두 선택했고 전체 결과가 더 많으면 ‘240개 모두 선택’을 제안합니다.
- `count-text`은 ‘N개 선택됨’을 대체할 문구입니다(예: ‘3개 선택됨 · 하위 항목 포함 48개’).
- `actions`은 작업 목록입니다. 스크립트에서 프로퍼티로 지정하거나 `<script type="application/json" data-sf-settings>` 설정 블록에 넣습니다.

```js
bar.actions = [
  {id: 'publish', text: '게시', icon: 'public', 'done-text': '게시됨'},
  {id: 'archive', text: '보관', icon: 'archive', undo: true},
  {id: 'delete', text: '삭제', icon: 'delete', status: 'danger'},
];
```

| 작업 필드 | 지정하는 내용 |
|:---|:---|
| `id`, `text`, `icon` | 이벤트에서 사용할 작업 키, 레이블, 아이콘입니다. 휴대전화에서는 아이콘만 보이고 아이콘이 없는 작업은 ⋯로 이동합니다. |
| `status: 'danger'` | 위험 작업은 항상 ⋯ 메뉴 마지막에 빨간색으로 표시합니다. 실행하기 전 ‘항목 2개를 삭제할까요?’와 ‘복원할 수 없습니다’를 표시합니다. |
| `confirm` | 작업 전 확인입니다. `true`은 막대 기본 문구를 사용하고 객체를 전달하면 `question`, `accept-text`, `consequence`로 문구를 지정합니다. `false`는 위험 작업의 확인을 생략합니다. |
| `undo: true` | 되돌릴 수 있는 작업은 즉시 실행하고 알림에 ‘실행 취소’를 표시합니다. |
| `done-text` | 결과를 나타내는 단어입니다(예: ‘삭제됨: 5’). 생략하면 ‘완료: 5’입니다. |
| `long` | `true`은 백그라운드 실행, `false`는 레코드 수와 관계없이 막대에서 실행합니다. |
| `min`, `max`, `reason` | 지정한 수의 항목을 선택했을 때만 작업을 사용할 수 있습니다. 이유는 도움말로 표시합니다. |
| `disabled` | 작업이 비활성 상태지만 포커스는 받을 수 있습니다. |
| `priority` | 버튼으로 표시할 우선순위입니다. 숫자가 작을수록 먼저 나오고 `pin`은 항상 첫 번째입니다. 위험 작업은 우선순위와 관계없이 ⋯에 넣습니다. |

## 변형

### 위치

`place` • 기본값 `dock` • [참조 문서](#속성)

| 값 | 사용 시점 |
|:---|:---|
| `dock` | 목록 아래에서 전체 너비를 차지하며 스크롤하면 화면 아래쪽에 고정됩니다. |
| `top` | 목록 위 도구 모음 위치에 기본색 컨테이너로 표시합니다. |
| `float` | 화면 아래쪽 가운데에 배지를 띄웁니다. 목록 아래 전용 행이 없는 갤러리와 카드에 사용합니다. |
| `inline` | 페이지 흐름 안에 일반 행으로 표시합니다. |

목록이 요소를 배치합니다. `dock`과 `inline`는 목록 뒤, `top`은 앞입니다.

:::example {id="smart-components/bulk-actions/place" label="목록 위, 목록 아래 및 일반 행"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`은 버튼과 선택 수의 크기 단계로 `1/2`, `1`, `2`를 지원합니다. 생략하면 일반적으로 목록인 가장 가까운 크기 지정 조상 요소를 따릅니다. 막대 높이는 해당 단계 버튼 높이에 위아래 4px를 더한 값입니다.

:::example {id="smart-components/bulk-actions/sizes" label="세 가지 크기 단계"}
:::

## 상태

### 필터 결과 전체

`all-selected` • [참조 문서](#속성)

현재 페이지를 모두 선택해 `count`과 `page-count`가 같고 `total`이 더 크면 ‘240개 모두 선택’을 표시합니다. 휴대전화에서 한 줄에 들어가지 않으면 ⋯에 둡니다. 누르면 ‘240개 모두 선택됨’을 알리고 `all-selected`를 지정하며 다음 작업에 `scope: 'all'`가 전달됩니다. ‘이 페이지만(12개)’ 또는 다른 선택 변경으로 화면 범위에 복귀합니다. 100개를 초과하면 백그라운드로 실행하고 막대는 잠시 진행 사실을 표시한 뒤 알림이 결과를 전달합니다.

:::example {id="smart-components/bulk-actions/all" label="모두 선택 240" log="sf-bulk-actions-select-all sf-bulk-actions-select-page sf-bulk-actions-action" log_console=true log_open=false}
:::

### 진행 상황과 결과

`progress()`, `result()` • [참조 문서](#메서드)

짧은 작업은 막대에서 처리합니다. `progress({done, total})`로 ‘12개 중 4개 처리 중’을 표시하고 결과가 나올 때까지 작업을 비활성화합니다. `result({id, ok, failed})`로 결과를 전달합니다. 모두 성공하면 선택 수 자리에 ‘삭제됨: 5’를 4초간 표시합니다. 실패가 있으면 ‘12개 중 10개 완료 · 2개 실패’와 함께 ‘자세히’로 실패 항목 및 사유를 열고 ‘2개 다시 시도’로 재요청합니다. 목록은 실패 항목을 선택한 채로 둡니다.

:::example {id="smart-components/bulk-actions/result" label="게시: 페이지 두 개 실패" log="sf-bulk-actions-action" log_console=true log_open=false}
:::

## 동작

### 작업 이벤트

사용자가 작업을 선택하면(확인이 있으면 승인 뒤) `{id, scope, count, long}`와 함께 `sf-bulk-actions-action`을 보냅니다. `scope`은 `selection`(선택 항목) 또는 `all`(필터 결과 전체)이고 `long`은 백그라운드 실행 여부입니다. 목록이 작업을 실행하고 `result()`로 응답합니다.

```js
bar.addEventListener('sf-bulk-actions-action', async (event) => {
  const {id, scope, count} = event.detail;
  const answer = await orders.run(id, scope);
  bar.result({id, ok: answer.ok, failed: answer.failed});
});
```

이벤트를 취소하면(`preventDefault()`) 작업이 승인되지 않은 것으로 처리하고 되돌릴 수 있는 작업의 알림도 표시하지 않습니다.

### 결과가 표시되는 곳

- **짧은 작업**의 결과는 막대의 ‘N개 선택됨’ 자리에 표시합니다.
- **긴 작업**(100개 초과 또는 `long: true`)은 백그라운드에서 실행하고 결과를 팝업 알림으로 전달합니다. 오류 알림은 닫을 때까지 남으며 ‘자세히’를 제공합니다. 진행 상황은 [실행 진행 상황](/ko/smart/feedback/progress-run/)에서 표시합니다. 100개를 넘으면 `progress()`은 거부됩니다.
- **되돌릴 수 있는 작업**은 ‘실행 취소’ 알림으로 성공을 한 번만 알립니다. 누르면 `sf-bulk-actions-undo` 이벤트가 발생하고 목록이 항목을 복원합니다.
- 모든 작업의 **실패**는 `SF.notify`을 통해 `source: 'sf-bulk-actions'`을 담은 `sf-notification` 이벤트로 전달되어 제품의 알림 센터에 기록됩니다.

### 선택 해제

닫기 버튼과 `Escape`은 `reason`(`button`, `escape` 또는 `api`)을 담은 `sf-bulk-actions-clear`를 보냅니다. 목록이 선택을 해제하고 `count="0"`을 기록합니다. `Escape`은 포커스가 목록이나 막대에 있고 메뉴, 창, 입력 필드에서 처리하지 않을 때 동작합니다. 코드에서는 `clear()`를 사용합니다.

### 외형

공개 변수는 `--sf-bulk-actions-background`, `--sf-bulk-actions-border-color`, `--sf-bulk-actions-color`, `--sf-bulk-actions-gap`, `--sf-bulk-actions-radius`입니다.

## 접근성

- 막대는 ‘선택 항목 작업’이라는 이름을 가진 영역(`role="region"`)입니다. `label`로 이름을 바꿉니다.
- 일반 `Tab` 순서로 ‘모두 선택’, 작업, ⋯, 닫기 버튼이 배치됩니다. `Enter` 또는 스페이스바로 누릅니다.
- 행을 선택해도 포커스가 막대로 이동하지 않습니다. 확인 창을 닫으면 이를 연 요소로, 메뉴를 닫으면 ⋯로 돌아갑니다.
- 선택이 안정된 뒤 스크린 리더가 ‘3개 선택됨’, ‘240개 모두 선택됨’, ‘선택 해제됨’과 진행 상황 및 결과를 정중하게 읽습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `count` | 정수 | `0` | 0 이상 | 선택한 레코드 수입니다. 0이면 막대를 숨기되 라이브 영역은 남아 ‘선택 해제됨’을 읽습니다. 앱이 선택을 관리하고 변경할 때마다 이 값을 갱신합니다. |
| `page-count` | 정수 | `0` | 0 이상 | 현재 페이지에 표시한 행 수입니다. `count`과 같고 `total`가 더 크면 ‘N개 모두 선택’을 제안합니다. 0은 미정으로 제안을 표시하지 않습니다. |
| `total` | 숫자 | — | 0 이상 | 필터와 일치하는 전체 레코드 수입니다. 생략하거나 0이면 알 수 없음(커서 목록)으로 처리해 ‘N개 모두 선택’을 표시하지 않습니다. |
| `all-selected` | 예/아니요 | 아니요 | — | 필터에 맞는 레코드가 모두 선택된 상태입니다. 카운터에는 ‘240개 모두 선택됨’이 표시되고 선택 옵션이 ‘이 페이지만(12개)’으로 바뀝니다. 작업은 `scope: all`로 전달됩니다. `row`에서는 ‘선택 해제’로 전체 선택을 취소할 수 있습니다. ‘N개 모두 선택’으로 이 상태를 설정하고, ‘이 페이지만’을 선택하거나 선택을 해제하거나 `count`와 `page-count`가 달라지면 상태가 해제됩니다. |
| `count-text` | 문자열 | 비어 있음 | — | ‘N개 선택됨’ 대신 표시할 문구입니다. 예를 들어 트리에서 ‘3개 선택됨 · 하위 항목 포함 48개’를 표시합니다. 비우면 기본 문구를 사용합니다. |
| `place` | 문자열 | `dock` | `dock`, `top`, `float`, `inline`, `row` | `dock`은 목록의 전체 너비를 차지하며 스크롤 중 하단에 고정됩니다. `top`은 기본 컨테이너의 도구 모음을 대체합니다. `float`은 창 하단 중앙에 배치하며, `inline`은 일반 흐름에 행으로 배치합니다. `row`는 보기 행 아래에 높이가 같고 배경이 있는 별도 행을 표시합니다. 닫기 버튼이 맨 앞에 오고 카운터 바로 뒤에 작업이 배치되며 선택 옵션은 항상 표시됩니다. 스크롤 중에는 고정된 앱 헤더 아래에 위치하며 결과는 알림으로 표시됩니다. 요소를 `dock`과 `inline`에서는 목록 뒤에, `top`에서는 목록 앞에 놓습니다. `row`에서는 목록 헤더의 보기 행 아래 또는 목록 바로 앞에 놓습니다. |
| `size` | 문자열 | `1` | `1/2`, `1`, `2` | 버튼과 선택 수의 크기 단계입니다. 높이는 해당 컨트롤 높이와 위아래 `space-1/4`을 합한 값입니다(`1/2`는 42px, `1`은 50px). 생략하면 크기가 지정된 가장 가까운 조상(일반적으로 목록), 없으면 `1`를 따릅니다. |
| `label` | 문자열 | — | — | 영역 이름입니다. 비우면 ‘선택 항목 작업’입니다. |
| `actions` | 목록 | `[]` | — | 선택 항목 작업을 너비에 따라 최대 세 개의 레이블 있는 외곽선 버튼으로 표시합니다(휴대전화에서는 아이콘 버튼 하나). 나머지는 페이지 공통 메뉴 ⋯(`SF.menu.open`)로 이동하고 위험 작업은 항상 맨 끝에 둡니다. |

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
| `progress(args: object)` | 객체 | 짧은 작업의 진행 막대 위에 ‘12개 중 4개 처리 중’ 또는 ‘&lt;텍스트&gt;: 4 / 12’를 표시합니다. `done`가 `total`에 도달하거나 `result()`을 받을 때까지 작업은 비활성화됩니다. 100개 초과이면 `{reason: long}`로 거부합니다. 이런 작업은 백그라운드에서 실행해 결과는 알림으로 보내고 진행 상황은 앱의 `sf-progress-run`으로 표시합니다. `total`이 없으면 `{reason: invalid}`로 거부합니다. |
| `result(args: object)` | 객체 | 처리 결과입니다. 실패 목록은 `[{id, text, reason}]`입니다. 짧은 작업이 모두 성공하면 선택 수 자리에 작업의 `done-text`를 사용해 ‘삭제됨: 5’ 또는 기본 ‘완료: 5’를 4초간 표시한 뒤 복귀합니다. 그사이 선택이 비어도 됩니다. 실패가 있으면 ‘12개 중 10개 완료 · 2개 실패’, ‘자세히’(대화상자의 실패 목록), ‘2개 다시 시도’를 표시합니다. 앱은 실패 항목을 선택한 채로 유지하며 선택 변경 시 결과를 숨깁니다. 긴 작업(이벤트의 `long`)은 성공 또는 ‘자세히’가 있는 지속되는 오류 알림을 표시합니다. 실패는 항상 알림에도 기록됩니다(`SF.notify`에서 온 `sf-notification`와 `source` `sf-bulk-actions`). 짧은 작업의 실패는 이미 막대에 있으므로 팝업으로 중복 표시하지 않습니다. 되돌릴 수 있는 작업의 성공은 ‘실행 취소’ 알림만 표시합니다. |
| `clear()` | 객체 | 닫기 버튼처럼 `{reason: api}`와 함께 `clear`을 보냅니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-bulk-actions-action` | `{ id: any, scope: "selection" \| "all", count: number, long: boolean }` | 사용자가 작업을 선택했습니다. 확인이 있으면 승인 뒤 발생합니다. 앱이 선택 항목 또는 필터 결과 전체에 적용하고 `result()`로 결과를 전달합니다. 이벤트를 취소하면 작업이 승인되지 않아 되돌릴 수 있는 작업의 알림이 나타나지 않습니다. |
| `sf-bulk-actions-undo` | `{ id: any, scope: "selection" \| "all", count: number }` | 사용자가 알림에서 ‘실행 취소’를 눌렀습니다. 앱이 레코드를 복원합니다. |
| `sf-bulk-actions-select-all` | `{ total: number, count: number }` | ‘N개 모두 선택’을 눌러 필터 결과 전체를 선택했습니다(`all-selected` 설정). |
| `sf-bulk-actions-select-page` | `{ count: number }` | ‘이 페이지만’을 눌러 화면에 보이는 레코드만 선택했습니다(`all-selected` 해제). |
| `sf-bulk-actions-clear` | `{ count: number, scope: "selection" \| "all", reason: "button" \| "escape" \| "api" }` | × 또는 Escape를 누르거나 페이지가 `clear()`를 호출했습니다. 앱은 선택을 해제하고 `count`에 0을 기록합니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-bulk-actions>`, 계약 `smart.bulk-actions` 버전 `1.4.1` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 페이지 영역으로 읽히며 레이블 또는 `aria-label`이 필요합니다. Tab은 전체 선택 제안, 각 작업, ⋯, 닫기 버튼을 순서대로 탐색하고 Enter 또는 스페이스바는 버튼을 누릅니다. 목록이나 막대 안의 Escape는 메뉴, 창 또는 입력 필드가 포커스를 사용 중이 아닐 때 선택을 해제합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/bulk-actions` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-bulk-actions` |

## 함께 보기

- [목록](/ko/smart/content/list/)은 사용자가 선택하는 행입니다.
- [페이지네이션](/ko/smart/navigation/pagination/)은 선택 범위가 나뉘는 목록 페이지입니다.
- [확인](/ko/smart/actions/confirm/)은 제자리에서 작업을 확인하는 데 사용합니다.
- [실행 진행 상황](/ko/smart/feedback/progress-run/)은 긴 백그라운드 작업의 진행 상황을 표시합니다.
