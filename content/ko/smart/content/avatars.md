---
title: "아바타 그룹"
description: "출처가 있는 사용자, 여러 참여자, 두 줄 레이블 또는 프로필을 아바타로 표시합니다."
---

# 아바타 그룹

:badge[sf-avatar-group]{variant=outline scheme=on-surface size=1/2} :badge[1.5.3]{variant=outline scheme=on-surface size=1/2}

`<sf-avatar-group>`은 사용자 이름과 출처, 추가 인원수가 있는 그룹, 두 줄 설명, 프로필 사진을 표시합니다. 접근 가능한 이름과 전체 크기 단계를 지원하는 단일 아바타, 레이블 또는 카드가 필요하면 [아바타](/ko/smart/content/avatar/)를 참고하세요.

JavaScript 없이 정적 마크업으로 단일 아바타, 그룹, 레이블, 카드를 만들려면 [아바타 CSS 클래스](/ko/components/content/avatars/)를 사용하세요.

## 예제

:::example {id="smart-components/avatars/overview" label="사용자 이름과 출처"}
:::

## 마크업

`template`으로 구성을 선택한 뒤 해당 템플릿의 속성을 지정합니다.

```html
<sf-avatar-group template="user" name="김서연" source="simai.ru"></sf-avatar-group>
```

- `user`는 `image-url`의 이미지, `name`의 이름, 링크 아이콘과 함께 `source`의 출처를 표시합니다.
- `group`은 `avatars`의 참여자를 한 줄에 표시하고 `avatars-more`로 추가 인원수를 받습니다.
- `label`은 `avatar-url`의 이미지에 `label-text`와 `label-second-text` 두 줄을 붙입니다.
- `profile`은 인증 표시가 있는 프로필 사진을 표시합니다.
- `default`는 `image-url`의 아바타 하나를 표시합니다. `active`는 접속 상태 점을, `check`는 인증 표시를 추가합니다.

이 템플릿들은 `<sf-avatar>`와 같은 스타일과 크기를 사용합니다. 아바타 하나만 필요하면 `<sf-avatar>`를 직접 사용할 수 있습니다.

## 동작

### 속성 하나로 데이터 전달하기

값을 개별 속성으로 지정하거나 JSON으로 묶어 전달할 수 있습니다. `fields`에는 `imageUrl`, `label_text`, `avatars`처럼 camelCase 또는 snake_case 필드 이름을 씁니다. `property`에는 `roundSize`, `labelSize`, `profileSize`를 지정합니다. 개별 속성이 같은 JSON 필드보다 우선합니다. 크기 단계에는 `1/4`, `1/3`, `1/2`, `2`, `3` 등이 있습니다.

```html
<sf-avatar-group template="group"
  avatars='[{"imageUrl": "/team/seoyeon.jpg", "name": "김서연"}, {"imageUrl": "/team/jihoon.jpg", "name": "박지훈"}]'
  avatars-more="5"></sf-avatar-group>
```

## 접근성

- 사진 자체는 장식 이미지(`alt=""`)입니다. `user`에서는 `name`, `label`에서는 `label-text`의 텍스트가 누구인지 알려 줍니다.
- 그룹의 각 참여자는 이름이나 이니셜을 접근 가능한 이름으로 갖는 이미지입니다. 프로필을 열려면 누구의 프로필인지 알 수 있는 링크를 제공하세요.
- 그룹의 접근 가능한 이름에는 전체 참여자 수가 포함됩니다. `avatars`에 다섯 명 이상을 전달하면 ‘+N’ 버튼으로 `sf-popover`에서 전달한 목록 전체를 열 수 있습니다. 추가 인원수만 `avatars-more`로 지정하면 ‘+N’은 텍스트로 표시됩니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 허용값 | 동작 |
|:---|:---|:---|:---|:---|
| `fields` | 문자열 | 비어 있음 | — | 개별 속성에 대응하는 필드를 JSON 문자열로 지정합니다. 필드는 `imageUrl`, `avatarUrl`, `avatarSize`, `active`, `check`, `name`, `source`, `labelText`, `labelSecondText`, `avatars`, `avatarsMore`입니다. 개별 속성이 우선합니다. |
| `property` | 문자열 | 비어 있음 | — | `round-size`, `label-size`, `profile-size`에 대응하는 크기를 JSON 문자열로 전달합니다. |
| `image-url` | 문자열 | 비어 있음 | — | 기본, 사용자 및 프로필 템플릿의 이미지입니다. |
| `avatar-url` | 문자열 | 비어 있음 | — | 레이블 템플릿의 이미지입니다. |
| `avatar-size` | 문자열 | 비어 있음 | — | 기본 및 사용자 템플릿에서 사용하는 크기 단계(`1/4`~`3`). 예전 이름인 `tiny`, `small`, `big`, `extra_big`도 인식합니다. |
| `check` | 불리언 | 아니요 | — | 기본 템플릿의 아바타에 인증 표시를 추가합니다. |
| `name` | 문자열 | 비어 있음 | — | 사용자 템플릿에 표시할 이름입니다. |
| `source` | 문자열 | 비어 있음 | — | 사용자 이름 아래에 링크 아이콘과 함께 표시할 출처입니다. |
| `label-text` | 문자열 | 비어 있음 | — | 레이블 템플릿의 제목입니다. |
| `label-second-text` | 문자열 | 비어 있음 | — | 레이블 제목 아래에 표시할 보조 텍스트입니다. |
| `avatars-more` | 문자열 | 비어 있음 | — | 목록 외의 추가 참여자 수입니다. ‘+N’과 그룹의 전체 인원수에 더해집니다. 펼쳐 볼 참여자 목록이 없으면 ‘+N’은 텍스트입니다. 숫자 대신 짧은 문구를 지정할 수도 있습니다. |
| `round-size` | 문자열 | 비어 있음 | — | 그룹 아바타의 크기 단계입니다. 기본 템플릿에도 지정할 수 있습니다. 크기 1까지는 4px, 크기 2와 3은 8px씩 겹칩니다. 아바타 사이의 경계에는 상태 점과 같은 테두리 두께를 사용하며 크기 1/2부터는 2px입니다(C132). |
| `label-size` | 문자열 | 비어 있음 | — | 레이블 템플릿의 아바타 크기입니다. |
| `profile-size` | 문자열 | 비어 있음 | — | 프로필 템플릿의 크기는 `2` 또는 `3`입니다. 기존 이름인 `small`과 `big`도 인식합니다. |
| `active` | 불리언 | 아니요 | — | 기본 아바타에 온라인 표시를 추가합니다. `check`와 함께 지정하면 인증 표시가 우선합니다. |
| `avatars` | 목록 | `[]` | — | 참여자별 사진, 이니셜(`text`), 이름, 접속 상태(`online`, `away`), 색상 이름을 전달합니다(C152 (6)). 사진을 이니셜 위에 표시합니다. 이름은 접근 가능한 이름과 툴팁에 사용하며 이니셜과 색상을 구하는 기준이 됩니다. 최대 네 명까지 표시하고 다섯 번째 자리에는 전체 목록을 여는 ‘+N’ 버튼을 둡니다. 속성에 JSON 문자열로 목록을 전달할 수도 있습니다. |

#### 모든 컴포넌트의 공통 속성

| 속성 | 타입 | 기본값 | 허용값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링할 템플릿 이름입니다. `default`는 기본 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 추가할 CSS 클래스입니다. |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 스타일입니다. 예를 들어 `max-width: 20rem`을 지정할 수 있습니다. |

속성에 대응하는 JavaScript 프로퍼티는 camelCase를 사용합니다. 예를 들어 `avatar-size`는 `avatarSize`이며 `template`에 대응하는 프로퍼티는 `templateName`입니다.

### 메서드

이 컴포넌트에는 고유한 공개 메서드가 없습니다.

### 이벤트

이 컴포넌트에는 고유 이벤트가 없습니다. 공통 기반에서 상속하는 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참고하세요.

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-avatar-group>`, 계약 `smart.avatar-group`, 버전 `1.5.3` |
| 배포본 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계입니다. 문서화와 자체 시나리오 검사는 완료했으며 제품 검증은 아직 진행 전입니다. 향후 릴리스에서 달라질 수 있습니다. |
| 코드 로드 전 | 스켈레톤이 없습니다. [코드가 도착하기 전에 확보하는 공간](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간) |
| 접근성 | 그룹으로 안내되며 컴포넌트가 접근 가능한 이름을 설정합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/avatar-group` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-avatar-group` |

## 함께 보기

- [아바타](/ko/smart/content/avatar/) — 이름, 상태, 레이블이 있는 단일 아바타
- [아바타 CSS 클래스](/ko/components/content/avatars/) — 정적 마크업으로 표시하는 아바타
