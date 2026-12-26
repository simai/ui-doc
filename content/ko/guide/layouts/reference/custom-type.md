---
title: "사용자 정의 유형"
description: "반복되는 구조를 내장 유형으로 표현하기 어려울 때 노드 유형을 정의하고 등록한 뒤 검증하는 방법을 설명합니다."
---

# 사용자 정의 유형

내장 유형으로 표현할 수 없는 구조가 반복될 때 사용자 정의 유형을 만듭니다.

1. 페이지에서 이 요소가 맡는 역할과 내장 유형을 조합하는 것만으로는 부족한 이유를 정리합니다.
2. 매니페스트에 데이터, 설정, 슬롯, 스타일 변형, 렌더러, 리소스를 정의합니다.
3. 매니페스트에 지정한 이름으로 렌더러를 등록합니다.
4. 올바른 예제와 오류가 있는 예제를 각각 만듭니다. 예를 들어 알 수 없는 슬롯과 안전하지 않은 링크를 넣고 검증에서 거부되는지 확인합니다.
5. 검증을 마친 예제 파일을 문서에서도 그대로 참조합니다.

유형을 추가할 때 지켜야 할 규칙은 다음과 같습니다.

- 여러 프로젝트에서 공통으로 쓰는 유형은 Framework 저장소에서 만들고 특정 도메인에만 쓰는 유형은 프로젝트가 관리하는 확장에 둡니다.
- 문서 안에는 렌더러나 임의의 실행 코드를 넣지 않습니다.

블록 작성자 키트에는 유형을 만드는 템플릿과 생성기, 검증 도구가 들어 있습니다. [블록 만들기](/ko/sets/editor/blocks/)를 참고하세요.

## 상품 그리드 예제

`project.product-grid` 유형은 `items` 슬롯, `cards` 프리셋, `project/product-grid` 리소스를 허용합니다. 매니페스트 형식은 [유형 매니페스트](/ko/guide/layouts/reference/type-manifest/)에서 설명하는 `simai.composition.type-manifest`입니다. 정상 예제로 카드 순서를 검증하고 오류 예제로 잘못된 슬롯과 안전하지 않은 링크가 거부되는지 확인합니다.

1. 매니페스트에 `project.product-grid`를 정의합니다.
2. 같은 이름으로 렌더러를 등록합니다.
3. 카드가 두 개 있는 정상 예제를 추가합니다.
4. 알 수 없는 슬롯을 넣은 예제를 추가하고 검증이 실패하는지 확인합니다.
5. 검증한 파일을 문서의 예제로 연결합니다.

## 유형 등록

유형과 렌더러를 함께 레지스트리에 등록합니다. `SF.Composition.extendRegistry(manifests, renderers)`는 `layout.page`, `layout.columns`, `content.paragraph` 등의 내장 유형에 사용자 정의 유형을 추가합니다. `renderers`의 키는 매니페스트에 있는 `renderer.name` 값입니다.

```js
const registry = SF.Composition.extendRegistry(
  [productGridManifest],
  {
    'project.product-grid': ({node, slots}) =>
      `<div class="project-product-grid" data-sf-composition-id="${node.id}">${slots.items}</div>`,
  },
);

const {html, diagnostics} = await SF.Composition.render(compositionDocument, {registry});
```

렌더러가 받는 객체에는 다음 필드가 있습니다.

- `node`는 검증된 노드입니다.
- `slots`에는 각 슬롯의 HTML이 들어 있습니다. 슬롯 이름으로 접근하면 문자열을, `slots.<이름>List`로 접근하면 배열을 얻습니다.
- `manifest`는 유형 매니페스트입니다.
- `context`는 `render()`에 전달한 컨텍스트입니다.
- `resolvedBindings`에는 바인딩의 `target`별로 `resolveBinding`의 결과가 들어 있습니다.

렌더러는 HTML 문자열을 반환합니다. 슬롯 HTML은 이미 안전하게 처리되었지만, 노드의 데이터와 설정 값은 렌더러가 직접 이스케이프해야 합니다. Framework는 렌더러가 반환한 문자열을 그대로 삽입합니다. 편집기에서 노드를 선택할 수 있게 하려면 사용자 정의 렌더러가 `data-sf-composition-id` 속성을 추가해야 합니다. 위 예제에서는 스키마가 `id`에 영문자, 숫자, `.`, `_`, `:`, `-`만 허용하므로 값을 직접 삽입할 수 있습니다. 임의의 텍스트 데이터에는 같은 방식을 사용할 수 없습니다. 문서 오류는 `diagnostics` 필드로 반환됩니다.

`SF.Composition.createRegistry(manifests, renderers)`는 전달한 목록만으로 레지스트리를 구성하므로 단일 유형을 테스트할 때 적합합니다. 내장 유형 목록은 `SF.Composition.BUILTIN_TYPE_MANIFESTS`에서 확인할 수 있습니다.
