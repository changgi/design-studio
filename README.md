# 🎨 NAK Design Studio v2.0 — 단일 HTML 디자인 스튜디오

> 🔗 **쇼케이스 사이트**: https://design-studio.archives.ai.kr/ · 저장소는 **public** 입니다.

**파일 하나(`design-studio-v2.html`)로 동작하는 브라우저 기반 디자인 스튜디오.** PDF를 올리면 그 내용을 읽어 웹 페이지·슬라이드 디자인(JSON 트리)을 생성하고, 편집한 뒤 HTML/React 코드로 내려받습니다.
React 18 + Babel(CDN)만 쓰고 빌드 도구가 필요 없습니다.

## 아카이브 정보

| 항목 | 내용 |
|---|---|
| 원본 | Claude 웹세션 「펜슬 같은 AI 디자인 도구 만들기」(Design Studio v2, 2026-02-16) |
| 세션 URL | https://claude.ai/chat/5c61c7cd-1cbc-45ae-a2c2-137101ae2b20 |
| 산출물 | `design-studio-v2.html`(1,871줄) + `design-studio-v2.jsx`(1,824줄, Claude Artifacts용 동기화본) |
| 아카이브 정리 | 2026-12-06 (스캔 0건, public) |
| 쇼케이스 갱신 | 2026-12-06 v1.1.0 — 골든 아워→황혼 조명 프리셋 + 60fps 모션 프리셋 추가, 디자인 17선 감사 **100.0 A+** |

## 쇼케이스의 조명·모션 프리셋 (v1.1.0)

`docs/index.html`(라이브 루트)에 디자이너가 바로 체험·복사하는 두 섹션을 넣었습니다. 외부 라이브러리·이미지 파일 없이 페이지 자체 코드로만 동작합니다.

### 04 / LIGHTING — 골든 아워 → 황혼

- **캔버스 절차적 하늘**: 태양 고도 하나(`t=0` 골든 아워 `+7.5°` → `t=1` 황혼 `-11.5°`)를 변수로 하늘 5색 스톱·지평선 글로우·산 실루엣 3겹·별·비네트를 매 프레임 계산합니다. 텍스처·이미지 0KB.
- **프리셋 4종**: 골든 아워(17:16)·선셋(18:10)·불루 아워(18:55)·황혼(19:34). 타임라인 슬라이더로 자유 이동.
- **자동 재생**: `requestAnimationFrame`, 화면에 보일 때(`IntersectionObserver`)만 실행. `prefers-reduced-motion: reduce`에서는 처음부터 정지 상태.
- **복사용 CSS**: 현재 프리셋의 토큰 7개(`--sky-0..4`·`--sun`·`--glow`)와 `--sky` 그라데이션, `::after` 글로우(`mix-blend-mode:screen`)를 실시간 생성해 `CSS 복사` 버튼으로 내려받습니다.
- 출처: `StarKnightt/golden-line`(Three.js 순수 코드 절차적 골든 아워→황혼 조명)의 방식을 2D 캔버스 + CSS 토큰으로 옮긴 것.

### 05 / MOTION 60FPS — 모션 프리셋 4종

| 프리셋 | 용도 | 구현 |
|---|---|---|
| Rise | 카드·문단 등장 | `translate3d(0,14px,0)` + `opacity`, 0.5s |
| Pop | 배지·칩 | `scale(.8→1.07→1)` + `opacity`, 0.52s |
| Slide | 진행바·토스트 | `translate3d(-20px,0,0)` + `opacity`, 0.46s |
| Stagger | 목록·표 행 | 같은 키프레임 + 70ms 단계 지연 |

- 전부 **`transform`/`opacity` 전용** — 레이아웃 재계산 없음(감사 ⑤ 레이아웃 트랜지션 0개).
- 카드마다 `▶ 재생`(키프레임 재시작)과 `CSS 복사`(`@media (prefers-reduced-motion: reduce)` 포함 스니펫)가 있습니다.
- 페이지 전체는 `@media (prefers-reduced-motion: reduce){ animation:none; transition:none }`을 유지합니다(감사 프로브: 애니메이션 53 → 0).

### 검증

- `design_17_audit.py` — 1920×1080·390×844 **100.0/100 A+** (넘침 0px·오류 0·터치 44px 31/31·대비 134/134·모션 15/15, 애니메이션 53 → 0).
- 390px에서 슬라이더·칩·버튼 전부 44px 이상, 코드 블록은 내부 스크롤로 페이지 가로 넘침 0.
- `ui-craft-harness` v1.2.1 (2026-12-07 재확인) — 라이브 루트 strict **core 6/6 · extended 9/9 · 100.0 A+**,
  실브라우저 1920×1080·390×844 콘솔 오류 0, 가로 넘침 0px (`scrollWidth = clientWidth = 390`).


## v2.1.0 — 스튜디오(studio.html) 접근성·디자인 감사 100.0 A+

2026-12-08, 스튜디오 실행본(`docs/studio.html` = `design-studio-v2.html`)이 디자인 17선 감사에서 **71.3 → 100.0 A+**(1920·390 실브라우저)로 올라갔습니다.

| 항목 | 이전 | 이후 | 수정 |
|---|---|---|---|
| ③ 타이포 위계 | 13.0 | 15.0 | 기본 랜딩 템플릿에 `교육과정` **H2**(32px) 추가 — H1 48 ≥ H2 32 ≥ H3 20 |
| ④ 푸터 | 8.0 | 15.0 | 기본 템플릿 푸터를 **3열**(기관 소개·바로가기 3링크·문의/출처) + `© … v2.1.0 · 최종 갱신` 으로 확장 |
| ⑤ 모션 | 8.0 | 15.0 | `prefers-reduced-motion`에서 애니메이션·트랜지션 완전 차단 + 캔버스 240ms 등장 모션(transform·opacity 전용) |
| ⑥ 터치 | 2.3 | 10.0 | 390px에서 모든 버튼·링크·입력 **44×44px**, 상단 바 가로 스크롤, 축소 미리보기 대신 실제 크기 + 팬 |
| ⑦ 명도 대비 | 5.0 | 10.0 | 캔버스 최상위 글자색을 어두운 잉크(`#1A1A1A`)로 상속, 활성 탭 파랑 `#58A6FF→#2F6DB5`, 브랜드 주황 `#E8573A→#C4452C`(흰 글자 4.5:1 이상) |

- 링크 요소는 캔버스에서도 실제 `<a href>`로 렌더합니다(편집 클릭은 그대로 `preventDefault`).
- `.jsx` 동기화본에도 같은 렌더·스타일 변경을 반영했습니다.

## 구성

```
.
├── design-studio-v2.html   # 실행본 — 브라우저에서 바로 열면 됩니다
├── design-studio-v2.jsx    # 동일 앱의 JSX 단일 파일 (Artifacts/번들러용)
└── docs/                   # GitHub Pages 공개 루트 (CNAME: design-studio.archives.ai.kr)
    ├── index.html          # 쇼케이스(라이브 https://design-studio.archives.ai.kr/)
    └── studio.html         # 스튜디오 실행본 복사
```

## 실행

1. `design-studio-v2.html`을 Chrome/Edge로 엽니다. (CDN에서 React·Babel을 받으므로 인터넷 필요)
2. 우측 **AI 탭 → API 키**에 Anthropic API 키를 넣고 저장합니다.
   - 키는 **브라우저 `localStorage`(`nak_api_key`)에만** 저장되고 다른 곳으로 전송되지 않습니다.
3. **PDF 업로드**(20MB 이하) 또는 요구사항 문장을 입력 → 디자인 생성.

## Anthropic API 직접 호출 — CORS 3종 헤더

브라우저에서 `api.anthropic.com`을 직접 부르기 위해 아래 3개 헤더가 필요합니다. 이 앱이 그것을 넣어 호출합니다.

```js
fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: {
    "x-api-key": apiKey,                                        // 1) 키
    "anthropic-version": "2023-06-01",                          // 2) API 버전
    "anthropic-dangerous-direct-browser-access": "true",        // 3) 브라우저 직접 호출 허용
    "content-type": "application/json",
  },
  body: JSON.stringify({ model, max_tokens, system, messages }),
});
```

PDF는 `{type:"document", source:{type:"base64", media_type:"application/pdf", data}}` 블록으로 그대로 전달됩니다(별도 텍스트 추출 불필요).

## 주요 기능

- **PDF → 디자인**: 문서 제목·본문·표·목록을 반영한 페이지/슬라이드 디자인 JSON 생성
- **강사별 출강 안내 자동 생성**: PDF의 강사 배정표를 읽어 강사마다 개별 안내 페이지 생성
- **편집기**: 요소 복제·순서 이동·텍스트/미디어 교체, 이미지·영상·오디오 업로드, 포맷팅, JSON 직접 수정
- **내보내기**: HTML, React 컴포넌트 코드로 다운로드(Blob)
- **상태 코드별 오류 표시**(401/429/5xx 등), 20MB 파일 제한, 잘못된 JSON 포맷 시 복구 안내
- 원본 세션 기준 **검증 항목 29/29 통과**

## 주의

- **API 키가 브라우저에 있습니다.** 개인 PC에서만 쓰고, 공용 PC나 배포된 웹 호스팅에 올려 쓰지 마세요. 외부 공개 시에는 서버 프록시로 키를 옮겨야 합니다(이 앱의 설계 범위 밖).
- 기관명·브랜딩이 「국가기록원 기록관리교육센터」 기준으로 되어 있습니다. 다른 조직에 쓰려면 `AI_SYS` 프롬프트와 테마 상수를 바꾸세요.

## 보안

- 커밋 전 전수 스캔 0건. 파일 안에 실제 API 키는 없습니다(입력값은 localStorage에만).
- `.env`·`private/`·키 패턴은 `.gitignore`로 차단.
