# Astro + SCSS Design System Project

Astro의 컴포넌트 기반 아키텍처와 SCSS의 강력한 프리셋 시스템을 활용하여 구축된 모던 웹 프로젝트입니다. 전역 프리픽스, 디자인 토큰(Palette, Space), 그리고 크로스 브라우징 자동화 환경이 설정되어 있습니다.


## Tech Stack & 개발 환경

- **Framework:** Astro
- **Styling:** SCSS (Sass), PostCSS
- **Compiler/Bundler:** Vite & Rolldown
- **CSS Automation:** Autoprefixer (구형 Safari 및 iOS 브라우저 벤더 프리픽스 자동 지원)

---

## 폴더 구조

프로젝트의 전역 스타일 및 디자인 토큰은 `src/styles/` 폴더에서 체계적으로 관리됩니다.

```text
src/styles/
├── common/
│   ├── _base.scss       # 기본 스타일
│   ├── _layout.scss     # 레이아웃 스타일
│   └── _reset.scss      # 초기화 스타일
├── component/
│   └── _button.scss     # 버튼 컴포넌트
├── config/
│   └── _variables.scss  # 전역 변수 정의
├── mixins/
│   ├── _colors.scss     # 컬러 관련 믹스인
│   ├── _sizes.scss      # 사이즈(여백) 관련 믹스인
│   └── _typography.scss # 폰트 사이즈 관련 믹스인
├── theme/
│   ├── _dark.scss       # 다크 모드 CSS 변수
│   └── _light.scss      # 라이트 모드 CSS 변수
├── token/
│   ├── _colors.scss     # 컬러 토큰
│   ├── _components.scss # 컴포넌트 레벨 토큰
│   ├── _theme.scss      # 테마 컬러 토큰
│   └── _typography.scss # 자간, 행간, 폰트 두께 토큰
├── utilities/
│   └── _sizes.scss      # 여백 유틸 클래스
│
├── common.scss          # 사이트 전역 기본 스타일 빌드 메인
├── ds.scss              # 디자인 시스템 컴포넌트/토큰 빌드 메인
└── _pg.scss             # 플레이그라운드/샘플 페이지 전용 임시 스타일
```

---

## 샘플 페이지 안내

프로젝트에 구현된 버튼 디자인 시스템의 명세와 인스턴스들을 확인할 수 있는 샘플 페이지가 준비되어 있습니다.

### 버튼 컴포넌트
- **페이지 경로**: http://localhost:4321/components/button
- **주요 구현 기능**:
  - **Color (컬러 테마)**: Primary, Secondary, Success, Error, Warning, Neutral 등 6가지 시맨틱 컬러 토큰 전환 및 테스트
  - **Variant (스타일 유형)**: 기본 Text 타입부터 실체형 Filled, 선형 Outlined 스타일 프리셋 실시간 변경
  - **Size (크기 스케일)**: xs(Extra Small)부터 xl(Extra Large)까지 총 5단계의 규격화된 크기 유틸리티 클래스 검증
  - **State (상태 제어)**: Default, Hover, Focus, Active, Disabled 등 브라우저 의존적 상태를 data-state 속성과 CSS 변수(--#{$prefix}button-*) 기반으로 강제 조작 및 시각적 피드백 확인 가능한 통합 플레이그라운드 환경 제공

---

## 시작하기

1. 의존성 패키지 설치
```bash
npm install
```

2. 로컬 개발 서버 실행
```bash
npm run dev
```

3. 프로덕션 빌드
```bash
npm run build
```
