---
title: "프레임워크의 계층"
description: "디자인 토큰부터 페이지 레이아웃까지 각 계층의 역할을 살펴보고 작업에 맞는 계층을 선택합니다."
---

# 프레임워크의 계층

SIMAI Framework는 디자인 토큰, 유틸리티, 컴포넌트, 스마트 컴포넌트, 레이아웃을 제공합니다. 이 문서에서는 각 계층이 맡는 역할과 사용 시점을 살펴봅니다.

## 계층별 역할

각 계층은 아래 계층을 기반으로 합니다. 필요한 곳에서는 아래 계층을 직접 사용할 수도 있습니다.

| 계층 | 제공하는 기능 | 예시 | 사용하는 경우 |
|:---|:---|:---|:---|
| 디자인 토큰(Core) | 색상, 크기, 간격, 타이포그래피, 테마의 공통 값 | `--sf-primary`, `--sf-space-1` | 모든 계층의 바탕이므로 어디에서나 사용 |
| 유틸리티 | 클래스 하나로 CSS 속성 하나 지정 | `p-4`, `gap-2`, `bg-surface-container` | 레이아웃이나 개별 스타일 조정 |
| 컴포넌트 | 한 화면 요소에 재사용할 마크업과 스타일 | `.sf-button` | 별도의 동작 없이 일관된 스타일이 필요한 경우 |
| 스마트 컴포넌트 | 동작, 상태, 이벤트를 갖춘 사용자 정의 요소 | `<sf-button>`, `<sf-tabs>` | 입력, 상태, 이벤트, 데이터를 다루는 경우 |
| 복합 스마트 컴포넌트 | 여러 스마트 컴포넌트의 동작을 조율 | `<sf-input-date>`, 검색과 필터를 제공하는 데이터 표 | 여러 요소가 함께 수행하는 작업을 재사용하는 경우 |
| 레이아웃 | 전체 페이지를 검증 가능한 데이터로 표현 | JSON 페이지 문서 | 페이지 구조 자체를 관리해야 하는 경우 |

### 디자인 토큰과 Core

**Core**는 필수입니다. 기본 스타일, 디자인 토큰, 테마, 캐스케이드 레이어 순서, 로더를 제공합니다.

**디자인 토큰**은 `--sf-`로 시작하는 이름을 가진 CSS 사용자 정의 속성입니다. 각 토큰은 하나의 디자인 결정을 표현합니다. 두 종류로 나뉩니다.

- **기본 토큰**은 팔레트 단계(`--sf-primary-40`, `--sf-neutral-90`)나 기본 크기 단계처럼 직접적인 값을 보관합니다.
- **역할 토큰**은 기본 색상(`--sf-primary`), 표면 위의 글자색(`--sf-on-surface`), 컨트롤 윤곽선(`--sf-outline`), 첫 번째 간격 단계(`--sf-space-1`)처럼 쓰임새로 값을 정의합니다.

역할 토큰은 기본 토큰을 참조합니다. 예를 들어 Core의 기본 색상은 다음과 같이 정의됩니다.

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
```

같은 역할이라도 밝은 테마와 어두운 테마에서는 값이 다를 수 있습니다. 마크업에서는 역할 토큰을 사용하세요. Core는 `<html>` 요소의 `theme-light` 또는 `theme-dark`로 테마를 선택하며, 기본적으로 시스템 설정을 따릅니다.

프레임워크의 캐스케이드 레이어 순서는 `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides`, `sf.states`입니다. 여러 레이어의 규칙이 겹치면 선택자 명시도보다 레이어 순서가 먼저 적용됩니다. [토큰, 색상, 테마](/ko/guide/colour/), [디자인 토큰](/ko/guide/colour/design-tokens/), [캐스케이드 레이어](/ko/guide/colour/cascade-layers/), [테마](/ko/guide/colour/themes/#테마의-동작)에서 자세히 설명합니다. 디자인 변경은 [디자인 사용자 정의](/ko/guide/colour/themes/#디자인-변경), 크기는 [크기 단계](/ko/guide/size-and-type/size-ladder/)를 참고하세요.

### 유틸리티

**유틸리티**는 간격, 색상, 모서리 반경, 정렬, 글자 크기 같은 속성 하나를 지정하는 짧은 CSS 클래스입니다. 값은 토큰에서 가져옵니다. 예를 들어 `gap-2`는 16픽셀로 고정하는 대신 `gap: var(--sf-space-2)`를 적용합니다.

```html
<div class="flex flex-col gap-2 p-4 bg-surface-page">
  <h1 class="text-2">제목</h1>
  <p class="color-on-surface-variant">페이지 본문입니다.</p>
</div>
```

#### 예제

이 패널은 유틸리티만으로 항목 배치와 간격을 조절합니다.

:::example {id="guide/utility-panel" label="간격과 정렬"}
:::

유틸리티 이름에는 컴포넌트의 `sf-` 접두사가 없습니다. 조건부 적용도 가능합니다. 예를 들어 `md:gap-2`는 뷰포트가 지정한 너비 이상일 때 적용됩니다. [유틸리티 이름](/ko/guide/utilities/naming/), [조건](/ko/guide/utilities/conditions/), [레이아웃](/ko/guide/utilities/layout/)

### 컴포넌트

**컴포넌트**는 버튼, 필드, 카드, 탭 같은 요소의 재사용 가능한 HTML 구조와 스타일, 변형을 제공합니다. 컴포넌트 클래스는 `sf-`로 시작하고 변형 이름은 하이픈 두 개로 구분합니다.

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">저장</span>
</button>
```

마크업은 프로젝트가 작성합니다. 프레임워크는 외형과 열기·닫기 같은 간단한 동작을 제공합니다. 컴포넌트는 유틸리티와 같은 토큰을 사용하므로 현재 테마와 공통 크기 단계를 따릅니다. 정확한 클래스 이름, 변형과 상태는 각 컴포넌트의 참조 문서에서 확인하세요.

#### 예제

:::example {id="components/buttons/basic" label="클래스 기반 버튼"}
:::

[구성 요소: 루트, 부분, 수식어, 상태](/ko/guide/components/what-is/#루트-부분-수정자와-상태)와 [공통 컴포넌트 설정](/ko/guide/components/settings/#컴포넌트의-공통-설정)을 참고하세요.

### 스마트 컴포넌트

**스마트 컴포넌트**는 자동으로 로드되는 HTML 사용자 정의 요소입니다. 설정을 읽고 자체 상태를 관리하며 화면을 갱신하고 사용자의 조작에 따라 이벤트를 발생시킵니다.

```html
<sf-button text="저장" scheme="primary" size="1"></sf-button>
```

상품 필터는 선택한 옵션을 표시하고 선택이 바뀌면 이벤트를 보냅니다. 애플리케이션이 이벤트를 받아 조건에 맞는 상품을 조회한 뒤 결과를 화면에 전달합니다.

:::internal_preview {size="tall" title="스마트 버튼"}
[데모 열기](/ko/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.ko.html" lang="html" title="index.html"}
:::

클래스 기반 컴포넌트가 외형을 정의하고 스마트 컴포넌트가 동작을 추가합니다. 같은 클래스로 같은 마크업을 렌더링하므로 스마트 버튼과 클래스 기반 버튼의 외형은 같습니다.

설정 이름은 계층 간에 일관됩니다. `appearance`는 외형을, `status`는 전달할 상태를, `kind`는 종류를, `size`는 크기 단계를, `scheme`은 의미 기반 색상을 지정합니다. 각 스마트 컴포넌트의 **매니페스트**는 설정, 이벤트, 상태와 준비 여부를 기술하는 기계 판독용 파일입니다. [스마트 컴포넌트](/ko/guide/smart-components/), [컴포넌트 모델](/ko/guide/smart-components/model/), [컴포넌트 폴더와 매니페스트](/ko/guide/smart-components/folder/)

### 복합 스마트 컴포넌트

**복합 스마트 컴포넌트**는 사용자의 한 가지 작업을 위해 여러 스마트 컴포넌트를 조율합니다. 데이터 표는 검색, 필터, 정렬, 페이지 나누기를 하나로 제공할 수 있습니다. 날짜 선택기(`<sf-input-date>`)는 입력란과 버튼, 달력을 연결합니다.

상품 선택기에는 옵션, 가격, 재고 표시, 구매 버튼이 함께 들어갑니다. 옵션을 고르면 나머지 부분도 갱신되며 외형과 조작 방식은 일관되게 유지됩니다.

:::internal_preview {size="tall" title="복합 스마트 컴포넌트"}
[데모 열기](/ko/demos/guide/smart-composition/)
:::

:::code {src="../../../../examples/guide/smart-composition/index.ko.html" lang="html" title="index.html"}
:::

:::code {src="../../../../examples/guide/smart-composition/index.ko.js" lang="javascript" title="index.js"}
:::

컴포넌트는 내부 요소의 상태를 맞춥니다. 데이터와 권한, 의사 결정은 프로젝트가 담당합니다. 예컨대 컴포넌트가 선택한 레코드의 삭제 요청을 알리면 애플리케이션이 실제 삭제 여부를 결정하고 결과를 반환합니다. [컴포넌트 조합](/ko/guide/smart-components/assemblies/), [서버 데이터](/ko/guide/smart-components/data/)

프레임워크는 범용 복합 컴포넌트를 제공합니다. 관리 화면의 레코드 보기처럼 특정 제품에 필요한 컴포넌트는 해당 제품이 [제품별 컴포넌트 패키지](/ko/guide/introduction/structure/#제품별-컴포넌트-패키지)로 관리하고 배포합니다. 이 컴포넌트는 [공개 프레임워크 포트](/ko/guide/smart-components/data/#포트)를 통해 애플리케이션 데이터에 접근합니다.

### 레이아웃과 블록

**레이아웃**은 페이지를 `simai.composition.document` 스키마로 검증할 수 있는 JSON 문서로 기술합니다. 섹션, 열, 컴포넌트가 페이지 순서대로 들어갑니다. Core는 브라우저의 `SF.Composition` API로 이 트리를 HTML로 변환합니다. 레이아웃은 데이터 참조를 저장하고, 프로젝트는 데이터와 권한, 작업을 관리합니다.

일반 페이지에는 HTML을 사용하세요. 구조를 저장하거나 시스템 간에 교환하고, 도구로 편집하거나 사이트 설정에 따라 조립해야 할 때 레이아웃을 추가합니다. [레이아웃과 구성](/ko/guide/layouts/)

카탈로그의 경우 루트 노드는 페이지를 나타내고 섹션에는 제목이 들어가며 열은 필터와 상품 카드를 구분합니다. 데이터 참조로 어떤 상품을 가져올지 프로젝트에 알립니다. 실제 상품 레코드, 권한, 작업은 문서에 넣지 않습니다.

:::internal_preview {size="tall" title="JSON 레이아웃으로 만든 상품 카탈로그"}
[데모 열기](/ko/demos/guide/layout-inspector/)
:::

:::code {src="../../../../examples/guide/layout-inspector/assets/catalog.ko.json" lang="json" title="카탈로그 레이아웃 JSON"}
:::

**블록**은 첫 화면의 소개 영역, 장점 목록, 상품 목록처럼 특정 용도로 조합한 예시입니다. 프로젝트에서 조합을 레시피 템플릿으로 저장하고 재사용할 수 있습니다. [템플릿, 삽입과 변형 ](/ko/guide/layouts/building/recipe-templates-and-variants/)을 참고하세요. 블록에는 일반 레이아웃과 같은 섹션, 열, 컴포넌트, 스마트 컴포넌트가 쓰이며, 블록만의 프레임워크 유형이나 계층, 스키마는 없습니다.

다음 프로젝트용 HTML 블록은 새로운 프레임워크 유형을 정의하지 않고 제목, 설명, 가격, 버튼을 조합합니다.

:::internal_preview {size="tall" title="상품 블록"}
[데모 열기](/ko/demos/guide/product-block/)
:::

:::code {src="../../../../examples/guide/product-block/index.ko.html" lang="html" title="index.html"}
:::

### 계층이 함께 작동하는 방식

버튼 하나가 각 계층을 거치는 과정을 따라가 보세요.

1. `--sf-primary` 토큰은 기본 색상을 보관합니다. 어두운 테마에서는 그 값이 달라집니다.
2. 유틸리티와 컴포넌트 스타일이 토큰에서 색상과 간격을 읽습니다.
3. `sf-button` 클래스가 이 스타일로 버튼을 표시합니다.
4. `<sf-button>` 요소가 같은 `sf-button` 마크업을 렌더링하고 로딩 상태, 비활성 상태, 이벤트를 추가합니다.
5. 복합 컴포넌트는 이러한 버튼을 작업 표시줄에 배치하고 표의 행 선택과 연결합니다.
6. 레이아웃이 페이지에서 표의 위치를 결정합니다.

**하위 계층의 변경은 상위 계층에 전파됩니다.** 역할 토큰을 바꾸면 프로젝트를 직접 수정하지 않아도 해당 토큰을 사용하는 유틸리티와 컴포넌트, 스마트 컴포넌트가 함께 바뀝니다.

## 계층 선택하기

**중복 없이 작업 전체를 처리할 수 있는 가장 단순한 계층을 선택하세요.**

- 간격, 색상, 정렬 같은 속성 하나를 설정하려면 유틸리티를 사용합니다.
- 반복되는 요소의 외형을 일관되게 만들려면 컴포넌트를 사용합니다.
- 입력, 상태, 이벤트, 데이터를 처리하려면 스마트 컴포넌트를 사용합니다.
- 여러 요소가 함께 수행하는 상호작용을 재사용하려면 복합 스마트 컴포넌트를 사용합니다.
- 페이지 구조를 데이터로 보관하고 조립하려면 레이아웃을 사용합니다.

정적인 레이블에는 일반 마크업이면 충분합니다. 컴포넌트 안에서 간격 하나만 바꿀 때도 유틸리티면 됩니다.
