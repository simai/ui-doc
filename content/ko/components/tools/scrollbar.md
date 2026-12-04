---
title: "스크롤바"
description: "모든 스크롤 영역에 공통 스크롤바가 적용됩니다. 스크롤 시 표시되고 잠시 후 숨겨지며 스크롤바 공간은 유지됩니다."
profile: reference
---

# 스크롤바

:badge[sf-scrollbar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

SIMAI Framework에서 스크롤 가능한 모든 영역은 별도의 초기화 없이 공통 스크롤바를 사용합니다. 전체 너비는 14px로, 콘텐츠 쪽 간격 4px, 손잡이 6px, 바깥쪽 간격 4px로 구성됩니다. 트랙은 투명하고 손잡이 양 끝은 둥급니다. 손잡이는 해당 영역의 테두리 색(`--sf-outline`)을 사용하며 누르고 있는 동안에는 보조 텍스트 색을 사용합니다. 스크롤바 공간이 유지되므로 스크롤바가 나타나거나 사라져도 텍스트가 밀리지 않습니다.

기본적으로 스크롤하거나 포인터가 영역 가장자리에 가까워지거나 영역 안에 포커스가 있으면 스크롤바가 표시됩니다. 영역이 처음 나타날 때도 한 번 표시되고, 활동이 없으면 1초 후에 숨겨집니다. 터치스크린과 강제 색상 모드에서는 시스템 스크롤바를 사용합니다. Firefox는 같은 색상과 숨김 동작을 적용하되 두께는 브라우저가 결정합니다.

`sf-scrollbar`은 `sf-scrollbar__viewport` 영역 하나를 감쌉니다. 영역에 키보드 정지점과 이름을 지정하고 콘텐츠가 더 있는 가장자리에 페이드 효과를 표시합니다. `data-mode`에 지정한 값을 스크롤바 클래스로 변환합니다.

## 예제

:::example {id="components/scrollbar/overview" label="스크롤바가 있는 목록"}
:::

## 마크업

위 예제의 기본 마크업은 루트 `sf-scrollbar`과 직계 자식 `sf-scrollbar__viewport`로 구성됩니다. 콘텐츠는 자식 요소 안에 넣습니다.

- 높이(가로 스크롤인 경우 너비)는 컴포넌트를 사용하는 레이아웃에서 지정합니다. 콘텐츠는 주어진 영역 안에서 스크롤됩니다.
- 직계 자식 `sf-scrollbar__viewport`만 스크롤됩니다.
- `aria-label` 또는 `aria-labelledby`를 사용해 영역에 접근 가능한 이름을 제공하세요.

## 변형

### 스크롤바 스타일

클래스는 스크롤 영역에 지정하며 조합할 수 있습니다. `sf-scrollbar`에서는 같은 값을 `data-mode`에 공백으로 구분하여 작성하세요(예: `data-mode="thin flush"`).

| 클래스 | `data-mode` 값 | 동작 | 사용 위치 |
|:---|:---|:---|:---|
| `scrollbar-always` | `always` | 항상 표시 | 표, 로그, 코드, 긴 피드 |
| `scrollbar-thin` | `thin` | 기본 두께 2px, 가장자리에 접근하면 6px | 사이드바 탐색, 목차 |
| `scrollbar-flush` | `flush` | 바깥쪽 여백 없음 | 창 또는 패널 가장자리에 붙은 테두리 없는 영역 |
| `scrollbar-square` | `square` | 모서리를 둥글게 처리하지 않음 | 직사각형 영역, 미디어 |
| `scrollbar-hidden` | `hidden` | 표시하지 않음 | 가장자리 페이드 또는 화살표가 있는 칩 및 탭 목록 |

메뉴, 선택 목록, 사이드바, 창, 테두리가 있는 목록, 텍스트 필드 및 페이지 전체에는 수정자 없이 사용하세요.

:::example {id="components/scrollbar/modes" label="기본 스크롤바, always, thin 및 hidden"}
:::

### 축

`data-axis="horizontal"`은 가로로 스크롤하는 트랙을 만듭니다. 가장자리 페이드도 가로 방향으로 적용되며 글쓰기 방향을 따릅니다.

:::example {id="components/scrollbar/horizontal" label="가로 스크롤"}
:::

## 적용

### 가장자리 페이드

콘텐츠가 영역 밖으로 이어지면 해당 가장자리가 서서히 흐려져 콘텐츠가 더 있음을 알려 줍니다. 스크립트가 `data-sf-scrollbar-more` 속성(`start`, `end` 또는 `both`)으로 해당 가장자리를 표시하고 스타일이 `--sf-scrollbar-fade-size` 길이(기본값 `--sf-space-2`)의 페이드를 적용합니다. 콘텐츠가 모두 보이거나 끝까지 스크롤하면 해당 가장자리의 페이드는 사라집니다. 영역의 페이드를 끄려면 `0px`을 지정하세요. 스크롤바는 영역 옆에 있으므로 페이드의 영향을 받지 않습니다.

### 이전 표기

다음 표기는 2027년 1월 1일까지 동작합니다. 사용 시 `SF.deprecations`에 대체 표기 안내가 기록됩니다.

| 이전 방식 | 권장 표기 |
|:---|:---|
| `data-mode="overlay"`, `data-mode="standard"` | 생략합니다. 기본 동작입니다. |
| `data-mode="persistent"` | `data-mode="always"` |
| `data-sf-scrollbar` | `data-mode` |
| `scroll-hover` | 생략합니다. 스크롤바는 자동으로 숨겨집니다. |
| 색상을 지정하는 `scroll-subtle`, `scroll-bg-*`, `scroll-*` | 생략합니다. 해당 영역의 색상을 사용합니다. |
| `scroll-radius-1…4`, `scroll-bg-radius-1…4` | 생략하여 둥근 끝을 사용하거나 `scrollbar-square`을 지정합니다. |
| `scroll-1…4`, `scroll-bg-1…4` | 생략하면 표준 두께가 적용됩니다. 얇은 스크롤바는 `scrollbar-thin`을 사용합니다. |
| `scrollbar` 클래스 | 생략합니다. 각 스크롤 영역에 스크롤바가 적용됩니다. |

## 접근성

- `sf-scrollbar__viewport` 영역에는 `tabindex="0"`이 없으면 추가되고 `region` 역할이 부여됩니다. 접근 가능한 이름은 영역의 `aria-label` 또는 `aria-labelledby`에서 가져옵니다. 없으면 래퍼의 `aria-label`을 사용하고, 이 값도 없으면 페이지 언어로 ‘스크롤’을 표시합니다. 방향키, Page Up, Page Down, Home, End로 스크롤할 수 있습니다.
- 스크롤바만이 추가 콘텐츠가 있음을 알려 주는 경우에는 `scrollbar-hidden`을 사용하지 마세요. 잘린 콘텐츠의 일부가 가장자리에 보이도록 구성하세요.
- 동작 줄이기를 설정하면 스크롤바가 애니메이션 없이 표시되거나 숨겨집니다.

## JavaScript

스크립트는 페이지가 로드될 때와 마크업이 추가될 때 `.sf-scrollbar` 루트를 찾습니다. `SF.Scrollbar.init(target)`는 `target` 안의 루트를 초기화하고 `SF.Scrollbar.destroy(root)`는 이벤트 처리기를 제거합니다. 스크립트는 루트의 `data-sf-scrollbar-overflow`(스크롤할 내용이 있으면 `true`) 및 `data-sf-scrollbar-more` 속성을 갱신합니다. 이 컴포넌트는 이벤트를 발생시키지 않습니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-scrollbar` |
| 구성 요소 | `sf-scrollbar__viewport` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-scrollbar`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-scrollbar--fade-direction` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-scrollbar__viewport`의 값은 `to bottom`입니다. | `mask-image` |
| `--sf-scrollbar--fade-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-scrollbar__viewport`의 값은 `0px`입니다. | `mask-image` |
| `--sf-scrollbar--fade-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-scrollbar__viewport`의 값은 `0px`입니다. | `mask-image` |

## 관련 문서

- [목차](/ko/smart/navigation/contents/)
