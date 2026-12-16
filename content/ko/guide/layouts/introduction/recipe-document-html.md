---
title: "Recipe, Document와 HTML"
description: "한 페이지를 조립 규칙, 완성된 트리, 최종 마크업으로 표현하는 방법과 각 형식의 용도를 설명합니다."
---

# Recipe, Document와 HTML

한 페이지에는 조립 규칙, 완성된 트리, 최종 마크업이라는 세 가지 표현이 있습니다. 각 형식에 어떤 정보가 있고 어느 형식을 저장해야 하는지 살펴봅니다.

## 표현 형식이 세 가지인 이유

각 형식은 서로 다른 단계에서 사용됩니다.

| 형식 | 담고 있는 정보 | 사용하는 주체 |
|:---|:---|:---|
| **Recipe** | 조립 규칙. 템플릿, 삽입 지점, 선택지, 설정 및 콘텐츠에 대한 참조 | 작성자, 편집기, 제품 |
| **Document** | 검증을 마친 트리. 선택지와 데이터가 이미 반영되었으며 노드마다 안정적인 식별자가 있습니다. | Framework, 캐시, 게시 시스템 |
| **HTML** | 최종 마크업 | 브라우저 |

**Recipe는 조립 지침이고, Document는 조립 결과이며, HTML은 화면에 표시할 출력물입니다.**

저장할 형식은 다음 기준으로 선택합니다.

- 설정에 따라 페이지가 달라질 수 있으면 Recipe를 사용합니다.
- 선택지가 없으면 Document를 바로 저장해도 됩니다.
- HTML은 페이지의 원본 정의로 사용할 수 없습니다.

Recipe를 직접 작성할 필요는 없습니다. 예를 들어 정적 사이트 생성기는 Markdown과 설정을 저장한 뒤 빌드할 때 Recipe로 변환할 수 있습니다. 작성자는 원본만 수정합니다. Document와 HTML은 매번 다시 생성되므로 별도로 편집할 사본을 관리할 필요가 없습니다.

## 머리글을 선택할 수 있는 기사

기사의 Recipe에는 공통 템플릿을 가져오고, 설정에 따라 머리글을 선택한 뒤 본문을 삽입하는 규칙이 있습니다. 설정 `headerMode`의 값은 `compact` 또는 `expanded`입니다. 두 경우 모두 같은 출처에서 “본문은 그대로입니다.”라는 텍스트를 가져옵니다.

```json
"select": {
  "value": {"input": "headerMode"},
  "cases": {
    "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
    "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                 "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
  }
}
```

조립된 Document에는 선택한 머리글과 본문이 들어 있습니다. `expanded`를 선택하면 페이지 안에 “확장형 머리글”이라는 제목과 “머리글에 추가되는 설명”이 있는 섹션이 생기고, 이어서 “본문은 그대로입니다.”라는 문단이 나옵니다. `compact`에서는 설명이 빠집니다. 선택은 이미 끝났으므로 Document에는 분기를 선택하라는 명령이 없습니다. 브라우저는 어느 쪽이든 일반 기사로 표시합니다.

아래 예제에서 머리글 형식을 바꾼 뒤 ‘조립된 Document’와 ‘생성된 HTML’을 열어 보세요. 같은 데이터를 세 형식으로 비교할 수 있습니다.

:::internal_preview {size="tall" title="기사 머리글 설정"}
[예제 열기](/ko/demos/guide/composition-recipe/)
:::

:::code {src="../../../../../examples/guide/composition-recipe/index.ko.js" lang="javascript" title="index.js"}
:::

[검증용 JSON](/ko/demos/guide/composition-recipe/header-switch.json)에는 전체 Recipe, 원본 데이터, 두 가지 설정과 각 설정의 예상 Document가 들어 있습니다. 개발자나 AI는 이 파일로 조립 과정을 재현하고 결과를 대조할 수 있습니다. 프로젝트는 데이터와 출처에 대한 참조를 제공하고, Framework는 트리를 조립해 HTML을 생성합니다.

## 레이아웃 문서

Document는 `simai.composition.document` 형식을 사용합니다. 트리의 내용과 관계없이 최상위 필드는 같습니다.

| 필드 | 의미 |
|:---|:---|
| `schema` | 아래 예제처럼 형식 이름 `simai.composition.document`를 지정합니다. 버전은 `schema_version`에 둡니다. 버전이 포함된 이름도 허용합니다. [이름과 버전](/ko/guide/standards/map/#이름과-버전) |
| `schema_version` | 형식 버전. 값은 `1` |
| `id` | 문서 식별자 |
| `profile` | 인터페이스에는 `ui-layout`, 독립적인 구조화 콘텐츠에는 `structured-content` |
| `locale` | 문서 언어(선택 사항) |
| `root` | 문서의 유일한 루트 노드 |
| `extensions` | 네임스페이스를 사용하는 확장(선택 사항) |

트리의 노드는 `id`, `type`, `data`, `props`, `slots`, `presentation`, `bindings`, `extensions` 필드로 구성됩니다. 여기에 없는 필드를 추가하면 검증을 통과하지 못합니다.

- `type`은 등록된 [노드 유형](/ko/guide/layouts/introduction/levels/#노드-유형)입니다.
- `data`에는 제목 텍스트처럼 화면에 표시할 내용을 넣습니다.
- `props`에는 열 수처럼 구조를 결정하는 설정을 넣습니다.
- `slots`는 자식 노드를 넣을 수 있는 이름이 지정된 자리입니다. [슬롯과 순서](/ko/guide/layouts/building/slots/)
- `presentation`은 정해진 목록에서 표현 방식을 선택합니다. 사용할 수 있는 항목은 `view`, `preset`, `modifiers`입니다.
- `bindings`는 필드를 외부 데이터 소스에 연결합니다. [데이터 소스 바인딩](/ko/guide/layouts/content-and-data/data-sources/#데이터-소스-바인딩)

다음은 정보 페이지를 구성하는 최소 예제입니다.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ko",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": [
      {"id": "intro", "type": "layout.section", "slots": {"default": [
        {"id": "title", "type": "content.heading",
         "data": {"level": 1, "content": [{"type": "text", "value": "회사 소개"}]}}
      ]}}
    ]}
  }
}
```

문서 안의 모든 `id`는 고유해야 합니다. UTF-8 기준 최대 크기는 1 MiB, 최대 중첩 깊이는 32, 최대 노드 수는 2,000개입니다. 슬롯 하나에는 자식을 최대 500개까지 넣을 수 있습니다. 생성기를 만들거나 레이아웃을 저장할 때, 또는 문서 전체에 관한 오류를 조사할 때 이 필드와 한도를 확인하세요.

레이아웃 검사기에 포함된 최소 정보 페이지 예제입니다.

:::code {src="../../../../../examples/guide/layout-inspector/assets/information.ko.json" lang="json" title="최소 정보 페이지"}
:::

**확장.** 확장의 키는 ‘네임스페이스:이름’ 형식입니다. 처리기가 알지 못하는 선택적 확장은 보존되며 실행되지 않습니다. 지원을 선언하지 않은 확장에 `required: true`가 지정되어 있으면 처리를 중단합니다.

상품 목록의 검증용 문서는 링크가 있는 구조화된 텍스트, 외부 데이터 바인딩, 섹션의 표현 설정, 네임스페이스를 사용하는 확장을 한 문서에 담고 있습니다. Framework의 기준 파일은 `tests/fixtures/composition/catalog-page.json`이며 문서 검증 과정에서 사본이 기준 파일과 바이트 단위로 일치하는지 확인합니다.

## 함께 보기

- [페이지 조립 과정](/ko/guide/layouts/introduction/document-flow/)에서 Recipe가 Document와 HTML로 변환되는 과정을 살펴보세요.
- [레이아웃의 계층](/ko/guide/layouts/introduction/levels/)에서 노드 유형을 확인하세요.
- [버전과 지문](/ko/guide/layouts/reference/versions/)에서 버전과 지문을 확인하세요.
