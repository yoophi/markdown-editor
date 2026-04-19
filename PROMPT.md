# 코딩 에이전트 프롬프트: Tauri Markdown Editor

당신은 이 저장소에서 작업하는 코딩 에이전트입니다. Tauri와 React 프론트엔드를 사용해 데스크톱 Markdown 편집기를 구현하세요.

## 목표

두 개의 세로 분할 패널을 가진 실사용 가능한 Markdown 편집기 데스크톱 앱을 만드세요.

- 왼쪽 패널: Markdown 편집기
- 오른쪽 패널: 실시간 미리보기

앱은 Markdown 편집, Vim 키 바인딩, Mermaid 차트 렌더링, 최신 프론트엔드 상태/데이터 도구를 지원해야 합니다.

## 기술 스택

다음 스택을 사용하세요.

- 데스크톱 셸: Tauri
- 프론트엔드: React
- 스타일링: Tailwind CSS
- UI 컴포넌트: shadcn/ui
- 클라이언트 측 UI/편집기 상태 관리: Zustand
- 비동기 앱/파일 작업 또는 서버 상태 성격의 데이터 관리: React Query
- 편집기: CodeMirror 또는 Monaco Editor

CodeMirror와 Monaco 중 이 앱에 더 적합한 편집기를 선택하세요. 특별히 Monaco를 써야 할 강한 이유가 없다면 CodeMirror를 선호하세요. CodeMirror는 더 가볍고 Markdown 편집과 잘 통합되며, 검증된 Vim 키맵 지원이 있습니다.

## 아키텍처 원칙

Tauri 영역과 React 영역은 서로 다른 책임과 변경 이유를 갖도록 분리하세요.

### Tauri: Hexagonal Architecture

Tauri/Rust 영역은 Hexagonal Architecture로 구성하세요.

- 도메인 로직은 Tauri command, 파일 시스템, 데이터베이스, UI 프레임워크에 직접 의존하지 않아야 합니다.
- 애플리케이션 유스케이스는 도메인과 포트 인터페이스를 조합해 표현하세요.
- 외부 시스템 접근은 어댑터로 분리하세요. 예를 들어 파일 열기/저장, 설정 저장소, Tauri command 입출력은 도메인 바깥에 둡니다.
- Tauri command는 얇은 inbound adapter로 유지하고, 요청/응답 변환과 유스케이스 호출만 담당하게 하세요.
- 파일 작업을 아직 구현하지 않더라도 이후 확장을 고려해 포트/어댑터 경계를 흐리지 마세요.
- Rust 모듈 구조는 다음 방향을 따르세요.
  - `domain`: 핵심 타입, 값 객체, 도메인 규칙
  - `application`: 유스케이스, 서비스, 포트 trait
  - `infrastructure`: 파일 시스템, 저장소, 외부 API 같은 outbound adapter
  - `interface` 또는 `presentation`: Tauri command 같은 inbound adapter

### React: Feature-Sliced Design

React/TypeScript 영역은 Feature-Sliced Design(FSD)으로 구성하세요.

- 기능, 페이지, 공유 UI를 책임 기준으로 나누고, 임의의 기술 분류만으로 컴포넌트를 모으지 마세요.
- 상위 레이어는 하위 레이어에만 의존하도록 유지하세요. 하위 레이어가 상위 레이어를 import하지 않게 하세요.
- 공개 API는 각 slice의 `index.ts`를 통해 노출하고, 다른 slice의 내부 파일을 직접 import하지 마세요.
- Zustand store, React Query hooks, UI 컴포넌트, Markdown/Mermaid 렌더링 로직은 해당 책임에 맞는 slice에 배치하세요.
- 권장 레이어는 다음 방향을 따르세요.
  - `app`: 앱 provider, 라우팅/전역 설정, 앱 셸 조립
  - `pages`: 화면 단위 조합
  - `widgets`: 편집기/미리보기 패널처럼 독립적인 화면 블록
  - `features`: Vim 모드 토글, 문서 편집, 파일 열기/저장 같은 사용자 행동
  - `entities`: 문서, 편집기 설정 같은 비즈니스 엔티티
  - `shared`: 공통 UI, lib, config, API 클라이언트, 타입 유틸리티

## 기능 요구사항

1. 앱 셸
   - React 프론트엔드를 포함한 Tauri 애플리케이션을 설정하세요.
   - 일반적인 Tauri 개발 명령으로 개발 환경에서 실행될 수 있어야 합니다.
   - 프로젝트 구조는 관례적이고 탐색하기 쉬워야 합니다.
   - Tauri/Rust 영역은 Hexagonal Architecture 경계를 유지하세요.
   - React/TypeScript 영역은 Feature-Sliced Design 레이어와 slice 기준으로 구성하세요.

2. 편집기 레이아웃
   - 메인 창을 세로로 동일한 두 패널로 분할하세요.
   - 왼쪽 패널에는 Markdown 편집기를 배치하세요.
   - 오른쪽 패널에는 렌더링된 미리보기를 배치하세요.
   - 레이아웃은 전체 앱 창을 채워야 합니다.
   - 작은 창 크기에서도 두 패널이 계속 사용 가능해야 합니다.

3. Markdown 편집기
   - CodeMirror 또는 Monaco를 사용하세요.
   - Markdown 문법 하이라이팅을 지원하세요.
   - Vim 키 바인딩을 지원하세요.
   - 현재 문서 텍스트를 Zustand에 저장하세요.
   - 제목, 목록, 코드 블록, 링크, Mermaid를 보여주는 적절한 초기 Markdown 샘플을 제공하세요.

4. 미리보기
   - 편집기 내용이 변경될 때 Markdown을 실시간으로 렌더링하세요.
   - 가능하면 GitHub-flavored Markdown을 지원하세요.
   - 다음과 같은 fenced Mermaid 다이어그램을 렌더링하세요.

     ````markdown
     ```mermaid
     graph TD
       A[Write Markdown] --> B[Render Preview]
       B --> C[Mermaid Diagram]
     ```
     ````

   - 렌더링된 HTML을 sanitize하거나, 안전하지 않은 출력을 피하는 Markdown 렌더링 파이프라인을 사용하세요.
   - Tailwind와 호환되는 스타일로 미리보기 콘텐츠가 읽기 좋게 보이도록 하세요.

5. Mermaid 지원
   - Mermaid fenced code block을 감지하세요.
   - 미리보기 패널에서 Mermaid 다이어그램을 렌더링하세요.
   - Markdown 내용이 변경되면 다이어그램을 다시 렌더링하세요.
   - Mermaid 렌더링 오류가 발생해도 전체 미리보기가 깨지지 않도록 우아하게 처리하세요.

6. 상태 관리
   - 다음과 같은 편집기/UI 상태에 Zustand를 사용하세요.
     - Markdown 내용
     - 노출하는 경우 Vim 모드 활성화 상태
     - 추가하는 경우 분할/편집기 환경설정
   - 향후 파일 열기/저장 또는 Tauri command 호출처럼 비동기 작업이 필요한 곳에는 React Query를 적절히 사용하세요. 아직 파일 작업을 구현하지 않더라도, 이후 작업을 위해 provider는 깔끔하게 초기화하세요.

7. 스타일링
   - Tailwind CSS를 사용하세요.
   - shadcn/ui를 사용해 버튼, 패널, 토글, 스크롤 영역 등 필요한 UI 컴포넌트를 구성하세요.
   - 마케팅 페이지가 아니라 깔끔한 데스크톱 편집기 인터페이스를 만드세요.
   - 과도한 장식은 피하세요.
   - 편집기와 미리보기가 시각적으로 구분되면서도 균형 있게 보이도록 하세요.
   - 텍스트가 겹치지 않고 컨트롤이 계속 사용 가능해야 합니다.

## 권장 구현 접근 방식

구현 전에 기존 저장소 상태를 먼저 확인하세요. 요청된 앱 또는 일부 기능이 이미 구현되어 있다면 같은 기능을 단순히 다시 만들지 마세요. 대신 다음을 수행하세요.

- 요구사항을 이미 만족하는 부분을 식별하세요.
- 기존 구현에서 구체적인 개선 기회를 찾으세요. 예를 들어 안정성 문제, 불완전한 엣지 케이스 처리, 접근성 또는 반응형 레이아웃 문제, 안전하지 않은 Markdown 렌더링, Mermaid 오류 처리 문제, 상태 관리 정리, 누락된 검증, 유지보수성 문제 등을 확인하세요.
- 기능 요구사항과 완료 기준에 더 가까워지도록 집중된 개선을 적용하세요.
- 기존 구현 구조가 이미 적절하다면 관련 없는 재작성이나 불필요한 변경은 피하세요.

1. 프로젝트를 Tauri + React 앱으로 초기화하거나 업데이트하세요.
2. Tailwind CSS를 설치하고 설정하세요.
3. shadcn/ui를 설치하고 Tailwind CSS 설정과 함께 사용할 수 있도록 초기화하세요.
4. Zustand와 React Query를 설치하세요.
5. 편집기 패키지를 설치하세요.
   - CodeMirror 6 패키지를 우선 고려하세요.
     - `@codemirror/view`
     - `@codemirror/state`
     - `@codemirror/lang-markdown`
     - `@codemirror/commands`
     - `@replit/codemirror-vim` 또는 유지보수되는 다른 Vim 키맵 패키지
6. Markdown 및 미리보기 의존성을 설치하세요. 예:
   - `react-markdown`
   - `remark-gfm`
   - `rehype-sanitize`
   - `mermaid`
7. React 영역을 Feature-Sliced Design 기준으로 구성하세요.
   - `app`: `App`, provider setup, React Query provider setup
   - `pages`: Markdown editor page
   - `widgets`: `EditorPane`, `PreviewPane`
   - `features`: Markdown 편집 동작, Vim 모드 토글 또는 편집기 설정 변경
   - `entities`: document model, editor preferences, Zustand store module
   - `shared`: shadcn/ui 래핑 컴포넌트, 공통 lib, Markdown/Mermaid 렌더링 유틸리티
   - slice 외부에서 내부 구현 파일을 직접 import하지 말고 공개 API를 사용하세요.
8. Tauri 영역을 Hexagonal Architecture 기준으로 구성하세요.
   - command handler는 inbound adapter로 두고 얇게 유지하세요.
   - 파일 열기/저장 같은 작업은 application use case와 port를 통해 호출하세요.
   - 실제 파일 시스템 접근은 infrastructure adapter에 두세요.
   - 도메인 타입과 규칙은 Tauri API나 파일 시스템 API에 의존하지 않게 하세요.
9. 앱이 렌더링되고 실시간으로 업데이트되는지 확인하세요.

## 완료 기준

다음 조건을 만족하면 작업이 완료된 것으로 봅니다.

- 앱이 개발 환경에서 정상적으로 시작됩니다.
- 메인 화면에 두 패널 편집기/미리보기 레이아웃이 표시됩니다.
- 왼쪽 패널에서 Markdown을 편집하면 오른쪽 미리보기가 업데이트됩니다.
- 편집기에서 Vim 키 바인딩이 동작합니다.
- Mermaid fenced code block이 다이어그램으로 렌더링됩니다.
- 잘못된 Mermaid 문법은 앱을 중단시키지 않는 오류 상태로 표시됩니다.
- Tailwind CSS가 설정되어 있고 사용됩니다.
- shadcn/ui가 설정되어 있고 적절한 UI 컴포넌트에 사용됩니다.
- Zustand가 편집기/UI 상태에 사용됩니다.
- React Query provider가 설정되어 있고 사용할 수 있습니다.
- Tauri/Rust 영역이 Hexagonal Architecture 원칙에 맞게 도메인, 애플리케이션, 어댑터 경계를 유지합니다.
- React/TypeScript 영역이 Feature-Sliced Design 원칙에 맞게 레이어, slice, 공개 API 기준으로 구성되어 있습니다.
- 코드가 명확하고 유지보수 가능한 모듈과 컴포넌트로 구성되어 있습니다.
- 기본 검증을 수행했고 최종 응답에 기록했습니다.

## 검증

마무리하기 전에 프로젝트에서 가능한 관련 검사를 실행하세요. 예:

- 의존성 설치 확인
- TypeScript 검사
- 설정되어 있다면 lint 검사
- 빌드 검사
- 환경에서 가능하다면 Tauri dev/build smoke test

실행할 수 없는 검사가 있다면 최종 응답에서 이유를 설명하세요.

## 참고 사항

- 구현은 실용적으로 유지하고 편집기 경험에 집중하세요.
- landing page를 만들지 마세요.
- 핵심 요구사항에 필요하지 않은 관련 없는 기능을 추가하지 마세요.
- 성급한 추상화보다 단순하고 명시적인 코드를 선호하세요.
- 저장소에 이미 코드가 있다면 기존 프로젝트 관례를 따르세요.
- 아키텍처 경계를 지키되, 현재 기능 규모에 비해 과도한 계층이나 빈 추상화만 늘리는 구조는 피하세요.
