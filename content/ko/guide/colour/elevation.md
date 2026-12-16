---
title: "표면과 그림자"
description: "페이지 위의 네 가지 높이 단계에 맞춰 표면과 그림자를 선택하고, 모달 창에는 스크림을 함께 적용합니다."
---

# 표면과 그림자

그림자는 요소가 페이지와 같은 높이에 있는지, 살짝 올라와 있는지, 콘텐츠 위에 떠 있는지, 닫을 때까지 페이지 조작을 막는 창인지 알려 줍니다. Framework에서는 이 네 위치에 각각 표면과 그림자를 지정합니다. 컴포넌트가 같은 값을 사용하므로 제품이나 테마가 달라도 같은 높이를 알아볼 수 있습니다. 위치별 배경과 그 위에 놓는 레이어는 [배경](/ko/guide/colour/surfaces/)을 참고하세요.

## 네 가지 높이 단계

| 위치 | 그림자 | 표면 | 사용 예 |
|:---|:---|:---|:---|
| 페이지 표면 | `--sf-shadow-flat` — 그림자 없이 `--sf-outline-variant` 선으로 경계를 표시 | `--sf-surface-page`, `--sf-surface-area`, `--sf-surface-card` | 페이지, 영역, 기본 상태의 카드 |
| 살짝 올라온 요소 | `--sf-shadow-raised` | `--sf-surface-raised` | 포인터를 올린 링크 카드, 콘텐츠를 스크롤할 때의 사이트 헤더, 슬라이더 손잡이, 선택된 세그먼트 배경 |
| 팝업 | `--sf-shadow-overlay` | `--sf-surface-popup` | 드롭다운 목록, 메뉴, 컨텍스트 메뉴, 팝오버, 툴팁, 캘린더, 알림 |
| 모달 창 | `--sf-shadow-modal` | `--sf-surface-popup` | 대화상자와 시트. 항상 스크림 위에 표시 |

그림자의 오프셋과 흐림 반경은 크기 척도의 값을 사용합니다.

| 그림자 | 짧은 그림자(키 섀도) | 넓은 그림자(앰비언트 섀도) |
|:---|:---|:---|
| `--sf-shadow-raised` | `0 1px 2px` | `0 2px 8px` |
| `--sf-shadow-overlay` | `0 2px 4px` | `0 8px 16px` |
| `--sf-shadow-modal` | `0 4px 8px` | `0 16px 32px` |

요소가 높아질수록 그림자는 더 멀리, 부드럽게 퍼집니다. 페이지 표면, 살짝 올라온 요소, 팝업, 모달 창은 눈으로 구별할 수 있지만 그보다 세밀한 차이는 알아보기 어렵습니다.

## 그림자의 두 색상

그림자는 두 레이어로 구성됩니다. 각 레이어는 [투명도 척도](/ko/guide/colour/transparency/)에서 서로 다른 불투명도의 검정을 사용합니다.

| 색상 | 밝은 테마 | 어두운 테마 | 효과 |
|:---|:---|:---|:---|
| `--sf-shadow-key-color` | 검정 16% | 검정 28% | 요소 바로 아래에 짧고 짙은 경계를 만듭니다. |
| `--sf-shadow-ambient-color` | 검정 8% | 없음 | 요소 주위에 넓고 부드럽게 퍼집니다. |

어두운 테마에서는 거의 검은 배경 위로 넓게 퍼지는 그림자가 잘 보이지 않아 앰비언트 섀도를 생략합니다. 대신 카드, 살짝 올라온 요소, 팝업 순으로 표면을 한 단계씩 밝게 표시합니다. 페이지 위로 올라오는 요소에는 **해당 단계의 표면과 그림자를 함께** 지정하세요.

그림자에는 유채색을 사용하지 않습니다. 색이 있는 빛은 포커스나 상태 표시로 보이기 때문입니다. 포커스에는 [포커스 링](/ko/utilities/outline/ring/)을 사용하고, 상태는 요소 자체의 색으로 나타냅니다.

## 스크림

모달 창이나 시트가 열리면 그 아래 페이지는 조작할 수 없습니다. 이를 나타내는 스크림 `--sf-scrim-color`는 두 테마 모두 불투명도 64%의 검정입니다. 창을 페이지와 구분하는 것은 이 스크림이므로 더 짙은 그림자를 따로 만들 필요 없이 `--sf-shadow-modal`을 사용합니다.

## 컴포넌트별 높이

| 위치 | 컴포넌트 |
|:---|:---|
| 페이지 표면 | 기본 상태의 카드, 페이지 맨 위의 사이트 헤더, 구분선이 있는 관리 메뉴 하단 패널 |
| 살짝 올라온 요소 | 포인터를 올린 링크 카드와 버튼 카드, 스크롤 중인 사이트 헤더, 세그먼트 선택 배경, 페이지 탐색 막대, 정렬 가능한 목록의 삽입 버튼, 슬라이더 화살표와 점 표시, 범위 슬라이더의 손잡이, 강조 아이콘 |
| 팝업 | 툴팁, 팝오버, 드롭다운 목록, 하위 메뉴, 컨텍스트 메뉴, 국가 번호 선택기, 캘린더, 알림, 목차, 도움말 표시, 프로필 선택기, 검색, 검색 입력 필드, 피드 탐색, 페이지 위에 뜨는 편집기, 범위 슬라이더 값 표시 |
| 모달 창 | 대화상자(`sf-modal`), 시트(`sf-drawer`), 모바일 사이트 헤더 패널, 레이아웃 편집기의 시트 |

## 적용 방법

각 단계의 그림자는 [`shadow-flat`, `shadow-raised`, `shadow-overlay`, `shadow-modal`](/ko/utilities/shadows/element-shadow/) 클래스 하나로 지정합니다. [드롭 섀도](/ko/utilities/shadows/drop-shadow/)에도 같은 단계 이름을 사용합니다. [`bg-surface-card`, `bg-surface-popup`, `bg-surface-popup-nested`](/ko/utilities/background/background-color/)는 표면 배경과 그 위의 보조 텍스트 색을 함께 지정합니다. 예를 들어 `bg-surface-popup shadow-overlay`처럼 두 클래스를 조합합니다. 이전 [`elevation-N` 클래스](/ko/utilities/shadows/elevation/)는 2027년 1월 1일까지 지원합니다.

프로젝트 CSS에서도 같은 단계의 표면과 그림자를 조합합니다.

```css
.project-popup {
  background: var(--sf-surface-popup);
  box-shadow: var(--sf-shadow-overlay);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
}

.project-tile:hover {
  background: var(--sf-surface-raised);
  box-shadow: var(--sf-shadow-raised);
}
```

다음 규칙을 따르세요.

- 컴포넌트에는 네 가지 그림자 중 하나를 사용합니다. `rgb()`, `color-mix` 또는 자체 오프셋을 덧붙이지 않습니다.
- 문서 흐름에 놓인 카드의 경계는 `--sf-outline-variant` 선으로 표시합니다. 링크 카드에 포인터를 올렸을 때 그림자가 나타납니다.
- 모달 창과 시트는 항상 스크림 위에 엽니다.

## 테마에서 설정하기

테마 클래스에 그림자 색상 두 개를 지정하면 컴포넌트를 수정하지 않고 그림자 체계를 바꿀 수 있습니다. 다음 예는 밝은 테마의 그림자를 더 연하게 만듭니다.

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-key-color: light-dark(var(--sf-black--alfa-12), var(--sf-black--alfa-28));
  }
}
```

특정 단계의 그림자 전체를 재정의하면 해당 단계의 모든 컴포넌트에 변경 사항이 반영됩니다.

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-overlay: 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-key-color);
  }
}
```

## 관련 문서

- [배경](/ko/guide/colour/surfaces/) — 다섯 가지 표면 위치와 그 위의 레이어, 선택과 상태 표시
- [표면과 그 위의 콘텐츠](/ko/guide/colour/colour-roles/#표면과-그-위의-콘텐츠) — 표면 역할
- [무채색 역할의 대비](/ko/guide/colour/contrast/#무채색-역할의-대비) — 떠 있는 표면의 보조 텍스트 대비
- [페이지 위의 높이](/ko/guide/size-and-type/borders-and-radii/#페이지-위의-높이) — 요소별 높이 단계
- [요소 그림자](/ko/utilities/shadows/element-shadow/)와 [배경색](/ko/utilities/background/background-color/) — 유틸리티 목록. 이전 클래스는 [높이 유틸리티](/ko/utilities/shadows/elevation/)를 참고하세요.
- [프로젝트 테마](/ko/guide/colour/themes/#프로젝트-테마-만들기) — 프로젝트 테마의 그림자 재정의
