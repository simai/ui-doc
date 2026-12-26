---
title: "규격 찾기"
description: "Composition Recipe, 페이지 영역, 라우팅, 편집기 필드의 규격 패키지를 찾고 기준 예제로 빌드 결과를 검증하는 방법입니다."
---

# 규격 찾기

가이드는 레이아웃 사용법을 설명합니다. 정확한 규칙은 Framework의 **규격 패키지**에서 확인할 수 있습니다.

- **Recipe**(`simai.composition-recipe`)에는 빌드 알고리즘, Recipe·입력·의존성 목록의 스키마, 한도, 예상 결과가 딸린 기준 예제, 모든 규격 파일의 지문을 기록한 잠금 파일이 들어 있습니다.
- **Composition Regions**, **Composition Routing**, **편집기 필드**는 각각 영역, 라우팅, 속성 필드를 다루는 별도 패키지입니다. Composition Routing 1.1.0에서는 값 유형 이름에서 버전을 생략합니다. 이전 버전 표기의 지원 기한은 2026년 12월 1일입니다. [유형 이름](/ko/guide/layouts/reference/value-types/#타입-이름)을 참고하세요.

패키지는 `ui` 배포본의 `distr/core/contracts/composition-*`와 AI용 문서 디렉터리(`/ai/standards/composition-recipe/<버전>/`)에서 찾을 수 있습니다. 루트 색인에서는 `urn:simai:framework:composition-recipe:specification`으로 조회하세요. 디렉터리는 규격을 제공합니다. 사이트의 데이터 접근 권한과 게시는 프로젝트에서 관리합니다.

문서 사이트의 Recipe 패키지에는 다음 파일이 있습니다.

| 파일 | 확인할 내용 |
|:---|:---|
| [알고리즘 설명](/ai/standards/composition-recipe/1.1.0/README.md) | 전체 빌드 알고리즘입니다. 이 파일부터 읽으세요. |
| [Recipe 스키마](/ai/standards/composition-recipe/1.1.0/recipe.schema.json) | 빌드 계획 자체를 검증합니다. |
| [입력 스키마](/ai/standards/composition-recipe/1.1.0/inputs.schema.json) | 허용된 데이터와 프로젝트 설정의 스냅샷을 검증합니다. |
| [잠금 파일](/ai/standards/composition-recipe/1.1.0/contract.lock.json) | 모든 규격 파일의 정확한 지문을 기록합니다. |
| [헤더 예제](/ai/standards/composition-recipe/1.1.0/fixtures/header-switch.json) | 두 헤더 변형의 예상 Document와 의존성 목록을 제공합니다. |
| [형식 이름 예제](/ai/standards/composition-recipe/1.1.0/fixtures/format-names.json) | 형식 이름과 정규화 프로필 이름의 두 표기, 버전을 생략한 형식의 지문을 보여 줍니다. |

규격 1.1.0부터 형식 이름에서 버전을 생략할 수 있습니다. Recipe, 템플릿 매니페스트, 입력, 의존성 목록의 스키마는 다음 두 표기를 허용합니다.

- 이전 표기 `simai.composition.<이름>.v1`에서는 `schema_version`을 생략하거나 `"schema_version": 1`을 지정합니다.
- 버전을 생략한 `simai.composition.<이름>`에서는 반드시 `"schema_version": 1`을 지정합니다.

정규화 프로필 이름인 `simai.recipe.canonical-json.v1`과 `simai.recipe.canonical-json`은 같은 알고리즘을 가리킵니다. 어느 쪽을 사용해도 정규화된 바이트와 지문은 같습니다. 빌더는 `executionContract.canonicalization`에 지정한 이름을 의존성 목록에 그대로 기록합니다. 생략하면 이전 이름을 기록하고, 다른 이름을 지정하면 `incompatible_profile` 오류를 반환합니다.

결과의 형식은 Recipe의 표기에 따라 결정됩니다. 이전 표기의 Recipe는 1.0.1 규격과 동일한 Document 바이트와 지문을 생성합니다. 헤더 예제도 그대로 이전 표기를 사용합니다. 이름에서 버전을 생략한 Recipe는 Document(`simai.composition.document`)와 의존성 목록(`simai.composition.dependencies`)의 이름에서도 버전을 생략합니다. 이때 지문이 달라지는 이유는 `schema` 필드가 바뀌기 때문입니다. 예상 지문은 형식 이름 예제에 기록되어 있습니다. 따라서 `sf-upgrade`는 저장된 Recipe, 템플릿 매니페스트, 입력을 다시 쓰지 않습니다. 새 지문을 적용할 준비가 되면 소유자가 직접 변환합니다. 1.1.0의 알고리즘, 제약 조건, 값 스키마는 1.0.1과 같습니다.

기준 예제를 사용하면 직접 만든 빌더를 검증하거나 AI가 제안한 필드, 노드 유형, 데이터 조회 방식이 규격에 실제로 있는지 확인할 수 있습니다. 헤더 예제에서는 `headerMode` 설정이 템플릿을 결정합니다. 선택되지 않은 쪽의 데이터 소스는 읽지 않습니다.

| `headerMode` 값 | 사용하는 템플릿 | 읽지 않는 소스 |
|:---|:---|:---|
| `compact` | `header.compact` | `header.expanded` |
| `expanded` | `header.expanded` | `header.compact` |

빌더를 사이트에 연결하기 전에 빌드 결과를 예상 Document 및 의존성 목록과 비교하세요. 프로젝트에서 Recipe를 만들거나 제품 어댑터를 작성하거나 [AI에 작업을 맡길 때](/ko/guide/standards/ai/) 이 패키지를 참고하세요.

Framework 표준에서 Recipe가 맡는 역할과 Recipe를 사용하는 요구 사항은 [Recipe 표준 항목](/ko/guide/standards/map/#recipe-simai-composition-recipe)에서 확인할 수 있습니다.
