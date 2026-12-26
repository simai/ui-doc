---
title: "슬롯과 순서"
description: "노드 안에서 자식 노드를 배치할 위치와 출력 순서를 슬롯으로 지정하는 방법을 설명합니다."
---

# 슬롯과 순서

슬롯은 노드 안에서 자식 노드를 넣을 위치와 출력 순서를 결정합니다. 이 절에서는 슬롯의 규칙과 페이지 영역을 살펴봅니다.

## 슬롯이란

**슬롯**은 자식 노드를 넣을 수 있도록 이름을 붙인 자리입니다. 사용 가능한 슬롯은 유형 매니페스트에서 정합니다. 문서 작성자가 출력될 HTML 모양에 따라 임의로 이름을 붙일 수 없습니다.

다음은 두 문단을 각각 한 열에 넣는 예제입니다.

```json
{
  "id": "grid",
  "type": "layout.columns",
  "props": {"columns": 2},
  "slots": {"columns": [
    {"id": "left", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "필터"}]}},
    {"id": "right", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "상품"}]}}
  ]}
}
```

단순한 컨테이너에는 보통 `default` 슬롯이면 충분합니다. `layout.columns`는 `columns` 슬롯을 사용하며, 이 슬롯의 자식 하나가 열 하나가 됩니다. 한 열 안에 여러 노드를 넣으려면 `layout.section`으로 묶으세요([내장 유형의 렌더링](/ko/guide/layouts/introduction/levels/#내장-유형)).

## 순서

**요소는 슬롯 배열에 들어 있는 순서대로 출력됩니다.** 별도의 정렬 필드는 없습니다. 배열의 순서가 DOM의 순서가 되며, 읽기 순서와 키보드 탐색 순서에도 그대로 반영됩니다.

## 슬롯 규칙

매니페스트는 각 슬롯에 대해 다음 사항을 정의합니다.

- `min`, `max`는 허용되는 자식 수의 하한과 상한입니다.
- `types`는 허용되는 유형입니다. 예를 들어 `layout.regions`에는 `layout.region`만 넣을 수 있습니다.
- `categories`는 허용되는 유형 범주입니다. 범주는 `layout`, `content`, `component`, `smart`입니다.

`leaf`(말단) 유형에는 슬롯이 없습니다. 제목이나 문단은 다른 노드를 담지 않습니다. `composite`(복합) 유형은 슬롯을 선언합니다.

규칙 위반의 원인은 다음 오류 코드로 구별할 수 있습니다.

| 코드 | 원인 |
|:---|:---|
| `slot_unknown` | 매니페스트에 없는 슬롯 |
| `slot_cardinality` | 허용 범위를 벗어난 자식 수 |
| `slot_required` | 필수 슬롯 누락 |
| `slot_child_type_forbidden` | 허용되지 않는 자식 유형 |
| `slot_child_category_forbidden` | 허용되지 않는 자식 범주 |
| `leaf_slots_forbidden` | 말단 노드에 슬롯이 있음 |

## 페이지 영역

페이지에 머리글, 본문, 사이드바, 바닥글처럼 고정된 영역이 여러 개 있으면 `layout.regions`와 `layout.region` 유형으로 표현합니다.

```json
{
  "id": "shell",
  "type": "layout.regions",
  "slots": {"regions": [
    {"id": "top", "type": "layout.region",
     "props": {"name": "header", "landmark": "banner", "sticky": true}, "slots": {"default": []}},
    {"id": "body", "type": "layout.region",
     "props": {"name": "main", "landmark": "main", "placement": "center"}, "slots": {"default": []}},
    {"id": "side", "type": "layout.region",
     "props": {"name": "aside", "landmark": "complementary", "placement": "end", "label": "관련 콘텐츠"},
     "slots": {"default": []}},
    {"id": "bottom", "type": "layout.region",
     "props": {"name": "footer", "landmark": "contentinfo"}, "slots": {"default": []}}
  ]}
}
```

영역을 구성할 때는 다음 규칙을 따릅니다.

- **영역 이름은 작성자가 정합니다.** `header`, `main`, `aside`는 관례적인 이름일 뿐이며 Framework가 허용값을 제한하지 않습니다. **영역의 의미는 `landmark`가 정합니다.** `banner`는 `<header>`, `navigation`은 `<nav>`, `main`은 `<main>`, `complementary`는 `<aside>`, `contentinfo`는 `<footer>`, `region`은 `<section>`, `none`은 `<div>`로 출력됩니다.
- **위치는 `placement`로 지정합니다.** 컨테이너가 충분히 넓으면 `start`, `center`, `end` 영역이 나란히 놓입니다. `block`은 한 줄 전체를 차지합니다. 열은 논리 방향을 따르므로 오른쪽에서 왼쪽으로 쓰는 문서에서는 배치가 좌우로 뒤집힙니다.
- **영역에 담을 수 있는 콘텐츠를 제한할 수 있습니다.** `accepts`로 범주를, `min_items`와 `max_items`로 요소 수를 제한합니다.
- **접근성 규칙도 검증합니다.** 문서의 주 영역은 하나만 허용됩니다. 같은 역할의 랜드마크가 여러 개면 레이블이 서로 달라야 합니다. `banner`, `main`, `contentinfo`는 `layout.page`나 다른 랜드마크 안에 둘 수 없습니다. `landmark: "region"`인 영역에는 `label`이 필요합니다.

`SF.Composition.describeRegions()`는 영역별로 해당 하위 트리의 지문을 반환합니다. 제품은 이 정보를 활용해 변경된 영역에 의존하는 부분만 다시 조립할 수 있습니다.

## 함께 보기

- [내장 유형](/ko/guide/layouts/introduction/levels/#내장-유형)에서 기본 유형과 슬롯을 확인하세요.
- [삽입 규칙](/ko/guide/layouts/building/recipe-templates-and-variants/#삽입-규칙)에서 템플릿의 삽입 지점에 콘텐츠를 넣는 규칙을 살펴보세요.
- [규격 찾기](/ko/guide/layouts/reference/specification/)에서 Composition Regions 규격을 확인하세요.
