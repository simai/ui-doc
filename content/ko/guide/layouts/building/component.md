---
title: "컴포넌트"
description: "일반 컴포넌트를 레이아웃에서 사용하려면 매니페스트와 렌더러가 있는 유형으로 등록합니다."
---

# 컴포넌트

일반 [컴포넌트](/ko/guide/components/what-is/#컴포넌트란)는 레이아웃에 **등록된 유형**으로 들어갑니다. 유형 매니페스트에서 허용하는 데이터, 설정, 변형을 미리 정합니다. 컴포넌트의 HTML 마크업은 유형 렌더러에서 관리하므로 JSON에 중복해서 작성할 필요가 없습니다. 복잡한 상태를 직접 관리할 필요가 없는 버튼, 카드, 필드, 메뉴에 적합합니다. 상태를 관리하는 요소는 [레이아웃의 스마트 컴포넌트](/ko/guide/layouts/building/smart-component/)를 참고하세요.

```json
{
  "id": "product-42",
  "type": "project.product-card",
  "data": {"title": "안락의자", "price": "129,000원"},
  "presentation": {"preset": "catalog"}
}
```

이 노드를 사용하려면 `project.product-card`의 유형 매니페스트와 렌더러를 먼저 등록해야 합니다([사용자 정의 유형](/ko/guide/layouts/reference/custom-type/)). 알 수 없는 속성이나 변형은 렌더링 전 검증 단계에서 거부됩니다. 각 컴포넌트가 지원하는 매개변수는 해당 컴포넌트의 레퍼런스를 참고하세요. 이 절에서는 컴포넌트를 트리에 배치하는 방법을 다룹니다.
