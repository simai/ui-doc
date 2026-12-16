---
title: "참고 링크"
description: "경로, 출처 또는 짧은 설명을 링크와 함께 표시합니다."
profile: reference
---

# 참고 링크

:badge[sf-reference-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.3]{variant=outline scheme=on-surface size=1/2}

참조 링크는 대상과 함께 경로, 출처 또는 레코드 식별자 같은 정보를 짧게 표시합니다. 카드 전체를 눌러 이동할 수 있습니다. 본문에 설명 없는 일반 링크를 넣을 때는 [링크](/ko/components/navigation/link/)를 사용하세요.

## 예제

:::example {id="components/reference-link/overview" label="경로가 있는 참조 링크"}
:::

## 마크업

기본 마크업은 `sf-reference-link` 안에 아이콘 `sf-reference-link__icon`과 링크 `sf-reference-link__link`가 있는 `sf-reference-link__main`를 배치하고 그 뒤에 경로나 레코드 번호 `sf-reference-link__meta`를 둡니다. 이전 부분 이름 `sf-reference-link-left`과 `sf-reference-link-text`도 인식합니다.

- 링크에는 실제 `<a href>`을 사용하며 클릭 영역은 카드 전체로 확장됩니다.
- 아이콘과 설명은 선택 사항입니다. 장식용 아이콘에는 `aria-hidden="true"`을 지정하세요.
- 이 컴포넌트에는 자체 JavaScript가 없습니다.

## 변형

### 크기

`sf-reference-link--size-1/2` • [참조](#클래스)

크기 클래스를 생략하면 한 열에 맞는 카드가 됩니다. 이름 아래에 경로나 레코드 번호가 보조 색상의 1/2단계 텍스트 한 줄로 표시되며 이름과 같은 지점에서 시작합니다. 긴 이름은 두 줄 뒤에서 말줄임표로 줄입니다. `sf-reference-link--size-1/2`, `--size-1` 또는 `--size-2`을 지정하면 링크와 설명을 한 줄에 배치하고 같은 단계의 필드에 맞춰 여백과 글자 크기를 조정합니다.

:::example {id="components/reference-link/sizes" label="참조 링크 크기"}
:::

### 텍스트 줄에 맞춤

`sf-reference-link--line-1/2` • [참조](#클래스)

`sf-reference-link--line-1/2`, `--line-1`, `--line-2`은 안쪽 여백을 제거하고 같은 단계의 텍스트 줄 높이로 링크를 표시합니다. 본문이나 목록 안에서 사용하세요.

:::example {id="components/reference-link/line" label="텍스트 줄에 맞춤"}
:::

### 테두리 없음

`sf-reference-link--plain` • [참조](#클래스)

`sf-reference-link--plain`은 테두리, 배경 및 여백을 제거하고 너비를 텍스트에 맞춥니다. 레코드 필드나 표 셀처럼 이미 테두리가 있는 곳에서 이중 테두리를 피할 수 있습니다.

:::example {id="components/reference-link/plain" label="테두리가 있는 링크와 없는 링크"}
:::

### 본문 안

`sf-reference-link--inline` • [참조](#클래스)

`<span>` 루트에 `sf-reference-link--inline`을 지정하면 링크가 문장 안에서 주변 텍스트의 크기와 줄바꿈을 따르며 테두리나 여백이 없습니다. 아이콘과 이름의 첫 단어는 `sf-reference-link__start` 안에 공백 없이 나란히 넣으세요. 좁은 화면에서 아이콘만 줄 끝에 남는 것을 막습니다. 본문의 이름 `sf-reference-link__label`는 항상 밑줄이 있고 번호 `sf-reference-link__number`는 보조 색상으로 표시되며 줄바꿈되지 않습니다. 카드나 행에서는 호버 또는 키보드 포커스 시에만 밑줄이 표시됩니다. 본문 링크의 방문 색상은 `data-sf-visited="on"` 안에서만 적용됩니다.

:::example {id="components/reference-link/inline" label="본문 안의 참조 링크"}
:::

## 상태

호버 및 누름 시 카드의 배경색과 테두리 색상이 자동으로 바뀝니다.

### 삭제 또는 접근 권한 없음

`sf-reference-link--gone` • [참조](#클래스)

레코드가 삭제되었거나 접근 권한이 없으면 링크를 제거하세요. 루트에는 `sf-reference-link--gone`, 아이콘에는 `link_off`를 지정하고 이름 뒤의 `sf-reference-link__reason`에 ‘삭제됨’ 또는 ‘접근 권한 없음’ 같은 이유를 표시합니다. 텍스트와 아이콘은 보조 색상을 사용합니다.

:::example {id="components/reference-link/gone" label="삭제된 레코드와 접근할 수 없는 레코드"}
:::

### 비활성

`disabled` 또는 `aria-disabled="true"` 클래스는 카드의 색상을 흐리게 할 뿐 링크 이동을 막지 않습니다. `<a>` 대신 `href`가 없는 비대화형 요소를 사용하세요.

:::example {id="components/reference-link/state-disabled" label="비활성"}
:::

### 포커스

Tab 키로 이동하면 링크 텍스트만이 아니라 카드 전체에 포커스 링이 표시됩니다. 예제의 링크에 지정한 `focus-visible` 클래스는 CSS에서 `:focus-visible`와 동일하게 처리됩니다.

:::example {id="components/reference-link/state-focus" label="포커스를 받은 참조 링크"}
:::

## 접근성

- 링크 텍스트는 이동할 대상을 설명해야 합니다. 부가 정보로 표시하는 경로는 접근 가능한 이름을 대신할 수 없습니다.
- 새 탭에서 여는 링크에는 `rel="noopener"`을 지정하고, 텍스트 뒤에 `<i class="sf-reference-link__tab sf-icon" aria-hidden="true">arrow_outward</i>` 기호와 스크린 리더용 `sf-reference-link__tab-words` 문구 ‘(새 탭에서 열림)’을 제공합니다. Smart 컴포넌트는 이를 자동 생성합니다.
- 사용할 수 없는 대상은 링크로 제공하지 마세요. `href`가 없으면 포커스를 받지 않습니다.
- 고대비 모드에서는 포커스 링에 시스템 강조 색상이 적용됩니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-reference-link` |
| 구성 요소 | `sf-reference-link-left`, `sf-reference-link-text`, `sf-reference-link__copy`, `sf-reference-link__icon`, `sf-reference-link__label`, `sf-reference-link__link`, `sf-reference-link__main`, `sf-reference-link__meta`, `sf-reference-link__number`, `sf-reference-link__reason`, `sf-reference-link__start`, `sf-reference-link__tab`, `sf-reference-link__tab-words` |
| 수정자 | `sf-reference-link--copy`, `sf-reference-link--gone`, `sf-reference-link--inline`, `sf-reference-link--line-1`, `sf-reference-link--line-1/2`, `sf-reference-link--line-2`, `sf-reference-link--plain` |
| 크기 | `sf-reference-link--size-1`, `sf-reference-link--size-1/2`, `sf-reference-link--size-2` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-reference-link`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-reference-link-background-color` | 카드의 기본 배경색입니다. 호버, 누름 및 비활성 상태에는 별도 색상을 사용합니다. | `transparent` |
| `--sf-reference-link-border-color` | 카드의 기본 테두리입니다. 호버 및 비활성 상태에는 별도 테두리가 적용됩니다. | `var(--sf-outline-variant)` |
| `--sf-reference-link-radius` | 카드 모서리 반경 | `var(--sf-radius--ui)` |
| `--sf-reference-link-link-color` | 링크 색상 | `var(--sf-link)` |
| `--sf-reference-link-padding-inline` | 카드의 인라인 시작 및 끝 여백입니다. `plain`에는 적용되지 않습니다. | `var(--sf-space-1)`. 크기, line 및 스타일에 따라 다릅니다. |
| `--sf-reference-link-padding-block` | 카드 콘텐츠 위아래 여백입니다. `plain`에는 적용되지 않습니다. | `var(--sf-space-1)`. 크기, line 및 스타일에 따라 다릅니다. |
| `--sf-reference-link-gap` | 링크와 뒤따르는 텍스트 사이 간격 | `var(--sf-space-1)`. 크기와 line에 따라 다릅니다. |

```css
.sf-reference-link {
  --sf-reference-link-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-reference-link`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-reference-link--accent` | `var(--sf-primary)` | `color` |
| `--sf-reference-link--background-color` | `var(--sf-reference-link-background-color, transparent)` | `background-color` |
| `--sf-reference-link--border-color` | `var(--sf-reference-link-border-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-reference-link--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-reference-link.sf-reference-link--size-1/2`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-reference-link--gap` | `var(--sf-space-1)` | `gap`, `padding-inline-end` |
| `--sf-reference-link--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-reference-link.sf-reference-link--size-1/2`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height`, `height`, `block-size`, `width`, `inline-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-inline-start` |
| `--sf-reference-link--link` | `var(--sf-link)` | `color` |
| `--sf-reference-link--main-gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-reference-link.sf-reference-link--line-1/2`의 값은 `var(--sf-space-1/4)`입니다. | `gap`, `padding-inline-start` |
| `--sf-reference-link--padding-block` | `calc((var(--sf-ui-3--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-px))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-reference-link--padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-end`, `inset-inline-end` |

## 관련 문서

- [링크](/ko/components/navigation/link/)
- [참조 링크 Smart 컴포넌트](/ko/smart/content/reference-link/)
