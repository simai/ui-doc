---
title: "파트너 및 프로젝트 패키지"
description: "SIMAI Framework용 스마트 컴포넌트 패키지의 접두사, 매니페스트, 인터페이스, 주 버전별 요소 레지스트리와 검증 방법을 설명합니다."
---

# 파트너 및 프로젝트 패키지

SIMAI 컴포넌트는 SIMAI Framework 또는 SIMAI의 [컴포넌트 세트](/ko/sets/)에서 개발합니다. 파트너와 고객 프로젝트도 **자체 패키지**를 배포할 수 있습니다. 이 글에서는 패키지의 배포 주체, 이름 규칙, SIMAI 복합 컴포넌트에 연결하는 방법, 릴리스 검사를 살펴봅니다.

## 패키지 배포 주체

| 주체 | 자체 컴포넌트 배포 |
|:---|:---|
| SIMAI Framework | 공용 컴포넌트를 `sf-` 접두사로 배포합니다. |
| SIMAI 컴포넌트 세트(`view`, `chat`, `mail`, `editor`, `effects`, `chart`, `pro`) | 각 세트가 담당하는 계열의 컴포넌트를 `sf-` 접두사로 배포합니다. |
| Larena, Bitrix 솔루션 등의 SIMAI 제품 | 필요한 컴포넌트는 세트 또는 SIMAI Framework에서 개발합니다. |
| 파트너, 고객 프로젝트 | 자체 접두사를 사용하는 패키지를 배포할 수 있습니다. |

패키지는 같은 접두사 아래에서 함께 버전을 관리하고 배포하는 컴포넌트의 모음입니다. 패키지는 SIMAI Framework와 세트에 의존합니다. SIMAI 컴포넌트 자체는 파트너 패키지에 의존하지 않습니다.

## 패키지 접두사

- 패키지의 모든 태그에 자체 접두사를 사용합니다. 예를 들어 `acme-map`, `acme-route-list`입니다.
- `sf-`, `simai-` 및 `naming-words.json`에 있는 단어는 패키지 접두사로 사용할 수 없습니다.
- 그 밖의 이름 규칙은 SIMAI 컴포넌트와 같습니다. 계열 이름 뒤에 변형을 붙이고, 접두사 뒤에는 최대 세 단어를 사용합니다. 계열은 `family` 필드에 명시합니다. [이름과 공통 용어](/ko/guide/smart-components/names/)를 참고하세요.
- 패키지 컴포넌트의 이벤트 이름은 태그에서 가져옵니다. 예를 들어 지도에서 항목을 선택하는 이벤트는 `acme-map-pick`입니다.

## 매니페스트의 package 필드

패키지에 속한 컴포넌트의 매니페스트에는 패키지 정보를 명시합니다.

```json
{
  "id": "acme.map",
  "tag": "acme-map",
  "version": "1.4.0",
  "kind": "leaf",
  "family": "map",
  "package": {"name": "acme-widgets", "version": "1.2.0", "prefix": "acme"},
  "implements": ["acme-map-view@1"],
  "settings": {"points": {"type": "list", "of": {"id": "id", "title": "string"}}},
  "events": {"pick": {"carries": {"id": "id"}}}
}
```

SIMAI 컴포넌트에서는 `package`를 생략할 수 있습니다.

## 인터페이스를 통한 연결

패키지 컴포넌트는 `<이름>@<주 버전>` 인터페이스를 통해 SIMAI 복합 컴포넌트에 들어갑니다. 표준은 두 가지 연결 방식을 정의합니다.

- **accepts 슬롯**에는 페이지가 컴포넌트를 배치합니다.
- **accepts 역할**에는 복합 컴포넌트 자체가 컴포넌트를 배치합니다. 역할은 `"part": "acme-map@1"`처럼 구성 요소와 주 버전도 지정할 수 있습니다.

```json
"roles": {
  "map": {"accepts": "acme-map-view@1", "part": "acme-map@1",
          "bind": {"settings.points": "points"}}
},
"rules": [
  {"id": "r-pick", "on": "map.pick", "steps": [{"set": "chosen", "to": {"from": "id"}}]}
]
```

패키지가 정의한 인터페이스에는 `acme-map-view@1`처럼 패키지 접두사를 붙입니다. SIMAI가 공개하는 인터페이스에는 `record-view@1`처럼 접두사가 없습니다. 인터페이스를 구현하지 않았거나 주 버전이 다른 구성 요소에는 슬롯과 같은 거부 사유가 적용됩니다. 예를 들면 `no-interface`, `other-interface`, `major-mismatch`입니다.

:::diagram {engine=mermaid title="acme-map-view@1 인터페이스를 통해 파트너 패키지의 지도를 SIMAI 복합 컴포넌트에 연결하는 과정"}
flowchart LR
    subgraph pkg["acme-widgets 패키지 · 접두사 acme"]
        map["acme-map · implements acme-map-view@1"]
    end
    subgraph asm["SIMAI 복합 컴포넌트"]
        role["map 역할 · accepts acme-map-view@1"]
        points(["points"])
        chosen(["chosen"])
    end
    map -- "implements 검증" --> role
    points -- "settings.points" --> role
    role -- "map.pick 이벤트" --> chosen
:::

## 패키지 주 버전별 요소 레지스트리

- 런타임은 패키지의 주 버전마다 **별도 범위의 사용자 정의 요소 레지스트리**(scoped custom element registry)를 만들어 태그를 정의합니다. 이렇게 하면 한 페이지에서 같은 패키지의 두 주 버전을 사용할 수 있습니다.
- 브라우저는 정적 마크업을 전역 레지스트리에서 해석합니다. 따라서 페이지의 첫 화면에서는 태그마다 한 주 버전만 사용합니다.
- 별도 레지스트리를 지원하지 않는 브라우저에서는 페이지 전체에 태그별로 한 주 버전만 사용합니다. 별도 레지스트리는 지원되는 브라우저에서 추가로 활용하는 기능입니다. [브라우저 지원 정책](/ko/guide/smart-components/runtime/#브라우저)을 참고하세요.

Chromium 149 테스트 환경에서는 `acme-widgets` 1.2.0과 2.0.0이 별도 레지스트리를 통해 한 페이지에서 동작했습니다. `@2`만 있는 페이지에 `@1`용 복합 컴포넌트를 연결했을 때는 두 버전과 함께 `major-mismatch`가 보고되었습니다.

## 공용 런타임 사용하기

**패키지는 페이지가 제공하는 요소 계층을 사용합니다.** ui-pro의 `pro` 패키지와 프로젝트 자체 컴포넌트는 고정한 SIMAI Framework 릴리스의 ui-source를 기반으로 빌드되며 해당 릴리스의 런타임에서 실행됩니다. 빌드한 코드는 페이지에 Lit, 스마트 요소의 기반 모듈, 요소 계층을 요청합니다(`SF.runtimeModule(id, abi)`). 패키지에 이 모듈들을 복사해 넣지 않습니다.

- ui-builder는 패키지를 빌드할 때 공용 런타임 모듈을 패키지 코드에서 제외합니다.
- 패키지 검증 기록의 `framework.runtime`에는 필요한 ABI 번호, 모듈, 이름이 담깁니다. 함께 사용할 릴리스의 ABI가 다르거나 필요한 모듈 또는 이름이 없으면 검증 기록을 발급하지 않습니다.
- 패키지의 스마트 요소가 다른 스마트 요소를 사용하려면 태그 이름으로 요청하세요. Loader가 해당 요소의 빌드에서 태그를 정의합니다. 다른 요소의 `index.js`를 직접 가져오면 같은 요소의 코드가 패키지에 중복으로 포함됩니다.

공용 런타임의 구조와 ABI의 의미는 [로딩과 공용 런타임](/ko/guide/smart-components/runtime/)에서 설명합니다.

## 패키지 검증

패키지도 SIMAI 컴포넌트와 같은 검사를 거칩니다. 이름 검사에서는 `sf-` 레지스트리 대신 패키지 접두사와 패키지 자체 이름 목록을 사용합니다. 매니페스트에는 `package`를 명시해야 합니다. 자세한 내용은 [검증](/ko/guide/smart-components/quality/)을 참고하세요.

## 함께 보기

- [컴포넌트 폴더와 매니페스트](/ko/guide/smart-components/folder/)에서 SIMAI 컴포넌트의 개발 위치와 매니페스트 구조를 확인하세요.
- [슬롯](/ko/guide/smart-components/slots/)에서 `accepts` 슬롯, 거부 사유와 현재 런타임의 지원 범위를 확인하세요.
- [복합 컴포넌트](/ko/guide/smart-components/assemblies/)에서 `accepts`와 주 버전을 포함하는 `part` 등 역할 필드를 살펴보세요.
- [로딩과 공용 런타임](/ko/guide/smart-components/runtime/)에서 페이지가 스마트 요소 코드 한 벌을 공유하는 방식과 ABI를 확인하세요.
