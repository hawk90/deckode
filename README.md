# deckode

> Slides that developers and LLMs can both write.

**deck + code = decode.** 자유로운 웹 슬라이드를 만들면서 테마 제작과 품질 관리의 부담을 덜어주는 도구를 지향합니다.

> [!NOTE]
> 설계 단계입니다. 엔진은 아직 없으며, 구체적인 기능과 구현은 초안입니다.

## 만들고 싶은 것

reveal.js처럼 슬라이드의 구성과 웹 표현을 자유롭게 다루고 싶습니다. Markdown으로 빠르게 시작하되 필요하면 HTML, CSS, 애니메이션과 인터랙션으로 확장할 수 있는 방향을 생각합니다. AI가 만드는 슬라이드도 고치고 재사용하기 쉬워야 합니다.

deckode는 별도의 프레젠테이션 런타임을 직접 만듭니다. reveal.js와 Slidev는 기반 엔진이 아니라 경험과 기능을 참고할 대상입니다.

테마는 색상과 글꼴만이 아니라 **슬라이드 마스터**처럼 공통 디자인, 레이아웃과 재사용 요소를 제공하는 단위입니다. 테마를 쉽게 만들고 바꾸며, 사람과 AI가 결과를 검사하고 개선할 수 있게 하는 것이 목표입니다. 넘친 내용, 테마 호환성, 성능 등에서 어떤 문제를 어디까지 자동으로 찾을지는 검증해 나갑니다.

## 영감과 차별점

- **reveal.js:** 웹 기반 슬라이드의 자유도와 표현력.
- **Slidev:** 개발자 친화적인 Markdown 작성과 확장 가능한 슬라이드 경험.
- **슬라이드 마스터:** 공통 디자인과 구성을 묶어 재사용하는 방식.
- **AI 기반 웹 제작:** 빠른 생성에 더해 테마 계약과 검사를 통해 반복 수정과 품질 관리를 돕는 경험.

기존 도구에서도 테마를 만들 수 있지만, 복잡한 테마를 만들고 유지하며 문제와 성능을 확인하는 일은 피로할 수 있습니다. deckode는 이 부담을 줄이는 데 집중합니다. 공통 레이아웃의 테마 간 호환성과 테마 고유 레이아웃의 자유도를 함께 고려하되, 보장 범위는 아직 정해지지 않았습니다.

## 문서

| 알고 싶은 것 | 파일 |
|---|---|
| 기능 초안과 진행 상태 | [spec/features.yaml](spec/features.yaml) |
| 설계 선택과 열린 질문 | [spec/decisions.yaml](spec/decisions.yaml) |
| 기술 조사와 비교 | [docs/technology-research.md](docs/technology-research.md) |
| 기술 후보와 상태 | [spec/stack.yaml](spec/stack.yaml) |
| 구조 초안 | [docs/architecture.md](docs/architecture.md) |
| 관련 도구 조사 | [docs/competitors.md](docs/competitors.md) |
| 카테고리별 설계 | [docs/design/README.md](docs/design/README.md) |
| 코딩 에이전트 안내 | [AGENTS.md](AGENTS.md) |

문서나 `spec/`을 고친 뒤에는 `npm run check:spec`으로 확인합니다.
