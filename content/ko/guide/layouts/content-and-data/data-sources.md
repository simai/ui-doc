---
title: "입력과 데이터 소스"
description: "Recipe는 입력과 데이터 소스 바인딩을 선언하며, 조회는 제품이 수행합니다."
---

# 입력과 데이터 소스

이 절에서는 Recipe에 입력을 선언하고 Document 노드에 데이터 출처를 기록하는 방법을 설명합니다.

## Recipe 입력

Recipe는 입력을 **선언**하며 데이터베이스나 API를 직접 호출하지 않습니다. 입력의 종류는 세 가지입니다.

- `parameter`는 외부 소스가 없는 단순한 값입니다.
- `setting`은 사이트, 섹션, 페이지 설정입니다.
- `content`는 콘텐츠입니다.

각 입력에는 값의 스키마가 있습니다. 설정과 콘텐츠에는 예상 출처를 나타내는 `expectedOrigin`도 지정합니다. 소유자, 참조 이름, 필요하면 리비전을 포함합니다.

```json
"body": {
  "kind": "content",
  "schema": {"type": "array"},
  "expectedOrigin": {"owner": "example/content", "ref": "article.demo", "revision": "108"}
}
```

입력의 기본값으로는 이미 확정된 리터럴만 사용할 수 있습니다.

텍스트, 카드, 설정을 데이터베이스나 프로젝트 API, 사이트 관리 시스템에서 가져올 때 입력을 사용합니다. 프로젝트는 권한을 확인한 뒤 신뢰할 수 있는 [입력 스냅샷](/ko/guide/layouts/content-and-data/snapshots-and-cache/#입력-스냅샷)을 Framework에 전달합니다. 토큰, SQL, 비공개 주소, 실행할 쿼리를 Recipe에 넣지 마세요.

## 데이터 소스 바인딩

외부 소스의 콘텐츠를 사용하는 노드는 **바인딩**(`bindings`)에 출처를 기록합니다. Recipe에서는 `{input, target}`으로 간단히 적고, 완성된 Document에는 출처 전체가 기록됩니다.

```json
"bindings": [{"owner": "project/catalog", "ref": "products", "target": "items", "revision": "42"}]
```

바인딩은 노드의 데이터 집합을 제품에 알려 줍니다. `owner`는 소유자, `ref`는 데이터 집합 이름, `target`은 값을 적용할 노드 필드이며 리비전도 함께 기록합니다. 바인딩 자체가 데이터를 로드하거나 접근 권한을 주지는 않습니다. `normalize()`는 문서의 모든 바인딩을 의존성 목록에 모읍니다.

프로젝트는 접근 권한을 확인한 후에만 값을 전달합니다. Framework가 범위, 출처, 리비전, 지문을 대조합니다. 접근 거부는 입력 누락과 구별되는 오류이며 이 경우 불완전한 Document를 생성하지 않습니다.
