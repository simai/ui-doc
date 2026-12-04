---
title: "변경 수명 주기"
description: "프레임워크의 공개 이름이 바뀔 때 대체 이름과 삭제 일정을 확인하고, 프로젝트에서 아직 사용하는 이전 이름을 찾는 방법을 설명합니다."
---

# 변경 수명 주기

프레임워크의 공개 이름(속성, 값, 이벤트, 클래스, 토큰, 유틸리티, 옵션, 프로퍼티, 컴포넌트)이 바뀌면 변경 기록에 대체 이름과 삭제 예정일이 올라옵니다. 이전 이름은 호환 기간 동안 계속 사용할 수 있습니다. 프로젝트에 변경 사항을 적용하는 절차는 [프로젝트 업데이트](/ko/guide/connection/updating/#프로젝트-업데이트-절차)를 참고하세요.

수명 주기 규칙은 `ui-source` 저장소의 `contracts/lifecycle-policy.json`과 `simai.change-lifecycle` 표준에 정의되어 있습니다.

## 삭제 예정일

사용 중단된 이름의 삭제 시점은 **날짜**로 정합니다. 사용 중단을 공지할 때 삭제 예정일도 함께 공개하므로, 프로젝트는 언제까지 표준 이름으로 전환해야 하는지 미리 알 수 있습니다.

## 두 단계

1. **호환**(`compat`). 이전 이름이 별칭으로 작동합니다. 변경 기록에서 대체 이름과 삭제 예정일을 확인할 수 있습니다. 문서 예시는 표준 이름을 사용하고, 컴포넌트별 참조 페이지의 ‘이전 이름’ 표에는 예전 이름을 따로 표시합니다. 실행 중인 페이지에서 컴포넌트가 별칭을 통해 이름을 읽으면 `SF.deprecations`에 사용 내역이 기록됩니다. 콘솔 경고는 기본적으로 꺼져 있습니다. [실행 중인 페이지에서 이전 이름 찾기](#실행-중인-페이지에서-이전-이름-찾기)를 참고하세요.
2. **삭제**(`removed`). 배포본에서 이전 이름을 처리하는 코드가 제거됩니다. 컴포넌트는 해당 이름을 읽거나 `SF.deprecations`에 기록하지 않습니다. 변경 기록에는 항목이 영구 보존되므로 오래된 릴리스를 사용하는 프로젝트도 이를 참고해 업데이트할 수 있습니다.

## 삭제 일정

정기 정리는 매월 **1일**에 진행합니다.

- 사용 중단일로부터 **30일 이상 지난 뒤 처음 맞는 정리일**에 이름을 삭제합니다.
- 기한은 **한 번만, 최대 30일** 연장할 수 있습니다. 어느 제품이 아직 이전 이름을 사용하며 언제 전환할지 사유를 기록해야 합니다. 연장은 기한이 지나기 전에 처리합니다.
- 정리일 **7일 전**부터 프레임워크 검사는 기한이 다가오는 항목을 경고로 표시합니다. 이 경고만으로 검사가 실패하지는 않습니다.

예를 들어 10월 9일에 사용을 중단했다면 30일 뒤는 11월 8일입니다. 그날 이후 처음 맞는 정리일은 **12월 1일**입니다. 9월 30일에 사용을 중단한 이름은 11월 1일에 삭제합니다.

삭제 예정일이 지난 항목이 호환 단계에 남아 있으면 릴리스를 배포할 수 없습니다. 따라서 공지한 기한이 지난 이름을 그대로 둔 채 새 배포본을 내보낼 수 없습니다.

## 변경 기록

**변경 기록**은 공개 저장소 [`simai/ui-source`](https://github.com/simai/ui-source)의 기계 판독용 파일 `contracts/changes/journal.json`이며, 형식은 `simai.change-journal`입니다. 이 파일과 [`sf-upgrade` 도구](/ko/guide/connection/updating/#sf-upgrade-도구)는 `ui-source`에 있습니다. `ui` 배포본에는 변경 기록이 포함되지 않습니다. 프로젝트 수정이 필요한 변경 사항 전체를 확인할 수 있는 곳은 이 파일입니다. 새 항목은 추가하고 기존 항목은 보존합니다.

파일은 형식 이름과 버전, 수명 주기 규칙의 경로, 변경 항목 목록을 담은 JSON 객체입니다.

```json
{
  "schema": "simai.change-journal",
  "schema_version": 1,
  "policy": "contracts/lifecycle-policy.json",
  "records": [
    {"id": "attribute-type-to-appearance", "stage": "compat", "…": "…"}
  ]
}
```

변경 기록을 읽는 스크립트는 `records`에서 항목을 가져옵니다. 각 항목의 필드는 다음과 같습니다.

| 필드 | 내용 |
|:---|:---|
| `id`, `summary`, `recorded_on` | 무엇을 왜 바꿨으며 언제 기록했는지 나타냅니다. |
| `kind` | 변경 대상입니다. `attribute`는 속성, `value`는 값, `event`는 이벤트, `class`는 클래스, `token`은 토큰, `utility`는 유틸리티, `option`은 옵션, `property`는 프로퍼티, `component`는 컴포넌트, `behaviour`는 동작, `format`은 데이터 형식 이름, `global`은 `window.SF` 안의 이름입니다. |
| `items` | 이전 이름(`from`), 대체 이름(`to`), 적용할 컴포넌트(`component`)입니다. `component`가 없으면 모든 컴포넌트에 적용됩니다. |
| `deprecated_on`, `remove_after` | 사용 중단일과 삭제 예정일입니다. 항목에는 릴리스 번호가 없습니다. 릴리스 기록의 `build_inputs.source.commit`에 해당하는 소스의 변경 기록에 항목이 있으면 그 릴리스에 적용됩니다. |
| `stage` | `compat` 또는 `removed`입니다. |
| `rewrite` | 자동 치환 가능 여부와 방법을 나타냅니다. `rename-attribute`, `rename-value`, `rename-event`, `rename-class`, `replace-component` 등은 자동 치환, `manual`은 수동 수정, `none`은 치환할 대상이 없다는 뜻입니다. |
| `examples`, `manual` | 수정 전후 예시와 수동 수정 지침입니다. |
| `extended_to`, `extension_reason` | 기한을 연장했다면 새 기한과 연장 사유가 들어갑니다. |
| `removed_on`, `removed_in_pair` | 삭제일과 삭제가 반영된 릴리스입니다. |

다음은 `items`에 컴포넌트 하나만 남긴 축약 예시입니다.

```json
{
  "id": "attribute-type-to-appearance",
  "stage": "compat",
  "kind": "attribute",
  "items": [{"component": "sf-button", "from": "type", "to": "appearance"}],
  "deprecated_on": "2026-10-09",
  "remove_after": "2026-12-01",
  "rewrite": "rename-attribute",
  "examples": {
    "before": "<sf-button type=\"outline\">",
    "after": "<sf-button appearance=\"outline\">"
  }
}
```

자동 치환 가능 여부는 `rewrite`, 이전 이름을 사용할 수 있는 기한은 `remove_after`, 수정 후 코드는 `examples`에서 확인하세요. 도구의 실제 적용 과정은 [변경 기록 항목 적용 예시](/ko/guide/connection/updating/#변경-기록-항목-적용-예시)에 나옵니다.

변경 목록은 매월 달라집니다. 최신 목록은 변경 기록 파일에서 직접 확인하세요.

## 실행 중인 페이지에서 이전 이름 찾기

스마트 컴포넌트는 별칭으로 읽은 이전 속성 이름과 값을 기록합니다. 브라우저에서 다음 명령으로 목록을 확인하세요.

```js
SF.deprecations.list();
```

각 행에는 컴포넌트, 종류(속성 또는 값), 이전 이름, 표준 이름, 감지 횟수가 나옵니다. 콘솔에서 경고를 바로 보려면 루트 요소에 다음 속성을 추가하세요.

```html
<html data-sf-deprecations="warn">
```

또는 `SF.deprecations.warn = true`를 실행하세요.

이 목록을 사용할 때는 다음 사항에 유의하세요.

- `core.js`가 로드되면 스마트 요소가 없는 페이지에서도 `SF.deprecations` 객체가 생성됩니다. 스마트 컴포넌트가 이전 이름을 읽을 때 항목이 추가됩니다.
- 목록에는 스마트 컴포넌트가 해석한 속성과 속성값만 표시됩니다.
- 컴포넌트가 별칭 대신 자체 코드로 처리한 이전 이름은 `data-sf-deprecations="warn"`을 설정해도 표시되지 않습니다. 예를 들어 `sf-badge`에서 상태 이름을 값으로 받은 `scheme`이 그렇습니다. 각 컴포넌트의 ‘이전 이름’ 표에서 ‘상태’ 열을 보면 어떤 이름이 기록되는지 알 수 있습니다. 목록이 비어 있어도 페이지에 이전 이름이 남아 있을 수 있습니다. 전체 검사는 `sf-upgrade`로 실행하세요.
- 이전 클래스, 유틸리티, 토큰, 이벤트 이름은 프로젝트 소스에서 [`sf-upgrade`](/ko/guide/connection/updating/#sf-upgrade-도구)로 찾을 수 있습니다. 예를 들어 `token-heading-font-unused` 항목은 2026년 12월 1일 이후 Core에서 어떤 규칙도 읽지 않는 `--sf-heading--font-family`, `--sf-heading--font-weight`, `--sf-heading--font-style`을 제거합니다. 제목(`h1`~`h6`, `sf-h-1`~`sf-h-6`)의 글꼴과 굵기는 `--sf-heading--family`, `--sf-heading--weight`로 설정하세요. 큰 제목(`sf-display-*`)에는 `--sf-display--family`, `--sf-display--weight`를 사용하거나 제목에 프로젝트 클래스를 적용하세요. 수동 수정 시 새 변수로 값을 옮기고 프로젝트 테마에서 이전 변수를 제거합니다. [전체 변수](/ko/guide/colour/all-tokens/)를 참고하세요.
