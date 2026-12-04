---
title: "키보드 키"
description: "안내문과 툴팁에서 키 또는 단축키 조합을 표시합니다."
profile: reference
---

# 키보드 키

:badge[sf-kbd]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

‘`Ctrl` + `S`를 누르세요’처럼 사용자가 눌러야 할 키를 키캡 모양으로 표시합니다. 사용 안내, 툴팁 및 단축키 도움말에 사용하세요.

## 예제

:::example {id="components/kbd/overview" label="텍스트 안의 키"}
:::

## 마크업

기본 마크업은 키 이름을 담은 의미 요소 `<kbd>`입니다. `<kbd>`에는 클래스 없이도 스타일이 적용됩니다. 다른 요소에 같은 모양을 적용하려면 `sf-kbd` 클래스를 사용하세요.

- 조합 안의 각 키를 별도의 `<kbd>`에 넣으세요.
- 운영체제별로 달라지는 단축키는 `data-sf-shortcut`에 한 번만 작성하세요(`mod+k`). Mac에서는 ⌘, 다른 시스템에서는 Ctrl이 표시됩니다. 개별 키의 이름은 키보드에 적힌 단어로 작성합니다. 예: `Esc`, `Enter`.
- Loader는 페이지에서 `<kbd>`을 발견하면 스타일과 스크립트를 자동으로 불러옵니다.

## 변형

### 키 조합

`sf-kbd--group` • [참조](#클래스)

키 조합은 세 가지 방식으로 작성할 수 있습니다. 가장 단순한 방식은 개별 `<kbd>` 사이에 ‘+’를 넣는 것입니다. 키들을 `<kbd>`로 감싸면 HTML에서 하나의 조합 입력을 의미하며 바깥 테두리 없이 키가 작은 간격을 두고 나란히 표시됩니다. `sf-kbd--group`은 중첩된 `<kbd>`가 없는 요소에 같은 배치를 적용합니다.

:::example {id="components/kbd/group" label="키 조합 표기 방식"}
:::

### 본문의 키 조합

`data-sf-shortcut`

도움말이나 ‘검색하려면 …을 누르세요’ 같은 문장에서는 버튼 및 필드의 `shortcut` 설정과 같은 표기를 빈 `<kbd>`의 `data-sf-shortcut` 속성에 작성하세요. 컴포넌트가 키를 채우며 `mod`은 Mac에서 ⌘, 다른 시스템에서 Ctrl이 됩니다. 본문에서는 ‘+’ 없이 각 키를 별도로 표시합니다. 옆에는 스크린 리더용 키 이름(예: ‘Command K’, ‘Enter’)을 페이지 언어로 제공하고 키캡 문자는 숨기므로 `aria-label`을 작성할 필요가 없습니다. 페이지에 `<kbd>`가 있을 때만 스크립트를 로드하며, 키를 채우기 전에는 빈 `<kbd>`가 보이지 않습니다.

:::example {id="components/kbd/shortcut" label="본문의 키 조합 예제"}
:::

### 정사각형 키

`sf-kbd--square` • [참조](#클래스)

문자, 숫자 또는 `⌘`처럼 기호 하나만 있는 키는 너비와 높이가 같습니다. `Esc`, `Enter` 같은 단어가 있는 키는 단어 너비에 맞춥니다. 텍스트 없는 기호에는 `aria-label`로 키 이름을 제공하세요.

:::example {id="components/kbd/square" label="한 글자 키와 단어가 있는 키"}
:::

### 주변 요소에 맞는 크기

본문에서는 주변 텍스트보다 한 단계 작게, 버튼이나 필드에서는 해당 컨트롤보다 한 단계 작게 표시됩니다. 별도 크기 클래스는 없습니다.

| 위치 | 키캡 / 문자 |
|:---|:---|
| 텍스트 16/24 | 20 / 14 |
| 텍스트 14/20 | 16 / 12 |
| 버튼 및 필드 크기 1/3, 1/2 | 16 / 12 |
| 버튼 및 필드 크기 1 | 20 / 14 |
| 버튼 및 필드 크기 2 | 24 / 16 |
| 버튼 및 필드 크기 3 | 28 / 20 |

휴대전화와 조밀한 영역에서도 해당 크기 체계에 같은 규칙이 적용됩니다. 키는 텍스트 줄 가운데에 놓이며 줄 높이를 늘리지 않습니다.

:::example {id="components/kbd/sizes" label="세 가지 텍스트 크기 안의 키"}
:::

### 버튼과 메뉴 안의 키

`sf-kbd-join` • [참조](#클래스)

배치한 위치에 따라 키 모양이 달라집니다.

| 위치 | 보기 | 모양 |
|:---|:---|:---|
| 페이지 본문 | `key` | 가는 테두리와 아래쪽 경계가 있는 키캡 |
| 버튼 및 필드 | `cap` | 버튼 텍스트 색상을 바탕으로 한 옅은 키캡으로 테두리가 없으며 채움 버튼 위에서도 읽을 수 있습니다. |
| 메뉴, 선택 목록 및 툴팁 | `plain` | 키캡 없이 행 레이블 크기의 문자를 보조 색상으로 표시합니다. |

위치에 따른 스타일을 바꾸려면 키나 그룹에 `appearance="key"`, `"cap"` 또는 `"plain"` 속성을 지정하세요. 직접 지정한 스타일이 우선합니다.

버튼에서는 레이블 뒤에 `aria-hidden="true"`가 지정된 `sf-button-shortcut`을 놓고 버튼 자체에는 `aria-keyshortcuts`으로 단축키를 알립니다. 버튼 안에서는 개별 키캡, 메뉴나 선택 목록 및 툴팁에서는 키캡 없는 문자를 사용합니다. ‘+’는 `sf-kbd-join`의 일부입니다. 메뉴에서는 표시하지만 버튼 안의 키캡 사이에는 표시하지 않습니다.

:::example {id="components/kbd/places" label="버튼과 메뉴 안의 단축키"}
:::

## 접근성

- `<kbd>`은 보조 기술에 키보드 입력임을 알립니다. 다른 요소에 `sf-kbd` 클래스를 적용하는 것만으로는 이 의미가 생기지 않습니다.
- `⌘`, `⇧`처럼 문자 설명이 없는 키 기호는 스크린 리더가 정확하게 읽지 못할 수 있습니다. 키 요소에 `aria-label="Command"`을 지정하는 등 안내에 키 이름을 텍스트로 제공하세요.
- 안내에 적은 단축키가 대상 플랫폼에서 실제로 동작하는지 확인하세요.
- 고대비 모드에서는 키 테두리가 시스템 텍스트 색상을 사용합니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-kbd` |
| 구성 요소 | `sf-kbd-join`, `sf-kbd-spoken` |
| 수정자 | `sf-kbd--group`, `sf-kbd--square` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`kbd`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-kbd-size` | 키의 높이와 최소 너비는 주변 요소보다 한 단계 작은 텍스트의 줄 높이입니다. 버튼이나 필드의 크기, 텍스트 클래스 또는 기본 본문 크기에서 결정합니다. | `var(--sf-text-height-1\/2)` |
| `--sf-kbd-padding-inline` | 키캡 또는 키 글자의 좌우 여백 | `var(--sf-space-1\/4)` |
| `--sf-kbd-gap` | 키캡으로 표시하는 조합의 키 사이 간격 | `var(--sf-space-1\/4)` |
| `--sf-kbd-font-size` | 키의 글자 크기는 주변보다 한 단계 작습니다. 버튼이나 필드의 크기, 텍스트 클래스 또는 기본 본문 크기에서 결정합니다. | `var(--sf-text-size-1\/2)` |
| `--sf-kbd-font-family` | 키 및 키캡 글꼴 | `var(--sf-text--family)` |
| `--sf-kbd-radius` | 키 및 키캡 모서리 반경 | `var(--sf-radius--ui)` |
| `--sf-kbd-background-color` | 버튼이나 필드 안의 키캡 배경색입니다. 주변 텍스트 색상을 섞어 만듭니다. | `color-mix(in srgb, currentColor 8%, transparent)` |
| `--sf-kbd-color` | 버튼이나 필드 안의 키 문자는 주변의 텍스트 색상을 그대로 사용합니다. 모든 `sf-button` 스타일에서 키캡 배경과의 대비는 4.5:1 이상입니다. | `currentColor` |
| `--sf-kbd-border-color` | 본문에 있는 키의 테두리와 아래쪽 경계 | `var(--sf-outline-variant)` |
| `--sf-kbd-plain-color` | 메뉴나 선택 목록에 있는 키캡 없는 키 문자의 색상 | `var(--sf-on-surface-variant)` |

```css
kbd {
  --sf-kbd-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-kbd`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-kbd--inline-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where(kbd.sf-kbd--square, .sf-kbd.sf-kbd--square)`의 값은 `var(--sf-kbd--size)`입니다. | `width`, `inline-size` |
| `--sf-kbd--padding-inline` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`의 값은 `var(--sf-kbd-padding-inline, var(--sf-space-1/4))`입니다. | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-kbd--size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`의 값은 `var(--sf-kbd-size, var(--sf-kbd--step-size, var(--sf-text-height-1/2)))`입니다. | `margin`, `min-width`, `min-inline-size`, `height`, `block-size`, `--sf-kbd--inline-size` |
| `--sf-kbd--step-font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where(button, [role=button], [role=combobox], [role=searchbox])`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-kbd--step-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where(button, [role=button], [role=combobox], [role=searchbox])`의 값은 `var(--sf-text-height-1/2)`입니다. | `--sf-kbd--size`, `line-height` |

## 관련 문서

- [툴팁](/ko/components/overlays-media/tooltip/)
