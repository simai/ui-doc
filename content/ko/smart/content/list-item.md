---
title: "목록 행"
description: "드롭다운 옵션과 일반 목록 행을 구성합니다. 레이블, 둘째 줄, 선택, 순서 변경을 지원합니다."
---

# 목록 행

:badge[sf-list-item]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

목록 행은 [드롭다운 목록](/ko/smart/navigation/dropdown/)의 옵션 하나를 구성합니다. 값과 레이블을 지정하고 텍스트, 아이콘, 체크박스, 아바타 또는 색상 표시로 꾸밀 수 있습니다. 목록, 포커스, 선택 및 폼 값은 드롭다운이 관리합니다. 같은 행을 관리 화면, 채팅, 편집기의 일반 목록에서도 사용할 수 있습니다. 둘째 줄, 선택, 키보드 탐색 및 `sf-sortable`에서의 순서 변경은 [목록 행](#목록-행)을 참고하세요.

## 예제

:::example {id="smart-components/list-item/overview" label="아이콘과 색상이 있는 항목" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

## 마크업

`<sf-list-item>`을 `<sf-dropdown>`의 직접 자식으로 두세요. 옵션에는 레이블 `text`과 프로그램에서 읽을 값 `value`가 필요합니다.

```html
<sf-dropdown name="owner" label="담당자" placeholder="담당자를 선택하세요">
  <sf-list-item value="anna" kind="avatar" text="안나 벨로바" avatar-image-url="/team/anna.jpg"></sf-list-item>
  <sf-list-item value="ivan" kind="avatar" text="박지훈" avatar-image-url="/team/ivan.jpg"></sf-list-item>
</sf-dropdown>
```

드롭다운은 첫 렌더링 전에 옵션의 속성을 읽어 목록을 구성합니다. `value`은 폼과 드롭다운의 `change` 이벤트에 전달되는 값입니다. `value`이 없으면 `text`가 값이 됩니다. `text`는 화면에 보이는 레이블이자 옵션의 접근성 이름입니다. `group`은 연속된 옵션을 한 제목 아래 묶습니다.

드롭다운 밖에서 `interactive`과 `sortable-item`이 없는 항목은 정적인 행으로 표시됩니다. 별도 역할이나 포커스가 없고 클릭에 반응하지 않으므로 버튼, 링크, 독립된 체크박스로 사용할 수 없습니다.

## 변형

### 행 모양

`kind`, `text`, `icon` • [참조 문서](#속성)

`kind` 속성으로 행 모양을 지정합니다.

- `text`은 레이블만 표시하는 기본 모양입니다.
- `icon`은 레이블 앞에 `icon`의 아이콘을 표시합니다.
- `checkbox`는 선택 상태를 반영하는 체크박스입니다.
- `avatar`는 `avatar-image-url`의 아바타를 표시하고 `avatar-title`의 레이블을 사용합니다. 기본값은 `text`입니다.
- `color`는 색상 표시입니다. `color-class`에 `bg-error`과 같은 배경 유틸리티를 지정하여 색을 정합니다.

드롭다운 안팎에서 모두 `kind` 속성으로 행 모양을 설정합니다.

:::example {id="smart-components/list-item/kinds" label="다섯 가지 행 모양"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`의 크기 단계는 `1/3`, `1/2`, `1`, `2`, `3`입니다. 생략하면 소속 드롭다운의 크기를 따릅니다. 한 줄짜리 행의 높이는 같은 크기 단계의 컨트롤 높이와 같습니다.

:::example {id="smart-components/list-item/sizes" label="크기 범위 1/3 까지 3"}
:::

### 둘째 줄

`supporting`, `text`, `icon` • [참조 문서](#속성)

`supporting` 또는 자식 `slot="supporting"`로 제목 아래에 한 단계 작은 둘째 줄을 추가합니다. 1/3 및 1/2 행에서는 1/3, 1에서는 1/2, 2에서는 1, 3에서는 2입니다. 둘째 줄의 높이만큼 행이 높아집니다. `text`, `icon`, `checkbox` 모양을 지원합니다.

:::example {id="smart-components/list-item/supporting" label="둘째 줄"}
:::

## 상태

### 선택됨

`selected` • [참조 문서](#속성)

`selected`는 로드할 때 옵션을 선택합니다. 일반 목록에서 선택된 행에는 `aria-current="true"`가 설정됩니다.

:::example {id="smart-components/list-item/state-selected" label="선택한 행"}
:::

### 비활성

`disabled` • [참조 문서](#속성)

`disabled`를 지정하면 해당 옵션을 선택할 수 없고 방향키 탐색에서도 건너뜁니다.

:::example {id="smart-components/list-item/state-disabled" label="비활성 행"}
:::

## 동작

### 목록 행

드롭다운 밖의 `<sf-list-item>`은 메일, 대화, 편집기 블록, 레코드 등에 사용하는 일반 목록 행입니다. `leading`, `text`, `trailing` 영역은 드롭다운 옵션과 같습니다. 드롭다운 안에서는 일반 행의 기능이 비활성화되어 옵션의 동작에 영향을 주지 않습니다.

| 속성 | 기능 |
|:---|:---|
| `interactive` | 작업할 수 있는 행입니다. 마우스를 올리거나 키보드 포커스를 주면 시각적으로 표시되며 `selected`과 손 모양 포인터를 사용합니다. 클릭하거나 `Enter`를 누르면 `sf-list-item-open` 이벤트가 발생합니다(`detail: {id, trigger}`, `id`는 `value`). `trailing`의 작업 버튼처럼 행 내부의 컨트롤을 클릭하면 해당 컨트롤이 처리합니다. |
| `sortable-item="<id>"` | 주변 `sf-sortable`의 항목이 됩니다. 콘텐츠 앞에 드래그 손잡이가 나타나고 행 블록에 `data-sf-sortable-item`가 설정됩니다. |
| `pinned` | 움직이지 않는 목록 행입니다. 손잡이가 없고 `sf-sortable`의 항목으로 간주되지 않습니다. 손잡이 자리는 비워 두므로 텍스트는 다른 행과 같은 위치에서 시작합니다. |

:::example {id="smart-components/list-item/rows" label="행" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

### 키보드

**목록당 `Tab` 정지점 하나.** 대화형 행과 이동 가능한 행은 가장 가까운 `sf-sortable`, `[role="listbox"]`, `[role="list"]` 또는 `[data-sf-list]`를 하나의 목록으로 간주합니다. 해당 요소가 없으면 행의 부모를 사용합니다. `Tab`은 마지막으로 포커스를 받은 행, 선택된 행, 첫 번째 행 순으로 진입합니다. 위·아래 방향키와 `Home`, `End`로 이동하며 비활성 행은 건너뜁니다. `trailing` 안의 컨트롤은 독립된 `Tab` 정지점입니다. 목록의 정지점을 하나로 유지하려면 `tabindex="-1"`을 지정하고 행의 컨텍스트 메뉴 등 다른 방법으로도 같은 작업을 제공하세요.

### 행 순서 변경

스페이스바 또는 `Enter`로 행을 집고 방향키로 이동한 뒤 스페이스바 또는 `Enter`로 놓습니다. 다른 목록 항목과 같은 동작입니다. 따라서 이동 가능한 행은 `Enter`으로 활성화되지 않으며 클릭으로 활성화합니다. 손잡이는 마우스를 올리거나 포커스를 준 행에서 보이고 터치 화면에서는 항상 보입니다. 손잡이 자리를 유지해 내용이 밀리지 않습니다. `sf-sortable-move`에 따라 목록을 다시 그리는 호스트는 `sf-list-item` 요소 자체의 순서를 바꿉니다.

## 접근성

- 드롭다운의 각 옵션에는 `role="option"`, `aria-selected`, `aria-disabled`이 설정됩니다. 옵션 이름은 `text`입니다. 레이블이 축약되었거나 모호하면 `aria-label`로 이름을 바꿀 수 있습니다.
- 드롭다운이 키보드 입력을 처리합니다. 방향키로 옵션 사이를, `Home`과 `End`로 처음과 끝으로 이동합니다. `Enter` 또는 스페이스바로 선택하고 `Escape`로 닫습니다.
- 아이콘, 아바타, 색상 표시, 체크박스는 장식이며 별도의 `Tab` 정지점이 아닙니다. 옵션에는 선택이라는 작업 하나만 있어야 하므로 링크, 버튼, 필드를 안에 넣지 마세요.
- 색상 표시만으로 옵션을 구분하지 마세요. 레이블에도 이름을 적으세요.
- 일반 행을 사용할 때 역할은 목록 자체에 부여합니다. 선택된 행은 `aria-current="true"`, 비활성 행은 `aria-disabled="true"`를 받습니다. 키보드 포커스는 행 안쪽 테두리로 표시합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `value` | 문자열 | 비어 있음 | — | 행 ID입니다. 부모 `sf-dropdown`이 읽는 값이자 open 요청으로 전달되는 ID입니다. |
| `kind` | 문자열 | `text` | `text`, `icon`, `checkbox`, `avatar`, `color` | 목록 항목의 모양입니다. 일반 텍스트, 아이콘, 체크박스, 아바타 또는 색상을 사용합니다. |
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 텍스트, 이미지, 높이를 결정하는 행 크기 단계입니다. 한 줄은 같은 단계의 요소 높이이고 두 줄은 다음 단계의 높이입니다. |
| `text` | 문자열 | 비어 있음 | — | 행 제목입니다. |
| `icon` | 문자열 | `person` | — | 아이콘 행 앞에 표시할 Material Symbols 이름입니다. |
| `disabled` | 예/아니요 | 아니요 | — | 행을 비활성 색상으로 표시하고 클릭에 반응하지 않도록 합니다. |
| `color-class` | 문자열 | `bg-tertiary` | — | 색상 행의 표시를 채우는 배경 유틸리티입니다. 예를 들어 bg-success를 사용할 수 있습니다. |
| `avatar-image-url` | 문자열 | 비어 있음 | — | 아바타 행의 이미지입니다. 비어 있으면 대체 모양을 표시합니다. |
| `avatar-title` | 문자열 | 비어 있음 | — | 아바타 행의 제목입니다. 비어 있으면 text를 사용합니다. |
| `supporting` | 문자열 | 비어 있음 | — | 제목 아래에 표시하는 둘째 줄입니다. |
| `interactive` | 예/아니요 | 아니요 | — | 사용자가 작업할 수 있는 행입니다. 소속 목록의 Tab 정지점 하나에 참여하며 클릭하거나 Enter를 눌러 엽니다. |
| `sortable-item` | 문자열 | 비어 있음 | — | 주변 `sf-sortable` 목록에서 사용하는 행 항목의 ID입니다. 드래그 손잡이를 표시합니다. |
| `pinned` | 예/아니요 | 아니요 | — | `sf-sortable` 목록에서 움직이지 않는 행입니다. 손잡이를 숨기고 해당 공간은 유지합니다. |
| `divided` | 예/아니요 | 아니요 | — | 마지막 행을 제외하고 텍스트 시작점에서 행 끝까지 들여쓴 구분선을 그립니다(C148 (4)). 이 속성이 없으면 행 사이에 선을 표시하지 않습니다. |
| `lines` | 문자열 | `1` | `1`, `2` | 말줄임표 앞에 표시할 제목 줄 수입니다. 1 또는 2를 지정합니다. 이름 끝부분이 다른 레코드나 문서에 유용합니다(C148 (5)). 보조 텍스트는 항상 한 줄이며 잘린 제목은 행의 도움말로 표시합니다. |
| `checked` | 예/아니요 | 아니요 | — | 행의 체크박스를 선택합니다. 체크박스 행이나 복수 선택 목록의 옵션에 적용됩니다. selected를 설정해도 선택됩니다. |
| `selected` | 예/아니요 | 아니요 | — | 행이 선택된 상태입니다. 선택된 모양으로 표시하고 옵션 행에는 aria-selected, 포커스가 이동하는 일반 목록 행에는 aria-current를 지정합니다. 체크박스도 선택합니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 옵션 행 또는 포커스가 이동하는 일반 목록 행의 텍스트 대신 읽을 접근성 이름입니다. 옵션 행은 이 이름을 도움말로도 표시합니다. 비어 있으면 텍스트가 이름이 됩니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성에는 같은 이름을 camelCase로 쓴 프로퍼티가 대응합니다(`icon-start` → `iconStart`). `template`의 프로퍼티 이름은 `templateName`이며 `value`의 프로퍼티 이름은 `itemValue`입니다.

### 메서드

공개 메서드가 없습니다.

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-list-item-open` | `{ id: string, trigger: "pointer" \| "keyboard" }` | 대화형 행을 클릭하거나 Enter를 눌렀습니다. open의 `{id}`에서 id는 value입니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-list-item>`, 계약 `smart.list-item` 버전 `1.7.1` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 다음 릴리스에서 변경될 수 있으며 제품에서 사용 중입니다. |
| 코드 로드 전 | 코드를 불러오는 동안 컴포넌트 위치에 ‘행’ 자리표시자가 표시됩니다(서버에서 `data-sf-skeleton="line"` 출력). 자세한 내용은 [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)를 참고하세요. |
| 접근성 | 고유한 스크린 리더 역할은 없습니다. 레이블 또는 `aria-label`이 필요합니다. 키보드에서는 `↓`, `↑`, `Home`, `End`, `→`, `←`, `Enter`, `스페이스`, `Esc`을 사용합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-item` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-item` |

## 함께 보기

- [드롭다운 목록](/ko/smart/navigation/dropdown/)은 이 항목을 포함하는 드롭다운 목록입니다.
- [드롭다운 목록](/ko/components/navigation/dropdown/)은 목록 행을 구성하는 클래스입니다.
