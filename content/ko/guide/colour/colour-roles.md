---
title: "색상 역할"
description: "배경과 텍스트, 강조색, 상태, 경계선, 아이콘에 맞는 색상 역할을 선택하고 밝은 테마와 어두운 테마에서 대비를 유지하는 방법입니다."
---

# 색상 역할

색상 역할은 색의 쓰임새를 이름으로 표현하고 밝은 테마와 어두운 테마 각각에 맞는 팔레트 톤을 연결하는 토큰입니다.

## 색상 역할이란

**색상 역할**은 ‘기본 강조색’, ‘보조 영역의 배경’, ‘오류 바탕 위의 텍스트’처럼 색이 쓰일 자리를 정의합니다. 같은 역할이라도 테마에 따라 실제 톤은 달라집니다.

컴포넌트와 유틸리티는 역할로 색을 지정합니다. 버튼이 `--sf-primary`를 참조하면 어떤 톤을 보여 줄지는 테마가 결정합니다.

호버, 선택, 누름 상태에는 `-hover`, `-active`, `-state-*`처럼 전용 역할이 있습니다. 상태를 표시하기 위해 별도의 요소를 겹쳐 놓을 필요 없이 일반 CSS 속성이나 유틸리티로 적용할 수 있습니다.

## 역할과 전경색, 컨테이너

각 색상 역할은 **같은 목적의 색상 계열**을 이룹니다. `primary`, `secondary`, `tertiary`, `success`, `warning`, `error`, `info`는 같은 규칙을 따릅니다. 다음은 `primary`의 예입니다.

| 역할 | 용도 | 밝은 테마 | 어두운 테마 |
|:---|:---|:---|:---|
| `--sf-primary` | 진한 채움, 강조 텍스트와 아이콘 | 톤 40 | 톤 80 |
| `--sf-primary-hover` / `-active` | 호버 / 누름 상태 | 35 / 30 | 85 / 90 |
| `--sf-on-primary` | `--sf-primary` 위의 텍스트와 아이콘 | 흰색 | 톤 20 |
| `--sf-primary-container` | 은은한 강조색 바탕 | 톤 50, 12% | 톤 50, 24% |
| `--sf-primary-container-hover` / `-active` | 바탕의 호버 / 누름 상태 | 16% / 20% | 28% / 32% |
| `--sf-on-primary-container` | 바탕 위의 텍스트와 아이콘 | 톤 10 | 톤 90 |
| `--sf-on-primary-container-graphic` | 바탕 위의 큰 그래픽 | 톤 50 | 톤 60 |
| `--sf-primary-state-hover` / `-select` / `-active` | 표면에 겹치는 상태 레이어 | 톤 50, 4 / 8 / 12% | 톤 90, 4 / 8 / 12% |
| `--sf-primary-container-strong` | 강조색을 더 강하게 입히는 반투명 레이어 | 톤 50, 24% | 톤 90, 24% |
| `--sf-primary-outline` | 강조색 경계선 | 톤 50 | 톤 60 |

역할을 선택할 때는 다음 기준을 따르세요.

- **배경과 콘텐츠 색상을 짝지어 사용하세요.** `--sf-primary` 위에는 `--sf-on-primary`를, `--sf-primary-container` 위에는 `--sf-on-primary-container`를 사용합니다. 이 조합은 두 테마에서 대비를 유지합니다. 예를 들어 `--sf-primary`에 `--sf-on-surface`를 조합하면 한쪽 테마에서 대비가 부족할 수 있습니다.
- **진한 채움과 컨테이너는 같은 색의 두 강도입니다.** 화면의 주요 동작 하나에는 진한 채움을, 토널 버튼, 상태 배지, 선택한 행에는 은은한 컨테이너를 사용하세요.
- **컨테이너는 반투명합니다.** 톤 50에 아래쪽 표면이 비치므로 흰 페이지, 회색 배경, 떠오른 패널 어디에 놓아도 바탕과 구분됩니다. [투명도](/ko/guide/colour/transparency/)
- **어두운 테마에서는 톤의 조합이 바뀝니다.** 채움은 밝은 톤 80, 그 위의 텍스트는 어두운 톤 20을 사용해 읽기 쉽게 합니다.

버튼에 적용하면 다음과 같습니다.

| 버튼 형태 | 배경 | 텍스트와 아이콘 |
|:---|:---|:---|
| 채움형(`default`) | `--sf-primary` | `--sf-on-primary` |
| 토널(`tonal`) | `--sf-primary-container` | `--sf-on-primary-container` |
| 윤곽선(`outline`), `ghost` | 투명 | `--sf-primary` |
| 비활성 채움형 또는 토널 | `--sf-surface-disabled` | `--sf-on-surface-disabled` |

컴포넌트의 `scheme` 설정에서 색상 계열을 선택합니다. `scheme="primary"`는 기본 강조색 계열을, `scheme="on-surface"`는 중립 콘텐츠 계열을 사용합니다. [컴포넌트 공통 설정](/ko/guide/components/settings/)

아래 예는 현재 릴리스의 변수를 사용합니다. 문서 설정에서 테마를 전환해 보세요. 카드의 배경과 텍스트가 각 역할에 맞춰 함께 바뀝니다.

:::example {label="배경과 전경색의 조합"}
```html
<div class="sf-doc-color-role-grid">
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-primary); --sf-doc-role-color: var(--sf-on-primary)">
        <strong>Primary</strong>
        <code>--sf-primary / --sf-on-primary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-secondary); --sf-doc-role-color: var(--sf-on-secondary)">
        <strong>Secondary</strong>
        <code>--sf-secondary / --sf-on-secondary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-tertiary); --sf-doc-role-color: var(--sf-on-tertiary)">
        <strong>Tertiary</strong>
        <code>--sf-tertiary / --sf-on-tertiary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-info); --sf-doc-role-color: var(--sf-on-info)">
        <strong>Info</strong>
        <code>--sf-info / --sf-on-info</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-success); --sf-doc-role-color: var(--sf-on-success)">
        <strong>Success</strong>
        <code>--sf-success / --sf-on-success</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-warning); --sf-doc-role-color: var(--sf-on-warning)">
        <strong>Warning</strong>
        <code>--sf-warning / --sf-on-warning</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-error); --sf-doc-role-color: var(--sf-on-error)">
        <strong>Error</strong>
        <code>--sf-error / --sf-on-error</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-page); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Surface 0</strong>
        <code>--sf-surface-page / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-container); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Surface Container</strong>
        <code>--sf-surface-container / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-inverse); --sf-doc-role-color: var(--sf-on-surface-inverse)">
        <strong>Surface Inverse</strong>
        <code>--sf-surface-inverse / --sf-on-surface-inverse</code>
    </div>
</div>
```
```css
.sf-doc-color-role-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: 1rem;
}

.sf-doc-color-role {
  display: grid;
  gap: .5rem;
  padding: 1.25rem;
  border-radius: 1rem;
  color: var(--sf-doc-role-color);
  background: var(--sf-doc-role-background);
}

.sf-doc-color-role code {
  color: inherit;
  overflow-wrap: anywhere;
}
```
:::

## 강조색 역할

- **Primary**는 가장 중요한 동작이나 선택 상태에 사용합니다. 한 화면에 한두 곳만 강조하면 사용자가 중요한 동작을 쉽게 찾을 수 있습니다.
- **Secondary**는 메뉴 항목, 탭, 목록 안의 버튼처럼 반복되는 요소에 쓰는 차분한 강조색입니다.
- **Tertiary**는 기본 동작과 구분할 요소에 사용합니다. 방문한 링크와 코드 배경에도 이 색조가 쓰입니다.

주요 동작에는 primary, 자주 쓰는 요소에는 secondary, 별도로 구분할 요소에는 tertiary를 사용해 시각적 위계를 만드세요.

다음 그림은 primary와 on-primary가 인터페이스에서 어떻게 짝을 이루는지 보여 줍니다.

![저장 버튼의 채움색, 선택된 개요 탭의 표시선, 내가 보낸 채팅 메시지에 적용된 기본 강조색](/ko/guide/colour/assets/role-primary-usage.png){ratio=auto fit=contain}

## 상태색 역할

- **Info**는 정보를 전달합니다.
- **Success**는 성공한 결과를 알립니다.
- **Warning**은 주의가 필요한 상황을 알립니다.
- **Error**는 오류나 위험한 동작을 나타냅니다.

상태색도 [역할과 전경색, 컨테이너](#역할과-전경색-컨테이너) 규칙을 따릅니다. 컴포넌트의 `status` 값은 `info`, `success`, `warning`, `error`입니다. [컴포넌트 공통 설정](/ko/guide/components/settings/)에서 확인할 수 있습니다. `neutral`은 `--sf-neutral`, `--sf-on-neutral`, `--sf-neutral-container`를 사용합니다.

[브랜드 색상](/ko/smart/forms/color/#브랜드-색)을 변경하면 강조색과 중립 팔레트가 바뀌지만, 상태 팔레트는 고정 색상을 유지합니다. 예를 들어 `info`는 고정 팔레트의 파랑 `--sf-blue-50`을 참조하므로 브랜드 색상과 관계없이 정보 메시지는 파랑으로 표시됩니다.

상태색은 의미를 전달합니다. 오류에는 경계선뿐 아니라 메시지와 아이콘에도 같은 오류 역할을 사용하세요. 회색 오류 아이콘은 계약 검사에서 오류로 처리됩니다.

다음 그림은 상태별 채움색, 컨테이너, 경계선의 사용 예입니다.

![잘못된 이메일 주소의 안내 문구, 파일 삭제 버튼, 저장 실패 알림에 적용된 오류색](/ko/guide/colour/assets/role-error-usage.png){ratio=auto fit=contain}

![기간 한정 할인 배지, 링크 만료 경고, 배터리 잔량 18% 표시에 적용된 주의 색상](/ko/guide/colour/assets/role-warning-usage.png){ratio=auto fit=contain}

![온라인 상태 표시, 결제 승인 배지, 변경 사항 저장 알림에 적용된 성공 색상](/ko/guide/colour/assets/role-success-usage.png){ratio=auto fit=contain}

## 표면과 그 위의 콘텐츠

**표면**(`surface`)은 페이지와 보조 영역, 패널의 중립 배경입니다. 위치별 사용법은 [배경](/ko/guide/colour/surfaces/)을 참고하세요.

| 역할 | 용도 |
|:---|:---|
| `--sf-surface-page`, `--sf-surface-area` | 페이지와 인접 영역. 페이지는 밝은 테마에서는 흰색, 어두운 테마에서는 가장 어두운 색 |
| `--sf-surface-card`, `--sf-surface-raised`, `--sf-surface-popup`, `--sf-surface-popup-nested` | 페이지보다 높은 카드, 떠오른 표면, 팝업, 중첩 팝업. 밝은 테마에서는 페이지와 같은 색이며 어두운 테마에서는 높아질 때마다 한 단계씩 밝아짐 |
| `--sf-surface-2` … `--sf-surface-5` | 어두운 테마의 표면을 구성하는 중립 톤. 컴포넌트는 위치별 역할을 참조 |
| `--sf-surface-container` (`-hover`, `-active`) | 채움형 입력란이나 중립 토널 버튼에 쓰는 반투명 바탕 |
| `--sf-surface-inverse` | 밝은 테마에서는 어둡고 어두운 테마에서는 밝은 반전 표면. 툴팁이나 토스트에 사용 |
| `--sf-surface-veil` | 검정 또는 흰색 8%의 옅은 베일. 대화상자와 드로어 뒤에는 `--sf-scrim-color` 사용 |
| `--sf-on-surface` | 본문 텍스트와 아이콘 |
| `--sf-on-surface-hover` / `-active` | 호버 / 누름 상태의 본문 텍스트 |
| `--sf-on-surface-variant` | 보조 텍스트와 도구 아이콘 |
| `--sf-on-surface-container-variant` | `--sf-surface-container` 위의 보조 텍스트. 바탕이 있는 컴포넌트에서 자동 적용 |
| `--sf-on-surface-muted` | 비활성 또는 장식 요소 전용의 약한 색상 |
| `--sf-on-surface-inverse` | 반전 표면 위의 텍스트 |

`--sf-on-surface-fixed`, `--sf-surface-inverse-fixed`, `--sf-on-surface-inverse-fixed`처럼 `-fixed`로 끝나는 역할은 두 테마에서 값이 같습니다. 테마와 무관하게 같은 모습이어야 하는 요소에 사용하세요.

**표면 단계는 화면 구역과 높이를 구분합니다.**

*화면 구역*은 레이아웃을 만들 때 정합니다. **본문에 가까운 구역일수록 페이지 배경에 가까운 표면**을 사용합니다.

| 구역 | 표면 |
|:---|:---|
| 작업 영역 | `--sf-surface-page` |
| 목록이나 사이드바 같은 보조 패널 | `--sf-surface-area` |
| 아이콘 바, 탐색 레일 같은 도구 영역 | `--sf-surface-area`와 `--sf-outline-variant` 경계선 |

구역 안의 카드에는 `--sf-surface-card`와 `--sf-outline-variant`를 사용합니다. 카드 안에 카드를 넣을 때는 배경을 한 겹 더 채우지 않고 경계선만 표시하세요. 중첩 깊이가 달라져도 보조 텍스트의 대비가 유지됩니다.

예제에는 세 구역, 페이지 안의 카드, 카드 위에 열린 메뉴가 있습니다.

:::example {id="guide/fundamentals/surfaces" label="레이아웃의 표면"}
:::

어두운 테마에서는 페이지가 가장 어둡고 보조 영역이 한 단계 밝습니다. 페이지보다 위에 놓이는 요소는 높이에 따라 점점 밝아집니다.

*높이*는 메뉴나 모달 대화상자가 열리는 등 상태에 따라 달라집니다. 각 위치에는 [표면과 그림자](/ko/guide/colour/elevation/) 한 쌍이 있습니다. `--sf-surface-2` … `--sf-surface-5`는 어두운 테마에서 표면을 만드는 단계이므로 구역에 직접 지정하지 않습니다.

![페이지와 상품 카드의 배경, 화상 키보드가 놓인 영역, 검색 결과 목록에서 표면을 구분한 예](/ko/guide/colour/assets/role-surface-usage.png){ratio=auto fit=contain}

**텍스트의 세 단계.** 읽어야 할 내용에는 `on-surface`, 설명에는 `variant`, 비활성 또는 장식 요소에는 `muted`를 사용합니다. `muted`의 대비는 밝은 테마에서 약 3.2:1, 어두운 테마에서 약 2.9:1입니다. 텍스트와 의미 있는 그래픽에 부족하므로 레이블, 힌트, 자리표시자, 아이콘에는 사용할 수 없습니다. 계약에서 이 규칙을 검사합니다. `muted`용 텍스트 유틸리티는 없으며 본문과 설명에는 `color-on-surface`, `color-on-surface-variant`를 사용합니다. [텍스트 색상](/ko/utilities/text-formatting/text-color/)

**반투명 바탕의 보조 텍스트.** 어두운 테마에서 `--sf-surface-container`는 아래 배경보다 밝아 기본 보조 텍스트의 대비가 4.5:1에 미달할 수 있습니다. 이때는 `--sf-on-surface-container-variant`를 사용합니다. 태그, 이니셜 아바타, 알림, 아코디언, 입력란, 키, 토스트처럼 바탕을 그리는 컴포넌트는 이 역할을 자동으로 연결합니다. 내부에서 `var(--sf-on-surface-variant)`를 읽으면 해당 바탕에 맞는 값이 나옵니다. `bg-surface-container`도 `bg-surface-card`, `bg-surface-popup`처럼 내부 보조 텍스트에 맞는 역할을 설정합니다. 자체 CSS로 바탕을 만들 때는 다음처럼 재정의하세요.

```css
.project-chip {
  background: var(--sf-surface-container);
  --sf-on-surface-variant: var(--sf-on-surface-container-variant);
}
```

### 문서 용지와 작업 배경

메일, 문서 페이지, 인쇄 레이아웃을 인터페이스 안에서 표시할 때는 용지와 그 바깥 배경을 구분합니다.

| 역할 | 밝은 테마 | 어두운 테마 | 용도 |
|:---|:---|:---|:---|
| `--sf-paper` | 흰색 | 흰색 | 문서를 그리는 용지 |
| `--sf-on-paper` | `neutral-10` | `neutral-10` | 문서 자체에 속하지 않는 용지 위 텍스트 |
| `--sf-surface-well` | `neutral-95` | `neutral-5` | 캔버스나 용지 주위의 오목한 영역 |
| `--sf-paper-primary` | `primary-40` | `primary-40` | 편집기에서 선택한 블록의 테두리 등 |
| `--sf-paper-outline` | `neutral-50` | `neutral-50` | 용지 위 호버 윤곽선 |
| `--sf-paper-hover` | `primary-50`, 4% | `primary-50`, 4% | 포인터 아래 블록 강조 |
| `--sf-paper-select` | `primary-50`, 8% | `primary-50`, 8% | 선택한 블록 강조 |

**용지 색은 테마와 무관합니다.** 문서는 흰 용지를 기준으로 고유 색상을 사용하므로 어두운 테마에서도 용지는 흰색, 글자는 어두운색입니다. `--sf-paper` 위의 `--sf-on-paper`는 두 테마 모두 대비가 17.2:1입니다. 용지 위에는 인터페이스 컨트롤을 배치하지 않습니다. 인터페이스 텍스트에는 계속 `--sf-on-surface`를 사용하세요.

**용지 바깥은 한 단계 들어간 영역입니다.** 밝은 테마에서는 `--sf-surface-area`보다 낮은 표면에 흰 용지를 놓고 `--sf-shadow-raised`로 구분합니다. 어두운 테마에서는 주위 배경이 가장 어두워서 용지가 저절로 두드러집니다. 미리보기 너비 등 바깥 배경 위에 놓인 설명에는 `--sf-on-surface`와 `--sf-on-surface-variant`를 사용합니다.

```html
<div style="background: var(--sf-surface-well); padding: var(--sf-space-3)">
  <iframe title="메일 미리보기" style="background: var(--sf-paper); box-shadow: var(--sf-shadow-raised)"></iframe>
</div>
```

**용지 위 편집 표시는 밝은 테마의 색을 사용합니다.** 편집기는 선택 테두리, 호버 윤곽선과 강조 표시를 문서 위에 그립니다. 어두운 테마의 인터페이스 역할을 적용하면 밝은 색이 흰 용지에 묻힙니다. 그래서 네 가지 `--sf-paper-*` 역할은 두 테마 모두 밝은 테마 값을 사용합니다. 용지 위 `--sf-paper-primary`의 대비는 6.5:1, `--sf-paper-outline`은 3:1보다 높습니다. 이 값은 `iframe` 위에 놓인 호스트 레이어에서도 읽을 수 있습니다. 용지 내부에 `class="theme-light"`를 적용하면 컨트롤을 포함한 모든 역할이 밝은 테마를 따릅니다.

```js
// 호스트 페이지의 레이어에서 용지 위의 선택된 블록을 표시합니다.
mark.style.outline = '2px solid var(--sf-paper-primary)';
mark.style.background = 'var(--sf-paper-select)';
```

## 상호작용 상태

상태를 표시하는 방법은 요소에 자체 채움이 있는지에 따라 다릅니다.

**자체 채움이 있는 요소**는 상태에 따라 채움의 톤을 바꿉니다. `--sf-primary`에서 호버 시 `--sf-primary-hover`, 누를 때 `--sf-primary-active`로 바뀝니다. 컨테이너도 `-container-hover`, `-container-active`를 사용합니다.

**자체 채움이 없는 요소**는 메뉴 항목, 표 행, 윤곽선 버튼처럼 표면 위에 반투명 상태 레이어를 얹습니다.

| 역할 | 상태 |
|:---|:---|
| `--sf-{role}-state-hover` | 호버 |
| `--sf-{role}-state-select` | 체크한 행이나 드래그 중인 항목처럼 목록에서 표시한 대상 |
| `--sf-{role}-state-active` | 누름 |

반투명 레이어는 아래 표면의 색을 통과시키므로 어느 표면에서나 사용할 수 있습니다. 중립 요소에는 `--sf-surface-state-*`를 사용합니다. 선택한 메뉴 항목, 알약 모양 탭, 칩처럼 선택 상태나 현재 위치를 표시할 때는 모든 컴포넌트에서 `--sf-primary-container`와 `--sf-on-primary-container`를 함께 사용합니다. [선택 항목과 현재 위치](/ko/guide/colour/surfaces/#선택-항목과-현재-위치)

## 경계선

중립 경계선에는 두 가지 역할이 있습니다.

- **`--sf-outline`**은 사용자가 찾아야 하는 컨트롤의 경계선입니다. 입력란, 여러 줄 입력란, 드롭다운, 체크박스, 라디오 버튼, 스위치, 윤곽선 버튼에 사용합니다. 표면과의 [대비](/ko/guide/colour/contrast/)가 **3:1 이상**이어야 합니다.
- **`--sf-outline-variant`**는 패널, 카드, 표, 행처럼 공간을 나누는 경계선입니다. 대비가 약 1.3:1 또는 1.9:1로 낮아 컨트롤의 경계선에는 적합하지 않습니다.

컨트롤 경계선의 상태는 색상으로 구분합니다. 호버에는 `--sf-primary`, [포커스](/ko/guide/size-and-type/focus/) 링에는 `--sf-focus`, 오류에는 `--sf-error`, 비활성 상태에는 `--sf-outline-disabled`를 사용합니다. 다음은 입력란의 예입니다.

```css
--sf-input-field--border-color: var(--sf-outline);          /* 기본 상태 */
--sf-input-field--border-color: var(--sf-primary);          /* 호버 */
--sf-input-field--border-color: var(--sf-error);            /* 오류 */
--sf-input-field--border-color: var(--sf-outline-disabled);  /* 비활성 */
```

`--sf-primary-outline`, `--sf-error-outline` 등 `--sf-{role}-outline` 색상 경계선은 밝은 테마에서 톤 50, 어두운 테마에서 톤 60을 사용합니다.

토널 버튼과 채움형 입력란에는 경계선이 없습니다. 채움색, 항상 표시되는 레이블, 상태로 컨트롤을 식별할 수 있습니다.

컨트롤 경계선의 기본 대비는 밝은 테마 3.1:1, 어두운 테마 4.1:1로 기준인 3:1을 충족합니다. 더 뚜렷한 선이 필요하면 프로젝트 CSS에서 역할 하나를 바꿔 모든 컨트롤에 적용하세요.

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-outline: light-dark(var(--sf-neutral-50), var(--sf-neutral-60));
  }
}
```

## 비활성 상태

| 역할 | 용도 |
|:---|:---|
| `--sf-surface-disabled` | 비활성 요소의 채움 |
| `--sf-on-surface-disabled` | 비활성 요소의 텍스트와 아이콘 |
| `--sf-outline-disabled` | 비활성 요소의 경계선 |

비활성 상태에서는 모든 채움(`primary`, `primary-container` 등)이 `surface-disabled`로 바뀌고, 콘텐츠(`on-primary`, `on-primary-container` 등)는 `on-surface-disabled`로, 경계선은 `outline-disabled`로 바뀝니다.

적용 기준은 다음과 같습니다.

1. **비활성 상태가 선택 상태보다 우선합니다.** 체크된 체크박스, 선택된 라디오 버튼, 켜진 스위치는 보통 primary로 표시합니다. 조작할 수 없을 때는 비활성 색상이 우선해야 선택을 해제할 수 있는 요소와 구별됩니다.
2. **`--sf-surface-disabled`는 채움색입니다.** 12% 불투명도는 바탕에 적합하지만 글자를 읽기에는 부족합니다. 레이블과 기호에는 `--sf-on-surface-disabled`를 사용하세요.
3. **비활성 경계선은 활성 경계선보다 약하게 표시하되 형태를 유지합니다.** 테두리가 사라지면 컨트롤 자체를 식별하기 어렵습니다.

![품절된 상품의 버튼, 구매할 수 없는 장바구니 항목, 필수 입력 전 비활성화된 제출 버튼](/ko/guide/colour/assets/role-disable-usage.png){ratio=auto fit=contain}

비활성 컨트롤에는 WCAG의 대비 요건이 적용되지 않지만 Framework에서는 레이블을 읽을 수 있도록 밝은 테마에서 약 3.1:1, 어두운 테마에서 약 4.1:1을 유지합니다. 그래야 잠긴 체크박스에서도 체크 표시와 현재 값을 알아볼 수 있습니다.

## 보조 색상 역할

- **링크**에는 `--sf-link` 및 `-hover`, `-active`, `-visited`가 있습니다. 기본 링크에는 primary, 방문한 링크에는 tertiary의 톤을 사용합니다.
- **포커스**에는 링 색상 `--sf-focus`를 사용합니다. 밝은 테마에서는 `--sf-primary-50`, 어두운 테마에서는 `--sf-primary-90`을 사용하므로 primary 팔레트를 바꾸면 링도 함께 바뀝니다. 포커스 표시는 3:1의 대비가 필요해 불투명 색상을 사용합니다. 링 두께, 간격, 표시 방법은 [포커스](/ko/guide/size-and-type/focus/)를 참고하세요.
- **텍스트 강조**에는 `--sf-mark`를 사용합니다. 검색 일치나 표시할 구절에는 `yellow` 팔레트 톤 50을 불투명도 24%로 적용하고, 어두운 테마에서는 톤 90을 사용합니다.
- **코드**에는 `--sf-code`를 사용합니다. 코드 조각의 배경은 tertiary 계열의 반투명 색상입니다.

![이름 입력란의 포커스 링, 본문과 검색 결과에서 ‘설정’이 강조된 모습](/ko/guide/colour/assets/role-focus-mark-usage.png){ratio=auto fit=contain}

## 아이콘 색상의 세 가지 역할

아이콘은 옆의 텍스트와 함께 읽힙니다. 표면 위의 아이콘은 텍스트의 중요도와 상태에 따라 다음 세 역할 중 하나를 선택합니다.

| 역할 | 사용처 |
|:---|:---|
| `--sf-on-surface` | 제목, 메뉴 항목, 동작 버튼 등 텍스트와 동등한 의미를 전달하는 아이콘 |
| `--sf-on-surface-variant` | 드래그 손잡이, 닫기, 설정, 도움말, 정렬 화살표 등 도구 아이콘 |
| `--sf-on-surface-disabled` | 비활성 요소의 아이콘 |

색이 있는 컨트롤 안에서는 그 컨트롤의 텍스트 색을 따릅니다. 예를 들어 채움형 버튼에는 `--sf-on-primary`, 오류 입력란에는 `--sf-error`를 사용합니다. 컨트롤 밖에서 강조나 상태를 나타내는 아이콘에는 강조 텍스트와 마찬가지로 `--sf-primary`, `--sf-error` 같은 진한 역할을 사용합니다.

다음 역할은 의미 있는 아이콘에 사용하지 마세요.

- `--sf-on-surface-muted`는 의미 있는 그래픽에 필요한 대비가 부족합니다.
- `--sf-outline`, `--sf-outline-variant`, `--sf-outline-disabled`는 경계선 전용입니다. 아이콘에 적용하면 테마가 테두리를 변경할 때 아이콘 색까지 바뀝니다.

기본 아이콘은 주변 글자의 `currentColor`를 따릅니다. 프로젝트 마크업에서는 아이콘 자체나 상위 요소에 색상 유틸리티를 적용할 수 있습니다.

```html
<div class="my-card-actions color-on-surface-variant">…</div>
```

아이콘 규칙은 `sf.base` 레이어에 선언되므로 아이콘에 `color-*` 유틸리티가 적용됩니다. 컴포넌트 내부에서는 `--sf-icon--color`로 아이콘 색을 전달합니다. 이 내부 변수는 프로젝트에서 직접 설정하지 않습니다.

### 브랜드 마크와 인라인 SVG

헤더에 놓는 단색 로고도 같은 색상 규칙을 사용할 수 있습니다. `<svg>`나 그 하위 요소에 `fill-*`, `stroke-*` 유틸리티로 역할을 지정하세요. 강조 마크에는 `fill-primary`, 중립 마크에는 `fill-on-surface`를 사용하면 테마와 함께 색이 바뀝니다. [채움색](/ko/utilities/svg/svg-fill-color/)

```html
<a href="/" aria-label="홈으로">
  <svg class="svg-3 fill-primary" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

또는 SVG에 `fill="currentColor"`나 `stroke="currentColor"`를 지정하고 마크나 이를 감싼 링크에 `color-*` 유틸리티를 적용하세요. 마크가 텍스트 색상을 따릅니다.

여러 색으로 구성된 로고에는 고유한 브랜드 색상을 유지하고 두 테마에서 표면과의 대비를 확인하세요. 소셜 플랫폼의 브랜드 색상은 [브랜드 채움 유틸리티](/ko/utilities/svg/svg-fill-brand/)에서 제공합니다.

## 관련 문서

- [투명도](/ko/guide/colour/transparency/) — 역할의 불투명도 단계
- [전체 토큰 목록](/ko/guide/colour/all-tokens/) — 두 테마의 역할별 값
- [대비](/ko/guide/colour/contrast/) — 역할별 대비
- [포커스](/ko/guide/size-and-type/focus/) — 포커스 링
- [컴포넌트 공통 설정](/ko/guide/components/settings/) — `scheme`과 `status`
