---
title: "배경"
description: "페이지, 사이드 영역, 카드, 팝업, 툴팁에 맞는 배경을 선택하고 반투명 레이어로 컨트롤과 선택 상태를 표시합니다."
---

# 배경

Framework에서는 요소가 놓일 위치에 따라 배경을 고릅니다. 페이지 본문, 본문 옆 영역, 카드, 팝업에는 각각 표면 역할이 있습니다. 역할을 지정하면 테마 색상을 바꾸거나 밝은 테마에서 어두운 테마로 전환해도 배경이 그 위치에 맞게 바뀝니다. 그 위에 얹는 컨트롤 바탕, 호버 효과, 비활성 상태, 창 뒤의 스크림에는 아래쪽 표면이 비칩니다.

배경을 정할 때는 다음 두 가지를 구분하세요.

- **요소가 놓이는 표면**에는 다섯 가지 역할 중 하나를 골라 불투명 배경을 지정합니다.
- **표면 위에 얹는 레이어**에는 [투명도 척도](/ko/guide/colour/transparency/)에서 용도에 맞는 단계를 선택합니다.

Framework 컴포넌트와 마찬가지로 프로젝트의 자체 컴포넌트에도 이 역할을 사용할 수 있습니다. 먼저 표면을 정한 다음 그 역할에 맞는 텍스트 색상과 그림자를 적용하세요.

## 다섯 가지 표면

| 위치 | 역할 | 유틸리티 | 사용처 | 그림자 |
|:---|:---|:---|:---|:---|
| 페이지 | `--sf-surface-page` | `bg-surface-page` | 본문, 작업 영역, 드로어의 본문 열 | 없음 |
| 보조 영역 | `--sf-surface-area` | `bg-surface-area` | 사이드바, 작업 영역 옆 목록, 탐색 레일, 푸터 | 없음. 경계선으로 구분 |
| 카드 | `--sf-surface-card` | `bg-surface-card` | 페이지 흐름 안의 카드, 타일, 패널 | 기본은 경계선만 표시. 호버 시 `--sf-shadow-raised` |
| 팝업 | `--sf-surface-popup` | `bg-surface-popup` | 메뉴, 드롭다운 목록, 팝오버, 달력, 알림, 대화상자, 다른 콘텐츠 위에 뜨는 드로어 | `--sf-shadow-overlay`. 대화상자는 `--sf-shadow-modal` |
| 반전 표면 | `--sf-surface-inverse` | `bg-surface-inverse` | 짧은 툴팁, 밝은 페이지 위의 어두운 안내 표시 | 없음 |

기본 텍스트는 `--sf-on-surface`, 보조 텍스트는 `--sf-on-surface-variant`를 사용합니다. 반전 표면에는 `--sf-on-surface-inverse`를 사용하세요.

두 가지 변형도 있습니다. **떠오른 표면** `--sf-surface-raised`는 포인터를 올린 카드, 선택된 세그먼트의 바탕, 슬라이더 손잡이에 사용합니다. **중첩 팝업** `--sf-surface-popup-nested`는 메뉴에서 여는 하위 메뉴에 사용합니다. 어두운 테마에서는 높이가 한 단계 올라갈 때마다 배경이 밝아집니다. 밝은 테마에서는 두 변형 모두 페이지와 같은 색이며 그림자와 경계선으로 높이를 구분합니다.

아래 예제에서 두 테마를 비교해 보세요. 탐색 목록이 있는 보조 영역, 카드가 있는 페이지, 메뉴, 툴팁을 한 화면에서 볼 수 있습니다.

:::example {id="guide/colour/surfaces-places" label="다섯 가지 표면"}
:::

밝은 테마의 페이지, 카드, 팝업은 모두 흰색이어서 `--sf-outline-variant` 경계선과 그림자가 경계를 보여 줍니다. 어두운 테마에서는 그림자가 거의 보이지 않으므로 높은 표면일수록 배경을 밝게 합니다. 페이지보다 높은 요소에는 **위치에 맞는 배경과 그림자를 함께** 적용하세요. [표면과 그림자](/ko/guide/colour/elevation/)

### 피해야 할 사용법

- 표면 역할 대신 팔레트 단계(`--sf-surface-2` … `--sf-surface-5`, `--sf-neutral-95`)를 직접 지정하면 테마를 바꿨을 때 요소의 높이를 제대로 표현할 수 없습니다.
- 카드 안에 카드를 놓을 때는 배경을 한 겹 더 채우지 마세요. 안쪽 카드에는 `--sf-outline-variant` 경계선이면 충분합니다.
- 짧은 툴팁은 반전 표면을 사용합니다. 버튼이나 링크를 넣으려면 팝오버를 사용하세요.

## 표면 위의 반투명 레이어

아래 배경이 비치기 때문에 페이지, 카드, 팝업 메뉴에서 같은 레이어 역할을 사용할 수 있습니다.

| 레이어 | 단계 | 역할 | 사용처 |
|:---|:---|:---|:---|
| 컨트롤 바탕 | 16 / 20 / 24 | `--sf-surface-container`, `-hover`, `-active` | 채움형 입력란, 강조색이 없는 토널 버튼, 태그 |
| 상태 레이어 | 4 / 8 / 12 | `--sf-surface-state-hover`, `-select`, `-active` | 배경 채움이 없는 메뉴 항목이나 표 행의 호버, 목록 내 선택, 누름 상태 |
| 비활성 | 12, 텍스트 80 / 48 | `--sf-surface-disabled`, `--sf-on-surface-disabled` | 비활성 컨트롤의 바탕과 텍스트 |
| 스크림 | 64 | `--sf-scrim-color` | 대화상자나 드로어 뒤 페이지 |
| 사진 위의 반투명 배경 | 48 / 64 / 80 | `--sf-surface-media`, `-hover`, `-active`. 클래스는 `sf-surface-media` | 사진과 동영상 위의 캡션과 버튼 |

컨트롤 바탕과 상태 레이어는 겹쳐집니다. 바탕이 있는 메뉴 항목에 포인터를 올리면 바탕 위에 호버 레이어가 추가됩니다. 이런 바탕이나 레이어에 보조 텍스트를 표시할 때는 `--sf-on-surface-container-variant`를 사용하세요. 어두운 카드에 레이어를 얹으면 일반 `--sf-on-surface-variant`의 대비가 4.5:1 아래로 떨어질 수 있습니다. [대비](/ko/guide/colour/contrast/)

:::example {id="guide/colour/surfaces-layers" label="세 가지 표면의 레이어"}
:::

두 테마에서 모든 표면에 같은 불투명도 단계를 적용합니다. 레이어의 기준색만 밝은 테마에서는 회색, 어두운 테마에서는 흰색에 가까운 색으로 바뀝니다. 그래서 페이지와 카드, 메뉴에 놓인 행이 비슷한 강도로 보입니다.

### 스크림과 사진 위의 반투명 배경

모달 대화상자나 드로어를 열면 뒤쪽 페이지를 조작할 수 없습니다. **스크림** `--sf-scrim-color`로 뒤를 덮으세요. 두 테마 모두 불투명도 64%의 검정이며 유틸리티는 `bg-scrim`입니다. 대화상자는 스크림 위에 팝업 표면으로 놓고 `--sf-shadow-modal` 그림자를 적용합니다.

사진 위의 캡션과 버튼에는 `sf-surface-media`를 사용합니다. **반투명 유리 효과**로 불투명도 48%의 검정, 배경 흐림, 흰색 텍스트와 전용 상태 레이어를 적용합니다. 테마를 바꿔도 사진이 그대로이므로 이 효과도 유지됩니다.

:::example {id="guide/colour/surfaces-scrim-glass" label="스크림과 반투명 배경"}
:::

대화상자, 드로어, 모바일 헤더 메뉴, 검색 창은 같은 스크림을 사용합니다. 가벼운 베일 `--sf-surface-veil`(8%)은 페이지 조작을 막는 창 뒤에 사용하지 않습니다.

## 선택 항목과 현재 위치

현재 탐색 섹션, 선택한 메뉴 항목, 알약 모양 탭, 칩, 달력의 날짜에는 **`--sf-primary-container`** 배경과 `--sf-on-primary-container` 텍스트를 사용합니다. 이 색상은 테마 강조색을 따릅니다. 첫 번째 예제에서 보듯 페이지, 보조 영역, 카드, 팝업 어디에서나 선택 항목을 구분할 수 있습니다.

`--sf-surface-state-select`(8%)는 체크한 행이나 드래그하는 항목처럼 사용자가 직접 표시한 대상을 은은하게 구분할 때 적합합니다. 어두운 테마에서는 선택 배경과 호버 배경의 차이가 작습니다. 현재 탐색 항목에는 굵은 글씨, 표시선 또는 체크 표시도 함께 쓰세요.

## 상태와 색상

일곱 가지 색상 역할 `primary`, `secondary`, `tertiary`, `info`, `success`, `warning`, `error`는 같은 규칙을 따릅니다.

| 강도 | 배경 | 텍스트 | 경계선 | 상태 |
|:---|:---|:---|:---|:---|
| 부드러운 색 | `--sf-{role}-container` (변형 `-hover`, `-active`) | `--sf-on-{role}-container` | `--sf-{role}-outline` | `--sf-{role}-state-hover`, `-select`, `-active` |
| 강한 색 | `--sf-{role}` (변형 `-hover`, `-active`) | `--sf-on-{role}` | — | — |

부드러운 색 배경도 하나의 표면입니다. 그 위의 컨트롤에는 같은 색상 역할을 적용합니다. 경계선에는 `--sf-{role}-outline`, 텍스트에는 `--sf-on-{role}-container`, 호버에는 `--sf-{role}-state-hover`를 사용하세요. 색이 있는 바탕에 회색 경계선을 그리면 대비가 떨어질 수 있습니다. 같은 역할의 경계선은 대비를 유지합니다.

:::example {id="guide/colour/surfaces-colour" label="상태와 색상"}
:::

## 표면색으로 틈 만들기

배지와 온라인 상태 점 둘레, 겹친 아바타 사이의 경계, 스위치 손잡이 주위의 틈, 표 테두리 뒤의 배경에는 현재 표면색인 **`--sf-surface-place`**를 사용합니다. 기본값은 페이지 배경입니다. 표면 유틸리티 `bg-surface-page`, `bg-surface-area`, `bg-surface-card`, `bg-surface-popup`, `bg-surface-popup-nested`와 색상 유틸리티 `bg-{role}`, `bg-{role}-container`는 자신의 표면색을 설정합니다. Framework 팝업 컴포넌트도 마찬가지입니다.

아래 예제는 겹친 원 세 개에 각각 `3px solid var(--sf-surface-place)` 테두리를 그립니다. 테두리가 어느 표면에서든 배경색과 일치해 원 사이에 틈이 있는 것처럼 보입니다.

:::example {id="guide/colour/surfaces-place-cutout" label="표면색으로 구분한 원"}
:::

자체 컴포넌트에서 유틸리티 없이 배경을 지정한다면 표면색도 함께 선언하세요.

```css
.project-panel {
  background-color: var(--sf-surface-card);
  --sf-surface-place: var(--sf-surface-card);
}
```

## 컴포넌트 배경

컴포넌트도 페이지와 같은 기준을 따릅니다. 위치를 나타내는 표면은 불투명하고 그 위에 얹는 요소는 반투명합니다. 같은 입력란, 태그, 버튼을 페이지, 사이드바, 카드, 팝업 사이에서 옮겨도 배경을 따로 조정할 필요가 없습니다.

| 요소 | 배경 | 이유 |
|:---|:---|:---|
| 테두리형 입력란, 선택 목록 버튼, 여러 줄 입력란 | 채움 없음 | 테두리로 형태를 나타내며 바탕에는 표면색이 보임 |
| 채움형 입력란 | `--sf-surface-container`, 호버 시 `--sf-surface-container-hover` | 반투명하므로 어느 표면에나 사용 가능 |
| 세그먼트 트랙, 진행 표시줄, 스켈레톤 | 컨트롤 바탕 | 같은 원리 |
| 세그먼트 선택 표시 | 밝은 테마에서는 떠오른 표면과 그림자, 어두운 테마에서는 트랙 위에 `--sf-surface-container-active` | 트랙보다 항상 밝게 보임 |
| 태그, 토널 버튼, 배지 | 컨트롤 바탕. 상태를 나타내면 해당 상태의 부드러운 배경 | — |
| 선택된 알약 모양 탭, 눌린 버튼, 선택한 목록 항목 | `--sf-primary-container` | 선택 상태에 공통 역할 사용 |
| 탐색 메뉴의 현재 항목 | 더 진한 `--sf-primary-container-active`와 굵은 텍스트 | 패널 배경과 호버 상태 양쪽에서 구별됨 |
| 호버 중인 메뉴 항목이나 목록 행 | `--sf-surface-state-select` 레이어 | 모든 표면에서 보이며 선택 항목보다 은은함 |
| 표 행의 줄무늬와 호버 | `--sf-surface-state-hover`. 체크한 행은 `--sf-surface-state-select` | — |
| 체크박스, 스위치, 라디오 버튼의 바탕 | 현재 표면색 `--sf-surface-place` | 틈의 색이 배경과 일치함 |
| 코드, 아코디언, 중립적인 메시지, 카드 안쪽의 구획 | 컨트롤 바탕 | 내부 구획에 같은 역할 사용 |
| 카드 | 카드 표면. 카드나 대화상자 안에서는 채움 없이 `--sf-outline-variant` 경계선만 사용 | 카드 위에 배경을 더 쌓지 않음 |
| 열린 목록, 메뉴, 팝오버, 알림, 대화상자 | 팝업 표면 `--sf-surface-popup` | — |
| 대화상자나 메뉴에서 연 목록 또는 메뉴 | 중첩 팝업 `--sf-surface-popup-nested` | 어두운 테마에서 상위 표면보다 밝음 |
| 짧은 툴팁 | 반전 표면 `--sf-surface-inverse` | — |
| 비활성 요소 | `--sf-surface-disabled` | — |

### 카드 안쪽 구획

카드 안의 합계, 관련 입력란 묶음, 조건 안내에는 `--sf-surface-container` 바탕과 `--sf-radius--ui` 모서리를 사용하세요. 이 중립색 바탕은 불투명도 8%로 두 테마 모두 표면보다 한 단계 어둡습니다. 채움형 입력란은 바탕에 묻히기 쉬우므로 테두리형을 사용하세요. 불투명한 보조 영역 색을 쓰면 사이드바에서는 구획이 사라지고 어두운 카드에서는 움푹 들어가 보입니다.

### 색상이 있는 표면

`bg-primary-container`처럼 부드러운 색상의 표면에서는 컨트롤 바탕과 상태 레이어가 표면색을 따릅니다. 채움형 입력란과 태그, 세그먼트 트랙은 표면과 같은 색조로 조금 더 진하게 보입니다. `bg-primary` 같은 강한 색상의 헤더에서는 중립색 역할과 강조색 역할이 모두 조정됩니다. 채움형 버튼, 체크된 체크박스, 켜진 스위치는 표면의 텍스트 색상을 사용하므로 파란 헤더 위의 버튼은 흰색이 됩니다. 그 안의 카드, 메뉴, 알림처럼 자체 불투명 배경이 있는 요소는 테마의 일반 텍스트 색상을 다시 사용합니다.

### 밀도

컴팩트 밀도는 크기만 바꿉니다. 모든 컴포넌트는 기본 밀도와 컴팩트 밀도에서 같은 배경색을 사용합니다.

## 배경 선택하기

1. **본문인가요?** 페이지 배경 `--sf-surface-page`를 사용합니다.
2. **목록, 탐색, 레일처럼 본문 옆에 놓인 열인가요?** 보조 영역 `--sf-surface-area`를 사용하고 `--sf-outline-variant` 선으로 페이지와 구분합니다.
3. **페이지 흐름 안의 독립된 블록인가요?** 카드 `--sf-surface-card`와 경계선 `--sf-outline-variant`를 사용합니다. 링크 역할을 하는 카드만 호버 시 그림자를 표시합니다.
4. **페이지 위에 열렸다가 닫히나요?** 팝업 `--sf-surface-popup`과 `--sf-shadow-overlay`를 사용합니다. 대화상자나 드로어가 뒤쪽 페이지 조작을 막는다면 `--sf-shadow-modal`과 스크림 `--sf-scrim-color`를 사용합니다.
5. **짧은 툴팁인가요?** 반전 표면 `--sf-surface-inverse`를 사용합니다.
6. **표면 위의 컨트롤이나 포인터 반응인가요?** 컨트롤 바탕, 상태 레이어, 비활성 레이어 중 적절한 반투명 레이어를 선택합니다.
7. **선택 항목이나 현재 위치인가요?** `--sf-primary-container`를 사용합니다.
8. **상태를 알리는 메시지인가요?** 해당 역할의 부드러운 배경 `--sf-{role}-container`를 사용합니다. 그 위의 컨트롤에도 같은 역할의 색상을 적용합니다.

어느 경우에도 해당하지 않으면 개별 색조를 임의로 추가하기 전에 Framework에 새 표면 역할이 필요한지 문의하세요.

## 이름 규칙

배경 이름은 **역할 → 변형 → 상태** 순서로 구성됩니다. 각 부분은 팔레트의 단계 번호 대신 쓰임새를 나타냅니다.

| 구성 요소 | 예시 |
|:---|:---|
| 표면 역할 | `--sf-surface-page`, `--sf-surface-card`, `--sf-surface-popup` |
| 변형 | `--sf-surface-popup-nested`, `--sf-on-surface-card-variant`, `--sf-primary-container-strong` |
| 상태 | `--sf-surface-state-hover`, `--sf-surface-container-active`, `--sf-surface-disabled` |
| 역할에 맞춘 경계선 | `--sf-primary-outline`, `--sf-error-outline` |

기존 단계·높이 이름(`surface-0`, 높이 클래스), `-transparent-*` 접미사, `outline-{role}`, `disable`은 2027년 1월 1일까지 새 이름의 별칭으로 동작합니다. `elevation-N`은 표면에 맞는 클래스 두 개로 교체하세요. [새 그림자 이름](/ko/guide/connection/updating/#새-그림자-이름)과 변경 기록에서 정리한 [이전 변수 이름](/ko/guide/connection/updating/#이전-변수-이름)에서 대응표를 확인할 수 있습니다.

## 관련 문서

- [표면과 그림자](/ko/guide/colour/elevation/) — 위치별 그림자와 스크림
- [투명도](/ko/guide/colour/transparency/) — 불투명도 단계와 세 가지 계열
- [색상 역할](/ko/guide/colour/colour-roles/) — 색상 역할 전체와 동작
- [대비](/ko/guide/colour/contrast/) — 보조 텍스트의 대비 기준과 측정
- [배경색](/ko/utilities/background/background-color/) — 카탈로그의 `bg-*` 유틸리티
