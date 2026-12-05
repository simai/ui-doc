---
title: "사용자별 보기 설정"
description: "열 순서와 너비, 정렬, 페이지 크기처럼 사용자가 바꾼 화면 설정을 브라우저와 사용자 계정에 저장하고 첫 렌더링 전에 적용하는 방법입니다."
---

# 사용자별 보기 설정

SIMAI Framework는 사용자가 변경한 열 순서, 너비, 표시 여부, 고정 위치, 정렬, 페이지 크기, 패널 너비를 공통 저장소인 `SF.Preferences`로 관리합니다. 서버 없이도 브라우저에 설정을 보관할 수 있습니다. Larena처럼 사용자별 설정을 제공하는 사이트는 서버에도 저장할 수 있습니다. 설정은 첫 렌더링 전에 적용되므로 데이터 열이 처음 나타날 때부터 사용자가 정한 레이아웃으로 보입니다.

## 보기 설정의 범위

- **보기 설정**에는 레이아웃, 순서, 크기, 표시 여부, 정렬, 밀도, 접힘 상태가 포함됩니다. `SF.Preferences`가 이를 저장합니다.
- **데이터와 필터 값**은 별도로 관리합니다. 저장한 필터 조합은 이름을 붙여 공유할 수 있는 뷰입니다.

## 키와 값

저장 키의 형식은 `<컴포넌트>/<인스턴스>`입니다. 예를 들어 `sf-table/cms.solutions`, `sf-resizer/menu`를 사용합니다. 인스턴스 이름은 컬렉션이나 메뉴처럼 화면에 표시하는 대상의 고정 식별자입니다. 표에는 `preferences-key`로, [너비 조절기](/ko/smart/overlays/resizer/)에는 `storage-key`로 전달합니다. 키가 없으면 보기 설정을 저장하지 않으므로 문서의 예제 표는 처음 상태를 유지합니다.

값은 컴포넌트가 관리하는 일반 JSON 객체입니다. 컴포넌트는 아는 필드만 읽고, 자신이 해석할 수 없는 상위 버전의 값을 덮어쓰지 않습니다. 저장 키, 형식 버전, 필드는 매니페스트의 `persistence.view_preference`에 선언합니다. [컴포넌트 폴더와 매니페스트](/ko/guide/smart-components/folder/)와 아래 [값의 필드](#값의-필드)를 참고하세요. 표와 데이터 뷰는 각각 담당하는 필드를 같은 `sf-table/<인스턴스>` 객체에 기록합니다. 조립체에서는 키에 `"persist": "local"`을 지정해 사용자의 보기를 저장합니다. [기록과 저장](/ko/guide/smart-components/assemblies/#이력과-저장)

## 값의 필드

아래 표는 릴리스 `ui-22467e65a6a9`와 패키지의 매니페스트에서 가져왔으며 해당 매니페스트와 함께 갱신됩니다. 필드 선언 위치는 `persistence.view_preference`입니다.

### `<sf-resizer>`

키는 `sf-resizer/<storage-key>`, 형식 버전은 `v: 1`입니다. ‘첫 렌더링’ 열의 ‘예’는 서버가 해당 필드를 페이지의 `data-sf-preferences` 블록에 넣을 수 있다는 뜻입니다.

| 필드 | 타입 | 기록 주체 | 첫 렌더링 | 내용 |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | 예 | 사용자가 드래그해 정한 패널 너비(CSS 픽셀). 적용 시 `min`과 `max` 범위로 제한합니다. |
| `folded` | `boolean` | `sf-resizer` | 아니요 | 접을 수 있는 패널(`collapsible`)이 접혀 있는지 나타냅니다. 다시 펼치면 `width`에 저장된 너비로 돌아갑니다. |

### `<sf-view-table>`

개별 표의 키는 `sf-table/<preferences-key>`이고 모든 표에 공통으로 적용하는 키는 `sf-table/*`입니다. 형식 버전은 `v: 1`입니다. ‘첫 렌더링’이 ‘예’인 필드는 서버가 페이지의 `data-sf-preferences` 블록에 넣을 수 있습니다.

| 필드 | 타입 | 기록 주체 | 첫 렌더링 | 내용 |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | 예 | 열 키별 사용자 설정. `visible`(불리언), `width`(CSS 길이), `order`(숫자), `pinned`(`start` 또는 `end`)를 지정합니다. 앱의 열 설정 위에 적용하므로 사용자 설정에 없는 열은 앱의 설정을 따릅니다. |
| `widths` | `object` | `sf-view-table` | 예 | 드래그로 바꾼 너비를 열 키별로 `"<N>px"` 형식으로 저장합니다. `preferences-key`가 없어도 `remember-widths`를 지정하면 표 자체의 키에 너비를 저장합니다. |
| `view` | `object` | `sf-view-table` | 예 | 목록 전체의 밀도(`normal` 또는 `compact`), 줄무늬, 구분선, `singleLine`, `stickyHead`를 지정합니다. 1.30.0 전에 저장한 `spacious`는 `normal`로 읽습니다. `sf-table/*`에 저장한 값이 모든 표의 기본이 되고 개별 표의 키가 그 위에 적용됩니다. |
| `sort` | `array` | `sf-view` | 예 | 사용자가 선택한 정렬 순서 `[{key, direction}]`. 표를 포함하는 데이터 뷰가 직접 읽고 쓰므로 첫 요청부터 이 순서를 사용합니다. |
| `pageSize` | `integer` | `sf-view` | 예 | 사용자가 선택한 페이지 크기. 데이터 뷰가 직접 읽고 쓰므로 첫 요청부터 이 개수를 요청합니다. |

## 저장 위치

| 위치 | 사용 시점 | 방식 |
|:---|:---|:---|
| 브라우저 | 항상 | `localStorage`의 `sf-pref:<키>`. 첫 렌더링을 위한 캐시로도 사용합니다. |
| 서버의 사용자 계정 | 페이지가 호스트 저장소를 연결했을 때 | `SF.Preferences.useHost(adapter)`. 호스트에서 받은 값이 브라우저 값보다 우선합니다. |

브라우저에 저장한 사본은 같은 브라우저로 로그인하는 다른 사용자에게도 보입니다. 사용자별 설정을 제공하는 사이트에서는 페이지가 읽을 모든 키를 서버에서 내려 주고, 해당 사용자의 값이 없는 키에는 `null`을 지정하세요. [호스트 저장소 연결](#호스트-저장소-연결)을 참고하세요. 키를 생략하면 이전 사용자의 설정이나 다른 기기에서 이미 초기화한 설정이 브라우저 캐시에서 복원될 수 있습니다.

브라우저에는 즉시 기록하고 서버에는 키별로 400ms 뒤에 기록합니다. 페이지를 떠날 때는 대기 중인 기록을 즉시 전송합니다. 다른 탭에서 보기를 변경하면 컴포넌트가 새 값을 받습니다.

컴포넌트는 `localStorage`에 직접 접근하지 않습니다. SIMAI Framework의 계약 검사가 이 규칙을 확인합니다.

## 호스트 저장소 연결

`core.js` 실행 직후부터 `SF.Preferences`를 사용할 수 있습니다. 로더가 스마트 요소를 불러오기 전에 `core.js` 바로 뒤의 인라인 스크립트에서 호스트 저장소를 연결하세요.

```js
SF.Preferences.useHost({
  save: (key, value) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {
    method: 'PUT', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(value), keepalive: true,
  }),
  remove: (key) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {method: 'DELETE', keepalive: true}),
  load: (keys) => fetch(`/admin/preferences?keys=${keys.map(encodeURIComponent).join(',')}`).then((r) => r.json()),
});
```

`save`는 필수이고 `remove`와 `load`는 선택 사항입니다. `load(keys)`는 키 배열을 받아 `{키: 값}` 객체로 이행되는 프로미스를 반환합니다. 예제에서는 각 키를 `encodeURIComponent`로 인코딩하고 쉼표로 연결해 URL에 넣습니다. 호스트는 사용자에게 값이 없는 키에 대해 명시적으로 `null`을 반환해야 합니다. 응답에서 키를 생략하면 브라우저 사본이 남습니다. 페이지를 떠날 때 `pagehide` 처리기가 대기 중인 기록을 전송하므로 요청을 중단하지 않도록 `keepalive: true`를 사용합니다.

`save`는 버전 번호 없이 키와 값만 받으며 마지막 쓰기가 적용됩니다. `save`나 `remove`의 프로미스가 거부되면 `SF.Preferences`는 콘솔에 경고를 남기고 재시도하지 않습니다. 여러 기기에서 동시에 변경한 설정을 보존해야 한다면 어댑터에서 충돌을 처리하세요. 서버가 값과 함께 보낸 리비전을 보관하고 쓰기 요청에 포함한 뒤(예: `If-Match` 헤더), 서버가 거부하면 현재 값을 다시 읽고 변경분을 병합해 저장합니다.

새 기기에서 처음 방문할 때도 사용자의 보기가 나타나게 하려면 서버가 설정을 HTML에 포함해야 합니다. 다음 값은 첫 렌더링 전에 읽힙니다.

```html
<script type="application/json" data-sf-preferences>
  {"sf-table/cms.solutions": {"v": 1, "sort": [{"key": "updated", "direction": "desc"}], "pageSize": 50,
   "columnSettings": {"code": {"order": 10, "visible": true, "pinned": false, "width": "120px"}}},
   "sf-tabs/vm-record": null}
</script>
```

페이지가 읽는 키는 모두 이 블록에 포함합니다. 위의 `sf-tabs/vm-record`처럼 사용자가 값을 지정하지 않은 키에도 `null`을 넣어 브라우저 사본을 지웁니다. 키를 생략하면 같은 브라우저에 이전 사용자가 남긴 설정이나 다른 기기에서 초기화한 예전 레이아웃을 다시 읽게 됩니다.

컴포넌트를 연결하기 전이라면 블록을 페이지 어디에 두어도 됩니다. 보기 설정을 처음 읽는 시점에 한 번만 처리합니다.

코드에서는 `SF.Preferences.preload(values)`로 같은 작업을 수행합니다. 브라우저 사본과 다른 값은 사본을 교체하고 컴포넌트에 전달됩니다. 표는 새 레이아웃을 호스트의 열 정의 위에 적용합니다. 새 값에 없는 열은 호스트 설정으로 돌아갑니다.

## 읽기와 쓰기

| 함수 | 동작 |
|:---|:---|
| `read(key)` | 호스트가 준 값이 있으면 그 값을, 아니면 브라우저 값을 즉시 반환합니다. |
| `readMerged(...keys)` | 공통 키부터 개별 키 순서로 필드를 병합합니다. 예를 들어 `sf-table/*`의 공통 설정 위에 `sf-table/<인스턴스>`의 설정을 적용합니다. |
| `write(key, value)` | 보기 설정을 저장합니다. 기존 값과 같으면 다시 쓰거나 호스트에 전송하지 않습니다. |
| `remove(key)` | 보기 설정을 초기화하여 브라우저와 서버에서 제거합니다. |
| `subscribe(key, fn)` | 다른 탭이나 호스트에서 새 값이 도착하면 알림을 받습니다. 이 페이지에서 `remove(key)`를 호출하면 `null`을 받습니다. 구독을 해제하는 함수를 반환합니다. |
| `load(keys)` | 나중에 추가된 컴포넌트에 필요한 키처럼 호스트가 아직 제공하지 않은 키를 요청합니다. |
| `flush()` | 대기 중인 기록을 즉시 전송합니다. 반환값은 없습니다. |

## 표의 열 레이아웃과 포트의 개인 설정

`<sf-view>`에서 열 레이아웃은 두 곳에 저장되며 용도가 다릅니다.

- **보기 설정** `sf-table/<preferences-key>`는 위의 표에서 설명한 값입니다. 첫 요청 전에 읽으므로 사용자의 정렬 순서와 페이지 크기가 첫 요청에 반영되고, 데이터 열도 처음부터 사용자 레이아웃으로 배치됩니다. 정렬 순서와 페이지 크기는 여기에만 저장됩니다.
- **포트의 개인 설정 레이어**는 앱의 조회 응답에 포함된 `data.column_settings.layers.personal`입니다. 열 구성이 바뀌면 데이터 뷰는 이 레이어의 리비전과 함께 `settings.save_personal` 요청을 보냅니다. 앱은 리비전을 확인한 뒤 레이아웃을 저장합니다.

열 변경은 양쪽에 즉시 기록됩니다. 화면에서는 앱이 반환한 `data.columns`의 순서, 너비, 표시 여부 위에 사용자의 보기 설정을 적용합니다. 데이터 뷰는 포트 레이어를 표에 직접 적용하지 않습니다. 레이어의 리비전은 쓰기 요청에 사용합니다.

여러 기기에서 같은 레이아웃을 제공하려면 앱이 호스트 저장소를 연결하고 `data-sf-preferences` 블록에 값을 넣거나, `data.columns`를 구성할 때 개인 설정 레이어를 반영해야 합니다. 조회 응답에는 리비전을 포함한 개인 설정 레이어 또는 적어도 해당 리비전이 들어 있는 `target`이 필요합니다. 리비전이 없으면 열 설정 저장 요청을 보내지 않습니다. [데이터 뷰의 프리셋과 열 설정](/ko/sets/view/table/#열-프리셋과-설정)

## 적용 순서

필드별로 아래 순서를 적용하며 뒤에 있는 값이 앞의 값을 덮어씁니다.

1. 컴포넌트 기본값
2. 호스트가 데이터에 담아 제공하는 해당 인스턴스의 기본값. 데이터 뷰에서는 `data.columns`의 열 순서, 너비, 표시 여부입니다.
3. 모든 표에 대한 사용자의 공통 설정. 밀도, 줄무늬, 줄바꿈 등이 해당합니다(`sf-table/*`).
4. 이 인스턴스에 대한 사용자의 보기 설정(`sf-table/<인스턴스>`)

## 초기화

보기 설정을 저장하는 컴포넌트는 설정을 변경하는 곳에서 초기화 기능도 제공합니다. 표 설정의 초기화 버튼은 `columnSettings`와 `widths`를 제거하고 정렬 순서, 페이지 크기, `view`는 유지합니다. `<sf-view>`에서는 개인 설정 레이어의 리비전을 지정해 빈 레이아웃 `{}`도 기록합니다. 패널 너비는 조절 핸들을 두 번 클릭해 초기화합니다.

페이지 코드에서 `SF.Preferences.remove(key)`를 호출하면 브라우저와 호스트에서 값 전체를 지웁니다. 열려 있는 표는 곧바로 앱이 제공한 열 구성으로 돌아갑니다. 현재 데이터 뷰의 정렬 순서와 페이지 크기는 새로 고친 후에야 기본값으로 돌아갑니다. 따라서 페이지의 ‘표 보기 초기화’ 버튼으로 세 항목을 즉시 초기화하려면 다음 세 단계를 실행합니다.

```js
SF.Preferences.remove('sf-table/cms.solutions');
view.resetColumnSettings();
view.changeQuery({sort: [], per_page: 25, page: 1});
```

## 보기 설정을 저장하는 컴포넌트

- [너비 조절기](/ko/smart/overlays/resizer/)는 패널 너비를 `sf-resizer/<storage-key>`에 저장합니다.
- [데이터 뷰](/ko/sets/view/table/)는 열 레이아웃, 정렬 순서, 페이지 크기를 `sf-table/<preferences-key>`에 저장합니다.
- Larena의 [관리자 메뉴](/ko/sets/admin/admin-menu/)는 접힘 상태와 열린 섹션을 `sf-admin-menu/main`에 저장합니다. 포트의 탐색 열 너비는 각 조절 핸들이 `sf-resizer/admin-nav-first`와 `sf-resizer/admin-nav-second`에 저장합니다.

`configurable`을 지정한 [탭](/ko/smart/navigation/tabs/)은 보기 설정을 자체적으로 저장하지 않습니다. `sf-tabs-settings-change` 이벤트로 탭 순서와 숨긴 탭을 전달하면 앱이 직접 보관하거나 `SF.Preferences.write('sf-tabs/<키>', {v: 1, order, hidden})`로 저장합니다. 저장한 값을 다시 적용할 때는 `setSettings()`를 사용합니다. `v`는 표와 패널에서처럼 값의 형식 버전입니다.

## 함께 보기

- [조립체](/ko/guide/smart-components/assemblies/#이력과-저장) — 조립체 키의 `persist` 플래그
- [서버 데이터](/ko/guide/smart-components/data/) — 보기 설정과 별도로 앱에서 제공하는 데이터
- [컴포넌트 상호 작용 규칙](/ko/guide/standards/interaction-rules/) — 사용자별 공통 상태를 `SF.Preferences`로 관리하는 규칙
