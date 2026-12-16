---
title: "접근성"
description: "스마트 컴포넌트의 역할, 접근 가능한 이름, 키보드 동작과 스크린 리더 알림을 선언하고 브라우저에서 확인하는 방법입니다."
---

# 접근성

컴포넌트 매니페스트에는 역할, 접근 가능한 이름의 출처, 키별 동작, 스크린 리더에 알릴 내용을 선언합니다. 이 정보로 접근성을 자동 검증할 수 있습니다. 단일 컴포넌트와 복합 컴포넌트 모두 `accessibility` 항목을 사용합니다.

## accessibility 항목

```json
"accessibility": {
  "role": "spinbutton",
  "name": {"from": ["label", "slot:label", "aria-label"]},
  "keys": {"Tab": "reach", "ArrowUp": "step:+1", "ArrowDown": "step:-1",
           "PageUp": "step:+page", "PageDown": "step:-page",
           "Home": "to:min", "End": "to:max", "Enter": "commit"}
}
```

## 접근 가능한 이름의 출처

- `name.from`은 이름을 가져올 출처를 설정값, 슬롯, `aria-label` 등의 우선순위로 나열합니다. 모든 예제에 이름을 제공하는 출처가 있어야 합니다.
- **이름은 출처와 정확히 일치해야 합니다.** 계산된 접근 가능한 이름은 `from`에서 처음으로 비어 있지 않은 값입니다.
- 도움말, 설명, 힌트는 `aria-describedby`로 연결합니다. 스위치의 `<label>` 안에 설명을 넣으면 스크린 리더가 설명까지 이름으로 읽게 됩니다.

## 키보드 동작

`accessibility.keys`는 각 키를 정해진 동작 중 하나에 연결합니다.

| 동작 | 키의 효과 |
|:---|:---|
| `reach` | 키보드로 요소에 포커스를 옮깁니다. |
| `toggle:<상태>` | 상태를 전환합니다. 예: `toggle:checked`. |
| `step:<±n 또는 ±page>` | 값을 지정한 간격 또는 한 페이지 단위로 바꿉니다. |
| `to:<min, max, first 또는 last>` | 지정한 경곗값이나 처음 또는 마지막 항목으로 이동합니다. |
| `focus:<next, prev, first 또는 last>` | 해당 요소로 포커스를 옮깁니다. |
| `open`, `close` | 열거나 닫습니다. |
| `commit`, `revert` | 입력을 확정하거나 되돌립니다. |
| `select` | 항목을 선택합니다. |
| `activate` | 행, 카드, 타일, 단계 등 버튼처럼 동작하는 항목을 실행합니다. |
| `remove` | 여러 값을 선택하는 필드에서 마지막 선택값을 제거합니다. 예를 들어 빈 검색 필드에서 Backspace를 누르는 경우입니다. |

특정 설정에서만 작동하는 키는 `when`으로 조건을 지정합니다.

```json
"Escape": {"effect": "close", "when": {"orientation": "horizontal"}}
```

매니페스트의 최상위 `keyboard` 필드에서는 호스트, `row`, `cell`, `header`, `panel` 등 요소별 키보드 동작도 선언합니다.

```json
"keyboard": {"row": {"ArrowDown": "focus:next", "Enter": "open"}}
```

이 필드의 이름이 `keyboard`인 이유는 복합 컴포넌트가 데이터 선언에 `keys`를 쓰기 때문입니다. 두 필드는 하나의 매니페스트에 함께 들어갈 수 있습니다.

선언한 모든 키는 적어도 한 예제에서 직접 눌러 확인합니다. 문서에 안내한 키가 실제 컴포넌트에서 작동하지 않으면 오류입니다.

## 복합 컴포넌트의 알림

- 복합 컴포넌트도 다른 컴포넌트처럼 역할과 이름을 선언합니다.
- `accessibility.announces`는 변경을 알릴 값을 지정합니다(예: `{"total": "polite"}`). 복합 컴포넌트는 라이브 영역 하나를 렌더링하고 값이 바뀔 때 그곳에 안내 문구를 씁니다.

```json
"accessibility": {"role": "region", "name": {"from": ["runtime.title"]},
                  "announces": {"total": "polite"}}
```

- `loading`, `ready` 같은 내부 상태는 그대로 읽지 않습니다. 언어 파일에서 ‘목록을 불러오는 중입니다’, ‘레코드 25개를 찾았습니다’ 같은 문구를 가져옵니다.
- 제목을 표시하는 복합 컴포넌트는 `heading-level` 설정에서 제목 수준을 가져옵니다. 설정이 없으면 그룹 레이블을 표시합니다. 다음 `sf-record-list`는 설명용 태그이며 배포본에는 포함되지 않습니다.

```html
<sf-record-list collection="orders" heading-level="2"></sf-record-list>
```

## 브라우저에서 확인할 항목

각 예제에서 다음을 확인하세요.

- 접근성 트리의 역할과 이름을 확인합니다. 이름은 선언한 출처의 값과 일치해야 합니다.
- `accessibility.keys`에 선언한 키를 각각 눌러 해당 동작이 나타나는지 확인합니다.
- 포커스가 있는 요소나 그 일부에 포커스 테두리가 보여야 합니다.
- 값이 바뀔 때마다 접근성 트리의 `checked`, `expanded`, `valuenow`, `selected` 또는 라이브 영역에 변경이 반영되어야 합니다.
- axe-core 검사에서 `serious` 이상의 위반이 없어야 합니다. 페이지 수준의 규칙(`heading-order`, `region`, `landmark-*`)은 각 예제의 전체 페이지에서 검사합니다.

부수 효과가 선언되어 있는지, 버전이 명시되어 있는지도 확인합니다.

## 함께 보기

- [언어](/ko/guide/smart-components/language/)에서 스크린 리더용 문구의 출처를 확인하세요.
- [창과 패널](/ko/guide/smart-components/layers/)에서 레이어의 포커스 관리를 살펴보세요.
- [검증](/ko/guide/smart-components/quality/)에서 컴포넌트 검증 항목 전체를 확인하세요.
