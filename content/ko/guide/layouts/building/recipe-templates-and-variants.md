---
title: "템플릿, 삽입과 변형"
description: "Recipe에서 템플릿과 조각을 재사용하고 설정값에 따라 페이지 변형을 선택하는 방법을 설명합니다."
---

# 템플릿, 삽입과 변형

Recipe는 재사용 가능한 템플릿과 조각으로 페이지를 조립하고 설정에 따라 사용할 변형을 선택합니다. 이 절에서는 Recipe의 용어와 삽입, 선택, 참조 규칙을 설명합니다.

## Recipe 용어

Recipe(`simai.composition.recipe`)에서는 다음 다섯 가지 개념을 사용합니다.

| 개념 | 의미 |
|:---|:---|
| **템플릿**(template) | 매개변수와 이름이 지정된 삽입 지점이 있는 페이지 또는 섹션의 공통 구조 |
| **조각**(fragment) | 매개변수와 삽입 지점 **없이** 재사용하는 부분 |
| **삽입 지점**(insertSlot) | 호출자가 전달한 콘텐츠를 넣는 템플릿 내부의 위치 |
| **선택**(select) | 설정값에 따라 한 분기를 선택하는 연산 |
| **입력**(input) | 매개변수, 사이트 설정, 콘텐츠처럼 외부에서 받아 쓰도록 선언한 값 |

반복해서 쓰는 부분에 매개변수나 자식 요소를 전달해야 한다면 라이브러리에 어떤 이름으로 등록되어 있든 템플릿으로 다뤄야 합니다. 조각 참조에 매개변수를 전달하면 오류가 발생합니다. 이렇게 하면 각 소스 종류가 하나의 형식을 따르는지 검증할 수 있습니다.

## Recipe 트리의 항목

Recipe 트리의 각 항목에는 `id`와 함께 다음 중 정확히 하나를 지정합니다.

- `node`는 조립된 Document에 들어갈 일반 노드입니다.
- `ref`는 템플릿 또는 조각을 가리킵니다.
- `select`는 분기를 선택합니다.

노드의 슬롯 안에서는 템플릿의 삽입 지점인 `insertSlot`도 사용할 수 있습니다([Recipe 용어](#recipe-용어)). 이를 Recipe의 루트로 사용할 수는 없습니다.

노드 안의 값은 세 가지 형식 중 하나로 감쌉니다. `literal`은 내부 치환 없이 그대로 쓸 JSON이고, `input`은 Recipe에 선언한 입력, `parameter`는 가장 가까운 템플릿 호출에 전달한 매개변수입니다. 형 변환이나 표현식 계산은 수행하지 않습니다.

## 머리글을 선택할 수 있는 기사

기사 템플릿에는 `header`와 `main` 삽입 지점이 있습니다. Recipe는 `header`에 간략형과 확장형 머리글 중 하나를 선택하는 항목을, `main`에는 기사 본문을 전달합니다.

```json
"slots": {
  "header": [{
    "id": "header-choice",
    "select": {
      "value": {"input": "headerMode"},
      "cases": {
        "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
        "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
      }
    }
  }],
  "main": [{
    "id": "body",
    "node": {
      "type": "content.paragraph",
      "data": {"content": {"input": "body"}},
      "bindings": [{"input": "body", "target": "content"}]
    }
  }]
}
```

`headerMode = expanded`이면 Document는 페이지, ‘확장형 머리글’이라는 제목과 ‘머리글에 추가되는 설명’이 있는 섹션, 기사 본문 문단 순으로 구성됩니다. `compact`에서는 설명이 생략됩니다. 이미 선택을 마쳤으므로 Document에는 **분기를 선택하는 명령이 남지 않습니다**.

[검증용 JSON](/ko/demos/guide/composition-recipe/header-switch.json)에는 전체 Recipe, 소스, 두 모드의 예상 결과가 들어 있습니다. [머리글을 선택할 수 있는 기사](/ko/guide/layouts/introduction/recipe-document-html/#머리글을-선택할-수-있는-기사)에서 직접 설정을 바꿔 보세요.

## 삽입 규칙

- 슬롯을 전달하면 템플릿의 기본 콘텐츠를 **대체합니다**.
- 슬롯을 생략하면 기본 콘텐츠를 **사용합니다**.
- 빈 배열 `[]`을 전달하면 해당 지점을 **명시적으로 비웁니다**.
- 전달한 슬롯이 어디에서도 사용되지 않으면 작성자의 데이터가 유실되지 않도록 오류를 반환합니다.
- 슬롯 제약 조건은 템플릿을 펼친 직후에 검사하고, 최종 유형의 매니페스트를 기준으로 다시 검사합니다.

## 선택 규칙

- 선택값은 미리 열거한 문자열 중 하나입니다. Recipe에는 JavaScript 조건식을 넣지 않습니다.
- 입력을 전달하지 않으면 먼저 입력의 기본값을 사용하고, 기본값도 없으면 명시한 `missingCase` 분기를 사용합니다.
- 알 수 없는 값, 접근 거부, 소스 오류는 각각 오류로 처리합니다. 기본 분기로 자동 전환하지 않습니다.
- **모든 분기의 구문을 검사하지만 선택된 분기의 소스만 읽습니다.** Framework는 활성 변형의 소스만 불러옵니다. 따라서 사용하지 않은 머리글을 수정해도 페이지를 다시 조립할 필요가 없습니다.

## 리비전 고정과 게시 버전 추적

템플릿 또는 조각 참조에는 소유자, 이름, 정책을 지정합니다.

- `pinned`(권장)는 `revision`에 지정한 정확한 리비전을 사용합니다. 일치하지 않으면 `revision_mismatch`가 발생합니다.
- `follow-published`는 `pointer`를 통해 게시된 리비전을 따라갑니다. 이 동작은 명시적으로 선택하며 의존성 목록에도 별도 항목으로 기록됩니다.

`policy`는 필수 필드입니다. 생략한 참조는 거부됩니다.

참조가 직접 또는 간접적으로 자기 자신을 가리키면 전체 호출 경로와 함께 `reference_cycle` 오류가 반환됩니다.

## 안정적인 식별자

Document의 각 노드는 조립 경로에서 계산한 식별자를 받습니다. Recipe 식별자와 단계의 연쇄(노드, 참조, 선택, 슬롯, 삽입)로 SHA-256 해시를 계산하고 앞에 `n-`을 붙입니다. 따라서 다음 성질이 있습니다.

- 같은 부모 아래에서 형제 순서를 바꿔도 식별자는 **유지됩니다**.
- 다른 위치로 노드를 옮기면 식별자가 **바뀝니다**.
- 소스의 리비전은 식별자 계산에 포함되지 않으므로 템플릿을 업데이트해도 노드 참조가 끊기지 않습니다.

## 문서 사이트의 페이지 콘텐츠로 Recipe 사용하기

문서 사이트의 일반 페이지도 Recipe로 구성할 수 있습니다. Docara에서는 페이지의 Markdown 파일에 제목과 JSON 정의 파일의 경로만 기록합니다.

```markdown
---
title: 상품 카탈로그
composition_recipe: composition/catalog/descriptor.json
---
```

빌드할 때 Docara는 고정된 Framework 배포본의 조립 모듈을 통해 HTML을 얻은 다음 메뉴, 테마, 검색, 탐색 기능을 갖춘 문서 사이트의 공통 화면에 넣습니다. 이 과정에는 Framework의 소스 코드가 필요하지 않습니다.

## 함께 보기

- [페이지 조립 과정](/ko/guide/layouts/introduction/document-flow/)에서 전체 조립 단계를 확인하세요.
- [입력과 데이터 소스](/ko/guide/layouts/content-and-data/data-sources/)에서 Recipe 입력을 살펴보세요.
- [스냅샷과 캐시](/ko/guide/layouts/content-and-data/snapshots-and-cache/)에서 의존성 목록을 확인하세요.
- [진단](/ko/guide/layouts/reference/diagnostics/)에서 진단 정보를 확인하세요.
