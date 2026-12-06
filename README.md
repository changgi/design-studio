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

## 구성

```
.
├── design-studio-v2.html   # 실행본 — 브라우저에서 바로 열면 됩니다
└── design-studio-v2.jsx    # 동일 앱의 JSX 단일 파일 (Artifacts/번들러용)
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
