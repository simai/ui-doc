---
title: "태그 그룹"
description: "태그 행에 Tab으로 한 번에 접근하고 방향키와 Delete를 사용합니다. 넘치는 태그는 ‘+N’으로 열며 필터 하나 또는 여러 개를 선택할 수 있습니다."
---

# 태그 그룹

:badge[sf-tag-group]{variant=outline scheme=on-surface size=1/2} :badge[1.2.2]{variant=outline scheme=on-surface size=1/2}

태그 그룹은 제거할 수 있는 선택값, 목록 위의 필터, 표 셀이나 카드의 태그, 문서 태그 등 [태그](/ko/smart/content/tags/)를 한 행에 모읍니다. 그룹이 간격, ‘+N’이 있는 한 줄 배치, 키보드 조작, 스크린 리더용 목록 역할을 처리하므로 페이지는 태그만 작성합니다. 2~5개 옵션 중 하나를 고르는 경우에는 [세그먼트 컨트롤](/ko/smart/actions/segmented/)를 사용하세요.

## 예제

닫기 버튼이나 `Delete` 키로 도시를 제거해 보세요. 그룹이 알리면 페이지가 태그를 제거합니다. JavaScript 탭에서 코드를 확인할 수 있습니다.

:::example {id="smart-components/tag-group/overview" label="선택한 도시" log="sf-tag-close" log_console=true log_open=false}
:::

## 마크업

그룹 안에는 페이지에서 작성한 일반 `<sf-tag>`가 들어갑니다. 그룹은 태그를 다시 그리거나 이동하지 않고 행에 이름을 붙이고 배치합니다.

```html
<sf-tag-group aria-label="도시">
  <sf-tag kind="default" closable text="모스크바" close-label="모스크바 제거"></sf-tag>
  <sf-tag kind="default" closable text="카잔" close-label="카잔 제거"></sf-tag>
</sf-tag-group>
```

- `aria-label`는 스크린 리더에서 읽을 행 이름입니다. 어떤 태그를 모았는지 설명하세요.
- 태그는 페이지에서 제거합니다. 닫기 버튼이나 `Delete`를 누르면 태그가 `sf-tag-close` 이벤트를 보내며 페이지가 요소를 제거합니다.

```js
group.addEventListener('sf-tag-close', (event) => event.target.remove());
```

## 변형

### 레이아웃

`layout` • 기본값 `row` • [참조 문서](#속성)

| 값 | 사용 시점 |
|:---|:---|
| `row` | 필터, 표 셀, 카드에서는 한 줄로 배치합니다. 태그는 줄어들지 않으며 공간이 부족한 태그는 숨기고 맨 끝에 ‘+N’을 표시합니다. 첫 번째 태그는 항상 보입니다. |
| `wrap` | 양식에서는 모든 태그를 표시하고 다음 줄로 줄바꿈합니다. |

태그 사이의 가로 및 세로 간격은 4px입니다. ‘+N’을 누르면 숨긴 태그가 있는 패널이 열립니다. 닫기 버튼과 체크박스는 원래 행에서와 동일하게 작동합니다.

:::example {id="smart-components/tag-group/layout" label="한 줄과 줄바꿈"}
:::

### 필터 선택

`selection` • 기본값 `none` • [참조 문서](#속성)

필터 태그(`kind="checkbox"`)에서는 그룹이 선택 상태를 관리합니다.

| 값 | 사용 시점 |
|:---|:---|
| `none` | 각 태그가 독립적으로 동작하며 그룹에서 선택 상태를 관리하지 않습니다. |
| `one` | 필터 하나만 선택합니다. 태그를 선택하면 다른 선택이 해제되고 다시 누르면 해당 선택도 해제됩니다. |
| `many` | 필터를 자유롭게 조합해 선택합니다. |

태그는 `key`로 식별하고 값이 없으면 텍스트를 사용합니다. `selected`는 선택한 태그의 키(`many`이면 첫 번째), `selectedIds`는 선택한 모든 키를 행 순서대로 담습니다. 사용자가 선택하면 `detail`에 `{ids, id, selected}`가 담긴 `sf-tag-group-select` 이벤트를 보냅니다. 전체 선택값, 누른 태그, 해당 태그의 새 선택 상태가 포함됩니다.

:::example {id="smart-components/tag-group/selection" label="단일 및 다중 필터" log="sf-tag-group-select" log_console=true log_open=false}
:::

## 동작

### 키보드

행은 `Tab`로 한 번에 접근합니다. 마지막으로 포커스했던 태그가 포커스 순서에 포함됩니다.

| 키 | 동작 |
|:---|:---|
| `←`, `→` | 이전 또는 다음 태그와 ‘+N’으로 이동합니다. 오른쪽에서 왼쪽으로 읽는 페이지는 방향이 반대입니다 |
| `Home`, `End` | 첫 태그와 마지막 태그로 이동합니다 |
| `Delete`, `Backspace` | 제거 가능한 경우 포커스된 태그를 제거하고 인접 태그로 포커스를 옮깁니다 |
| `Enter`, `Space` | 태그를 눌러 필터를 선택하거나 ‘+N’을 엽니다 |
| `Escape` | ‘+N’ 패널을 닫고 ‘+N’으로 포커스를 돌려보냅니다 |

## 접근성

- 그룹은 목록(`role="list"`)이고 태그는 각각 목록 항목입니다. `aria-label`로 ‘선택한 도시’, ‘주문 필터’와 같은 목록 이름을 지정하세요.
- 닫기 버튼의 기본 이름인 ‘제거’에는 태그 이름이 없습니다. 스크린 리더에서 버튼을 구분하도록 각 태그에 `close-label`를 ‘모스크바 제거’처럼 지정하세요.
- `Delete` 또는 `Backspace`로 태그를 제거하고 인접 태그로 포커스를 옮깁니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `layout` | 문자열 | `row` | `row`, `wrap` | `row`는 필터, 표 셀, 카드에서 한 줄로 배치합니다. 넘치는 태그는 숨겨지고 ‘+N’을 누르면 팝업 패널에 표시됩니다. `wrap`는 양식에서 모든 태그를 표시하고 줄바꿈합니다. |
| `selection` | 문자열 | `none` | `none`, `one`, `many` | 필터 태그(`kind="checkbox"`)에서 `none`는 독립적 동작, `one`는 단일 선택(선택 시 다른 태그가 해제되며 현재 태그도 해제 가능), `many`는 다중 선택입니다. `one`와 `many`에서는 `sf-tag-group-select` 이벤트로 선택을 알립니다. |
| `selected` | 문자열 | 비어 있음 | — | 선택한 태그의 키입니다(`key` 또는 텍스트). `selection="many"`에서는 첫 번째 선택값입니다. 할당하면 해당 태그를 선택하고 나머지 선택을 해제합니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 목록과 함께 읽을 행의 접근 가능한 이름입니다. ‘도시’, ‘필터’처럼 내용을 설명하는 이름을 권장합니다. 대신 `aria-labelledby`로 제목에서 이름을 가져올 수 있습니다. |
| `selected-ids` | 목록 | `[]` | — | 행 순서로 정렬한 선택 태그의 키입니다. 값을 쓰면 해당 태그만 선택합니다(`selection="one"`에서는 첫 번째만 선택). |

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
| `sf-tag-group-select` | `{ ids: array, id: any, selected: boolean }` | 사용자가 행의 필터 태그를 선택하거나 해제했습니다(`selection` `one` 또는 `many`). `ids`는 전체 선택값, `id`는 누른 태그, `selected`는 해당 태그의 새 선택 상태입니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-tag-group>`, 계약 `smart.tag-group` 버전 `1.2.2` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 목록으로 읽습니다. 레이블 또는 `aria-label`를 권장합니다. Tab으로 행에 한 번 접근합니다. 좌우 방향키로 태그 및 ‘+N’ 사이를, Home과 End로 행의 양 끝을 이동합니다. 제거 가능한 태그에서 Delete 또는 Backspace로 제거하면 인접 태그로 포커스가 옮겨갑니다. ‘+N’에서 Enter 또는 스페이스로 숨긴 태그를 열고 Escape로 닫습니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tag-group` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tag-group` |

## 함께 보기

- [태그](/ko/smart/content/tags/) — 개별 태그의 모양, 크기, 체크박스, 제거 동작.
- [세그먼트 컨트롤](/ko/smart/actions/segmented/) — 2~5개 옵션 중 하나를 버튼으로 선택.
- [팝오버](/ko/smart/overlays/popover/) — ‘+N’으로 숨긴 태그를 표시하는 패널.
