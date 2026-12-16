---
title: "레이아웃 검사기"
description: "JSON을 수정하고 검증 결과, 문서 지문, 생성된 HTML과 오류 위치를 확인합니다."
---

# 레이아웃 검사기

**레이아웃 검사기**에서 JSON을 수정하면 결과를 바로 확인할 수 있습니다. 검사기는 문서에 고정된 버전의 Core로 검증, 정규화, 렌더링을 수행하고 문서 지문, 생성된 HTML, 오류가 발생한 필드의 경로를 표시합니다. 미리보기는 격리된 iframe에 표시되며 결과에 포함된 스크립트를 실행하지 않습니다. 미리보기의 기본 스타일은 문서 구조를 읽기 쉽게 해 줍니다. 실제 화면의 스타일과 동작은 프로젝트에서 설정합니다.

노드 유형을 `unknown.type`으로 바꾸고 ‘검증 및 미리보기’를 누르세요. 오류 메시지에서 해당 필드의 경로를 확인할 수 있습니다.

레이아웃 가이드의 예제 페이지에서도 같은 검사기를 사용할 수 있습니다. ‘예제’ 목록에서 ‘카탈로그’, ‘안내 페이지’, ‘복합 인터페이스’ 중 하나를 선택하세요.

:::internal_preview {size="tall" title="레이아웃 예제 미리보기"}
[데모 열기](/ko/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.ko.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.ko.js" lang="javascript" title="index.js"}
:::

검사기는 예제를 살펴보거나 테스트용 기준 파일을 만들 때, 오류를 논의하거나 AI에 작업을 전달할 때 사용할 수 있습니다. 접근 권한과 게시 여부는 프로젝트에서 관리합니다.
