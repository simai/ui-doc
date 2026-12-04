---
title: "알림 배너"
description: "페이지 헤더 위에 전체 너비로 표시되며 즉시 조치가 필요한 오류, 경고, 정보를 알려 줍니다."
---

# 알림 배너

:badge[sf-alert-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

알림 표시줄은 페이지나 관리자 화면 헤더 위에 전체 너비로 표시됩니다. 디스크 공간 부족, 백업 실패, 사이트 무응답, 업데이트 출시처럼 지금 조치할 상태를 알려 줍니다. 여러 알림을 하나의 표시줄에 모으고 가장 심각한 항목의 색을 적용해 그 항목부터 표시합니다.

즉각적인 조치가 필요 없는 소식에는 [토스트 메시지](/ko/smart/feedback/toast/)를, 본문의 흐름 안에 표시하는 메시지에는 [알림](/ko/smart/feedback/alert/)를 사용하세요.

## 예제

:::example {id="smart-components/alert-bar/overview" label="알림" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## 마크업

페이지당 표시줄 하나를 헤더 위에 배치하세요. 서버에서 출력한 JSON 블록 또는 `items` 속성으로 알림 목록을 전달합니다.

```html
<sf-alert-bar>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "disk", "level": "error", "text": "디스크 사용률 98%.",
       "source": "서버", "time": "2026-11-05T09:58:00Z",
       "action": {"label": "공간 확보", "href": "/server/disk/"}},
      {"id": "backup", "level": "warning", "text": "사이트의 마지막 백업 shop.ru 실패.",
       "action": {"label": "백업 열기", "href": "/backups/"},
       "acknowledge": {"label": "읽음"}}
    ]}
  </script>
</sf-alert-bar>
```

알림 필드는 다음과 같습니다.

| 필드 | | 값 |
|:---|:---|:---|
| `id` | 필수 | 호스트에서 사용하는 상태 이름이며 모든 이벤트에 포함됩니다. |
| `level` | 필수 | `error`, `warning` 또는 `info`입니다. |
| `text` | 필수 | 발생한 일을 한 문장으로 설명합니다. |
| `source` | | 알림 출처입니다(예: ‘서버’, ‘사이트 shop.ru’). |
| `time` | | 상태가 시작된 시각(ISO 8601)입니다. 24시간 미만이면 ‘5분 전’처럼 읽고, 그보다 오래되면 날짜와 시각을 표시합니다. |
| `action` | | `{label, href}`: 작업 링크 한 개입니다. |
| `acknowledge` | | `{label}`: ‘읽음’ 버튼입니다. `label`를 생략해도 레이블은 같습니다. |
| `dismissible` | | `false`는 경고 또는 정보 알림을 닫지 못하게 합니다. |

빈 목록을 전달하면 표시줄이 숨겨집니다. 상태가 발생하거나 해소되면 호스트가 전체 목록을 다시 전달합니다.

## 변형

### 수준

알림의 `level`가 의미와 색을 지정합니다. `error`는 오류, `warning`는 경고, `info`는 정보입니다. 표시줄은 정렬 후 첫 알림의 색을 사용합니다.

:::example {id="smart-components/alert-bar/levels" label="심각도" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

### 크기

`size` • 기본값 `1/2` • [참조 문서](#속성)

`size`는 크기 단계입니다. 기본값 `1/2`는 관리자 헤더 위에, `1`는 큰 글자를 사용하는 사이트 페이지에 적합합니다. 텍스트 줄, 아이콘, 버튼, 여백 모두 이 단계를 따릅니다.

:::example {id="smart-components/alert-bar/sizes" label="크기 단계 1/2 및 1" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## 상태

### 접힌 상태

`minimized` • [참조 문서](#속성)

오류가 있는 표시줄은 닫을 수 없습니다. 색상과 알림 개수가 보이는 얇은 표시줄로 접을 수 있으며 누르면 다시 펼칩니다. `minimized` 속성을 설정하면 처음부터 접힌 상태로 표시되어 페이지 이동 후에도 사용자의 선택을 유지할 수 있습니다. 목록에 새로운 오류가 추가되면 자동으로 펼칩니다.

:::example {id="smart-components/alert-bar/state-minimized" label="접힌 상태" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## 동작

### 알림 순서와 여러 알림 표시

오류, 경고, 정보 순으로 정렬하고 같은 심각도에서는 `time` 기준 최신 순으로 표시합니다. 첫 항목이 표시줄에 나타납니다. 알림이 두 개 이상이면 작업 뒤에 숨긴 개수만큼 ‘N개 더 보기’ 버튼이 표시됩니다. 누르면 표시줄 아래에 나머지 목록이 열리고 각 항목에 작업, ‘읽음’, 닫기가 표시됩니다. ‘목록 접기’로 바뀐 같은 버튼이나 `Escape`로 닫으면 포커스가 버튼으로 돌아갑니다. 페이지 넘김이나 화살표는 없습니다.

표시줄 자체의 너비가 38rem(608px) 미만이면 첫 줄에 아이콘, 텍스트, 닫기를 놓고 작업과 ‘N개 더 보기’는 텍스트 아래에 놓습니다. 작업은 항상 레이블 너비를 유지합니다. 먼저 메시지가 줄바꿈되고 다음으로 작업이 별도 줄로 내려갑니다.

### 닫기

- **경고**를 닫으면 24시간 동안 숨깁니다. `sf-alert-bar-close`가 `hide: "day"`를 전달합니다.
- **정보**를 닫으면 영구적으로 숨깁니다(`hide: "always"`).
- **오류**는 닫을 수 없습니다. 버튼을 누르면 표시줄 전체가 접힙니다.

닫거나 읽음으로 표시한 알림은 표시줄에서 즉시 사라집니다. 표시줄은 상태를 저장하지 않으므로 호스트에서 선택을 저장하고 다음 목록에서 해당 알림을 제외하세요.

### 이벤트

모든 이벤트는 버블링되며 섀도 DOM 경계를 통과합니다.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-alert-bar-navigate` | `{id, level, href}` | 작업 링크를 눌렀습니다. 취소 가능한 이벤트입니다. 취소하지 않으면 브라우저가 `href`로 이동하고 라우터가 있는 페이지는 이벤트를 취소한 뒤 직접 이동할 수 있습니다. |
| `sf-alert-bar-acknowledge` | `{id, level}` | 사용자가 상태를 확인했음을 표시했습니다. 취소할 수 있습니다. |
| `sf-alert-bar-close` | `{id, level, hide, reason}` | 알림을 닫았습니다. `hide`는 `day` 또는 `always`이고 `reason`는 `close`(버튼) 또는 `api`(`close()`)입니다. 취소할 수 있습니다. |
| `sf-alert-bar-minimize` | `{minimized}` | 오류 표시줄을 접거나(`true`) 펼쳤습니다(`false`). |

```js
const bar = document.querySelector('sf-alert-bar');
bar.addEventListener('sf-alert-bar-close', (event) => {
  const {id, hide} = event.detail;
  fetch('/api/alerts/hide', {method: 'POST', body: JSON.stringify({id, hide})});
});
```

### 스크립트에서 닫기

`close(id)`는 닫기 버튼과 같은 방식으로 알림을 닫고 `reason: "api"`를 전달합니다. 메서드는 `{outcome: 'applied'}` 또는 `{outcome: 'refused', reason}`로 응답합니다. `missing`는 해당 알림 없음, `danger`는 오류 또는 `dismissible: false`가 있는 알림, `prevented`는 페이지가 이벤트를 취소했음을 뜻합니다.

## 접근성

- 표시줄은 `label`로 이름을 지정한 영역입니다. 생략하면 러시아어 페이지에서는 ‘중요 알림’에 해당하는 문구를, 그 밖의 페이지에서는 ‘Important notices’를 사용합니다.
- 표시줄은 포커스를 가져오지 않습니다. 페이지와 함께 렌더링된 표시줄은 스크린 리더가 자동으로 읽지 않습니다. 이후 추가된 오류는 즉시(`role="alert"`), 나머지는 현재 안내가 끝난 뒤(`role="status"`) 알립니다.
- 모든 컨트롤은 기본 버튼이나 링크로 일반적인 `Tab` 순서를 따릅니다. 닫은 알림에 포커스가 있었다면 표시줄의 다음 컨트롤로 이동합니다.
- 색 외에 메시지 본문으로도 발생한 일을 알립니다.
- `prefers-reduced-motion: reduce`에서는 움직임을 끕니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1/2` | `1/2`, `1` | 표시줄의 크기입니다. 텍스트, 아이콘, 버튼, 여백에 적용됩니다. `1/2`는 관리자 헤더 위에, `1`는 큰 글자의 사이트 페이지에 사용합니다. |
| `label` | 문자열 | — | — | 영역 이름입니다. 생략하면 페이지 언어에 따라 ‘중요 알림’에 해당하는 문구 또는 ‘Important notices’를 사용합니다. |
| `minimized` | 예/아니요 | 아니요 | — | 오류가 있는 표시줄을 알림 개수만 남긴 얇은 줄로 접습니다. 누르면 펼칩니다. 가장 심각한 알림이 오류일 때만 접을 수 있으며 페이지에서 저장한 선택을 다시 설정할 수 있습니다. 목록에 새 오류가 추가되면 펼칩니다. |
| `items` | 목록 | `[]` | — | 현재 알림 목록입니다. 각 항목은 `{id, level, text, source?, time?, action?: {label, href}, acknowledge?: {label}, dismissible?}`이며 `level`는 `error`, `warning` 또는 `info`입니다(이전 값 `danger`는 `error`로 처리). 속성 또는 서버가 출력하는 JSON 블록으로 설정합니다. 알림이 생기거나 해소되면 앱에서 전체 목록을 다시 지정합니다. 표시줄은 오류, 경고, 정보 순으로, 같은 심각도에서는 `time`(ISO 8601) 기준 최신 순으로 정렬하고 첫 항목의 색을 적용합니다. `dismissible: false`가 있으면 경고나 정보를 닫을 수 없습니다. 오류는 언제나 접기만 가능합니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `close(args: object\|string)` | 객체 | 닫기 버튼과 같이 해당 `id`의 항목을 닫고 `reason: api`를 담은 `sf-alert-bar-close`를 보냅니다. `missing`는 해당 항목 없음, `danger`는 오류 또는 `dismissible: false`가 있는 항목, `prevented`는 페이지가 `sf-alert-bar-close`를 취소했음을 뜻합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-alert-bar-navigate` | `{ id: string, level: string, href: string }` | 알림의 작업 링크를 눌렀습니다. 이동 요청입니다. 라우터가 있는 페이지는 이벤트를 취소하고 직접 이동합니다. 취소하지 않으면 브라우저가 `href`로 이동합니다. 보조 키를 누른 채 클릭하거나 마우스 가운데 버튼으로 누르면 별도 위치에 링크를 열며 이 요청은 보내지 않습니다. |
| `sf-alert-bar-acknowledge` | `{ id: string, level: string }` | 사용자가 항목의 확인 버튼(‘읽음’)을 눌렀습니다. 앱은 해당 상태가 다시 발생할 때까지 모든 관련 사용자에 대해 확인 여부를 기록합니다. 이벤트를 취소하지 않으면 앱이 목록을 새로 지정할 때까지 항목을 표시줄에서 제거합니다. |
| `sf-alert-bar-close` | `{ id: string, level: string, hide: "day" \| "always", reason: "close" \| "api" }` | 사용자가 항목을 닫았거나(`reason: close`) 페이지가 `close(id)`를 호출했습니다(`reason: api`). 경고는 하루 동안, 정보는 영구적으로 숨깁니다. 앱이 선택을 보관하고 다음 목록에서 항목을 제외합니다. 항목은 즉시 사라지며 오류는 닫을 수 없습니다. |
| `sf-alert-bar-minimize` | `{ minimized: boolean }` | 클릭으로 오류 표시줄을 접었거나(`minimized: true`) 펼쳤습니다(`false`). 목록에 새 오류가 생겨 펼쳐진 경우도 포함합니다. 변경 후에 이벤트가 발생하므로 페이지가 선택을 저장했다가 다음 페이지에서 `minimized`를 지정할 수 있습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-alert-bar>`, 계약 `smart.alert-bar` 버전 `1.8.0` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 페이지 영역으로 읽으며 컴포넌트가 이름을 지정합니다. Tab으로 작업 링크, 확인 버튼, 표시 항목의 시각(툴팁), ‘N개 더 보기’, 닫기 또는 접기 순으로 이동합니다. 목록이 열리면 각 행의 작업, 확인, 닫기가 이어집니다. 행의 시각은 텍스트이므로 Tab으로 접근하지 않습니다. `Enter` 또는 `스페이스`로 버튼을 실행하고 `Enter`로 작업 링크를 엽니다. 표시줄이나 열린 목록 안에서 Escape를 누르면 목록이 닫히고 ‘N개 더 보기’에 포커스가 돌아갑니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/alert-bar` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-alert-bar` |

## 함께 보기

- [알림](/ko/smart/feedback/alert/) — 본문 흐름 안의 메시지.
- [토스트 메시지](/ko/smart/feedback/toast/) — 인터페이스 위에 표시하는 짧은 작업 결과.
- 레시피: [‘시스템 알림 표시줄’](/ko/recipes/notify/system-bar/)
