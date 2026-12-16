---
title: "레이아웃과 페이지 구성"
description: "검증 가능한 JSON으로 페이지를 기술하고, 서버나 브라우저에서 조립하고, 편집기로 수정한 뒤 완성된 페이지를 게시하는 방법을 설명합니다."
---

# 레이아웃과 페이지 구성

이 장에서는 **페이지 전체**를 저장하고 검증할 수 있는 형식으로 표현합니다. 같은 소스로 서버와 브라우저에서 페이지를 조립하고, 편집기에서 마우스로 수정하고, 완성된 결과를 한 번에 게시할 수 있습니다. 방문자에게 일부만 갱신된 페이지가 보이는 일을 피할 수 있습니다.

이를 위해 Framework는 페이지 구조를 JSON으로 기술한 **레이아웃**을 사용합니다. 코드에서 이 기능을 가리키는 용어는 **Composition**입니다. API 이름은 `SF.Composition`이고 스키마 이름은 `simai.composition.*`로 시작합니다.

매니페스트 수명 주기에서 Recipe의 상태는 `experimental`입니다. 표준은 공개되었으며 외부 프로젝트 적용에 대한 승인은 아직 남아 있습니다.

이 장에서 계속 사용할 예제는 머리글을 두 가지로 바꿀 수 있는 글 페이지입니다. 하나의 Recipe에 공통 페이지 템플릿, 머리글을 삽입할 자리, 본문을 삽입할 자리가 있습니다. 설정에 따라 간결한 머리글 또는 확장된 머리글을 선택하고 프로젝트에서 본문을 전달하면, Framework가 하나의 Document로 조립한 뒤 HTML을 생성합니다.

페이지를 만드는 사람은 [레이아웃의 개념](/ko/guide/layouts/introduction/what-is-layout/)부터 [슬롯과 순서](/ko/guide/layouts/building/slots/)까지 읽으세요. 제품의 데이터와 레이아웃을 연결한다면 [템플릿, 삽입과 변형](/ko/guide/layouts/building/recipe-templates-and-variants/)부터 [콘텐츠와 데이터](/ko/guide/layouts/content-and-data/)까지 이어서 읽으세요. 편집기를 개발한다면 [페이지 편집기](/ko/guide/layouts/editor/)를, 특정 규격을 확인하려면 [참고 자료](/ko/guide/layouts/reference/)를, 적용 사례를 살펴보려면 [레이아웃 예제](/ko/guide/layouts/examples/)를 참고하세요.

## 다른 장과의 관계

레이아웃에 사용하는 기능은 다음 장에서 자세히 설명합니다.

- 레이아웃의 요소 유형으로 사용하는 기본 단위는 [컴포넌트의 역할](/ko/guide/components/what-is/#컴포넌트의-역할)을 참고하세요. 스마트 컴포넌트, 복합 컴포넌트, 라우트, 호스트 포트는 [조립 구성](/ko/guide/smart-components/assemblies/)과 [서버 데이터](/ko/guide/smart-components/data/)에서 설명합니다.
- 여러 조각으로 작업 화면을 구성하고 전체 페이지를 다시 로드하지 않고 콘텐츠 영역을 교체하는 방법은 [인터페이스 조각](/ko/guide/layouts/building/interface-fragments/)과 [페이지 영역 간 탐색](/ko/guide/layouts/building/region-navigation/)에서 다룹니다.
- 생성된 HTML 안에서 요소를 배치하는 유틸리티는 [배치](/ko/guide/utilities/layout/)를 참고하세요.
- 릴리스를 고정하거나 업데이트하려면 [버전 고정](/ko/guide/connection/versions/)과 [프로젝트 업데이트 절차](/ko/guide/connection/updating/#프로젝트-업데이트-절차)를 참고하세요.
- 다른 표준과 Composition Recipe의 관계는 [Recipe 규격](/ko/guide/standards/map/#recipe-simai-composition-recipe)을 참고하세요. 검증과 AI 활용은 [Framework 자체 검사](/ko/guide/standards/framework-checks/)와 [AI 활용](/ko/guide/standards/ai/#ai-활용-1)에서 설명합니다.

## 이 장의 페이지

- [레이아웃 소개](/ko/guide/layouts/introduction/)
- [레이아웃 만들기](/ko/guide/layouts/building/)
- [콘텐츠와 데이터](/ko/guide/layouts/content-and-data/)
- [페이지 편집기](/ko/guide/layouts/editor/)
- [참고 자료](/ko/guide/layouts/reference/)
- [레이아웃 예제](/ko/guide/layouts/examples/)
