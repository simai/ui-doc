---
title: "문서"
description: "기술 문서에서 예제, 소스 코드, 도입 문단 및 보조 배경을 표시합니다."
profile: reference
---

# 문서

:badge[sf-doc]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

기술 문서의 예제 영역, 그 아래 소스 코드, 도입 문단 및 투명도를 나타내는 배경에 스타일을 적용합니다. 문서 페이지와 컴포넌트 전시 페이지에 사용하세요. 애플리케이션에서 문서를 카드로 표시할 때는 일반 표면 및 동작 컴포넌트를 사용합니다.

## 예제

:::example {id="components/doc/overview" label="예제 영역"}
:::

## 마크업

위 예제는 `sf-doc-example` 블록 안에 예제 콘텐츠를 넣는 기본 마크업입니다. 각 클래스는 독립적으로 해당 요소에 적용합니다.

- `sf-doc-example`은 예제 영역에 배경, 테두리, 표면 모서리 반경 및 안쪽 여백을 적용합니다. 앞에 콘텐츠가 있으면 위쪽에 간격을 둡니다.
- `sf-doc-pair`은 예제와 소스 코드 쌍을 감싸 콘텐츠가 열 너비를 넘지 않도록 합니다.
- `sf-doc-source`은 개별 배경과 스크롤 영역이 있는 소스 코드 블록입니다.
- `sf-doc-lead`은 도입 문단입니다.
- `sf-doc-checkerboard` 및 `sf-doc-stripes`는 보조 배경입니다.
- `sf-doc-code`은 인라인 코드에 고정폭 글꼴만 적용합니다. `code` 요소와 달리 배경, 여백 또는 글자 크기 축소를 추가하지 않습니다.
- 배포 스타일시트는 이전 이름인 `.example`, `.source`, `.t-lead`, `.t-source`, `.bg-stripes`, `.bg-stripes-white`, `.bg-stripes-blue` 및 `.bg-checkered`을 계속 지원합니다. 새 마크업에는 `sf-doc-*` 클래스를 사용하세요.

이 컴포넌트에는 자체 JavaScript가 없습니다. 구문 강조는 [Highlight](/ko/components/content/highlight/), 복사는 [Clipboard](/ko/components/actions/clipboard/)가 담당합니다.

## 변형

### 도입 텍스트

`sf-doc-lead`은 문단에 큰 글씨와 보조 텍스트 색상을 적용해 상세 내용에 앞서 섹션의 목적을 소개합니다.

:::example {id="components/doc/lead" label="도입 문단"}
:::

### 결과와 소스 코드

`sf-doc-pair` 안에서 `sf-doc-example` 다음에 `<pre class="sf-doc-source">`을 배치하면 예제의 아래쪽 모서리와 소스의 위쪽 모서리가 직각으로 맞붙어 하나의 블록처럼 보입니다.

:::example {id="components/doc/source-pair" label="예제와 소스 코드"}
:::

### 보조 배경

`sf-doc-checkerboard`은 이미지나 색상의 투명도를 보여 주는 바둑판 배경입니다. `sf-doc-stripes`는 보조 영역이나 빈 영역을 표시하는 줄무늬 배경입니다. 두 배경 모두 표면 색상 단계로 만들어 밝은 테마와 어두운 테마에서 구분할 수 있습니다.

:::example {id="components/doc/patterns" label="바둑판 및 줄무늬 배경"}
:::

## 접근성

- 컴포넌트는 스타일만 제공합니다. 제목, 레이블 및 읽기 순서는 페이지 마크업에서 지정하세요.
- 긴 소스 코드는 블록 내부에서 스크롤됩니다. 한 페이지에 예제가 여러 개라면 각각에 보이는 레이블이나 제목을 지정하세요.
- 보조 배경은 장식입니다. 독자가 알아야 할 정보를 배경만으로 전달하지 마세요.
- 고대비 모드에서는 영역과 배경에 시스템 텍스트 색상의 테두리가 적용되고 무늬는 시스템 배경으로 대체됩니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-doc`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-doc-pattern-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-doc-stripes`의 값은 `var(--sf-surface-area)`입니다. | `background-image` |

## 관련 문서

- [코드 구문 강조](/ko/components/content/highlight/)
- [클립보드 복사](/ko/components/actions/clipboard/)
