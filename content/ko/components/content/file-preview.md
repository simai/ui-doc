---
title: "파일 미리보기"
description: "첨부 파일의 유형이나 썸네일, 파일명, 크기 및 동작을 표시합니다."
profile: reference
---

# 파일 미리보기

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

선택하거나 첨부한 파일의 유형 아이콘 또는 썸네일, 이름, 크기 및 파일 동작을 한 줄로 표시합니다. 첨부 파일 목록이나 양식 제출 전 선택한 파일에 사용하세요. 업로드 진행과 재시도 기능은 [파일 업로드](/ko/components/forms/file-upload/)에서 제공합니다.

## 예제

:::example {id="components/file-preview/overview" label="파일 미리보기"}
:::

## 마크업

`sf-file-preview`의 구성 요소를 한 줄에 배치합니다. `sf-file-preview-holder`에 아이콘 `sf-icon`을 넣고, 주 영역 `sf-file-preview-main`에 파일명 `sf-file-preview-name`와 크기 `sf-file-preview-size`를 넣은 뒤 동작 영역 `sf-file-preview-actions`을 배치합니다.

- 파일명을 텍스트로 표시합니다. 클래스 기반 마크업은 긴 이름을 최대 두 줄로 표시하고 끝을 말줄임표로 줄입니다. 확장자를 항상 보이게 하려면 중간을 생략하는 Smart 컴포넌트를 사용하세요.
- 미리보기 영역에 파일 유형에 맞는 아이콘을 넣으세요. PDF는 `picture_as_pdf`, 스프레드시트는 `table_chart`, 이미지는 `image`을 사용합니다. 이름 아래에는 유형, 크기 및 날짜를 가운뎃점으로 구분해 표시합니다.
- 양식 제출 전 선택한 파일에는 ‘제거’ 닫기 버튼을 사용하세요. 이미 저장된 파일에는 확인 절차가 있는 ‘삭제’ 버튼을 사용합니다.
- 동작에는 접근 가능한 이름에 파일명을 포함한 기본 HTML [아이콘 버튼](/ko/components/actions/icon-buttons/)을 사용합니다.
- 동작 영역은 선택 사항입니다. 생략하면 미리보기 영역과 파일명만 남습니다.
- 이 컴포넌트에는 자체 JavaScript가 없습니다. 삭제와 다운로드는 애플리케이션이 처리합니다.
- Loader가 `sf-file-preview` 마크업을 찾아 컴포넌트 스타일을 자동으로 로드합니다.

## 변형

### 보기

`sf-file-preview--chip`, `sf-file-preview--tile` • [참조](#클래스)

수정자가 없으면 파일 목록의 한 행으로 표시됩니다. `sf-file-preview--chip`은 메시지에 첨부하는 테두리 있는 항목으로 높이 48px(휴대전화 44px), 최대 너비 18rem입니다. 미리보기 영역은 32px이고 파일명 한 줄 아래에 유형과 크기가 표시되며 닫기 버튼은 1/2 크기입니다. `sf-file-preview--tile`는 미디어 라이브러리 타일입니다. 위쪽에 4:3 이미지, 아래쪽에 한 줄 파일명, 유형과 1/2 크기 버튼이 있는 줄을 표시합니다.

:::example {id="components/file-preview/looks" label="첨부 파일 및 타일"}
:::

### 미니멀한 것

미리보기 영역에는 파일 유형 아이콘이나 이미지 썸네일 `<img class="sf-file-preview-thumbnail">`을 넣습니다. 이미지 가장자리를 잘라 영역을 채웁니다.

:::example {id="components/file-preview/thumbnail" label="파일 유형 아이콘과 썸네일"}
:::

### 표면

`sf-file-preview--surface` • [참조](#클래스)

기본 행은 투명하므로 목록이나 필드에 자연스럽게 배치됩니다. `sf-file-preview--surface`을 지정하면 자체 배경과 안쪽 여백이 생겨 페이지에 파일 하나를 독립적으로 표시할 수 있습니다.

:::example {id="components/file-preview/surface" label="표면"}
:::

### 조밀한 스타일

`sf-file-preview--compact` • [참조](#클래스)

조밀한 스타일은 행에서 유형 `sf-file-preview-extension`을 나타내는 미리보기 영역만 남깁니다. 촘촘한 첨부 파일 그리드나 입력 필드에 적합합니다. 화면에 이름이 없으므로 미리보기에 `role="img"`를 설정하고 `aria-label`에 파일명을 제공합니다.

:::example {id="components/file-preview/compact" label="파일 세 개의 조밀한 미리보기"}
:::

## 상태

### 비활성

`disabled` 클래스 또는 `aria-disabled="true"`를 지정하면 행 전체가 흐려집니다. 행 클래스만으로 버튼은 비활성화되지 않으므로 각 동작 버튼에 HTML 기본 속성 `disabled`도 지정하세요.

:::example {id="components/file-preview/disabled" label="사용할 수 없는 파일"}
:::

### 로딩

업로드 중에는 파일명 아래에 백분율을 나타내는 [진행 표시](/ko/components/feedback/progress-bar/) `sf-file-preview-progress`를 넣고 행에 `aria-busy="true"`을 지정합니다. 동작은 업로드 취소만 남깁니다.

:::example {id="components/file-preview/uploading" label="파일 업로드 중"}
:::

### 오류

`sf-file-preview--error` • [참조](#클래스)

업로드에 실패하면 행에 `sf-file-preview--error`을 지정하고 파일명 아래의 `sf-file-preview-error`에 이유를 표시하세요. 동작에는 ‘다시 시도’(`sf-file-preview-retry`)와 ‘삭제’를 제공합니다. 색상만으로는 원인을 알 수 없으므로 텍스트로 설명하세요.

:::example {id="components/file-preview/error" label="파일 업로드 실패"}
:::

## 접근성

- 각 버튼의 접근 가능한 이름에 ‘보고서.pdf 삭제’처럼 동작과 파일명을 포함하세요.
- 유형 아이콘은 `aria-hidden="true"`로 숨기고 화면에 파일명이 보이는 이미지 썸네일에는 `alt=""`를 사용하세요.
- 여러 파일은 `<ul>` 목록에 `<li>` 항목으로 배치하세요.
- 삭제 후 인접 파일이나 파일 선택 버튼으로 포커스를 옮기고 상태 영역에 결과를 알리세요.
- 고대비 모드에서는 미리보기 영역과 표면에 텍스트 색상의 테두리가 적용됩니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-file-preview` |
| 구성 요소 | `sf-file-preview-actions`, `sf-file-preview-badge`, `sf-file-preview-error`, `sf-file-preview-extension`, `sf-file-preview-fit`, `sf-file-preview-full`, `sf-file-preview-holder`, `sf-file-preview-holder--picture`, `sf-file-preview-list`, `sf-file-preview-list-add`, `sf-file-preview-list-hint`, `sf-file-preview-list-input`, `sf-file-preview-list-message`, `sf-file-preview-main`, `sf-file-preview-name`, `sf-file-preview-play`, `sf-file-preview-progress`, `sf-file-preview-question`, `sf-file-preview-retry`, `sf-file-preview-retry-icon`, `sf-file-preview-said`, `sf-file-preview-size`, `sf-file-preview-thumbnail` |
| 수정자 | `sf-file-preview--chip`, `sf-file-preview--compact`, `sf-file-preview--error`, `sf-file-preview--surface`, `sf-file-preview--tile` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-file-preview`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-file-preview-background-color` | 행 배경색입니다. 기본값은 투명하고 `surface` 사용 시 컨테이너 색상이 적용됩니다. | `transparent`. surface 설정에 따라 다릅니다. |
| `--sf-file-preview-padding` | 행 안쪽 여백입니다. 기본값은 없으며 `surface` 사용 시 한 단계의 여백을 적용합니다. | `var(--sf-space-0)`. surface 설정에 따라 다릅니다. |
| `--sf-file-preview-radius` | 행 모서리 반경 | `var(--sf-radius--ui)` |
| `--sf-file-preview-gap` | 썸네일, 파일명 및 동작 사이 간격 | `var(--sf-space-1/2)` |
| `--sf-file-preview-holder-size` | 정사각형 썸네일의 한 변 크기 | `var(--sf-ui-2--control-height)` |
| `--sf-file-preview-holder-background-color` | 썸네일 아이콘의 배경색 | `var(--sf-surface-container)` |
| `--sf-file-preview-holder-color` | 썸네일 내 파일 아이콘 | `var(--sf-on-surface-variant)` |

```css
.sf-file-preview {
  --sf-file-preview-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-file-preview`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-file-preview--background-color` | `var(--sf-file-preview-background-color, transparent)` | `background-color` |
| `--sf-file-preview--gap` | `var(--sf-file-preview-gap, var(--sf-space-1/2))` | `grid-gap`, `gap` |
| `--sf-file-preview--inset` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview.sf-file-preview--chip`의 값은 `calc((var(--sf-ui-2--control-height) - var(--sf-ui-1/2--control-height)) / 2)`입니다. | `--sf-file-preview--gap`, `--sf-file-preview--padding` |
| `--sf-file-preview--padding` | `var(--sf-file-preview-padding, var(--sf-space-0))` | `--sf-file-preview--padding-block`, `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-start`, `padding-inline-end` |
| `--sf-file-preview--padding-block` | `var(--sf-file-preview--padding)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end` |
| `--sf-file-preview--radius` | `var(--sf-file-preview-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-file-preview-holder--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-holder`의 값은 `var(--sf-file-preview-holder-background-color, var(--sf-surface-container))`입니다. | `background-color` |
| `--sf-file-preview-holder--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-holder`의 값은 `var(--sf-file-preview-holder-color, var(--sf-on-surface-variant))`입니다. | `color` |
| `--sf-file-preview-holder--radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-holder`의 값은 `var(--sf-radius--ui)`입니다. | `border-radius` |
| `--sf-file-preview-holder--size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-holder`의 값은 `var(--sf-file-preview-holder-size, var(--sf-ui-2--control-height))`입니다. | `width`, `inline-size`, `height`, `block-size` |
| `--sf-file-preview-list--inset` | 기본값 없음. 수정자가 설정합니다. 설정 예: `.sf-file-preview-list`: `calc((var(--sf-file-preview-list--rung) - var(--sf-file-preview-list--tile)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding`, `gap`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-file-preview-list--rung` | 기본값 없음. 수정자가 설정합니다. 설정 예: `.sf-file-preview-list`: `var(--sf-ui-3--control-height)` | `--sf-file-preview-list--inset`, `height`, `block-size`, `min-height`, `min-block-size` |
| `--sf-file-preview-list--tile` | 기본값 없음. 수정자가 설정합니다. 설정 예: `.sf-file-preview-list`: `var(--sf-ui-1--control-height)` | `--sf-file-preview-list--inset`, `--sf-file-preview-holder--size`, `margin-inline-start` |
| `--sf-file-preview-name--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-name`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-file-preview-name--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-name`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-file-preview-name--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-name`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-file-preview-name--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-name`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-file-preview-name--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-name`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-file-preview-size--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-size`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-file-preview-size--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-size`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-file-preview-size--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-size`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-file-preview-size--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-size`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-file-preview-size--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-preview .sf-file-preview-size`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |

## 관련 문서

- [파일 다운로드](/ko/components/actions/download-file/)
- [파일 업로드](/ko/components/forms/file-upload/)
- [파일 미리보기 Smart 컴포넌트](/ko/smart/content/file-preview/)
