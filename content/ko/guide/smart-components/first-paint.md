---
title: "첫 화면과 지연 로딩"
description: "스마트 컴포넌트의 초기 화면을 스냅샷으로 만들고, 스켈레톤으로 공간을 확보하고, 필요한 시점에 코드와 데이터를 불러오는 방법입니다. 빌드 시 재현성과 세 단계의 레이아웃 이동도 검사합니다."
---

# 첫 화면과 지연 로딩

사용자는 첫 프레임부터 화면의 구조를 볼 수 있어야 합니다. 각 컴포넌트에는 초기 화면이 있고, 조립체의 첫 프레임은 각 부품의 초기 화면으로 구성됩니다. 각 부품의 시작 시점에 따라 코드와 데이터를 언제 불러올지가 결정됩니다.

## 모든 컴포넌트의 초기 화면

초기 화면은 코드가 도착하기 전에 보이는 모습입니다. 표는 물론 버튼에도 필요합니다. 초기 화면이 빠진 부품이 있으면 조립체의 첫 프레임에 빈자리가 생깁니다. 데이터가 언제 준비되는지에 따라 초기 화면의 형태가 달라집니다.

| 컴포넌트 | 초기 화면 |
|:---|:---|
| 설정만으로 형태가 결정되는 버튼, 필드, 탭, 스위치 | 동작을 연결하기 전의 완성된 모습을 정적 마크업으로 표시합니다. |
| 나중에 데이터를 받는 트리, 메뉴, 프로필 선택기 | 완성된 화면과 같은 크기의 스켈레톤을 표시하고 텍스트 자리에 막대를 둡니다. |
| 닫힌 창, 서랍, 팝오버, 메뉴 | 닫힌 상태로 출력합니다. 여는 버튼만 표시하거나 아무것도 표시하지 않습니다. |

SIMAI Framework는 모든 스마트 컴포넌트에 초기 화면을 포함해 배포합니다. 새 컴포넌트에도 같은 원칙이 적용됩니다.

## 빌드 시 스냅샷 생성

빌드 도구는 릴리스 빌드와 실제 로더를 사용해 각 컴포넌트의 예제를 브라우저에서 열고 렌더링 결과를 저장합니다.

| 파일 | 내용 |
|:---|:---|
| `static/<템플릿>/<예제>.html` | 속성이 설정된 호스트, 목록과 객체용 JSON 블록, `data-sf-static` 표시가 있는 마크업 |
| `static/<템플릿>/<예제>.skeleton.html` | 데이터를 나중에 받는 컴포넌트에서 같은 예제의 스켈레톤 |
| `static/sheets.json` | 마크업에 필요한 스타일시트(코어, 컴포넌트, 아이콘, 유틸리티 계열, 로더가 유휴 시간에 요청하는 유틸리티 시트)와 `<html>`에 테마 클래스가 필요한지 여부 |

- 예제는 `examples.json`에서 가져옵니다. 예제가 없는 컴포넌트는 기본 화면을 캡처합니다.
- 세 번 연속으로 읽은 결과가 같으면 스냅샷이 안정된 것으로 봅니다.
- **닫힌 요소는 닫힌 상태로 출력합니다.** 창, 서랍, 팝오버, 메뉴, 드롭다운 목록은 닫힌 상태로 스냅샷에 들어갑니다. 이를 여는 버튼만 남거나 아무것도 남지 않습니다. 닫힌 레이어의 내용은 초기 화면에 포함되지 않습니다.
- **스냅샷은 8KB를 넘지 않습니다.** 예제가 `"first-paint": {"max-bytes": N, "why": "…"}`를 선언한 경우에만 더 큰 스냅샷을 허용합니다. 선언이 없으면 스냅샷 검사를 통과하지 못합니다. 이 규칙으로 `sf-input-country`의 스냅샷은 107KB에서 1.7KB로 줄었습니다.
- **실행할 때마다 스냅샷이 같습니다.** 두 번 기록해도 바이트 단위로 같은 결과가 나옵니다. 이를 위해 다음을 지킵니다.
  - 캡처할 때는 본문 글꼴 Inter가 로드될 때까지 기다립니다. 실제 페이지는 `font-display: optional`을 유지합니다.
  - 예제가 `"first-paint": {"now": "…"}`를 지정하지 않으면 시간을 `2026-10-27T12:00:00+03:00`으로 고정합니다.
  - 코드가 측정한 픽셀 크기와 오프셋, 잘림, 이동량, 컴포넌트가 지정한 픽셀 단위 CSS 변수는 제외합니다.
  - `sf-icon`의 `loaded`, `sf-icon-loaded` 같은 로딩 표시도 제외합니다.
  - 설정의 목록이나 객체는 JSON 블록 하나로 한 번만 출력합니다.
- 스냅샷은 소스와 함께 커밋하므로 패키지 빌드와 문서 CI에는 브라우저가 필요하지 않습니다.
- 스냅샷 도구에는 검사 모드가 있습니다. 저장된 스냅샷이 컴포넌트의 현재 렌더링 결과와 다르거나 스냅샷이 없으면 실패합니다. 릴리스 후보 조합이 이 검사를 실행하므로 **오래된 스냅샷은 릴리스를 중단시키며** 그대로 배포되지 않습니다.

```sh
# 빌드 결과에서 모든 스냅샷을 다시 생성합니다.
node scripts/snapshot-first-paint.mjs <빌드_디렉터리>
# 파일을 쓰지 않고 기존 스냅샷을 검사합니다.
node scripts/snapshot-first-paint.mjs <빌드_디렉터리> --check
```

스냅샷을 출력하는 페이지는 `sheets.json`에 지정된 시트를 연결해야 합니다. 예를 들어 스위치에는 `core.css` 외에도 시트 열 개와 `<html>`의 `theme-light` 또는 `theme-dark` 클래스가 필요합니다.

## 스켈레톤

데이터가 나중에 도착하는 컴포넌트는 매니페스트에 해당 설정을 선언하고, 데이터가 준비될 때까지 스켈레톤을 유지합니다.

```json
"presentation": {"skeleton": {"late": ["items"]}}
```

- 빌드 도구가 스냅샷에서 스켈레톤을 생성합니다. 텍스트는 같은 글자 크기의 막대로 대체하고 한 줄 말줄임이나 줄 자르기를 유지합니다. 값은 비우고 이미지는 단색 영역으로 바꿉니다. 호스트에는 `data-sf-first-paint="skeleton"`과 `aria-busy="true"`를 설정합니다.
- 자동 생성 결과가 맞지 않을 때는 `skeleton.html`을 직접 작성해 대체합니다. 예를 들어 설정값에 따라 행을 반복할 수 있습니다.

  ```json
  "presentation": {"skeleton": {"file": "skeleton.html", "repeat": {"rows": "page-size"}}}
  ```

- 스켈레톤은 설정만 읽습니다.
- 데이터가 무엇이든 완성된 화면과 외곽 크기가 같아야 합니다. 길이가 달라지는 텍스트는 한 줄로 말줄임하거나 정해진 줄 수로 자르고 그만큼의 최소 높이를 확보합니다.
- 스크립트가 없어도 스켈레톤이 표시됩니다.
- 포트도 지연 데이터도 없는 컴포넌트는 정적 마크업을 초기 화면으로 사용합니다.
- 그룹 전체에 한 번만 맥동 효과를 적용합니다. 컨테이너에 `.sf-skeleton--animation-pulse`를 지정하고 `prefers-reduced-motion`이면 움직임을 멈춥니다. 막대마다 애니메이션을 실행하는 비용을 줄여 느린 프로세서에서도 행이 더 빨리 그려집니다.

**포트가 있는 컴포넌트**는 실제 행이나 카드 마크업 안에 막대를 배치합니다. 페이지 크기나 행 제한 등 데이터 범위를 정하는 설정, 또는 예상 개수만큼 반복합니다. 예를 들어 `sf-view`와 `sf-admin-menu`는 `expected-columns`를 사용할 수 있습니다. 데이터와 스켈레톤에 같은 스타일과 미디어·컨테이너 쿼리가 적용되므로 어느 너비에서나 외곽 크기가 같습니다.

- 레코드 레이아웃이나 메뉴 항목 수처럼 설정으로 크기를 알 수 없으면 외곽 크기를 고정합니다. 주어진 영역을 채우거나 `min-block-size`를 선언하고 늘어나는 내용은 내부에서 스크롤합니다.
- 목록 페이지는 예외입니다. 2026년 10월 15일 결정에 따라 페이지 전체에 스크롤 영역을 하나만 두고, 목록 스켈레톤의 형태는 설정에서 구합니다.

페이지가 미리 공간을 확보해야 할 때 컴포넌트는 크기 토큰에서 계산한 값을 공개 CSS 변수로 제공하고 계산식을 문서화합니다. 예를 들어 `sf-view-table`은 `--sf-table-row-block-size-<크기>`, `--sf-table-head-block-size-<크기>`, `--sf-table-toolbar-block-size-<크기>`를 제공합니다.

`sf-tree`, `sf-menu`, `sf-list`, `sf-list-feed`, `sf-profile-picker`는 지연 데이터용 스켈레톤을 배포합니다. 이 중 `sf-profile-picker`만 직접 작성한 템플릿을 씁니다. 접힌 버튼 안에서 프로필 이름 자리에 막대를 표시합니다(`{"file": "skeleton.html", "late": ["profiles"]}`).

## 브라우저에서 마크업 이어받기

정적 마크업 위에서 실행되는 요소는 다음과 같이 동작합니다.

1. 첫 렌더링 프레임에 `data-sf-static`이 붙은 자식을 이어받거나 교체합니다. 그 옆에 두 번째 사본을 그리지 않습니다.
2. 설정이 같으면 같은 DOM을 생성합니다.
3. 초기값을 호스트 속성과 `<script type="application/json" data-sf-settings>`에서 읽습니다. 출력된 자식의 내용과 차이가 있어도 상태가 뒤집히지 않습니다.
4. 정적 마크업과 같은 값을 폼에 제출합니다.

이 동작은 모든 스마트 요소의 공통 기반에서 처리합니다. 이미 출력된 부모 안의 부품은 자신의 마크업을 먼저 이어받아 중복 렌더링을 피합니다. 지연 데이터가 있는 부품은 기존 스켈레톤을 유지하다 데이터가 도착하면 한 프레임 안에 내용으로 교체합니다.

태그가 정의되기 전에도 페이지는 보입니다. 코어는 정적 마크업과 스켈레톤이 모두 없는 요소만 숨깁니다.

## 코드가 도착하기 전에 확보하는 공간

코드가 도착하기 전까지 스마트 요소는 페이지가 지정한 공간만 정확히 차지합니다.

- 출력된 초기 화면(`data-sf-static`)이 있으면 그대로 표시하고 그 크기를 사용합니다.
- 초기 화면이 없으면 페이지가 `block-size`, `min-block-size` 또는 `--sf-skeleton-block-size`로 지정한 높이만 확보합니다.
- `--sf-skeleton-rows`만 지정해도 공간이 생기지는 않습니다. 코어는 `rows`, `record`, `menu` 안에 막대를 그리지 않습니다. `block`과 `line`은 지정된 공간에 막대 하나를 표시합니다.

영역의 크기는 코어가 아니라 페이지나 출력된 초기 화면이 알고 있습니다. 둘 다 출력하지 않고 크기도 선언하지 않는 페이지는 요소가 그려질 때 커지는 것을 허용하는 셈입니다.

컴포넌트는 자체 스타일이 준비된 뒤에 그려지므로 서식 없는 텍스트가 보이는 프레임은 없습니다. [로딩과 공용 런타임](/ko/guide/smart-components/runtime/#로딩-순서)을 참고하세요.

서버 마크업은 `data-sf-skeleton` 속성으로 자리표시자 형태를 지정합니다. 릴리스 시 생성한 각 컴포넌트의 `smart.manifest.json`에는 `presentation.skeleton.shape`로 기록됩니다.

| 값 | 코드 도착 전 표시 |
|:---|:---|
| `rows`, `record`, `menu` | 지정된 높이를 비워 두고 컴포넌트가 자체 스켈레톤을 그릴 때까지 기다립니다. |
| `block` | 지정된 영역에 막대 하나를 표시합니다. 높이가 없으면 크기 1인 컨트롤의 높이를 사용합니다. |
| `line` | 텍스트 한 줄 안에 막대를 표시합니다. |
| `none` | 자리표시자를 생략합니다. 텍스트 줄 안의 요소나 페이지 위에 열리는 요소는 자리표시자가 있으면 줄이 밀리기 때문입니다. |

```html
<sf-view data-sf-skeleton="rows" style="--sf-skeleton-block-size: 640px"></sf-view>
<sf-view-properties data-sf-skeleton="record"></sf-view-properties>
```

자리표시자는 요소가 아직 정의되지 않았고(`:not(:defined)`) 출력된 초기 화면도 없을 때만 표시됩니다. 기본적으로 맥동하며 시스템에서 움직임 줄이기를 선택하면 정지합니다. 로더의 시작 화면(`SF_BOOT_CONFIG.preloader`)은 초기 화면과 자리표시자가 모두 없는 페이지에서만 나타납니다. 각 컴포넌트의 형태는 아래 표와 개별 참조 문서에서 확인할 수 있습니다.

### 컴포넌트별 형태

다음 표는 릴리스 `ui-87018fb0417e` 및 패키지 매니페스트에서 가져왔으며 해당 파일과 함께 갱신됩니다. `presentation.skeleton.shape`는 형태를, `while_loading: template`은 데이터를 불러오는 동안 사용할 자체 스켈레톤을 지정합니다.

| 형태 | 컴포넌트 |
|:---|:---|
| `rows` | `<sf-chat-threads>` (자체 스켈레톤), `<sf-view>` (자체 스켈레톤), `<sf-view-table>` (자체 스켈레톤) |
| `record` | `<sf-view-properties>` (자체 스켈레톤) |
| `menu` | `<sf-admin-menu>`, `<sf-tree>` |
| `block` | `<sf-accordion>`, `<sf-alert>`, `<sf-alert-bar>`, `<sf-contents>`, `<sf-editor-inline>`, `<sf-empty-state>`, `<sf-file-preview>`, `<sf-file-upload>`, `<sf-gallery>`, `<sf-header-page>`, `<sf-header-site>`, `<sf-include>` (자체 스켈레톤), `<sf-input>`, `<sf-input-code>`, `<sf-input-color>`, `<sf-input-country>`, `<sf-input-date>`, `<sf-input-image>`, `<sf-input-lookup>`, `<sf-input-quantity>`, `<sf-input-rich>`, `<sf-input-textarea>`, `<sf-language>`, `<sf-list>` (자체 스켈레톤), `<sf-menu>`, `<sf-pager>`, `<sf-pagination>`, `<sf-profile-picker>`, `<sf-settings>`, `<sf-slider>`, `<sf-slider-range>`, `<sf-steps>`, `<sf-tabs>`, `<sf-theme-generator>`, `<sf-tile-metric>`, `<sf-view-board>`, `<sf-view-calendar>`, `<sf-view-cards>` (자체 스켈레톤), `<sf-wizard>`, `<sf-wizard-step>` |
| `line` | `<sf-breadcrumbs>`, `<sf-list-item>`, `<sf-tree-item>` |
| `none` | `<sf-admin-activity>`, `<sf-admin-notifications>`, `<sf-admin-shell>`, `<sf-avatar>`, `<sf-avatar-group>`, `<sf-badge>`, `<sf-bulk-actions>`, `<sf-button>`, `<sf-button-close>`, `<sf-button-copy>`, `<sf-button-icon>`, `<sf-change>`, `<sf-checkbox>`, `<sf-confirm>`, `<sf-confirm-change>`, `<sf-display-settings>`, `<sf-drawer>`, `<sf-dropdown>`, `<sf-editor-overlay>`, `<sf-file-download>`, `<sf-form>`, `<sf-help-mark>`, `<sf-icon>`, `<sf-input-choice>`, `<sf-list-attention>`, `<sf-list-description>`, `<sf-list-feed>`, `<sf-list-timeline>`, `<sf-menu-context>`, `<sf-modal>`, `<sf-popover>`, `<sf-progress-bar>`, `<sf-progress-ring>`, `<sf-progress-run>`, `<sf-progress-scale>`, `<sf-radio>`, `<sf-reference-link>`, `<sf-resizer>`, `<sf-search>`, `<sf-segmented>`, `<sf-skeleton>`, `<sf-sortable>`, `<sf-spinner>`, `<sf-switch>`, `<sf-tag>`, `<sf-tag-group>`, `<sf-time>`, `<sf-toast>`, `<sf-tooltip>`, `<sf-view-flow>` |

다음 컴포넌트는 형태를 선언하지 않습니다. `<sf-chat-composer>`, `<sf-chat-interlocutor>`, `<sf-chat-message>`, `<sf-chat-window>`, `<sf-editor>`, `<sf-mail-canvas>`, `<sf-mail-inspector>`, `<sf-mail-letters>`, `<sf-mail-library>`, `<sf-mail-structure>`.

## 조립체의 첫 프레임

SIMAI Framework는 각 레이아웃과 예제에서 조립체의 첫 프레임을 생성합니다.

- 각 역할의 위치에 해당 부품의 호스트를 배치합니다. 빌드 시 데이터를 알면 정적 마크업을, 나중에 알면 역할 설정에 따른 행 수의 스켈레톤을 넣습니다.
- `static/<레이아웃>/<예제>.html`을 배포합니다. `static/sheets.json`에는 시작 여부와 관계없이 모든 부품의 스타일이 들어갑니다. 스켈레톤을 표시하는 데는 부품의 스타일만 필요합니다.
- 페이지 헤드에 코어와 즉시 시작할 부품의 `<link rel="modulepreload">`를 출력합니다. 느린 네트워크에서 실용적인 화면이 나오기까지의 시간이 2.5초에서 1.5초로 줄었습니다.

`SF.Assembly`는 부품을 배치하는 단계에서 이미 출력된 호스트를 실행 중인 레이아웃으로 가져옵니다. 각 부품은 자신의 마크업을 이어받습니다.

## 레이아웃 이동 없는 세 단계

| 단계 | 화면 |
|:---|:---|
| HTML과 스타일 도착 | 조립체 전체의 초기 화면을 표시합니다. 선언한 포트에 대한 요청은 이미 전송된 상태입니다. |
| 코드 도착 | 각 부품이 같은 공간에서 마크업을 이어받습니다. |
| 데이터 도착 | 한 프레임 안에 스켈레톤을 내용으로 교체합니다. |

:::diagram {engine=mermaid title="세 단계의 로딩: 초기 화면, 마크업 인계, 데이터 표시"}
flowchart LR
    html["HTML과 스타일: 조립체의 초기 화면"] --> code["코드 도착: 부품이 마크업을 이어받음"]
    code --> data["데이터 도착: 스켈레톤을 내용으로 교체"]
:::

검사 24는 단계 사이에 레이아웃 이동이 없는지 확인합니다.

- 각 스냅샷을 해당 스타일시트와 함께 출력합니다. 코어는 `<head>`에 넣고 컴포넌트 코드는 지연시킵니다.
- 너비 1280px와 390px에서 스타일 준비 후, 코드가 마크업을 이어받은 후, 지연 데이터 도착 후의 크기를 측정합니다. 조립체는 부품별로 측정합니다. 닫힌 컨테이너는 열어서 측정합니다.
- 첫 프레임의 스타일이 도착한 후에만 측정을 시작합니다. 첫 단계의 기준은 페이지의 모든 글꼴이 로드되고 코드가 도착하기 직전의 마지막 프레임입니다.
- 허용 오차는 ±0.5px입니다. 알려진 예외에는 원인과 이동량을 기록합니다.

알려진 예외는 행 높이를 1px 늘리는 아이콘 부분 글꼴과, 페이지가 정적 마크업 옆에 텍스트로 전달하는 레이블입니다.

## 부품의 시작 시점

복합 컴포넌트 안의 역할은 시작 시점을 지정할 수 있습니다.

```json
"roles": {
  "head":    {"part": "sf-record-head", "start": "now"},
  "history": {"part": "sf-record-history", "start": "visible"},
  "access":  {"part": "sf-field-group", "start": "opened"}
}
```

| `start` | 시작 시점 |
|:---|:---|
| `now`(기본값) | 조립체와 함께 |
| `visible` | 부품의 영역이 화면에 처음 나타날 때 |
| `opened` | 해당 탭, 섹션, 아코디언 항목, 창 또는 패널이 열릴 때 |

## 코드와 데이터에 적용되는 시작 조건

:::diagram {engine=mermaid title="지연 시작하는 부품: 시작 전에는 스켈레톤만 표시하고, 시작하면 코드와 데이터를 한 번씩 로드"}
stateDiagram-v2
    state "대기: 스켈레톤만 표시" as waiting
    state "시작 중: 코드와 데이터 로드" as starting
    state "시작됨" as started
    [*] --> waiting
    waiting --> starting: 열거나 화면에 표시
    starting --> started: 데이터 도착
    started --> started: 닫았다 다시 열기
:::

시작 전에는 다음과 같이 동작합니다.

- 해당 부품을 위해 코드를 로드하지 않습니다.
- 부품은 호스트에 요청하지 않으며 아직 시작되지 않은 부품만 읽는 데이터도 요청하지 않습니다.
- 역할의 규칙은 실행되지 않고 이벤트도 쌓이지 않습니다.
- 이때 `aria-busy="true"`가 붙은 첫 프레임이 보입니다.

`if`가 거짓인 동안에도 역할은 같은 방식으로 대기하다가 조건이 처음 참이 될 때 시작합니다. 로더는 `[hidden]`, `[inert]`, 닫힌 `<details>`나 `<dialog>` 안의 스마트 요소도 컨테이너가 열릴 때까지 로드하지 않습니다.

시작한 뒤에는 다음 원칙이 적용됩니다.

- 시작된 부품은 그 상태를 유지합니다. 탭을 다시 열어도 그동안 바뀌지 않은 내용은 다시 로드하지 않습니다.
- 컨테이너를 다시 닫으면 바인딩이 유발한 읽기는 다시 열 때까지 미뤄집니다. 닫힌 동안 기존 내용을 `aria-busy="true"`로 유지하며, 몇 번 변경되었든 열 때 최신 값으로 한 번만 읽습니다. 규칙이 액션으로 요청한 읽기는 즉시 실행됩니다. 레코드 패널에서 다른 레코드로 이동해도 닫힌 탭 뒤의 섹션을 매번 다시 읽지 않는 이유입니다.
- 여러 역할이 공유하는 코드는 첫 역할과 함께 로드하고 나머지 역할은 각자의 시작 시점을 기다립니다.
- 시작 시점을 정하는 주체는 조립체입니다.
- 지연된 부품을 여는 탭, 섹션 헤더, 창 열기 버튼은 처음부터 키보드와 스크린 리더로 사용할 수 있어야 합니다. 지연 패널 위의 탭에서는 화살표로 포커스만 이동하고 Enter 또는 스페이스로 엽니다.

모든 요소에는 기본값 `shown`(열린 컨테이너에서 해당 부분이 보임)과 `started`(복합 컴포넌트가 해당 부분을 시작함)가 있습니다. 요소에서는 `data-sf-started`와 `data-sf-start`로 확인할 수 있습니다.

`block-size: 0`으로 접는 패널처럼 겉으로 닫혀도 부품의 영역을 유지하는 컨테이너는 `aria-expanded`나 `hidden`으로 상태를 알려야 합니다. 런타임은 영역의 크기 대신 이 상태를 읽습니다.

## 탭에서 부품 열기

`opened` 부품을 탭, 섹션, 창에서 시작하려면 `sf-tabs`의 탭 패널, `sf-accordion`의 섹션, `sf-modal`의 본문 또는 `<details>` 안에 역할을 배치합니다.

```html
<sf-tabs>
  <div role="tabpanel"><x-role name="orders"></x-role></div>
  <div role="tabpanel" hidden><x-role name="clients"></x-role></div>
</sf-tabs>
```

- 컨테이너 부품은 패널을 열 때 `hidden`을 제거하고 닫을 때 다시 설정해야 합니다.
- 역할과 조립체 호스트 사이에 `hidden` 요소, 닫힌 `<details>`, 닫힌 `<dialog>`가 하나도 없으면 런타임이 `opened` 역할을 시작합니다.
- 이를 위한 규칙, 키, 바인딩은 필요 없습니다. 컨테이너 자체는 즉시 시작하고 탭이 부품을 엽니다.
- 레코드 목록에서 탭을 만드는 경우에는 컨테이너 패널 안에서 레코드별로 역할을 배치합니다. [컨테이너 패널 안에 배치하기](/ko/guide/smart-components/assemblies/#컨테이너-패널-내부)

## 레코드의 한 섹션 불러오기

레코드 카드는 한 번에 한 섹션을 표시합니다. 호스트 포트가 `group.load {record_id, group, reason}`을 지원하면(`group-load` 기능), 첫 응답에는 레코드 제목, 버전, 섹션 구조, 첫 섹션의 필드가 담깁니다. 이후에는 각 섹션을 열 때 필드를 요청합니다. 이 기능이 없는 호스트에서는 어댑터가 버전당 한 번 전체 레코드를 요청한 뒤 같은 응답에서 각 섹션을 제공합니다.

`simai.property-view-port`에는 `group.load`가 있습니다. `view` 세트의 `sf-view-properties`는 이 메서드로 섹션을 읽으며 `group-load`가 없으면 `record.load`를 사용합니다. 레코드를 열면 제목과 첫 섹션을 받고, 다음 섹션은 실제로 열 때 요청합니다. 닫힌 탭은 요청을 보내지 않고 이미 연 탭으로 돌아갈 때도 요청이 발생하지 않습니다.

모든 섹션은 레코드 버전 하나를 공유합니다. `group.load`는 전체 레코드의 버전을 반환합니다. `group.save`가 이 값을 돌려보내면 호스트가 현재 버전과 비교합니다. [변경과 충돌](/ko/guide/smart-components/data/#변경과-충돌)

## 지연 로딩을 사용하는 다른 곳

- 거짓인 `if` 아래나 닫힌 컨테이너 안에 있는 부품, `start`가 `opened` 또는 `visible`인 부품은 시작 조건이 충족되기 전까지 코드를 로드하지 않습니다.
- `sf-view-properties`의 필드 편집기는 레코드를 열 때까지 로드하지 않습니다.
- `view` 세트도 초기 화면을 제공합니다. `sf-view-properties`의 스켈레톤은 섹션 탭과 필드 그룹 카드로 구성됩니다.

## 적용 사례

- 섹션과 탭으로 나뉜 레코드 카드
- 무거운 내용을 담은 아코디언과 탭
- 열 때 내용을 불러오는 창과 서랍
- 여러 위젯이 있는 긴 페이지와 관리 패널
- 첫 화면 아래에 있는 표
- 예제가 수십 개 있는 문서 페이지

## 함께 보기

- [마크업과 템플릿](/ko/guide/smart-components/markup/) — 정적 마크업을 출력하고 브라우저에서 이어받는 방법
- [로딩과 공용 런타임](/ko/guide/smart-components/runtime/) — 로딩 순서, 스타일 적용 후 렌더링, 브라우저 지원
- [조립체](/ko/guide/smart-components/assemblies/) — 역할과 레이아웃
- [서버 데이터](/ko/guide/smart-components/data/) — 포트와 데이터 소스
- [검사](/ko/guide/smart-components/quality/) — 검사 24와 33
- [작성자 지침](/ko/guide/smart-components/authors/) — 스냅샷을 다시 생성하거나 버전을 올리는 시점
