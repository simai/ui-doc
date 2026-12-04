---
title: "관리자 화면"
description: "admin 세트는 SIMAI Framework에 관리자 메뉴와 페이지 셸, 알림, 백그라운드 작업 표시기를 추가합니다."
---

# 관리자 화면

`admin` 세트는 관리 UI를 구성합니다. 관리자 메뉴 `<sf-admin-menu>`는 탐색 포트를 통한 애플리케이션 응답을 바탕으로 섹션 레일과 섹션 열, 검색, 즐겨찾기, 알림, 프로필을 표시합니다. 페이지 셸 `<sf-admin-shell>`, 알림 목록 `<sf-admin-notifications>`, 백그라운드 작업 표시기 `<sf-admin-activity>`는 세트 사이트 [admin.simai.io](https://admin.simai.io/)에 설명되어 있습니다.

## 연결

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

관리 화면에서 표와 레코드 카드는 `view` 세트가 렌더링합니다. 이 기능이 필요한 페이지에는 두 세트를 모두 지정합니다. `data-sf-sets="admin view"`

## 문서

- [관리자 메뉴](/ko/sets/admin/admin-menu/) — 애플리케이션 응답을 기준으로 관리 UI의 섹션 레일과 섹션 열, 검색, 즐겨찾기, 알림, 프로필을 표시합니다.

## 세트 릴리스

아래 정보는 `@simai-studio/sets` 릴리스 카탈로그와 세트 명세를 바탕으로 합니다.

- 버전: **1.2.3**. 2026년 11월 27일에 배포된 `admin-dfdf718c8ae4` 릴리스입니다. SIMAI Framework `ui-4f5678e8c0ed`(Core `>=1.67.0`)를 기반으로 빌드했습니다.
- 컴포넌트: `sf-admin-menu` 1.17.2, `sf-admin-shell` 1.0.1 (프리뷰), `sf-admin-notifications` 1.0.0 (프리뷰), `sf-admin-activity` 1.0.0 (프리뷰)
- npm 패키지: `@simai-studio/admin`, 페이지에 지정할 값: `data-sf-sets="admin"`
- 라이선스: Pro. 소규모 사업자와 비상업적 이용자에게 무료이며, 그 외에는 SIMAI 상업용 라이선스가 필요합니다.
- [admin.simai.io 세트 사이트](https://admin.simai.io/)
