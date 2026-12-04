---
title: "AI용 자료"
description: "스마트 컴포넌트 표준의 기계 판독용 요약을 생성하고 사용합니다. 매니페스트 예제와 부품 카탈로그를 읽는 방법, JSON Patch로 매니페스트를 수정하는 방법, AI가 지켜야 할 규칙을 설명합니다."
---

# AI용 자료

스마트 컴포넌트 표준에는 기계 판독용 요약 파일 `simai.smart-component.ai.json`이 있습니다. 스키마는 `simai.smart-component.ai.v2`입니다. AI는 이 파일을 참고해 페이지에 컴포넌트를 배치하고, 부품으로 조립체를 구성하고, 규칙을 작성할 수 있습니다. 기준이 되는 문서는 전체 표준이며 요약은 그 내용과 일치해야 합니다.

## 요약 생성 과정

각 릴리스에서 `build-ai-summary.mjs`가 다음 네 가지 자료를 읽어 요약을 생성합니다.

- 표준의 버전과 규칙 모델
- 용어집에 정의된 동사, 변경 사항, 스트림 이벤트
- 유효한 매니페스트 예제. 단일 부품, 레코드 조회, 확인 후 삭제, 섹션 지연 로딩, 중첩 조립체, 필드 간 의존성이 있는 폼, ‘그 외’ 분기에서 결과를 읽는 목록을 포함합니다. 예제에는 탭 아래에 `<x-role>`을 배치한 레이아웃 하나와 언어 파일 두 개도 있습니다. 언어 파일에는 역할 문구, 코드별 문구와 복수형, 고정 선택 항목과 열의 레이블이 들어 있습니다.
- `build-parts-catalogue.mjs`가 생성한 부품 카탈로그 `parts-catalogue.json`. 요약에 포함되는 부품 정보는 모두 이 파일에서 가져옵니다.

**부품 카탈로그**에는 SIMAI Framework 및 컴포넌트 세트에서 배포하는 실제 인터페이스가 표준 명칭으로 기록됩니다. 실제 부품에는 `real: true`와 소스 위치가 표시됩니다. 필요한 기능을 제공하는 배포 부품이 없어 테스트용 대체 부품을 사용하면 `real: false`로 표시합니다. `label`, `text`, `title`, `placeholder`, `hint` 및 이 단어들로 끝나는 문자열 설정은 사용자에게 보이는 문구입니다. 카탈로그는 이런 설정의 이름을 인터페이스와 구분해 `words`에 열거합니다. 따라서 AI는 고정 문구를 언어 파일에 넣어야 한다는 것을 알 수 있습니다. 검사기도 같은 카탈로그에서 부품을 찾습니다.

검사 37은 요약에 포함된 각 예제를 레이아웃과 언어 파일과 함께 검사합니다. 매니페스트, 조립체, 문구가 각각의 검사를 통과해야 하며, 요약에 포함된 카탈로그는 `parts-catalogue.json`과 일치해야 합니다.

## 요약의 구성

| 항목 | 내용 |
|:---|:---|
| `model` | 인터페이스의 네 부분, `leaf`와 `assembly` 종류, 타입, 허용되는 최상위 필드 목록 |
| `assembly` | 키와 소유자, 파생 키, 역할 형식, 규칙의 트리거·단계·읽기·조건·동시 실행·실행 순서, 조립체 경계, 인스턴스 식별자와 범위 |
| `host_answers`, `data_states` | 호스트 응답과 `cancelled` 결과, 일곱 가지 데이터 상태 |
| `events`, `verbs` | 동사로 선언하는 이벤트, DOM 이름 형식, 스트림 이벤트, 금지 사항, 용어집의 모든 동사와 각각의 전달 데이터 및 러시아어 명칭 |
| `page` | `data-sf-action` 버튼과 세 종류의 슬롯 |
| `look`, `language`, `naming` | 외형, 언어 선택 순서, 명명 규칙, 패키지 접두사, 예약 이름 |
| `first_paint`, `saving` | 스켈레톤과 조립체의 첫 화면, 매니페스트 저장 형식, 패치를 통한 편집, 버전 |
| `quality_profile` | 품질 기준 수치. 레코드 300개부터 적용하는 렌더링 범위, 레코드당 노드 30개, 렌더링 시간, 원인 체인의 최대 깊이 32 |
| `recipes` | 자주 수행하는 작업의 구현 예 |
| `do_not` | 금지 사항 |
| `manifest_examples` | 레이아웃과 언어 파일을 포함한 유효한 매니페스트 전체 예제. 구조를 참고하고 이름은 용도에 맞게 바꿉니다. |
| `parts_catalogue` | 배치할 수 있는 부품의 인터페이스, `real` 표시, 문구 설정 목록 `words` |
| `source_files` | 표준, 용어집, 예제, 레지스트리 및 생성 스크립트의 위치 |

## 파일 발췌

다음 JSON은 요약 파일의 일부입니다. 영문 문자열도 파일에 저장된 값 그대로입니다.

```json
{
  "schema": "simai.smart-component.ai.v2",
  "standard": "simai.smart-component 1.3.14",
  "vocabulary": "simai.smart-vocabulary 1.1.5",
  "events": {
    "declared_as": "the verb (open, saved, change)",
    "request": "<tag>-<verb> (sf-table-open)",
    "fact": "<tag>-<verb>ed (sf-property-view-saved)",
    "no": ["colons", "-intent suffix", "role names in DOM event names", "sf- in a manifest event name"]
  },
  "recipes": [
    {"task": "open a modal from a page button",
     "do": "<button data-sf-action=\"<modal-id>.open\">"}
  ],
  "parts_catalogue": {
    "parts": {
      "sf-search-field": {"real": false, "family": "field",
        "words": ["label", "placeholder"],
        "values": {"query": {"type": "string", "default": ""}},
        "events": {"change": {"carries": {"query": "string"}}},
        "actions": {"reset": {}}}
    }
  },
  "quality_profile": {"window_from_entries": 300, "nodes_per_entry": 30, "cause_chain_depth": 32}
}
```

## AI가 요약을 사용하는 방법

1. **모델을 읽습니다.** 모든 컴포넌트의 공개 인터페이스는 설정, 값, 이벤트, 액션이라는 네 목록으로 구성됩니다. AI는 이 목록 안에서 필요한 기능을 찾습니다.
2. **카탈로그에 있는 부품을 배치합니다.** 선언된 설정과 값만 바인딩하고, 선언된 이벤트를 동사로 구독하며, 선언된 액션만 요청합니다. 파트너 패키지의 부품은 `accepts` 인터페이스를 통해 연결합니다.
3. **예제의 구조를 활용합니다.** 새 조립체를 작성할 때는 `manifest_examples`에서 가장 비슷한 예제를 골라 구조를 유지한 채 이름을 바꿉니다.
4. **작업에 맞는 구현 예를 고릅니다.** `recipes`에는 서버 레코드 표시, 부품 표시와 숨기기, 여러 키로 합계 계산, 행 추가와 삭제, 중복 제출 방지, 스트리밍 응답 표시와 중단, 파트너 컴포넌트 배치, 페이지 이동, 표의 열 이름 지정, 호스트 오류를 사용자 문구로 표시하기, 조립체 안의 부품에 포트 전달하기가 들어 있습니다.
5. **`do_not`과 대조합니다.** 매니페스트에 표현식, 반복문, 문자열 연결을 쓰지 않습니다. 데이터를 변경하는 작업에 `latest`를 지정하거나, 이벤트를 DOM 이름으로 선언하거나, 사용자 문구를 설정 또는 고정 목록의 항목이나 열에 넣지 않습니다. 부품끼리 직접 바인딩하거나 제품 안에 컴포넌트를 새로 구현하지 않습니다.
6. **용어집을 확인합니다.** 이벤트 동사는 `verbs`에서 선택합니다. 맞는 동사가 없을 때만 고유 동사를 사용합니다.

## 매니페스트에 패치 적용하기

AI는 변경 사항을 JSON Patch(RFC 6902)로 작성합니다. 편집 도구는 변경하지 않은 부분의 바이트를 보존하면서 패치를 적용하므로 작성자는 실제로 수정한 부분을 확인할 수 있습니다. 예를 들어 규칙을 수정할 때는 먼저 해당 위치의 규칙 ID를 확인합니다.

```json
[
  {"op": "test", "path": "/rules/2/id", "value": "r-open"},
  {"op": "replace", "path": "/rules/2/steps/0/to", "value": {"from": "id"}}
]
```

해당 위치에 이미 다른 규칙이 있으면 패치를 적용하지 않습니다. 패치된 매니페스트에도 다른 매니페스트와 같은 검사를 수행합니다.

## 요약 파일의 위치

요약, 표준, 용어집, 러시아어 축약본은 `simai/ui-source` 저장소의 `src/core/contracts/standards/simai.smart-component/<버전>/` 디렉터리로 이전 중입니다.

## 작업 규칙

SIMAI Framework를 사용하는 AI가 참고할 자료의 우선순위, 금지 사항, 결과 보고 방식은 [AI와 작업하기](/ko/guide/standards/ai/)에 있습니다. `simai.ai-development` 표준의 요구 사항은 [표준 지도](/ko/guide/standards/map/#ai를-활용한-개발-simai-ai-development)를 참고하세요. 스마트 컴포넌트에는 다음 규칙도 적용됩니다.

- **계약부터 확인합니다.** 매니페스트 `component.json`과 이 요약이 컴포넌트의 기계 판독용 계약입니다. 구현 코드나 화면을 보고 추측하기 전에 이 자료부터 읽습니다.
- **공개된 인터페이스를 사용합니다.** 페이지와 프로젝트 코드는 매니페스트의 설정·값·이벤트·액션, 공개 CSS 변수, `window.SF`의 공개 이름을 사용합니다. 다른 라이브러리의 관례로 속성을 지어내거나 새 마크업에 예전 이름을 쓰지 않습니다. [JavaScript API](/ko/guide/connection/js-api/)
- **생성 파일은 다시 빌드합니다.** 컴포넌트 폴더에서 작성자가 관리하는 다섯 파일을 수정하고 나머지는 다시 생성합니다. [작성자 지침](/ko/guide/smart-components/authors/)
- **사용하는 포트 키를 빠짐없이 선언합니다.** 나중에 쓸지도 모르는 키를 미리 추가하지 않습니다.
- **이벤트의 `detail`을 JSON으로 복사하지 않습니다.** 페이로드에 파일이나 날짜가 포함될 수 있습니다.
- **브라우저에서 확인합니다.** 프로젝트에 고정된 릴리스로 동작을 확인하고, 결과 보고서에 확인한 항목과 아직 확인하지 않은 항목을 기록합니다.

## 함께 보기

- [이름과 공통 용어](/ko/guide/smart-components/names/) — 이벤트 동사와 데이터 용어 해설
- [규칙](/ko/guide/smart-components/rules/) — `assembly`에 기술된 규칙의 형식
- [스튜디오](/ko/guide/smart-components/studio/) — 매니페스트 저장 방식과 이름 변경의 영향
- [AI와 작업하기](/ko/guide/standards/ai/) — SIMAI Framework의 일반 AI 작업 규칙
