# deckode

> Slides that developers and LLMs can both write.

**deck + code = decode.** Markdown을 해독해 슬라이드로 만드는 엔진입니다.

> [!NOTE]
> 설계 단계입니다. 아직 엔진 코드가 없으며, 설계는 확정이 아닌 초안입니다.

## 왜 만드나

Slidev도 reveal.js도 theme을 만들기가 어렵습니다. Marp는 CSS 파일 하나로 theme을 만들 수 있지만, 레이아웃을 검증하거나 넘친 내용을 찾아 주는 기능은 찾지 못했습니다. deckode는 세 가지를 함께 제공하려 합니다.

- **Markdown만 작성:** 사람도 LLM도 정해진 레이아웃을 골라 내용만 채웁니다.
- **자동 검사:** 잘못된 레이아웃과 넘친 내용을 원본 위치와 함께 알려 줍니다.
- **CSS만으로 theme 교체:** 내용과 엔진 코드는 건드리지 않습니다.

**성공 기준(초안):** 같은 Markdown에 theme CSS만 바꿔 끼워도 모든 기본 레이아웃이 검사를 통과한다.

## 문서

| 알고 싶은 것 | 파일 |
|---|---|
| 만들 기능과 진행 상태 | [spec/features.yaml](spec/features.yaml) |
| 설계 결정과 이유 | [spec/decisions.yaml](spec/decisions.yaml) |
| 기술 스택 | [spec/stack.yaml](spec/stack.yaml) |
| 전체 구조, 언어와 파일 형식 | [docs/architecture.md](docs/architecture.md) |
| 세부 설계안 | [docs/design/](docs/design/README.md) |
| 경쟁 도구 비교 | [docs/competitors.md](docs/competitors.md) |
| 피해야 할 실수 | [docs/anti-patterns.md](docs/anti-patterns.md) |
| 코딩 에이전트용 안내 | [AGENTS.md](AGENTS.md) |

문서나 `spec/`을 고친 뒤에는 `npm run check:spec`으로 확인합니다.
