---
title: "간격과 안쪽 여백"
description: "이웃 요소의 관계에 맞는 간격을 선택하고, 블록과 컨트롤의 안쪽 여백을 계산합니다."
---

# 간격과 안쪽 여백

인터페이스에서 빈 공간은 두 가지 역할을 합니다. **간격**은 이웃한 두 요소가 얼마나 밀접하게 관련되어 있는지 보여 줍니다. **안쪽 여백**은 콘텐츠와 컨테이너 가장자리 사이에 공간을 확보합니다. 이 문서에서는 두 용도에 맞는 척도와 규칙을 설명합니다.

## 간격 척도

모든 간격은 하나의 반응형 척도 `--sf-space-*`를 따릅니다. `0`, `1/4`, `1/3`, `1/2`, `1`…`8`의 단계 표기는 [상대적 단계](/ko/guide/size-and-type/scales/#상대적-단계)에서 설명한 것과 같습니다. 기본 간격인 `1`단계는 기본 글자 크기와 비슷합니다.

| 단계 | 모바일 | 데스크톱 |
|:---|---:|---:|
| `--sf-space-1/4` | 4 px | 4 px |
| `--sf-space-1/2` | 8 px | 12 px |
| `--sf-space-1` | 12 px | 16 px |
| `--sf-space-2` | 16 px | 20 px |
| `--sf-space-3` | 16 px | 24 px |
| `--sf-space-4` | 24 px | 32 px |
| `--sf-space-8` | 48 px | 80 px |

전체 값은 [간격 값](/ko/guide/size-and-type/spacing-scale/)에서 확인할 수 있습니다. 여백과 간격 유틸리티(`p-*`, `m-*`, `gap-*`, `space-y-*`)도 이 척도를 사용합니다. 예를 들어 `gap-2`는 `gap: var(--sf-space-2)`입니다. 문법은 [유틸리티 이름 규칙](/ko/guide/utilities/naming/)과 [값](/ko/guide/utilities/values/)을 참고하세요.

- `--sf-space-*` 위에 별도의 숫자 척도를 만들면 프로젝트에서 두 척도의 값을 일일이 맞춰야 합니다.

## 부모 요소에서 간격 정하기

컴포넌트는 **자체 바깥 여백을 기본값으로 두지 않습니다**. 간격은 이웃한 두 요소 사이의 관계에 따라 달라집니다. 같은 카드라도 피드 안에 놓일 때와 사이드 패널에 놓일 때 필요한 간격이 다르므로 카드를 배치하는 쪽에서 간격을 정합니다.

인접한 콘텐츠의 관계에 따라 다음 역할을 선택합니다.

| 토큰 | 역할 | 관계 | `lg` 미만 | `lg` 이상 |
|:---|:---|:---|---:|---:|
| `--sf-content--space-text` | `text` | 일반적인 텍스트 흐름 | 12px | 16px |
| `--sf-content--space-related` | `related` | 한 블록 안에서 밀접하게 관련된 요소 | 16px | 20px |
| `--sf-content--space-block` | `block` | 같은 섹션 안의 독립된 블록 | 16px | 24px |
| `--sf-content--space-section` | `section` | 새 섹션의 시작 | 24px | 32px |

간격을 선택하는 기준은 다음과 같습니다.

- 텍스트 다음에 텍스트가 이어지면 `--sf-content--space-text`를 사용합니다.
- 한 블록 안에서 레이블, 컨트롤, 설명을 묶을 때는 `--sf-content--space-related`를 사용합니다.
- 표, 알림, 예제, 카드처럼 독립된 블록끼리 이웃하면 `--sf-content--space-block`을 사용합니다.
- 새로운 주제의 섹션을 시작하면 `--sf-content--space-section`을 사용합니다.

각 역할은 `--sf-space-*` 척도의 한 단계에 대응합니다. 기본 설정에서는 그 단계의 유틸리티로 같은 간격을 지정할 수 있습니다.

| 역할 | 척도 단계 | 간격 유틸리티 |
|:---|:---|:---|
| `text` | `--sf-space-1` | `gap-1` |
| `related` | `--sf-space-2` | `gap-2` |
| `block` | `--sf-space-3` | `gap-3` |
| `section` | `--sf-space-4` | `gap-4` |

예를 들어 한 섹션에서 독립된 블록을 세로로 나열하려면 `flex flex-col gap-3`을 사용합니다. 프로젝트에서 역할 값을 재정의하면 단계 값을 직접 읽는 유틸리티에는 변경이 반영되지 않습니다. 이때는 아래 예처럼 CSS에서 역할 토큰으로 간격을 지정합니다.

간격은 **두 요소 사이에 한 번만** 적용합니다. 앞 블록의 아래쪽 여백과 다음 블록의 위쪽 여백을 더하지 않습니다.

다음 글 본문에서는 뒤에 오는 요소의 위쪽 여백만으로 간격을 지정합니다.

```css
.article-flow > :where(p, ul, ol) + :where(p, ul, ol) {
    margin-top: var(--sf-content--space-text);
}

.article-flow > [data-content-block] + [data-content-block] {
    margin-top: var(--sf-content--space-block);
}

.article-flow > :where(p, ul, ol, [data-content-block]) + :where(h2, h3, h4, h5, h6) {
    margin-top: var(--sf-content--space-section);
}
```

위 선택자는 프로젝트에서 정의한 예시입니다. Framework가 특정 래퍼 클래스를 요구하지는 않습니다.

## 텍스트 흐름

일반 HTML 마크업에는 Framework가 다음 간격을 적용합니다.

- 단락, 목록, 표, 인용문 아래에는 `--sf-text--space-bottom`(텍스트 간격)이 적용됩니다.
- `h2`–`h6` 제목 위에는 `--sf-heading--space-top`(섹션 간격), 아래에는 `--sf-heading--space-bottom`(텍스트 간격)이 적용됩니다.
- `h1`은 대개 페이지 맨 앞에 오므로 위쪽 여백이 없습니다.

제목 앞에는 섹션 간격을 두고 뒤에는 텍스트 간격을 두므로 제목과 본문이 한 그룹으로 보입니다.

이 변수들은 [부모 요소에서 간격 정하기](#부모-요소에서-간격-정하기)에 설명한 역할을 참조합니다. 프로젝트에서 역할 값을 바꾸면 텍스트 흐름도 함께 바뀝니다.

- `--sf-text--space-bottom`은 `--sf-content--space-text`를 참조합니다.
- `--sf-heading--space-top`은 `--sf-content--space-section`을 참조합니다.
- `--sf-heading--space-bottom`은 `--sf-content--space-text`를 참조합니다.
- `--sf-heading--margin`은 호환성을 위해 유지하는 `--sf-heading--space-top`의 다른 이름입니다.

독립된 블록 사이에는 제목용 변수 대신 `--sf-content--space-*`를 사용합니다. 클래스 없는 텍스트에 코어가 적용하는 스타일은 [기본 텍스트](/ko/guide/size-and-type/default-text/)를 참고하세요.

## 자주 하는 실수

- 모든 컴포넌트에 같은 `margin-bottom`을 지정하지 마세요.
- 블록 요소가 이웃할 때마다 제목용 간격을 적용하지 마세요.
- 이웃 요소와의 거리를 조정하려고 자식 컴포넌트의 내부 간격을 바꾸지 마세요.

## 블록 안쪽 여백

카드나 패널의 안쪽 여백은 모서리 반경과 같은 단계에서 선택합니다. 블록을 중첩할 때는 안쪽으로 들어갈 때마다 한 단계씩 낮춥니다. [중첩 블록의 여백과 반경](/ko/guide/size-and-type/borders-and-radii/#중첩-블록의-여백과-반경)에서 두 값을 조합하는 방법을 설명합니다.

## 컨트롤 안쪽 여백과 공통 정렬축

컨트롤 내부의 여백은 크기 척도를 따릅니다([구성 요소에도 같은 단계 적용](/ko/guide/size-and-type/size-ladder/#구성-요소에도-같은-단계-적용)). 가로 안쪽 여백에는 `--sf-ui-S--space-x`, 이미지와 레이블 사이에는 `--sf-ui-S--text-space-x`를 사용합니다. 세로 여백은 밀도에 따라 달라집니다.

세로 안쪽 여백을 계산할 때는 **테두리 두께를 뺍니다**.

```text
세로 안쪽 여백 = (H − L) / 2 − 테두리 두께
```

높이 40px인 컨트롤의 구성은 위에서부터 `1 + 7 + 24 + 7 + 1`입니다. 각각 테두리, 여백, 텍스트 줄, 여백, 테두리입니다. 대신 콘텐츠를 `L − 2`로 줄이면 컨트롤 안의 이미지가 다른 곳의 같은 이미지보다 2px 작아집니다.

**관련 요소는 공통 축에 맞춥니다.** 입력 필드와 열린 목록, 레이블과 컨트롤, 행과 그 위의 제목을 정확히 정렬합니다. 패널 안에 목록이 있는 경우처럼 컨테이너 자체에 안쪽 여백이나 테두리가 있으면 콘텐츠 쪽에서 이를 보정합니다.

```text
안쪽 여백 = 이웃 요소의 여백 + 이웃 요소의 테두리 두께 − 컨테이너의 여백
```

이렇게 하면 드롭다운 항목의 이미지가 필드 안의 이미지와 같은 위치에서 시작하고, 레이블의 시작점은 필드 값의 시작점과 일치합니다. 체크 표시는 필드 화살표와 같은 축에 놓입니다. 위치를 측정할 때는 버튼 외곽이 아니라 안쪽 기호를 기준으로 합니다.

## 관련 문서

- [구성 요소에도 같은 단계 적용](/ko/guide/size-and-type/size-ladder/#구성-요소에도-같은-단계-적용) — 컨트롤 내부 요소의 치수
- [중첩 블록의 여백과 반경](/ko/guide/size-and-type/borders-and-radii/#중첩-블록의-여백과-반경) — 중첩 깊이에 따른 안쪽 여백과 반경
- [유틸리티 이름 규칙](/ko/guide/utilities/naming/)과 [값](/ko/guide/utilities/values/) — 여백과 간격 유틸리티
- [간격 값](/ko/guide/size-and-type/spacing-scale/) — 좁은 화면과 넓은 화면에서의 전체 `--sf-space-*` 값
- [간격 유틸리티](/ko/utilities/grid-and-flexbox-utilities/gap/) — 카탈로그의 `gap-*` 유틸리티
