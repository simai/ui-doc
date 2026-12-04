---
title: "버전 및 호환성"
description: "각 세트 릴리스는 특정 SIMAI Framework 릴리스를 기반으로 빌드하며 공통 릴리스 카탈로그 @simai-studio/sets에 등록합니다. Loader는 카탈로그에서 현재 페이지의 SIMAI Framework와 호환되는 릴리스를 선택합니다."
---

# 버전 및 호환성

각 세트는 SIMAI Framework와 별도로 자체 버전을 배포합니다. 세트 릴리스에 필요한 SIMAI Framework 버전은 공통 릴리스 카탈로그에 기록합니다. Loader는 이 정보를 사용해 페이지와 호환되는 릴리스를 선택합니다.

## 릴리스 위치

- 각 세트는 npm의 `@simai-studio/<세트>` 패키지로 배포합니다. `@simai-studio/effects`가 한 예입니다. 릴리스 파일은 jsDelivr의 `https://cdn.jsdelivr.net/npm/@simai-studio/<세트>@<버전>/dist/smart/`에서 확인할 수 있습니다.
- 모든 세트 릴리스는 npm의 `@simai-studio/sets` 패키지에 있는 공통 카탈로그에 기록됩니다. 카탈로그에는 세트 릴리스 과정에서만 새 항목이 추가됩니다. 카탈로그를 직접 수정하거나 등록된 릴리스를 변경하지 않습니다.

## 세트에 필요한 SIMAI Framework 버전

각 세트 릴리스의 카탈로그 항목에는 다음 정보가 있습니다.

- 세트 버전
- 세트를 빌드하고 검증한 SIMAI Framework 릴리스
- 세트가 지원하는 최소 Core 버전(`core.runtime`). 예: `>=1.25.0`
- 세트 동작에 필요한 다른 세트
- 릴리스 아카이브를 검증하는 체크섬

카탈로그 주소는 `https://cdn.jsdelivr.net/npm/@simai-studio/sets@1/index.json`입니다. 릴리스 항목의 예는 다음과 같습니다.

```json
{
  "set": "effects",
  "release": "effects-ad9823f83a56",
  "version": "1.0.0",
  "framework": {
    "core_runtime": ">=1.25.0",
    "pair": "ui-eea8c0a97cc7"
  },
  "requires_sets": [],
  "published_on": "2026-11-03"
}
```

실제 항목에는 소스 리비전, 체크섬 등 다른 필드도 있습니다. 이 예제에서는 생략했습니다.

세트 릴리스는 해당 SIMAI Framework 버전 이상에서 작동합니다. 페이지에 버전 없이 세트 이름만 지정하면 Loader는 현재 Core에서 사용할 수 있는 가장 최신 세트 릴리스를 카탈로그에서 선택합니다. 필요한 Core 버전이 현재 페이지보다 높은 릴리스는 건너뜁니다.

## 업데이트 방법

- `data-sf-sets`에 버전을 지정하지 않으면 세트의 새 릴리스가 배포되는 즉시 페이지에 적용됩니다. 초안이나 데모에 유용합니다.
- 운영 프로젝트에서는 세트 버전을 고정하고(`data-sf-sets="effects@1.0.0"`) [버전](/ko/guide/connection/versions/)의 설명에 따라 프로젝트 잠금 파일에 SIMAI Framework 릴리스와 함께 기록합니다.
- SIMAI Framework를 업그레이드하기 전에 고정한 세트 버전이 새 Framework에서 지원되는지 확인하세요. 세트를 업데이트하기 전에도 새 세트가 현재 Framework에서 지원되는지 확인하세요.
