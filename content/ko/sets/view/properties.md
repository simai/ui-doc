---
title: "레코드 카드"
description: "레코드 한 건의 필드를 섹션과 그룹으로 나눠 표시하고 편집합니다. 각 그룹의 변경을 애플리케이션을 통해 하나의 리비전으로 저장합니다."
---

# 레코드 카드

:badge[sf-view-properties]{variant=outline scheme=on-surface size=1/2} :badge[1.33.1]{variant=outline scheme=on-surface size=1/2}

속성 뷰는 주문, 상품, 프로필, 사이트 설정 등 레코드 한 건을 보여 주는 카드입니다. 필드는 그룹으로, 그룹은 섹션으로 나뉩니다. 사용자는 카드를 읽고 그룹 전체를 편집하며, 애플리케이션은 그룹의 변경을 한 번에 저장합니다. 한 레코드에는 이 카드를 사용하고 여러 레코드는 [데이터 뷰](/ko/sets/view/table/)로 표시하세요.

**`view` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI View](/ko/sets/view/) 세트(`simai/ui-view`, npm `@simai-studio/view`)에 포함되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 세트 릴리스의 컴포넌트별 버전은 [데이터 뷰](/ko/sets/view/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

:::example {id="smart-components/property-view/overview" label="솔루션 카드"}
:::

## 사용 방법

### 세트 연결

Core 스크립트에 `data-sf-sets="view"` 한 줄을 넣어 `view` 세트의 요소를 연결합니다([세트 연결](/ko/sets/connect/) 참고). 기존 `pro` 패키지를 고정한 프로젝트는 [Pro](/ko/pro/)의 설명대로 그 패키지의 복사본을 연결합니다.

### 레코드와 속성 포트

컴포넌트는 데이터를 소유하지 않습니다. 마크업에는 객체만 지정합니다. `record-id`는 읽을 객체, `collection`는 애플리케이션에서 사용하는 객체 유형입니다. 값, 리비전, 권한, 주소는 애플리케이션이 `simai.property-view-port` 포트로 제공합니다. `record-id`를 바꾸면 새 객체를 다시 읽으며 이전 객체의 상태를 저장하지 않습니다.

포트는 `version`, `capabilities` 필드와 애플리케이션 응답을 반환하는 `raise(intent, payload, {signal})` 메서드가 있는 객체입니다. 컴포넌트는 포트 버전 `1.0.0`부터 `1.22.1`까지 지원합니다. `setHostPort` 메서드로 포트를 전달하거나, 포트를 받기 전 컴포넌트가 연결 시 보내는 `sf-host-port-request` 이벤트에 응답해 포트를 전달합니다.

위 예제는 애플리케이션 역할도 합니다. `record.load`이 레코드를 반환하며 `group.save`는 변경된 필드를 받고 다음 리비전을 반환합니다. 그룹의 연필 버튼을 눌러 값을 바꾸고 저장하세요. 패널은 응답을 받은 후 편집 모드를 닫습니다.

### 지원 기능과 의도

`capabilities`는 애플리케이션이 지원하는 기능을 나열합니다. 컴포넌트는 지원하지 않는 기능의 컨트롤을 표시하지 않으며, 필드에는 읽기 전용 값이 표시됩니다.

| 의도 | 지원 기능 | 요청 시점 | `applied` 응답 |
|:---|:---|:---|:---|
| `record.load` | — | 연결 시 및 `record-id`가 바뀔 때 | `{answer, record}` |
| `group.save` | — | 그룹 저장 버튼을 누를 때 | 다음 리비전의 레코드 |
| `record.save` | — | `edit` 모드에서 객체 전체를 저장할 때 | 다음 리비전의 레코드 |
| `record.create` | — | `create` 모드에서 객체를 만들 때 | 새 레코드 |
| `record.delete` | — | `record.actions`에 `record.delete`가 있고 삭제를 요청할 때 | 삭제 확인 |
| `field.options` | `field-options` | 참조 필드가 후보 목록을 열 때 | 선택 항목 페이지 |
| `field.upload` | `field-upload` | 사용자가 파일을 선택할 때, 파일마다 한 번 | 저장된 파일 |
| `record.open` | `record-open` | 링크 값을 활성화할 때 | `{answer}` |
| `view.save`, `view.reset` | `view-settings` | 사용자 레이아웃을 바꾸거나 레이어를 초기화할 때 | 새 리비전의 레이아웃 |
| `view.profile`, `view.create`, `view.rename`, `view.delete` | `view-settings` | 이름이 있는 뷰를 관리할 때 | 선택한 뷰의 레코드 |

응답 객체의 `answer` 필드는 `applied`, `conflict`, `refused`, `unavailable` 중 하나입니다. 저장 중 `conflict`을 받으면 입력을 유지하고 애플리케이션 메시지 또는 `conflict-text`을 표시합니다. `refused` 응답에 `errors` 맵이 있으면 해당 필드에 오류를 표시합니다. `unavailable`은 카드를 오류 상태로 전환합니다. 레코드 리비전이 달라져 저장할 수 없으면 애플리케이션은 `refused`이나 `conflict`로 응답할 수 있습니다. 두 응답 모두 사유 `revision_moved`과 현재 리비전을 전달하며 카드는 두 응답을 모두 처리합니다.

### 보기, 편집, 만들기 모드

같은 컴포넌트로 모든 객체 유형을 표시할 수 있습니다. 제공할 동작은 `mode` 모드와 레코드 권한에 따라 결정합니다.

- `view` — 객체를 표시하기만 합니다. 사용자 권한과 관계없이 편집, 푸터, 삭제, 배치 기능을 숨깁니다.
- `auto`(기본값) — 객체를 표시하고 사용자 권한에 맞는 동작을 제공합니다. `record.actions`에 `record.edit`가 있으면 편집을 제공하며, 사용 가능한 수명 주기 작업과 쓸 수 있는 뷰 레이어를 표시합니다.
- `edit` — 모든 그룹을 한꺼번에 엽니다. `record.save` 의도 하나로 객체 전체를 한 리비전에 저장합니다.
- `create` — `record.load`를 `create` 모드로 요청해 컬렉션의 레이아웃에 맞춘 빈 객체를 받습니다. 모든 필드를 편집할 수 있으며 `record.create` 의도 하나로 객체를 만듭니다. 만든 뒤에는 `auto` 모드에서 새 객체를 표시하며 애플리케이션은 해당 객체의 페이지로 이동할 수 있습니다.

`edit`와 `create` 모드에서 취소하면 `sf-property-view-cancel`를 보냅니다. 페이지의 카드는 입력을 폐기합니다. 패널(`panel`)은 직접 닫히지 않습니다. 닫기 버튼이나 `Escape`로 닫을 때와 같이 `sf-property-view-close` 이벤트에 사유 `cancelled`와 저장하지 않은 필드 수를 담아 닫기를 요청합니다. 애플리케이션이 패널을 제거하기 전까지 입력을 유지하므로 확인 질문에 ‘아니요’라고 해도 입력이 사라지지 않습니다. 두 모드에는 포트 `1.12.0`이 필요합니다.

예제는 `edit` 모드입니다. 모든 그룹이 열려 있으며 ‘저장’을 누르면 `record.save` 한 번으로 주문 전체를 보냅니다.

:::example {id="smart-components/property-view/edit" label="편집 모드의 주문" preview=sandbox log="sf-property-view-state sf-property-view-cancel" log_console=true log_open=false}
:::

### 그룹 저장

영역은 관리하고 전체로 유지됩니다 : 단 하나의 버튼을 누르면 하나의 의도 `group.save` 및 하나의 검토. 아무것도 초점과 하나의 필드에 따라 보내지 않습니다. 의도는 변경 된 필드와 다운로드 할 때 읽은 검토만을 가지고; 애플리케이션의 검토를 비교합니다.

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  section: 'main',
  group: 'main',
  values: { title: '새로운 이름' },
  revision: 4
}
```

#### 확인 후 저장

일부 보존 애플리케이션은 확인 후에만 수행, 예를 들어,이 개체에 영향을 미치지 않는 변경. 그때 그것은 `group.save` 또는 `save`에 대답하여 원인 `confirm_required` 및 개체 `confirm` : `summary` - 사람에 대 한 단어로 일어날 것입니다, 그리고 `digest` -이 보존의 인쇄. 아직 기록되지 않습니다. 구성 요소는 `summary`를 표시하고 사람이 입력 한 모든 것을 보존; 확인 후에 그는 같은 보존을 반복 `confirm`와 동일한 `digest`. 애플리케이션은 설명 된 보존과 인쇄를 녹여, 그가 늙었다면 다시 요청하고 적용하지 않습니다.

```js
// 첫 번째 보존에 대한 응답
{ answer: 'refused', reason: 'confirm_required',
  confirm: { summary: '계약의 종류가 변경됩니다. 12 개 레코드', digest: 'c41f…' } }
```

상품 유형을 변경하고 저장: 이 앱은 먼저 확인을 요청하고, 그 후에만 저장됩니다.

:::example {id="smart-components/property-view/confirm" label="확인 후 저장" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 레코드 구조

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  revision: 4,
  sections: [
    { key: 'main', label: '전반적인', groups: [
      { key: 'main', label: '기본 설정', columns: 2, fields: [
        { key: 'title', label: '이름', propertyType: 'string', value: '…', width: 'half', required: true },
      ] },
    ] },
  ],
}
```

`sections`는 한 섹션에 대한 의무; 한 섹션은 섹션 목록없이 그려집니다. 필드는 영역의 절반 또는 전체 폭 (`width`), 영역은 하나 또는 두 열 (`columns`)로 분할됩니다. 필드 묘사자는 구성 요소의 이름이 아닌 `propertyType`에 의해 선택됩니다. 특성 유형, 그 의미 및 라인 요소는 [속성 유형별 필드](/ko/guide/smart-components/field-renderers/)에 설명됩니다. 여러 값 (`choices`)의 필드는 새로운 라인으로 표시를 전송하고 각 표는 자신의 텍스트에 넓은 남아 있으며, 13 옵션과 더 많은 옵션의 라인에서 표지판 목록이됩니다.

`rare: true`의 섹션, 영역 또는 필드는 `show-rare`를 지정할 때까지 숨겨져 있으며, 첨부 파일은 항상 그들을 보내므로 희귀 필드 표시는 아무것도 읽지 않고 값을 변경하지 않습니다. `hidden: true`의 필드는 그리지 않습니다.

### 섹션과 레이아웃

`sections-as="list"`은 섹션이 많은 설정 화면에 맞게 필드 옆에 섹션 목록을 열로 표시합니다. `sections-as="tabs"`는 섹션이 몇 개 있는 레코드에 맞게 필드 위에 탭을 표시합니다. 좁은 화면에서는 섹션이 별도 화면으로 열리고 목록으로 돌아가는 `back-label` 버튼이 나타납니다.

머리 부분과 하단은 고정되어 있습니다. 섹션과 필드만 스크롤할 수 있습니다.

이 예시의 섹션들은 탭 형태로 구성되어 있습니다. “배달” 섹션의 아파트와 “사무실” 영역은 드물게 나타납니다. “드물게 표시” 기능을 사용하여 확인할 수 있습니다.

:::example {id="smart-components/property-view/sections" label="흔한 밭과 희귀한 밭" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 목록 옆의 패널

`panel`는 개체가 열리는 목록 옆에있는 비모델 패널 카드를 표시합니다 : 목록은 눈에 띄고 접근 할 수 있습니다. `panel-label`는 패널 헤더에 기록의 이름과 그것의 접근 가능한 이름; 폭은 `panel-size` (`1/2`, `1`, `2`, `full`) 또는 정확한 길이 `panel-width`에 지정됩니다.

패널 폭 - 패널 폭의 계단 (44, 52 및 64 표지판 `1/2`, `1` 및 `2`), 그리고 그것은 모두 필드에 부여됩니다. 섹션 열은 옆 단계에 추가하고 그것을 제거하지 않습니다 : 넓은 화면에 섹션의 크기 패널 `1`와 섹션의 열 - 416 + 240 px, 필드는 자신의 416. 섹션과 열이 창의 60 % 이상을 차지한다면, 섹션은 필드 위에 삽입하고 패널은 단계로 남아있다; 넓이를 변경하면 녹음이 다시 계산됩니다. 전화 패널은 전체 화면을 차지합니다. 섹션 열은 결코 창의 수평 순서를 유지하지 않습니다.

:::example {id="smart-components/property-view/record-panel" label="녹음 패널 섹션" preview=sandbox log_console=true log_open=false}
:::

패널 헤더는 애플리케이션이 허용 한 것을 제공합니다 :

- 종료 – `sf-property-view-close`과 `{reason, record_id, unsaved_fields}`의 이벤트; 패널을 닫는 동작 (「패널 종료」 참조);
- 별은 선택한 별 - `sf-property-view-favourite`에서 `{record_id, collection, favourite}`; 별은 첨부에 의해 지정되는 경우 변경됩니다 `favourite`. 별은 눌러 버튼: 얇은 프레임을 가진 부드러운 기본 밑줄에 삽입 된, 표지판은 좌석으로 남아 있으며, 기록의 제목은 하나의 줄에, 별은 그 뒤에 즉시;
- 링크를 복사할 때, 기록에 `address`이 있는 경우, `sf-property-view-address-copy`에서 `{address, url, copied, record_id}`을 복사합니다.
- 별도의 페이지에 표시될 수 있으며, `address`이 있고 `record-open`의 기능이 있다면, `sf-property-view-open-full`과 `{address, record_id}`를 포함합니다.
- 삭제가 발생할 경우, `record.actions`에 `record.delete`가 있는 경우, 답변 후 `sf-property-view-delete`이 `{record_id, collection, revision, answer}`와 함께 나타납니다. 이전 이름 `sf-property-view-delete-record`는 2026년 12월 1일까지 계속 사용됩니다.

#### 패널 닫기

이 패널은 스스로 닫히지 않습니다. 이로부터 탈출하는 모든 방법은 `sf-property-view-close`을 보내고, `reason`는 어떤 방법인지 알려줍니다.

| `reason` | 발생 시점 |
|:---|:---|
| `close` | 패널 헤더에서 닫기 버튼을 누름 |
| `escape` | `Escape` 내부에 열린 달력이나 목록이 없을 때, 해당 버튼이 눌렸습니다. |
| `cancelled` | 눌러서 “제거”를 눌러 `edit` 또는 `create` |
| `deleted` | 메뉴에서 삭제된 메뉴 |

`unsaved_fields`는 모든 방법으로 동일하다고 생각합니다 : 변경 된 필드와 시작하지만 아직 의미가되지 않은 모든 - 예를 들어, 시간이 빈 날짜로 선택한 날짜. 초점이있는 필드는 먼저 그 의미를 부여, 그래서 인쇄되고 아직 버려지지 않은 시간도 고려됩니다. "닫기? 입력은 저장되지 않습니다."라고 물어보십시오. - 애플리케이션을 결정합니다.

```js
view.addEventListener('sf-property-view-close', async (event) => {
  const {unsaved_fields: unsaved} = event.detail;
  if (unsaved > 0 && !(await confirmClose())) return;
  view.remove();
});
```

링크가 상승한다 `record.open` 그리고 그 후에 보내는 `sf-property-view-open` C `{field, value, answer}`카드 상태 변경 (로드, 준비, 배송, 오류) 보내기 `sf-property-view-state` C `{state, message}`.

십자 모양으로 패널을 닫거나, `Escape`: 로그가 손실된 필드의 이유와 날짜를 표시하고, 패널은 페이지를 숨깁니다.

:::example {id="smart-components/property-view/panel" label="주문 패널 및 닫기" preview=sandbox log="sf-property-view-close" log_console=true log_open=false}
:::

### 이름이 있는 뷰

종은 현재의 이름이 아닌 영구적 인 이름으로 전체 복합체입니다. 사람은 평평한 목록에서 선택합니다 : "일반", "전문가", "판매를 위해", "개인". 층 - 일반 및 개인 - 선택한 종 내에서 허용됩니다. 종 목록은 기록에 있습니다 :

```js
view: {
  profiles: [
    {id: 'default', label: '일반적인', shared: true},
    {id: 'expert', label: '전문가', shared: true},
    {id: 'mine', label: '개인적인', shared: false}
  ],
  profile: 'default',
  layers: { … },
  editable: ['personal']
}
```

- 종류 식별자는 고정되어 있습니다. 이름을 바꾸더라도, 그 식별자를 참조하는 모든 것들은 계속해서 참조합니다.
- `shared`은 뷰의 소유 범위를 지정합니다. 공용 뷰는 모든 사용자에게 보이고 개인 뷰는 소유자에게만 보입니다. 공용 레이어의 수정 권한은 `editable`에 있습니다.
- 선택한 종은 사람의 선택입니다 (포트 1.13.0). 애플리케이션은 사람과 컬렉션을 위해 그것을 저장하고 사람이 다른 종을 선택하거나 삭제 될 때까지 그것을 통해 `record.load` 및 `record.open`에 응답합니다; 다시 시작 후에 사람은 선택한 종을 볼 수 있습니다.
- 만약 하나의 모습이 있다면, 선택은 없으며 구성 요소가 그것을 그리지 않습니다.
- 마지막 공통 뷰를 삭제할 수 없습니다. 해당 기능은 제공되지 않으며, 시도할 경우 앱에서 거부합니다.

여기서 어떤 해결책이 없습니까:

- 컴포넌트의 기본 표시 유형을 결정합니다. 사용자가 첫 번째 선택을 하기 전이나 선택된 유형이 제거될 때, 앱이 예를 들어 사용자의 그룹에 따라 결정합니다.
- 컴포넌트 내 선택 사항을 저장합니다. 다른 브라우저에서는 이 선택 사항이 사라지므로, 앱이 자체적으로 선택 사항을 저장합니다.
- 각 종은 완전한 유형이다.

| 의도 | 발생 시점 | 애플리케이션을 반환하는 방법 |
|:---|:---|:---|
| `view.profile` | 다른 종류를 선택합니다. | 이 기능을 통해 읽은 기록; 앱은 사용자의 선택과 컬렉션을 기억합니다. |
| `view.create` | 새로운 모습을 보여준다. | 새로 등록된 유형; ID는 애플리케이션을 제공합니다 |
| `view.rename` | 라벨을 변경함 | 녹음; ID 변경되지 않습니다 |
| `view.delete` | 멀리 보이는 모습 | 현재 진행 중인 녹음기 |

예를 들어, 세 가지 일반적인 종류의 상품 카드 : "일반"은 비용과 공급자를 숨기고, "판매"는 가격과 잔액을 첫 번째로 넣고, "전문가"는 모든 필드를 표시합니다.

:::example {id="smart-components/property-view/views" label="상품 카드 종류" preview=sandbox log_console=true log_open=false}
:::

### 뷰 배치

애플리케이션이 `view-settings` 기능을 제공하고 사용자가 최소 하나의 레이어를 변경할 권한을 갖는 경우, 상단에 “보기 설정” 버튼이 나타납니다 (`configure-text`). 배치 모드에서:

- 그룹 간에 필드를 이동하고, 왼쪽 목록의 섹션으로 이동합니다. 좁은 패널에서, 섹션 목록은 별도의 화면에 필드를 이동합니다.
- 사용자들은 드래그 또는 "위로" 및 "아래로" 버튼을 사용하여 항목을 이동할 수 있습니다.
- 버튼, 그룹 및 필드 옆에 영역을 추가하고, 이름을 변경하거나 삭제할 수 있습니다. 영역에서 필드를 제거합니다. 섹션의 이름이나 아이콘을 변경하거나 삭제하면, 해당 영역은 남은 섹션으로 이동합니다.
- 숨겨진 영역에 있는 필드가 있습니다. 보이지 않는 필드도 마찬가지로, 아무 것도 변경되지 않습니다.
- "필드 설정"은 필드를 줄의 전체 폭으로 설정하거나, 반으로 줄어들게 하며, 이 경우 필드의 이름, 템플릿, 및 힌트를 설정합니다.

모든 변화는 즉시 의도에 의해 유지됩니다. `view.save` 목표 층 (일반 또는 개인) 및 검토, 그래서 " 준비"는 단지 모드를 닫습니다. " 취소"는 모드가 열려있는 층을 반환합니다. " 취소"는 확인과 의도를 요청합니다. `view.reset` 그 층은 그 밑에 있는 것을 열고, 전체 층을 제거합니다.이 층이 그 동안 다른 사람을 변경한 경우, 구성 요소는 층을 다시 읽고 그것에 대해 이야기합니다 (`view-conflict-text`사람에게 쓰지 않는 층은 애플리케이션의 원인으로 접근 할 수 없음을 보여줍니다.

일반적인 종류의 예에서 섹션은 "법률" 필드를 숨기고, 사람을 변경할 수 없습니다. "보기 설정"을 누르십시오 : 필드를 옮기고, 영역을 이름을 바꾸고, "지정되지 않은"으로 필드를 옮기십시오 - 각 변경 사항은 개인 층에 의도하여 `view.save`로 이동합니다. "제거"는 개인 층을 제거합니다.

:::example {id="smart-components/property-view/layout" label="계약의 해지" preview=sandbox log_console=true log_open=false}
:::

### 참조 목록의 필드

`lookup` 유형은 애플리케이션이 관리하는 참조 데이터의 값입니다. 형식은 `{value, label}`이며 `multiple`을 지정하면 같은 형식의 값 목록을 사용합니다. 선택지가 적으면 필드와 함께 `options`로 받아 바로 선택합니다. 선택지가 많으면 필드의 `source`로 참조 데이터를 지정합니다. 컴포넌트는 해당 `source`과 `limit`을 담아 `field.options` 의도로 선택지를 요청하며 전체 데이터의 페이지 이동과 검색은 애플리케이션이 처리합니다. 보기 모드에는 값의 라벨만 표시하고 선택기를 열지 않습니다.

```js
{ key: 'region', label: '지역', propertyType: 'lookup', source: 'regions',
  value: { value: 'ru-tat', label: '타타르스탄' } }
```

여기에서, 창고 유형은 제한된 목록에서 선택되지만, 지역은 긴 데이터베이스에서 선택됩니다. 이 옵션은 앱에서 5개씩 제공됩니다.

:::example {id="smart-components/property-view/lookup" label="장소 및 첨부 파일" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 조건부 필드

`when` 필드는 표시되면 필수 및 사용할 수 있습니다 : 필드의 키 `visible`, `required` 및 `enabled`, 각각 - 화면에 다른 필드의 값을 초과하는 조건. 조건 - `{field, op, value}` 작업 `eq`, `ne`, `in`, `not_in`, `empty`, `not_empty`; 조건은 `all`, `any` 및 `not`를 결합합니다. 구성 요소는 사람이 통치하는 동안 그들을 다시 계산합니다. 숨겨진 조건 필드는 그림을 그리지 않고 보존되지 않습니다, 그러나 청소되지 않습니다 : 그것은 그 의미를 저장합니다. `required`는 의무의 표시를 넣어, 여전히 적용의 값을 확인; `enabled: false`는 사용 가능하지 않습니다. `readonly`처럼.

```js
{ key: 'valid_until', label: '만료일', propertyType: 'date',
  when: {
    visible: { field: 'type', op: 'eq', value: 'framework' },
    required: { all: [
      { field: 'type', op: 'eq', value: 'framework' },
      { field: 'valid_until', op: 'empty' } ] } } }
```

편집 기능을 열고 "구매 방법"을 "소매"로 변경하면, 계약 번호와 만료 날짜가 숨겨지고 할인 혜택이 제공되지 않습니다.

:::example {id="smart-components/property-view/when" label="조건에 따라 계약의 영역" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 필드 도움말

필드의 `hint`은 라벨 옆에 [sf-help-mark](/ko/smart/feedback/help-mark/)로 표시합니다. ‘?’를 마우스, 터치, `Enter` 또는 스페이스 키로 누르면 도움말을 열고 우선순위가 낮은 안내로 알립니다. 접근성 이름이 도움말과 같으므로 포커스가 올 때도 스크린 리더가 같은 문구를 읽습니다. 패키지가 `sf-help-mark`을 자동으로 연결합니다.

필드 라벨 옆의 ‘?’를 눌러 도움말을 확인하세요.

:::example {id="smart-components/property-view/hints" label="훈련의 훈련을 위한 훈련" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 날짜와 시간

`date`, `datetime`, `time` 필드는 해당 모드의 `sf-input-date` 컨트롤 하나를 사용합니다. `datetime`에서는 ‘15.11.2026 10:30’처럼 날짜와 시간을 함께 입력합니다. 달력에서 날짜 선택기 아래에 시간 입력 행이 표시됩니다. `time`에서는 시간 입력만 표시됩니다. 접근성 이름은 필드 레이블에서 가져옵니다.

애플리케이션은 값을 ISO 8601 형식으로 전달합니다. 날짜만 바꾸면 레코드의 시간과 시간대가 유지됩니다. 시간을 바꾸면 시간대가 유지됩니다. 시간대가 지정되지 않은 새 값은 시간대 없이 저장합니다. 변경하지 않았거나 원래 값으로 되돌린 필드는 저장에서 제외됩니다. 컨트롤은 완전한 값만 전달합니다. `readonly`인 `datetime` 필드는 읽기 전용으로 표시됩니다.

읽기 모드에서 애플리케이션이 `formatFieldValue`로 값을 표시하지 않으면 SIMAI Framework는 `format-date`로 페이지 언어에 맞춰 값을 표시합니다. 프로모션 기간을 편집해 날짜와 시간이 한 필드에 표시되는지 확인하세요.

:::example {id="smart-components/property-view/datetime" label="프로모션 시작과 종료" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### 표시 문구

버튼과 도움말, 상태 문구는 페이지 언어의 문자열을 사용합니다. 기본 패키지는 러시아어와 영어를 제공합니다. 아래 레퍼런스의 `*-text` 및 `*-label` 속성(`edit-text`, `save-text`, `empty-text`, `close-label` 등)으로 도메인에 맞는 문구를 지정할 수 있습니다.

## 접근성

- 카드는 `region` 영역입니다. `aria-label`로 카드에 이름을 지정합니다. 패널에는 `panel-label`으로 이름을 지정하면 헤더에도 표시됩니다. 여러 패널이 겹쳐 있을 때 사용자가 열린 레코드를 식별할 수 있어야 합니다.
- 필드와 버튼은 기본 컨트롤과 하위 스마트 컴포넌트이며 일반적인 `Tab` 순서를 따릅니다. 각 필드에는 `label`의 보이는 라벨이 있습니다. 패널이 라벨을 직접 렌더링하며 날짜, 전화, 예/아니요 스위치에는 `aria-label`로 동일한 이름을 전달하므로 라벨을 중복 표시하지 않습니다.
- 녹음은 초점을 옮기지 않는다.
- 애플리케이션이 저장 실패를 표시하는 오류는 해당 필드에서 나타나고, 오류의 개수는 작업 패널에 표시됩니다 (`errors-text`).
- 텍스트 없는 버튼 – 닫기, 링크 복사, 별표, “…” 메뉴 – 페이지 언어에서 사용 가능한 이름을 사용합니다. 이를 변경하려면 `close-label`, `copy-link-label`, `favourite-label` 및 `menu-label` 속성을 사용하십시오.

## API 레퍼런스

이 절은 Framework 릴리스 `ui-da57c86bfa12`를 기반으로 한 `view` 패키지의 `view-576ff3348e33` 릴리스에 포함된 컴포넌트 매니페스트에서 생성되며 패키지 릴리스와 함께 갱신됩니다. 설명을 고치려면 매니페스트를 수정하세요.

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `search-placeholder` → `searchPlaceholder`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

| | |
|:---|:---|
| 태그 | `<sf-view-properties>` |
| 용도 | 각 필드는 각 유형의 렌더의 세트를 그리며 데이터는 애플리케이션의 개별 포트를 통해 이동합니다. 그룹은 단 하나의 버튼을 통해 편집하고 저장되며, 링크 필드의 값은 항목 후보자에서 선택됩니다. 데이터를 표시하기위한 쌍 구성 요소 : 그것은 기록의 세트를 표시합니다.이 - 하나의 항목입니다. |
| 계약 | `smart.view-properties`, 버전 `1.33.1` |
| 배포 | `view` 패키지(`SF_BOOT_CONFIG.packages.view`) |
| [수명 주기](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계: 릴리스 간에 API가 바뀔 수 있습니다. |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | `host-required` |
| 코드가 도착하기 전에 준비 | 서버는 `data-sf-skeleton="record"`을 출력하고, 데이터를 기다리는 동안 자신의 구조를 그립니다 ([코드 상자](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)). |

### 속성

- `template` – `string`, 기본적으로 `default`. 이 템플릿은 표현을 그리는 데 사용됩니다.
- `root-class` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 CSS 클래스입니다.
- `root-style` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 스타일입니다. 예: `max-width: 20rem`.
- `add-field-text` - `string`.이 그룹이 수용 할 수있는 필드 목록을 열어 : 그룹이 어디에나 배치하지 않는 필드와 다른 그룹에있는 필드.
- `add-group-text` — `string`. 새로운 영역을 레이아웃의 끝에 생성하는 버튼을 명칭합니다.
- `add-section-text` - `string`. 새 섹션을 만드는 버튼을 지정합니다.
- `back-label` — `string`. "돌아가기" 버튼이 섹션 목록으로, 좁은 화면에서는 그룹 옆에, 넓은 화면에서는 그룹 옆에 표시됩니다.
- `cancel-configuring-text` — `string`. 이 버튼은 설정 모드에서 벗어나, 처음 들어왔을 때의 설정으로 돌아갑니다. 이는 초기화가 아닌, 이전 상태로 되돌리는 기능입니다.
- `cancel-name-text` — `string`. 이름이 그대로 유지되는 작은 장식/표식/기념품을 지칭합니다.
- `cancel-text` — `string`. 입력된 내용을 되돌리는 동작의 설명. 아무것도 기록되지 않았으므로 취소할 내용이 없습니다.
- `changed-text` — `string`. 작업 패널에서 수정된 필드의 양을 나타내는 설명.
- `close-label` — `string`. 패널의 요소에 대한 접근 가능한 이름. 기본적으로는 페이지의 언어에 사용되는 단어입니다. 이 속성은 변경할 수 있습니다.
- `collection` – `string`, 기본적으로 비어 있습니다. 애플리케이션의 용어에서 객체의 유형; 이는 컴포넌트를 분석하지 않고 단순히 반환합니다.
- `collection-icon` – `string`, 기본적으로 비어 있습니다. 프레임워크 아이콘 폰트의 컬렉션 이름 옆에 있는 아이콘.
- `collection-label` – `string`, 기본적으로 비어 있습니다. 컬렉션의 이름이 개별 줄로 표시됩니다. 이 포트는 컬렉션 키를 전송하며, 읽기 가능한 이름은 애플리케이션에 속하고 여기에 전달됩니다.
- `configure-hint-narrow-text` — `string`. 설정 중인 공연이 좁은 패널에서 구성될 때, 섹션 목록이 별도의 화면과 필드를 갖는 동안에 이 내용이 표시됩니다.
- `configure-hint-text` — `string`. 설정되는 동안, 화면에 표시되며, 드래그 및 적용할 변경 사항이 어떻게 작동하는지 보여줍니다.
- `configure-text` — `string`. 설정 모드를 활성화하는 버튼입니다. 앱이 설정을 지원하고 사용자가 최소 하나의 레이어를 변경할 수 있는 경우에만 표시됩니다.
- `conflict-text` — `string`. 앱이 메시지를 전송하지 못할 때 발생하는 문제 상황.
- `copy-link-label` — `string`. "복사" 버튼의 화면 디렉터용 이름; 이 버튼은 앱이 주소를 전송했을 때만 보입니다.
- `delete-text` – `string`. 삭제를 요청하는 버튼입니다. 해당 기록 내에 `record.delete`이 있을 때만 표시됩니다.
- `done-configuring-text` - `string`. 설정 모드에서 나오는 변경 사항은 이미 저장되므로 행동은 모드를 닫고 아무것도 확인하지 않습니다.
- `edit-text` — `string`. 편집 그룹을 여는 캡션입니다. 기본적으로는 페이지의 언어에 있는 단어를 사용하지만, 속성을 변경하여 다른 단어로 바꿀 수 있습니다.
- `empty-record-text` — `string`. 애플리케이션이 내용이 없는 기록으로 응답했을 때 표시되는 것입니다. 이 표시가 없으면 패널은 비어 있는 프레임처럼 보이며, 완료되지 않은 다운로드처럼 보입니다.
- `empty-text` — `string`. 빈 값의 해석 방법. 기본적으로는 페이지 언어의 단어로 표시됩니다. 이 속성은 기본값을 덮어씌웁니다.
- `errors-text` — `string`. 애플리케이션이 저장을 거부한 경우 필드 오류 수 앞에 표시하는 문구입니다.
- `favourite` - `boolean`, 기본적으로 `false`. 레코드는 선택한 사용자에 들어가고 있는지. 별은 눌러서 다시 그려야 할 때 애플리케이션이 반대로 그 값을 설정합니다: 선택한 표지판을 저장하는 것은 애플리케이션의 작업입니다.
- `favourite-label` — `string`. 별의 접근 가능한 이름, 기록의 이름과 함께.
- `field-label-text` - `string`.이 표현에서 필드 이름을 입력하는 자신의 설정에서 필드를 지정합니다. 컬렉션은 이름을 저장; 층을 떨어 뜨리면 그것을 반환합니다.
- `field-settings-text` - `string`. 표현의 구성 기간 동안 넓이, 패턴 및 필드 힌트가있는 표면을 지정합니다.
- `hidden-text` — `string`. 이 레이어에서 기록을 숨깁니다. 상위 레이어에서 숨겨진 경우, 비활성화됩니다. 각 기록에 대해 앱은 이를 표시합니다.
- `hide-rare-text` — `string`. 드물은 기록들을 다시 보여주지 않도록 제안합니다.
- `hint-text` — `string`. 이 레이어의 필드에 저장된 힌트.
- `in-this-group-text` - `string`.이 영역이 이미 포함 된 필드 추가 목록의 일부를 지정합니다.이 목록은 한 번 필드가 현재 위치하고있는 곳을 지정합니다.
- `inherited-text` - `string`. 기록이 지정하지 않은 값을 표시하고 패키지 또는 테마에서 유산합니다. 그것을 볼 때 사용자는 출처 변경이 그 값을 변경한다는 것을 이해합니다.
- `link-copied-label` — `string`. "체크 표시가 있는 동안에는 복사 버튼의 이름은 '복사됨'으로 표시됩니다. 체크 표시가 사라지면 버튼은 원래 모습으로 돌아갑니다.
- `menu-label` — `string`. 헤더의 ‘⋯’ 메뉴에 사용할 접근성 이름입니다.
- `move-down-text` — `string`그룹을 한 위치로 아래로 옮기십시오.
- `move-up-text` — `string`. 같은 섹션 내의 그룹을 한 칸 위로 이동 – 드래그 대신 클릭하는 것을 선호하는 사용자에게 유용합니다.
- `new-group-title` - `string`. 사용자가 자신의 이름을 입력할 때까지 새 영역을 만드는 이름.
- `new-section-title` - `string`. 사용자가 자신의 이름을 입력할 때까지 새 섹션이 만들어지는 이름.
- `no-match-text` - `string`. 검색이 하나의 필드를 찾지 못한 경우 목록 대신 추출됩니다.
- `open-full-label` — `string`. "전체 화면으로 열기" 버튼의 화면 안내 기능용; 이 버튼은 앱이 주소를 전송했을 때만 표시됩니다.
- `panel` - `boolean`, 기본적으로 `false`.이 목록 옆에있는 비모델 패널에 표시되며 작업 영역이 아닌 개체가 열립니다.
- `panel-label` - `string`, 기본적으로 빈. 패널 헤더에 기록의 이름과 접근 가능한 패널 이름. 하나의 접근 가능한 이름은 충분하지 않습니다 : 볼 수있는 제목이없는 패널은 어떤 기록이 열려 있고 패널 스테이크에서 사용자가 가장 필요합니다. 컬렉션과 별을 가진 전체 헤더 - 개별 단계.
- `panel-size` - `string`, 기본적으로 `2`, 의미: `1/2`, `1`, `2`, `full`. 패널 폭: `1/2`, `1` 및 `2` - 텍스트의 44, 52 및 64 단계 : 패널 352, 416 및 512 px 평범한 밀도, 그것의 내용은 패널 필드 내부 - 320, 384 및 480; 섹션이 왼쪽에있는 열에 더 넓은; `full` - 전체 스크린; 표준 기록 카드 64.
- `size` — `string`, 기본값 `1`, 허용값 `1`와 `1/2`입니다. 본문, 필드 라벨, 제목, 버튼 크기입니다. `1/2`은 `1/2`의 크기 표를 따릅니다.
- `mode` - `string`, 기본적으로 `auto`, 의미: `view`, `auto`, `edit`, `create`. 무엇을 위해 표면을 설정. view: 표시하는 개체는 방향, 지하철, 제거 및 배치, 사람은 허용되지 않습니다. auto: 표시하고이 사람에게 할 수있는 것을 제안 (record.edit, 생명주기 행동, 층, 기록에 사용할 수 있습니다). edit: 모든 그룹은 즉시 열려, 하나 record.save. create: 빈 개체 컬렉션, record.load를 통해 읽은 create 모드, 모든 필드는 열려, 하나 record.create.
- `personal-layer-text` - `string`.이 사용자가 볼 수있는 층.그것은 "일반"과 "전문가"와 함께 이름을 표시하는 목록에 서 있으므로 이름은 다른 사람들과 같은 질문에 대답합니다.
- `rare-text` — `string`. 이름 옆에, 해당 컬렉션에서 희귀하게 표시된 항목을 나타냅니다.
- `record-id` - `string`, 기본적으로 빈. 어떤 개체를 읽을 수 있습니다. 의미의 변화가 발생하면 데이터는 포트를 통해 읽을 수 있습니다; 이전 개체에서 구성 요소는 아무것도 저장하지 않습니다.
- `remove-field-text` — `string`. 그룹에서 필드를 빼는 버튼의 문구입니다. 필드는 삭제되지 않고 미배치 목록으로 옮겨지며 다시 배치할 수 있습니다.
- `remove-group-text` — `string`. 그룹을 제거하는 버튼의 문구입니다. 그룹의 필드는 삭제되지 않고 미배치 목록으로 옮겨집니다.
- `remove-section-text` — `string`. 섹션을 제거하는 버튼의 문구입니다. 해당 섹션의 그룹은 남은 섹션으로 옮겨집니다.
- `rename-text` - `string`. 그가 표현을 구성하는 동안 영역 또는 분할의 이름과 함께 펜을 지정하고, 그가 열리는 필드도 지정합니다.
- `reset-view-ask-text` - `string`. 층을 제거하기 전에 던지기 질문. 던지는 사용자가이 층에 설정 한 모든 것을 취소하고, 그것은 "제안" 근처의 단일 버튼을 누르면 발생해야하는 것보다 더 많은 것입니다.
- `reset-view-text` — `string`. 아래에 있는 레이어를 원래 상태로 되돌립니다.
- `save-name-text` — `string`. 입력된 이름을 레이어에 기록하는 체크박스를 표시합니다.
- `save-text` — `string`. 이 동작을 유지하는 기능을 나타냅니다. 한 번의 클릭은 한 번의 검토를 의미합니다.
- `section-icon-text` - `string`. 소개의 구성 기간 동안 섹션의 상징 선택을 지정합니다.
- `section-icons` – `string`은 기본적으로 비어 있습니다. 섹션을 표시할 수 있는 아이콘은 공백이나 쉼표로 구분된 이름, 예를 들어 `star flag` 입니다. “비어 있음”은 가장 유용한 120개의 아이콘 목록입니다. 이 목록은 기존 아이콘을 대체하며, 추가하는 것이 아닙니다.
- `sections-as` - `string`, 기본적으로 `list`, 의미: `list`, `tabs`. 왼쪽에 있는 그룹(단체)의 목록을 읽는 방법은, 그들이 많을 때 편리하거나, 그들 위에 있는 포스트 라인은, 그들이 거의 없을 때 편리합니다. 기본적으로 위치에 따라 달라집니다 (버전 1.22.0에서): 측면 패널의 목록 (`panel`), 페이지에 삽입; 기록 된 값은 항상 중요합니다. 옆 패널은 섹션의 열에 더 넓어, 그래서 필드는 `panel-size`의 폭을 유지; 그 위의 층은 층으로 이동, `full` 크기의 패널은 열을 유지, 전화는 라인 목록을 표시합니다.
- `sections-label` - `string`. 사용 가능한 이름은 섹션 목록입니다. 기본적으로 - 페이지 언어의 단어; 그 속성은 다시 정의합니다.
- `shared-layer-text` — `string`. 모든 사람이 보는 층. 만약 그 사람이 그것을 바꾸지 못한다면, 그 층은 접근 불가능한 것으로 표시되며, 적용 때문이 아닌, 숨겨진 것이 아닙니다.
- `show-rare` - `boolean`, 기본적으로 `false`. 그것은 부서, 그룹 및 필드를 표시합니다, 애플리케이션은 희귀 한 것으로 간주. 이것은 개념의 결정입니다 : 그것은 아무것도 기록하지 않고 의미를 변경하지 않습니다.
- `show-rare-text` — `string`. 특별히 컬렉션에서 희귀한 것으로 분류된 기록을 보여주도록 제안합니다. 해당 기록을 포함하는 경우에만 제시됩니다.
- `shown-text` — `string`. 이 레이어에서 레코드를 표시하거나 숨기는 버튼의 문구입니다.
- `unplaced-title` - `string`.이 표현은 어떤 그룹에 포함되지 않는 필드를 가진 영역을 지정합니다.
- `variant-text` - `string`.이 필드에 대한 애플리케이션에서 템플릿의 버전을 선택합니다.
- `view-conflict-text` - `string`.이 사용자의 참여없이 층이 변경되었을 때 제거하고 위치가 다시 읽어졌습니다.
- `view-denied-text` - `string`.이 사용자가 기록할 수 없는 층에 대한 기본적인 이유; 애플리케이션이 전달하지 않을 때 사용됩니다.
- `width-text` - `string`. 필드가 반이 아닌 전체 라인을 차지하는 스위치를 지정합니다.
- `view-profile-label` - `string`. 선택 요소의 사용 가능한 이름은 어떤 이름을 표시하는지 결정합니다. 지정되지 않은 경우 구성 요소는 페이지 언어를 사용합니다.
- `add-view-text` — `string`. 현재 배치를 새 뷰로 저장하는 버튼의 문구입니다. 비워 두면 페이지 언어의 문구를 사용합니다.
- `new-view-text` — `string`사용자가 그것을 대체 할 때까지 제작의 이름. 4 개의 실제 중 "새로운 소개"는 다른 것과 구별 할 수 없습니다, 그래서 이름은 즉시 입력에 열립니다.
- `delete-view-text` — `string`. 스크린 리더에 전달할 뷰 삭제 버튼의 이름입니다.
- `last-shared-view-text` — `string`. 마지막으로 설정된 스타일을 삭제할 수 없는 이유는, 이를 통해 사용자가 자신의 설정에 의존할 수 없기 때문입니다. 해당 기능은 표시되지 않습니다.
- `full` - `boolean`, 기본적으로 `false`. 페이지로 기록: 패널은 페이지 위가 아닌 위치에 그려집니다 (component.json settings.full).
- `open` - `boolean`, 기본적으로 `true`. 패널은 열려 있고 숨겨져 있는 동안 볼 수 있습니다; `open=false` 또는 `hidden`는 출구 패널을 닫고 벽돌에서 제거하고 다시 반환합니다 (component.json settings.open, simai/ui-pro#4).
- `edit` - `string`, 기본적으로 `group+quick`, 의미: `group`, `group+quick`, `none`. 기록을 어떻게 관리하는가: `group` - 그룹에 한 번, 자신의 버튼 "보존"; `group+quick` (예상으로 기록을 관리 할 수있는 곳) - 플러스 짧은 필드 (선택, 날짜, 시간, 예 또는 아니, 사람, 숫자; 필드는 `quick`를 통해 자신에 대해 말할 수 있습니다) 그것의 의미의 창에서 테이블 세포로, 같은 의미와 검토와 확인과 함께 `group.save`로 보관; `none` - 읽기 만. “모든 것을 바꾸어”는 모든 그룹을 즉시 열어줍니다.
- `history` - `string`, 기본적으로 `auto`, 의미: `auto`, `off`. 기록 변경의 역사: `auto` - 호스트가 `record.history`에 응답하는 경우 제안됩니다 (가능 `record-history`): "< → 변경의 역사"는 같은 패널의 수준으로 그것을 열고, 80rem의 전체 화면은 그것을 자신의 열에 보관; `off` - 절대 제안되지 않습니다.
- `modal` - `string`, 기본적으로 `auto`, 의미: `auto`, `true`. 패널이 서있는 곳: `auto` - 64rem 열 옆에 목록 (`sf-drawer` 도크; 페이지는 목록을 지정 `data-sf-drawer-dock-host`), 목록은 작업으로 남아 있으며 다른 기록은 같은 패널에서 열립니다; 이미 - 그리고 전화 - 어두운 표면. `true` - 항상 어두운 표면. 전체 화면에있는 패널은 항상 페이지 위에 있습니다.
- `aria-label` — `string`빈 묵상에 따라

### 레이아웃 문서의 속성

`smart.view-properties`의 유형의 노드는 [메이크업 문서](/ko/guide/layouts/building/smart-component/) (`simai.composition.document.v1`)에서 다음을 받아 들일 수 있습니다 :

- 프로퍼티: `template`, `add-field-text`, `add-group-text`, `add-section-text`, `back-label`, `cancel-configuring-text`, `cancel-name-text`, `cancel-text`, `changed-text`, `close-label`, `collection`, `collection-icon`, `collection-label`, `configure-hint-narrow-text`, `configure-hint-text`, `configure-text`, `conflict-text`, `copy-link-label`, `delete-text`, `done-configuring-text`, `edit-text`, `empty-record-text`, `empty-text`, `errors-text`, `favourite`, `favourite-label`, `field-label-text`, `field-settings-text`, `hidden-text`, `hide-rare-text`, `hint-text`, `in-this-group-text`, `inherited-text`, `link-copied-label`, `menu-label`, `move-down-text`, `move-up-text`, `new-group-title`, `new-section-title`, `no-match-text`, `open-full-label`, `panel`, `panel-label`, `panel-size`, `size`, `mode`, `panel-width`, `personal-layer-text`, `rare-text`, `record-id`, `remove-field-text`, `remove-group-text`, `remove-section-text`, `rename-text`, `reset-view-ask-text`, `reset-view-text`, `save-name-text`, `save-text`, `section-icon-text`, `section-icons`, `sections-as`, `sections-label`, `shared-layer-text`, `show-rare`, `show-rare-text`, `shown-text`, `unplaced-hint-text`, `unplaced-title`, `variant-text`, `view-conflict-text`, `view-denied-text`, `width-text`, `view-profile-label`, `add-view-text`, `new-view-text`, `delete-view-text`, `last-shared-view-text`, `full`, `open`, `edit`, `history`, `modal`, `aria-label`.

특성의 의미는 동일한 이름의 속성과 같은 유형의 속성 목록에: 라인 값은 라인으로 작성됩니다 (`"size": "1"`, 아니면 `1` - 숫자는 진단과 다르다 `schema_enum` 또는 `schema_type`), 논리 - `true` 또는 `false`.

### 메서드

- `refresh()` - 돌아오는 `object`혁신적인 활동
- `load(args?: object|string)` — `object`를 반환합니다. 객체를 포트에서 다시 읽습니다.
- `editGroup(args: object)` - `object`를 반환합니다. 편집을 위해 하나의 그룹을 열어줍니다.
- `cancelEdit()` - `object`를 반환합니다. 열려있는 그룹을 닫고 입력 된 그룹을 제거합니다.
- `saveGroup(args?: object)` - 반환 `object`. 개방 그룹의 변경 된 필드를 한 번의 검토로 보관합니다.
- `selectSection(args: object|string)` - 돌아오는 `object`한 부분을 열어줍니다.
- `closePanel(args?: object|string)` — `object`를 반환합니다. 패널 닫기를 요청합니다. 실제로 닫을지는 애플리케이션이 결정합니다.
- `copyAddress()` - `object`를 반환합니다.이 애플리케이션에 의해 전송 된 주소를 복사하고 브라우저가 허용 한지 알려줍니다.
- `openFullPage()` - 반환 `object`.이 항목은 개별 페이지에서 열어야한다고 발표합니다.
- `confirmSave()` - 반환 `object`. 첨부서가 확인하도록 요청한 보관을 반복하여 발행 된 인쇄물 (포트 1.14.0).
- `cancelConfirmation()` - 돌아오는 `object`. 첨부 파일에 요청된 확인서의 오른쪽으로 돌아가서 아무것도 보내지 않고 모든 입력 된 값을 저장합니다.
- `openHistory()` - `object`를 반환합니다. 패널 수준으로 기록의 역사를 열어; 호스트가 `record.history`에 응답하지 않는 경우 `unavailable`를 거부합니다.
- `editField(args: object)` - 돌아오는 `object`한 필드의 정렬 : 짧은 필드는 의미에 자신의 창을 열고 다른 각각은 그룹에 초점을 맞추고 있습니다.
- `step(args: object)` - 돌아오는 `object`다음과 같은 내용을 읽어보세요(`sf-view-properties-step`1) 첨부된 문서가 없으면 먼저 문서를 입력합니다.
- `setHostPort(host: object)` - `object`를 반환합니다. `raise(intent, payload, {signal})`, `version` 및 `capabilities`를 제공하는 첨부 파일 어댑터가 연결됩니다.
- `changeField(field: object, value: any)` - `object`를 반환합니다. 필드 변경을 고정; `undefined` 변경을 취소하고 저장은이 필드에 아무것도 전달하지 않습니다. 편집 템플릿으로 인해 발생합니다.
- `getFieldOptionsPage(field: object)` – 마지막으로 특정 필드에 반환된 `object` | `null`. 애플리케이션이 특정 필드에 마지막으로 반환한 옵션 목록.
- `getFieldOptionSearch(field: object)` - 반환 `string`. 사용자가 하나의 필드를 선택하는 요소에 입력 한 텍스트.
- `setFieldOptionSearch(field: object, text: string)` - 돌아오는 `object`첨부된 문서를 참조하지 않고 첨부된 문서를 참조하십시오.
- `loadFieldOptions(field: object, options?: object)` - 반환 `object`. 첨부 파일에서 하나의 필드에 대한 옵션 페이지를 요청합니다.
- `getFieldUploads(field: object)` - `array`를 반환합니다. 다운로드 과정에서 하나의 필드의 파일은 sf-file-upload에서 읽는 형식으로.
- `startFieldUpload(field: object, items: array)` - 반환 `object`. 사람이 선택한 파일을 하나의 의도로 파일에 전송합니다.
- `retryFieldUpload(field: object, index: number)` - `object`를 반환합니다. 다시 한 번 다운로드되지 않은 파일을 보내십시오.
- `openReference(field: object, value: any)` - 반환 `object`. 첨부 파일은 사람이 활성화 한 링크를 열어 주시기 바랍니다.

### 이벤트

모든 이벤트는 요소에서 발생하고 버블링합니다. 이벤트 이름의 동사는 [이름과 공통 용어](/ko/guide/smart-components/names/)에 정의되어 있습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델 → 기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)를 참고하세요.

- `sf-view-properties-close` - `detail`: `{ reason: "close" | "escape" | "outside" | "cancelled" | "deleted" | "api", record_id: any, unsaved_fields: array, asked: boolean }`. 패널은 닫기를 요청합니다 (그것의 닫기 버튼, Esc, 닫기 페이지 또는 "제거"를 누르고) 그리고 얼마나 많은 필드가 사라질 것인지 지적합니다 : 변경되지 않고 저장되지 않은 또는 입력되지 않은 아직 의미가 없습니다. 버전 1.18.0에서 저장되지 않은 입력에서 카드는 먼저 사람에게 물어; `asked`는 사람이 이미 선택한 경우에 동일한 `true`, 호스트는 다시 물어하지 않습니다.
- `sf-view-properties-open-full` - `detail`: `{ id: any, address: string, record_id: any }`. 사용자는 애플리케이션을 전달 한 주소로 전체 페이지에이 항목을 요청했습니다.
- `sf-view-properties-saved` - `detail` : `{ id: any, revision?: string }`. 적용 된 보존 후 사실 (`group.save` 또는 `record.save`): `{id, revision}`.
- `sf-view-properties-failed` - `detail`: `{ reason: string, message?: string }`. 읽을 수없는 기록 후 사실, `{reason, message}` : 첨부 코드 (지난 링크를위한 기록-불명) 및 그 문장.
- `sf-view-properties-open` — `detail`: `{ field: string, value: object, answer: string }`첨부된 글을 읽어보세요, 5장 `open`: `{field, value, answer}`이전 이전 `sf-property-view-open-record` 2027-01-01 (aliases.json)에 한 번 도착합니다.
- `sf-view-properties-delete` — `detail`: `{ collection: string, revision: string, answer: string, record_id: any }`녹음 삭제 요청 및 응답 받았습니다, 사전 §5 `delete`: `{record_id, collection, revision, answer}`이전 이전 `sf-property-view-delete-record` 2027-01-01 (aliases.json)에 한 번 도착합니다.
- `sf-view-properties-created` - `detail` : `{ collection: string|null, record_id: any }`. 창조 형태는 개체를 만들었다; 애플리케이션은 자신의 위치로 이동할 수 있습니다. 구성 요소는 새로운 개체를 자동 모드에 표시합니다.
- `sf-view-properties-cancel` - `detail` : `{ mode: "auto" | "edit" | "create", scope?: any, section?: string, group?: string }`. 인증서 취소; 사람에 의해 입력 된 제거됩니다. 전체적으로 개방 된 형식 (`edit`, `create`)은 `scope`를 전달하지 않으며, 첨부 파일은 그것이 무엇을 가져 오는지 결정합니다 (판은 닫혀); 한 그룹의 취소는 첨부 파일과 그룹과 함께 `scope` `group`를 전달하여 보관되지 않은 작업을 모니터링하는 첨부 파일은 기록이 제거되었다는 것을 알 수 있습니다.
- `sf-view-properties-state` — `detail`: `{ state: string, message: string }`.
- `sf-view-properties-address-copy` - 아무것도 전달하지 않습니다. 창의 주소는 복사되었거나 브라우저는 교환 버퍼에 액세스 할 수 없었습니다.
- `sf-view-properties-favourite` - `detail`: `{ collection: string|null, favourite: boolean, record_id: any }`. 스타를 누릅니다. 기록, 컬렉션 및 요청 상태를 전송; 구성 요소는 애플리케이션이 좋아하는 것을 다시 설정할 때까지 아무것도 변경하지 않습니다.
- `sf-view-properties-step` — `detail`: `{ direction: "next" | "previous", record_id: any, next_record_id: any }`. Alt+↓, Alt+↑ 또는 `step()`는 패널을 연 뷰의 다음 또는 이전 레코드를 요청합니다. `record-neighbours`를 선언한 호스트는 현재 뷰에서 인접한 레코드를 결정합니다(`record.neighbours {record_id, collection}`과 그 응답 `{listed, previous: {record_id}, next: {record_id}}`). 이벤트는 이를 `next_record_id`로 전달하며, 페이지가 이벤트를 취소하지 않으면 카드가 해당 레코드를 엽니다. 그 외에는 페이지가 `sf-view`의 `recordBeside`를 사용해 `record-id`로 같은 패널에서 인접 레코드를 엽니다. 저장하지 않은 입력이 있으면 카드가 먼저 확인합니다.
- `sf-view-properties-history` - `detail` : `{ record_id: any }`. 역사의 수준을 열어; 카드는 포트를 통해 그것을 읽습니다 (`record.history`), 이벤트는 페이지에만 보고합니다.
- `sf-view-properties-structure` - `detail`: `{ collection: string|null, section: string|null, group: string|null }`. "새 필드..."의 배열 모드 : 필드를 추가하는 것은 구조가 아니라 모양이며 데이터 소유자의 필드 편집자가 열립니다.
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`. 페이지에서 애플리케이션 포트를 요청 - 연결 한 번, 그리고 단지 항목이 없을 때까지. `setHostPort`답변 - 도전 `setHostPort` 즉시 또는 나중에 이벤트의 목적을 위해.

### 접근성

- 역할 : 지역 (`region`)
- 사용 가능한 이름 : 필수
- 키: 일반적인 양식 요소 및 내장된 구성 요소.
- 초점 : 다시 읽을 때 초점을 움직이지 않는다

### 최소 마크업

```html
<sf-view-properties collection="storage" record-id="42" aria-label="설정값"></sf-view-properties>
```

### 소스

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties/rule.js#name=cl-view-properties`

## 참고 항목

- [데이터 표시](/ko/sets/view/table/) — 카드를 열 수 있는 레코드 집합입니다.
- [관리자 메뉴](/ko/sets/admin/admin-menu/) - 관리자의 탐색 `admin`.
