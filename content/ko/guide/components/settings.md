---
title: "설정과 크기"
description: "모양, 상태, 콘텐츠 종류, 크기, 색상 계열을 지정하는 공통 설정과 크기 단계의 사용법을 설명합니다."
---

# 설정과 크기

컴포넌트는 모양, 상태, 콘텐츠 종류와 색상 계열을 각각 지정할 수 있습니다. 크기는 모든 컴포넌트가 공유하는 척도에서 선택합니다.

## 컴포넌트의 공통 설정

설정 이름은 컴포넌트의 어떤 특성이 달라지는지를 나타냅니다. 다음은 Framework가 사용하는 표준 이름과 값입니다.

### 설정별 역할

하나의 컴포넌트에 서로 독립적인 설정을 여러 개 적용할 수 있습니다. 기본 컴포넌트에서는 수정자 클래스로, 스마트 컴포넌트에서는 태그의 속성으로 같은 설정을 표현합니다.

| 이름 | 결정하는 특성 | 클래스 예 |
|:---|:---|:---|
| `appearance` | 요소를 그리는 방식 | `sf-button--outline`, `sf-input--filled` |
| `status` | 요소가 전달하는 상태나 의미 | `sf-alert--error`, `sf-badge--success` |
| `kind` | 요소 또는 콘텐츠의 종류 | `icon`, `avatar`, `checkbox`, `file` 등의 값 |
| `size` | 공통 크기 척도에서의 단계 | `sf-button--size-1`, `sf-input--size-2` |
| `scheme` | 사용할 의미 기반 색상 계열 | `sf-button--primary`, `sf-button--on-surface` |

설정값은 컴포넌트에 따라 다음과 같이 사용합니다.

- `appearance`는 버튼에서 `default`, `tonal`, `outline`, `ghost` 등의 값을 사용합니다. 입력란에는 `bordered`, `filled`가 있습니다.
- `status`는 메시지에서 `neutral`, `info`, `success`, `warning`, `error` 중 하나입니다. 버튼, 아이콘 버튼, 메뉴 항목에서는 삭제처럼 되돌리기 어려운 동작을 표시하는 `danger`만 사용합니다.
- `scheme`에는 `primary`, `secondary`, `on-surface`, `on-surface-variant`가 있습니다.
- `size`는 [모든 컴포넌트가 공유하는 크기 척도](#모든-컴포넌트가-공유하는-크기-척도)의 한 단계입니다.

설정은 조합할 수 있습니다. 예를 들어 하나의 태그가 체크박스 역할을 하면서(`kind`) 성공을 알리고(`status`) 고스트 스타일로 표시될 수 있습니다(`appearance`).

### 색상 계열과 상태

`scheme`은 **색상 계열**을 선택합니다. 각 계열에서 같은 모양을 사용할 수 있습니다. `outline primary`와 `outline on-surface`는 윤곽선 형태가 같고 색상이 다릅니다.

`status`는 **요소가 전달하는 의미**를 지정합니다. 버튼의 유일한 상태값인 `status="danger"`는 삭제 같은 파괴적 동작을 나타냅니다. 버튼 수정자에는 색상값을 하나만 적용할 수 있으므로 상태가 지정되면 색상 계열보다 우선합니다.

```html
<!-- 윤곽선으로 표시한 삭제 버튼: 되돌리기 어려운 동작 -->
<button type="button" class="sf-button sf-button--outline sf-button--danger sf-button--size-1">
  <span class="sf-button-text-container">삭제</span>
</button>
```

### 표준 이름과 호환성

새 마크업에는 [설정별 역할](#설정별-역할)에 나온 표준 이름과 값을 사용하세요. 이전 이름의 처리 방식과 지원 종료 절차는 [변경 수명 주기](/ko/guide/connection/change-lifecycle/)에서 설명합니다.

이전 설정명이나 값은 호환 기간 동안 동작합니다. 한 요소에 이전 이름과 표준 이름이 함께 지정되면 표준 이름이 우선합니다. 이전 이름 목록은 [변경 수명 주기](/ko/guide/connection/change-lifecycle/)와 컴포넌트 레퍼런스의 표에서 확인하세요.

**설정 찾기.** 어떻게 보이는지 바꾸려면 `appearance`, 오류를 표시하려면 `status`, 콘텐츠 종류를 바꾸려면 `kind`를 찾으세요. 컴포넌트가 아직 `type`만 제공한다면 허용되는 값을 살펴보세요. 값의 종류를 보면 이 속성이 무엇을 결정하는지 알 수 있습니다.

### 동작, HTML 속성과 개별 설정

- `mode`는 요소가 동작하는 방식을 정합니다. 예를 들어 창을 즉시 로드할지 요청 시 로드할지, 목록에서 기존 태그를 선택할지 새 태그를 추가할지를 결정합니다.
- `<input>`과 `<button>`의 기본 `type` 속성은 HTML이 정의합니다.
- 높이(`height`)와 모서리 반경(`radius`)은 일부 컴포넌트에서 추가로 제공합니다. 높이는 세로 여백을 조정해 크기 단계를 유지하면서 컨트롤 높이를 바꿉니다. [높이 설정](/ko/guide/size-and-type/size-ladder/#높이-설정)을 참고하세요. 스마트 버튼에는 `height` 속성을, 기본 버튼에는 `sf-button--height-low`, `sf-button--height-high`, `sf-button--height-highest` 클래스를 사용합니다. 기본 높이에는 추가 클래스가 필요하지 않습니다.

**관련 문서** · [변경 수명 주기](/ko/guide/connection/change-lifecycle/) · [높이 설정](/ko/guide/size-and-type/size-ladder/#높이-설정) · [공통 크기 척도](#모든-컴포넌트가-공유하는-크기-척도) · [기본 컴포넌트와 스마트 컴포넌트](/ko/guide/components/smart-twin/)

## 모든 컴포넌트가 공유하는 크기 척도

모든 컴포넌트가 [공통 크기 척도](/ko/guide/size-and-type/size-ladder/)를 사용하므로 같은 크기의 요소는 별도 조정 없이 한 줄에 정렬됩니다. 컴포넌트마다 필요한 단계만 제공하되 단계 이름은 같습니다. 단계 하나가 텍스트 줄 높이, 컨트롤 높이, 아이콘 크기, 이미지와 레이블 사이의 간격을 함께 결정합니다.

**입력란과 버튼의 `size`가 같으면 높이도 같습니다.** 크기 `1`인 입력란과 버튼은 그대로 나란히 배치할 수 있습니다.

**폼 입력란의 크기는 `1/2`, `1`, `2` 세 가지입니다.** 버튼을 비롯한 다른 컴포넌트에서는 더 많은 단계를 사용할 수 있습니다. 정확한 값은 각 컴포넌트 페이지를 참고하세요.

컴포넌트는 [기하 규격과 검증](/ko/guide/size-and-type/geometry/#기하-규격과-검증)의 규칙을 따릅니다. 내부 요소의 크기는 해당 단계의 줄 높이를 기준으로 합니다. 요소가 들어가지 않으면 요소 크기 대신 안쪽 여백을 확인하세요. 테두리 두께는 전체 높이에 포함되므로 윤곽선 버튼과 테두리 없는 버튼의 높이는 같습니다. 입력란과 드롭다운 목록, 레이블과 컨트롤처럼 연결된 요소는 콘텐츠의 시작선을 맞춥니다. 계산식은 [구성 요소에도 같은 단계 적용](/ko/guide/size-and-type/size-ladder/#구성-요소에도-같은-단계-적용)과 [컨트롤 안쪽 여백과 공통 정렬축](/ko/guide/size-and-type/spacing/#컨트롤-안쪽-여백과-공통-정렬축)을 참고하세요. 이 규칙들은 데스크톱과 모바일 너비에서 브라우저로 실제 치수를 측정해 허용 오차 없이 검증합니다.

**관련 문서** · [공통 크기 척도](/ko/guide/size-and-type/size-ladder/) · [기하 규격과 검증](/ko/guide/size-and-type/geometry/#기하-규격과-검증) · [입력란의 모양과 크기](/ko/guide/components/form-fields/#입력란의-모양과-크기)
