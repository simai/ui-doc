---
title: "유형 매니페스트"
description: "유형 매니페스트는 검증기, 렌더러, 편집기, 문서, AI가 공유하는 계약입니다."
---

# 유형 매니페스트

유형 매니페스트(`simai.composition.type-manifest`)는 검증기, 렌더러, 편집기, 문서, AI가 공유하는 계약입니다.

```json
{
  "schema": "simai.composition.type-manifest",
  "schema_version": 1,
  "type": "project.product-grid",
  "version": "1.0.0",
  "category": "component",
  "mode": "composite",
  "profiles": ["ui-layout"],
  "data_schema": {"type": "object"},
  "props_schema": {"type": "object"},
  "presentation": {"views": ["default"], "presets": ["cards"], "modifiers": []},
  "slots": {"items": {"min": 0, "max": 100}},
  "renderer": {"kind": "registered", "name": "project.product-grid"},
  "assets": ["project/product-grid"],
  "capabilities": []
}
```

- `schema`에는 `simai.composition.type-manifest`를 쓰고 `"schema_version": 1`을 함께 지정합니다. 유형 레지스트리는 이전 식별자 `simai.composition.type-manifest.v1`도 인식합니다.
- `category`는 `layout`, `content`, `component`, `smart` 중 하나입니다. 슬롯은 이 범주를 기준으로 어떤 자식 노드를 허용할지 결정합니다.
- `mode`는 `leaf` 또는 `composite`입니다.
- `profiles`는 이 유형을 사용할 수 있는 문서 프로필 목록입니다.
- `data_schema`와 `props_schema`는 각각 데이터와 설정에서 허용하는 필드를 정의합니다.
- `presentation`은 사용할 수 있는 뷰, 프리셋, 수정자(modifier)를 열거합니다. 목록에 있는 값만 허용됩니다.
- `renderer.kind`는 렌더러의 종류입니다. `builtin`은 Framework 내장 렌더러, `registered`는 레지스트리에 등록한 렌더러, `custom-element`는 스마트 컴포넌트의 태그를 뜻합니다.
- `assets`는 이 유형과 함께 불러와야 하는 리소스 목록입니다.

위 예제에서는 구조를 간략하게 보여 줍니다. 실제 매니페스트에는 데이터 및 설정 스키마를 빠짐없이 작성하고 허용할 자식 유형의 제약 조건도 지정하세요.
