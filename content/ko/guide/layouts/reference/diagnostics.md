---
title: "진단"
description: "오류 코드, 문제가 발생한 값의 경로와 메시지를 읽는 방법을 설명합니다. Recipe 빌드 오류에서는 템플릿 참조 경로도 확인할 수 있습니다."
---

# 진단

각 오류에는 **코드**, 문제가 발생한 값의 **경로**, 오류를 설명하는 메시지가 있습니다. Recipe 빌드 오류에는 **템플릿을 참조한 순서**도 포함됩니다.

```json
{
  "code": "reference_cycle",
  "sourcePath": "/root/source/body",
  "referenceChain": ["[\"example-site-17\",\"template\",\"example/library\",\"article\",\"r1\"]"],
  "message": "Reference cycle"
}
```

Document 검증 오류는 `{code, path, message}` 형식입니다. 경로는 문서 루트에서 시작합니다.

```json
{
  "code": "type_unknown",
  "path": "$.root.type",
  "message": "Unknown type layout.page"
}
```

코드는 자동 처리에 사용할 수 있도록 일정하게 유지됩니다. 편집기는 경로를 사용해 해당 필드를 강조할 수 있습니다.

진단 결과를 표시할 때는 다음 원칙을 따르세요.

- 원본 JSON 옆에 진단 결과를 표시하세요.
- 오류가 하나라도 있으면 게시를 차단하세요.
- 개발자와 AI가 수정할 필드를 찾을 수 있도록 정확한 경로를 표시하세요. ‘잘못된 문서’라는 메시지만으로는 어느 값을 고쳐야 하는지 알 수 없습니다.

오류는 발생 단계에 따라 구분됩니다.

- **Recipe 빌드:** 잘못된 JSON, 알 수 없는 필드나 매개변수, 입력 또는 데이터 소스 누락, 순환 참조, 리비전·출처·지문 불일치, 접근 거부, 데이터 소스 오류, 한도 초과.
- **Document 검증:** 알 수 없는 유형·슬롯·변형, 중복 식별자, 안전하지 않은 링크, 금지된 필드, 한도 초과.
- **렌더링:** 해당 유형의 렌더러가 없음(`renderer_unavailable`).

이러한 오류가 발생하면 부분적으로 완성된 Document가 반환되지 않습니다. 예를 들어 글 템플릿이 자기 자신을 참조하면 빌드는 `reference_cycle`과 함께 문제의 참조 경로와 전체 호출 순서를 반환합니다. 제품이 본문 접근을 거부하면 `access_denied`를 반환합니다.

전체 오류 코드 목록은 [규격 찾기](/ko/guide/layouts/reference/specification/)에서 안내하는 규격 패키지에 있습니다.
