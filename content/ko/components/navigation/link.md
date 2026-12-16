---
title: "링크"
description: "일관된 모양의 링크로 다른 페이지, 섹션 또는 파일로 이동합니다."
profile: reference
---

# 링크

:badge[sf-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

링크는 다른 페이지나 페이지 안의 섹션, 파일로 이동합니다. 저장, 제출, 대화상자 열기처럼 현재 페이지에서 수행하는 작업에는 [버튼](/ko/components/actions/buttons/)을 사용하세요.

## 예제

:::example {id="components/link/overview" label="본문 링크"}
:::

## 마크업

위 예제처럼 기본 `<a>` 요소에 클래스 `sf-link`를 지정하고 `href`에 실제 주소를, `sf-link-content`에 링크 텍스트를 넣습니다.

- `sf-link` 블록은 인라인 flex 컨테이너입니다. 단락 안에서 사용할 수 있고 긴 텍스트는 링크 안에서 줄바꿈됩니다.
- 링크 텍스트는 `sf-link-content`에 넣습니다.
- 아이콘 `<i class="sf-icon sf-link-icon" aria-hidden="true">`는 텍스트 앞이나 뒤에 놓습니다. 아이콘 크기는 링크의 줄 높이와 같습니다.
- 탐색에는 링크 자체의 스크립트가 필요 없습니다. 브라우저가 이동을 처리합니다.

## 변형

### 아이콘

아이콘으로 이동 방향이나 유형을 알려 줍니다. 뒤로 가기 화살표는 텍스트 앞에, 앞으로 가기 화살표는 뒤에 둡니다. 아이콘은 글자에서 4px 떨어지며 높이는 주변 텍스트의 줄 높이와 같습니다. 16/24 텍스트에는 24px, 14/20에는 20px입니다. 아이콘이 있어도 링크 텍스트는 필수입니다.

:::example {id="components/link/icon" label="텍스트 앞뒤의 아이콘"}
:::

### 본문과 탐색 영역

단락 안의 링크는 항상 밑줄을 표시합니다. 기본 밑줄은 링크 색상의 48%이며 마우스를 올리거나 누르면 링크의 전체 색상으로 표시됩니다. 탐색 영역, 메뉴, 표(`<nav>`, `<menu>`, `role="navigation"`, `role="menu"`, `<table>` 등)에서는 텍스트 자체가 항목이므로 마우스를 올리거나 키보드로 이동할 때 밑줄을 표시합니다.

:::example {id="components/link/places" label="본문 링크와 탐색 링크"}
:::

### 새 탭

`target="_blank"`를 지정하면 프레임워크가 마지막 단어 뒤 4px 지점에 `arrow_outward` 아이콘을 붙입니다. 아이콘은 글자 크기(16px 텍스트라면 16px)를 따르고 줄 끝에서도 마지막 단어와 떨어지지 않습니다. 스크린 리더는 페이지 언어로 ‘새 탭에서 열림’을 안내합니다. 안내 문구와 아이콘을 직접 추가할 필요가 없으며 새 탭 설정을 제거하면 표식도 사라집니다.

나중에 추가하거나 변경한 링크도 자동으로 처리합니다. `SF.newTabLink.refresh(root)`는 기다리지 않고 `root` 아래의 표식을 즉시 갱신하고, `SF.newTabLink.opensNewTab(link)`는 새 탭 링크로 판별했는지 알려 줍니다. 컴포넌트 내부 링크의 새 탭 안내는 해당 컴포넌트가 관리합니다.

:::example {id="components/link/new-tab" label="새 탭에서 열리는 링크"}
:::

### 색상 배경

`bg-primary` 등의 채운 배경에서는 주변 텍스트 색상을 따르고 밑줄을 유지합니다. 그러면 색상에 의존하지 않고도 링크를 구분할 수 있습니다.

:::example {id="components/link/on-color" label="색상 배경 위의 링크"}
:::

## 상태

마우스를 올리면 `--sf-link-hover`, 누르면 `--sf-link-active` 색상이 적용되며 밑줄은 같은 색으로 선명해집니다. 방문한 링크는 기본적으로 일반 링크와 같습니다. 페이지 영역이나 `<html>`에 `data-sf-visited="on"` 속성을 지정하면 방문 색상 `--sf-link-visited`를 사용합니다. 각 상태는 자동으로 표시됩니다.

### 비활성

일시적으로 이동할 수 없으면 `href`를 제거하고 `aria-disabled="true"`를 추가하세요. 밑줄이 사라지고 비활성 텍스트 색상이 적용됩니다. `href`가 없는 `<a>`는 포커스를 받거나 이동하지 않으며 스크린 리더는 사용할 수 없다고 알립니다. `disabled` 클래스만 추가하면 비활성처럼 보이지만 이동은 가능합니다. 링크 옆에 사용할 수 없는 이유를 적으세요.

:::example {id="components/link/disabled" label="비활성"}
:::

### 포커스

Tab으로 이동하면 `:focus-visible`에 따라 텍스트에서 2px 떨어진 곳에 두께 2px, 반경 4px의 포커스 링이 나타납니다. 예제는 CSS가 의사 클래스와 같이 처리하는 `focus-visible` 클래스로 포커스를 표시합니다.

:::example {id="components/link/state-focus" label="포커스를 받은 링크"}
:::

## 접근성

- ‘여기’, ‘자세히’ 대신 ‘요금제 안내’처럼 목적지를 명확히 적으세요. 스크린 리더 사용자는 종종 주변 텍스트 없이 링크 목록만 듣습니다.
- 장식 아이콘은 `aria-hidden="true"`로 숨기세요.
- 새 탭은 텍스트 뒤 표식과 스크린 리더용 문구로 자동 안내됩니다. 파일 다운로드 링크에는 다운로드임을 자체적으로 알리는 [파일 다운로드](/ko/components/actions/download-file/)를 사용하세요.
- Enter로 링크를 엽니다. 포커스 링은 컴포넌트가 표시합니다.
- 본문 링크의 밑줄은 색상 외에 링크를 구분하는 단서입니다. 단락 안의 밑줄을 제거하지 마세요.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-link` |
| 구성 요소 | `sf-link-content`, `sf-link-icon`, `sf-link__content`, `sf-link__icon` |
| 수정자 | `sf-link--navigation` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-link`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-link--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-link--color` | `var(--sf-place--ink, var(--sf-link))` | `color` |
| `--sf-link--gap` | `var(--sf-gap--icon-inline, var(--sf-space-1/4))` | `gap`, `margin-inline-start` |
| `--sf-link--text-decoration` | `underline` | `text-decoration-line` |
| `--sf-link-icon--size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-link :where(.sf-link__icon, .sf-link-icon)`의 값은 `1em`입니다. | `height`, `block-size`, `width`, `inline-size` |

## 관련 문서

- [버튼](/ko/components/actions/buttons/)
