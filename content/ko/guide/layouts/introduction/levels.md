---
title: "레이아웃의 계층"
description: "페이지와 섹션, 컴포넌트가 각각 맡는 역할과 SIMAI Framework가 제공하는 노드 유형을 살펴봅니다."
---

# 레이아웃의 계층

레이아웃을 구성하는 세 계층의 역할과 노드 유형의 의미, Framework의 내장 유형을 살펴봅니다.

## 세 계층의 역할

레이아웃은 위에서 아래로 읽습니다.

| 계층 | 역할 | 제약 |
|:---|:---|:---|
| **페이지** | 문서 하나의 경계를 정하고 전체 내용을 담습니다. | 다른 페이지 안에 삽입할 수 없습니다. |
| **섹션** | 소개, 장점, 검색 결과, 연락처처럼 의미상 하나로 묶이는 부분입니다. | 데이터를 불러오거나 작업을 실행하지 않습니다. |
| **컴포넌트** | 버튼, 카드, 입력란처럼 섹션 안의 개별 요소입니다. | 이웃 요소를 제어하지 않습니다. |

계층은 다음 기준으로 선택합니다.

- 이웃 요소를 배치하고 공통 테마를 적용하는 용도라면 **섹션**을 사용합니다.
- 같은 주제의 페이지 일부를 여러 페이지에서 재사용한다면 Recipe 템플릿인 **블록**으로 저장합니다. [블록](/ko/guide/layouts/building/block/)
- 반복해서 쓸 인터페이스 요소는 카탈로그에서 **컴포넌트**를 선택합니다.
- 동작과 상태가 있는 요소에는 **스마트 컴포넌트**를 사용합니다. [레이아웃의 스마트 컴포넌트와 복합 컴포넌트](/ko/guide/layouts/building/smart-component/#선언적-계약)

문단마다 섹션을 만들면 얻는 효과 없이 문서의 중첩만 깊어집니다.

예를 들어 상품 목록 페이지의 섹션에는 제목과 두 개의 열이 있습니다. 한 열에는 필터를, 다른 열에는 상품 카드를 배치합니다. 필터 초기화 버튼은 개별 컴포넌트입니다. 이 구조를 문서로 표현하면 다음과 같습니다.

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.ko.json" lang="json" title="상품 목록의 페이지, 섹션과 열"}
:::

## 노드 유형

모든 노드에는 **유형**이 있습니다. 유형은 노드가 허용하는 데이터와 설정, 사용 가능한 슬롯, 렌더링 방식, 필요한 리소스를 규정하는 계약입니다. 계약은 **유형 매니페스트**에 기록하며([유형 매니페스트](/ko/guide/layouts/reference/type-manifest/)), 매니페스트를 모으면 **유형 레지스트리**가 됩니다. Framework는 등록되지 않은 유형의 노드를 거부합니다.

유형 이름은 네임스페이스와 이름으로 구성됩니다. 예를 들면 `layout.section`, `content.paragraph`, `smart.button`, `project.product-card`입니다.

## 내장 유형

다음 내장 유형만으로도 사용자 정의 유형 없이 페이지를 구성할 수 있습니다.

| 유형 | 용도 | 렌더링 결과 |
|:---|:---|:---|
| `layout.page` | 문서 루트. 슬롯은 `default` | `<main>` |
| `layout.section` | 의미 단위인 섹션. 슬롯은 `default` | `<section>` |
| `layout.columns` | 열 배치. 슬롯은 `columns`, `columns` 설정값은 1~12 | 열 그리드 |
| `layout.container` | 독립적인 너비를 갖는 섹션 내부 영역. 슬롯은 `default` | 컨테이너 역할의 `<div>` |
| `layout.grid` | 블록 그리드(카탈로그에서의 이름): 크기가 같은 셀, 슬롯은 `default`, 기본값은 모든 화면에서 열 3개, 간격 5. 아무것도 그리지 않는 블록은 셀을 받지 않음 | 그리드가 적용된 `<div>` |
| `layout.spacer` | 세로 여백. `size`는 1~8 | 빈 `<div>` |
| `layout.area` | 레이아웃 안에서 작성자가 내용을 입력하는 영역 | `<div>` |
| `content.heading` | 구조화된 텍스트를 담는 1~6단계 제목 | `<h1>`~`<h6>` |
| `content.paragraph` | 구조화된 텍스트를 담는 문단 | `<p>` |
| `layout.regions`, `layout.region` | 이름이 있는 [페이지 영역](/ko/guide/layouts/building/slots/#페이지-영역) | `header`, `main`, `aside` 등의 랜드마크 |
| `layout.scope` | 라우트로 컴포넌트를 연결하는 공통 부모. [레이아웃의 복합 컴포넌트](/ko/guide/layouts/building/composite-smart-component/) | `<sf-composition-scope>` |
| `element.button`, `element.button-icon`, `element.badge`, `element.icon` | 버튼(`href`가 있으면 버튼 모양의 링크), 아이콘 버튼, 배지, 아이콘 | `<sf-button>`, `<sf-button-icon>`, `<sf-badge>`, `<sf-icon>` |
| `form.form`, `form.input`, `form.textarea`, `form.checkbox`, `form.switch`, `form.select`, `form.button-submit` | 블록을 감싸는 폼(`method`는 `post` 또는 `get`)과 입력 요소. 레이블이 없으면 필드 이름(`name`, `phone`, `email`, `message`)에 해당하는 단어나 문서 언어의 ‘필드’를 사용합니다. | `<form>`, `<sf-input>`, `<sf-input-textarea>`, `<sf-checkbox>`, `<sf-switch>`, `<sf-dropdown>`, 제출용 `<sf-button>` |

편집기 카탈로그에서는 두 블록이 같은 이름을 갖지 않으므로 이름으로 검색하면 정확히 그 블록이 삽입됩니다. `layout.grid`는 ‘블록 그리드’, `form.select`는 ‘드롭다운 목록’, `form.textarea`는 ‘여러 줄 입력란’입니다.

섹션(`layout.section`)의 `accent` 변형은 `accent` 배경에 `bg-primary color-on-primary`를 적용합니다. 내부 텍스트는 `on-primary` 색상 역할을 사용합니다.

전체 유형과 허용값은 `ui` 배포본의 유형 레지스트리 `distr/core/contracts/composition-types.v1.json`에서 확인할 수 있습니다.

내장 유형의 노드에는 노드 ID를 값으로 갖는 `data-sf-composition-id` 속성이 붙습니다. 편집기는 이 속성으로 캔버스의 노드를 찾습니다([캔버스와 오버레이](/ko/guide/layouts/editor/overview/#캔버스와-오버레이)). 스마트 컴포넌트 노드는 이 속성 없이 컴포넌트 태그로 출력됩니다. 사용자 정의 유형을 편집기에서 선택할 수 있게 하려면 해당 렌더러가 직접 속성을 추가해야 합니다.

내장 유형의 데이터와 설정은 다음과 같습니다.

| 유형 | 노드 필드 | `presentation` 옵션 |
|:---|:---|:---|
| `layout.page` | `default` 슬롯 | — |
| `layout.section` | `default` 슬롯 | 프리셋 `surface`, `contrast`. 수정자 `contained`, `spacious` |
| `layout.columns` | `props.columns`는 1~12의 정수. `columns` 슬롯은 자식을 1~12개 허용 | 수정자 `equal`, `responsive` |
| `content.heading` | `data.level`은 1~6, `data.content`는 구조화된 텍스트. `props.align`, `props.hidden`은 화면 크기별로 설정 | — |
| `content.paragraph` | `data.content`는 구조화된 텍스트. `props.align`, `props.hidden`은 화면 크기별로 설정 | 수정자 `lead`, `muted` |

`default` 슬롯과 `columns` 슬롯에는 `layout`, `content`, `smart` 범주의 노드를 넣을 수 있습니다.

내장 렌더러는 다음과 같이 동작합니다.

- `layout.columns`(1.1.0)는 SIMAI Framework 유틸리티로 `<div class="sf-composition-columns grid gap-4 grid-col-N" data-composition-columns="N">` 그리드를 만듭니다. `columns` 슬롯의 각 자식을 `<div class="sf-composition-column">`으로 감싸므로 자식 하나가 열 하나가 됩니다. `columns`와 `gap`은 화면 크기별로 지정할 수 있습니다. `"columns": {"xs": 1, "md": 2}`는 `grid-col-1 md:grid-col-2`로 출력됩니다. 숫자만 지정한 `"columns": 2`는 휴대전화를 포함한 모든 화면에 적용됩니다. 여러 노드를 한 열에 배치하려면 `layout.section`으로 묶습니다. 이 섹션이 `columns` 슬롯의 자식이 되고, 열 안의 노드는 섹션의 `default` 슬롯에 들어갑니다. 이 경우 섹션은 열의 내용을 묶는 역할을 합니다. 렌더러는 자식 수를 `columns` 설정값과 대조하지 않으므로 `columns: 2`여도 세 번째 자식이 있으면 진단 메시지 없이 세 번째 열이 생성됩니다.
- `presentation`은 유형 매니페스트에 따라 검사합니다. 섹션과 열의 프리셋 및 수정자는 HTML에 출력되지 않습니다. 문단 수정자는 유틸리티로 출력됩니다. `lead`는 `text-large color-on-surface-variant`, `muted`는 `color-on-surface-variant`입니다.
- `content.heading`과 `content.paragraph`는 각각 `<h1>`~`<h6>`과 `<p>`를 출력합니다. 설정을 생략하면 클래스 없이 기본 텍스트 스타일이 적용됩니다. `align`은 `text-start`, `text-center`, `text-end` 중 하나로, `hidden`은 `hidden` 또는 `block`으로 출력됩니다. 화면 크기별로 설정할 수 있으므로 `"align": {"xs": "center", "md": "start"}`는 `text-center md:text-start`가 됩니다. 텍스트 서식과 링크 출력은 [구조화된 텍스트](/ko/guide/layouts/content-and-data/structured-text/)를 참고하세요.
- `layout.section`(1.2.0)은 설정이 없으면 여백과 페이지 컨테이너를 출력합니다. `<section class="p-y-8">` 안에 `frame`과 `content`가 들어갑니다. [섹션](/ko/guide/layouts/building/section/)
- `layout.page`는 항상 `<main>`을 출력합니다. 프로젝트 페이지에 이미 `<main>`이 있다면 문서 루트로 섹션(`layout.section`)이나 다른 유형을 사용하세요. 문서 루트가 반드시 페이지일 필요는 없습니다.
- 열을 렌더링할 때 `render()`는 `assets`에 `composition/layout` 리소스를 기록합니다. 배포본에는 이 이름의 파일이 없으며, 페이지의 CSS가 그 역할을 합니다.

### 좁은 화면에서의 열 배치

`layout.columns` 1.1.0부터 SIMAI Framework의 유틸리티가 열 그리드를 출력하므로 열을 위한 CSS를 별도로 작성할 필요가 없습니다. `columns`에 숫자 하나를 지정하면 모든 화면에 적용됩니다. 휴대전화에서 열을 세로로 쌓으려면 화면 크기별로 열 수를 지정하세요.

```text
"props": {"columns": {"xs": 1, "md": 3}, "gap": 4}
```

중단점은 유틸리티의 [화면 너비와 중단점](/ko/guide/utilities/conditions/#화면-너비와-중단점)과 같습니다. `gap` 값은 [간격 척도](/ko/guide/size-and-type/spacing-scale/)에서 선택합니다. `equal`과 `responsive` 수정자는 HTML에 출력되지 않습니다.
