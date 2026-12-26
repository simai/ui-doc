---
title: "스마트 컴포넌트"
description: "SIMAI Framework 스마트 컴포넌트의 인터페이스와 공용 런타임, 데이터 연결, 접근성 및 검증을 설명합니다. simai.smart-component 1.3.15와 작성 파일 다섯 개로 구성되는 폴더 표준 1.4를 다룹니다."
---

# 스마트 컴포넌트

SIMAI Framework의 스마트 컴포넌트는 스위치 하나부터 관리자 화면 전체까지 구성할 수 있습니다. 이 장에서는 페이지에 컴포넌트를 배치하고, 여러 컴포넌트를 화면으로 조합하고, 데이터를 연결하고, 새 컴포넌트를 만드는 방법을 설명합니다.

> **적용 버전.** 이 장은 `simai.smart-component` 1.3.15, 공통 용어집 `simai.smart-vocabulary` 1.1.5, 컴포넌트 폴더 표준 1.4를 기준으로 합니다. SIMAI Framework의 모든 스마트 컴포넌트에는 표준 매니페스트와 초기 화면이 있으며, 작성자가 다섯 파일을 관리하는 1.4 폴더 구조를 사용합니다. 이전 용어와 현재 용어의 대응 관계는 [이전 구조와 비교](/ko/guide/smart-components/comparison/) 문서를 참고하세요.

## 한눈에 보는 컴포넌트 모델

스마트 컴포넌트의 외부 인터페이스는 네 부분으로 구성됩니다.

:::diagram {engine=mermaid title="스마트 컴포넌트는 설정과 동작 요청을 받고 값과 이벤트를 제공합니다"}
flowchart LR
    settings["설정"] --> box["스마트 컴포넌트: 단일 또는 복합"]
    actions["동작"] --> box
    box --> values["값"]
    box --> events["이벤트"]
:::

- **설정**과 **동작**은 입력입니다. 페이지나 상위 복합 컴포넌트가 설정을 지정하고 동작을 요청합니다.
- **값**과 **이벤트**는 출력입니다. 컴포넌트가 보유한 값과 발생한 일을 나타냅니다.
- 페이지, 스튜디오, AI는 이 네 목록을 통해 컴포넌트와 상호작용합니다.

컴포넌트의 기본 기능은 주요 브라우저 엔진에서 공통으로 지원하는 기능을 사용합니다. 특정 엔진만 지원하는 기능은 추가 개선에만 사용합니다. 최소 브라우저 버전은 별도로 정하지 않습니다. 자세한 정책은 [브라우저](/ko/guide/smart-components/runtime/#브라우저)를 참고하세요.

내부 구현에는 두 종류가 있습니다. **단일 컴포넌트**는 작성자가 코드로 구현합니다. **복합 컴포넌트**는 여러 단일 컴포넌트를 조합하며 다음 세 개념으로 정의합니다.

| 개념 | 의미 |
|:---|:---|
| **구성 요소** | 검색, 목록, 데이터 소스 등의 역할을 맡는 컴포넌트입니다. |
| **데이터** | 이름이 있는 값입니다. 각 값에는 소유자가 하나만 있습니다. |
| **규칙** | 어떤 일이 발생하면 조건을 검사하고 지정된 동작을 수행합니다. |

구성 요소는 데이터를 읽고 쓰며, 규칙이 이벤트를 처리합니다. 구성 요소끼리 직접 호출할 필요가 없습니다. 단일 컴포넌트와 복합 컴포넌트는 같은 외부 인터페이스를 사용하므로 복합 컴포넌트도 더 큰 조합에 넣을 수 있습니다.

## 작업에 따라 찾아보기

| 작업 | 참고할 문서 |
|:---|:---|
| 페이지에 컴포넌트 배치 | [컴포넌트 모델](/ko/guide/smart-components/model/), [페이지에서 사용하기](/ko/guide/smart-components/page/), [슬롯](/ko/guide/smart-components/slots/) |
| 여러 컴포넌트로 화면 구성 | [복합 컴포넌트](/ko/guide/smart-components/assemblies/), [규칙](/ko/guide/smart-components/rules/), [서버 데이터](/ko/guide/smart-components/data/), [사용자별 보기 설정](/ko/guide/smart-components/view-preferences/) |
| 레코드 속성 조회 및 편집 | [속성 타입별 필드 렌더러](/ko/guide/smart-components/field-renderers/), [속성 타입 갤러리](/ko/guide/smart-components/property-types/) |
| 컴포넌트 작성 | [컴포넌트 폴더와 매니페스트](/ko/guide/smart-components/folder/), [로딩과 공용 런타임](/ko/guide/smart-components/runtime/), [마크업과 템플릿](/ko/guide/smart-components/markup/), [검증](/ko/guide/smart-components/quality/), [작성자 지침](/ko/guide/smart-components/authors/) |
| 스튜디오 또는 AI 사용 | [스튜디오](/ko/guide/smart-components/studio/), [AI용 자료](/ko/guide/smart-components/ai/) |
| 파트너나 프로젝트의 컴포넌트 배포 | [파트너 및 프로젝트 패키지](/ko/guide/smart-components/packages/), [검증](/ko/guide/smart-components/quality/) |

## 이 장의 페이지

- [컴포넌트 모델](/ko/guide/smart-components/model/) — 인터페이스의 네 가지 요소, 타입, 값, 동작과 결과, 부수 효과, 버전을 설명합니다.
- [페이지에서 사용하기](/ko/guide/smart-components/page/) — 요소의 이벤트와 동작, `data-sf-action` 버튼, 취소 가능한 요청을 다룹니다.
- [컴포넌트 폴더와 매니페스트](/ko/guide/smart-components/folder/) — 작성자가 관리하는 다섯 파일과 빌드가 생성하는 파일, 예약된 이름, 전체 매니페스트, 저장된 화면, 계약의 지문, 예제를 설명합니다.
- [마크업과 템플릿](/ko/guide/smart-components/markup/) — HTML 템플릿에 상태를 표현하고 브라우저에서 정적 마크업을 이어 사용하는 방법입니다.
- [복합 컴포넌트](/ko/guide/smart-components/assemblies/) — 데이터별 단일 소유자, 파생 키, 역할과 연결, 구성 요소 표시와 숨기기, 레코드별 역할, 레이아웃, 인터페이스, 인스턴스의 경계와 범위를 다룹니다.
- [첫 화면과 지연 로딩](/ko/guide/smart-components/first-paint/) — 빌드 시 초기 화면을 캡처하고 스냅샷과 실제 행으로 스켈레톤을 만듭니다. 코드 실행 전 크기 확보, 기존 마크업 재사용, 레이아웃 이동 없는 세 단계, 즉시 또는 표시·열기 시점의 초기화를 설명합니다.
- [로딩과 공용 런타임](/ko/guide/smart-components/runtime/) — 페이지의 스마트 요소가 공유하는 런타임과 ABI, 로딩 순서, 지원 브라우저를 다룹니다.
- [규칙](/ko/guide/smart-components/rules/) — 실행 계기, 허용된 단계, 값 읽기와 조건, 호스트 응답 대기, 대체 분기, 동시 실행, 순환 방지를 설명합니다.
- [서버 데이터](/ko/guide/smart-components/data/) — 요소에 선언한 포트, 첫 응답과 백그라운드 재검증, 데이터 소스와 호스트 응답, 일곱 가지 데이터 상태, 변경과 스트림을 다룹니다.
- [사용자별 보기 설정](/ko/guide/smart-components/view-preferences/) — 사용자가 변경한 화면 설정의 키와 값 구조, `SF.Preferences`, 호스트 저장소와 초기화를 설명합니다.
- [슬롯](/ko/guide/smart-components/slots/) — 페이지의 콘텐츠를 컴포넌트 안에 넣는 방법, 인터페이스가 있는 슬롯, 레코드별 슬롯을 다룹니다.
- [폼 필드](/ko/guide/smart-components/forms/) — 폼 값, 초기화, 검증, 폼으로 사용하는 복합 컴포넌트와 상속된 값을 설명합니다.
- [속성 타입별 필드 렌더러](/ko/guide/smart-components/field-renderers/) — `SF.fieldRenderers`로 레코드 속성의 타입에 따라 조회 화면, 편집 필드, 테이블 셀을 표시합니다.
- [속성 타입 갤러리](/ko/guide/smart-components/property-types/) — 모든 속성 타입의 조회 화면과 편집 화면을 나란히 보여 줍니다.
- [레코드의 행과 노드](/ko/guide/smart-components/entries/) — 레코드 상태, 선택, 셀 안의 레코드, 긴 목록에서 보이는 범위만 렌더링하는 방법을 다룹니다.
- [창과 패널](/ko/guide/smart-components/layers/) — 공용 레이어 스택, 포커스, 닫기 사유, 사용자 확인을 설명합니다.
- [스마트 컴포넌트의 모양](/ko/guide/smart-components/look/) — 설정, 템플릿, 새 컴포넌트를 선택하는 기준과 공개 CSS 변수의 적용 범위를 설명합니다.
- [언어](/ko/guide/smart-components/language/) — 언어 파일, 규칙에서 코드로 찾는 문구, 고정 목록의 레이블, 언어 우선순위, 복수형을 다룹니다.
- [접근성](/ko/guide/smart-components/accessibility/) — 접근 가능한 이름의 정확성, 키보드 동작과 스크린 리더 알림을 설명합니다.
- [이름과 공통 용어](/ko/guide/smart-components/names/) — 태그 이름, 동사, 데이터 용어, 이전 이름의 별칭을 다룹니다.
- [파트너 및 프로젝트 패키지](/ko/guide/smart-components/packages/) — 전용 접두사, 공개 인터페이스를 통한 접근, 패키지 주 버전별 요소 레지스트리를 설명합니다.
- [검증](/ko/guide/smart-components/quality/) — 빌드 및 CI 검사, 출시 전 관리자 화면 테스트 환경, 품질 프로필, 디버그 로그를 다룹니다.
- [작성자 지침](/ko/guide/smart-components/authors/) — 계약 변경 후 파일 재생성, 외형 변경 후 스냅샷 갱신, 파일 변경 후 버전 올리기를 설명합니다.
- [스튜디오](/ko/guide/smart-components/studio/) — 복합 컴포넌트 모델이 편집기에 어떻게 나타나는지, 정보를 잃지 않고 열고 저장하는 방법을 설명합니다.
- [AI용 자료](/ko/guide/smart-components/ai/) — 매니페스트 예제와 구성 요소 카탈로그를 포함한 기계 판독용 표준 요약, 패치를 통한 매니페스트 수정을 다룹니다.
- [이전 구조와 비교](/ko/guide/smart-components/comparison/) — 이전 구조의 각 개념이 현재 구조에서 무엇에 해당하는지 보여 줍니다.

## 출처

- 작성자 표준은 `simai.smart-component` 1.3.15입니다. 다섯 파일로 구성된 폴더의 표준은 1.4입니다. simai/ui-source 저장소의 `docs/developer/component-files-1.4-report.md`를 참고하세요.
- 같은 저장소의 `docs/developer/shared-runtime.md`와 `docs/developer/early-port.md`는 공용 런타임과 요소에 선언하는 포트를 설명합니다.
- 구성 명세, 목록, 버전 대조에는 `simai.linkage` 1.0.0을 사용합니다.
- 공통 용어, 동사, 상태는 `simai.smart-vocabulary` 1.1.5에서 정의합니다.
- AI용 요약 파일은 `simai.smart-component.ai.json`입니다. `build-ai-summary.mjs`가 표준, 용어집, 매니페스트 예제, 배포 컴포넌트의 인터페이스를 담은 카탈로그 `parts-catalogue.json`에서 생성합니다.

표준의 기준 문서는 영어 원문입니다. 내용이 서로 다르면 영어 원문을 따릅니다.
