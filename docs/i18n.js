/*!
 * KO/EN bilingual switch — dictionary overlay, zero network requests.
 *
 *   <script src="i18n.js" data-theme="light" data-slot=".topbar__inner" defer></script>
 *
 * Reads ?lang=en · writes <html lang="en" data-lang="en"> so hub-nav.js follows.
 * The KO/EN control sits in the page header (data-slot) and falls back to a fixed pill.
 * Dictionary keys are Korean strings exactly as rendered; values are the English edition.
 * Inline markup (<em>, <b>, <a>) is allowed in values.
 */
(function () {
  'use strict';

  var DICT = {
"# 1) 우측 AI 탭 → API 키 저장": "# 1) AI tab on the right → save the API key",
"# 2) PDF 업로드 (20MB 이하)": "# 2) upload a PDF (up to 20MB)",
"# 3) 디자인 생성 → 편집 → 코드 내보내기": "# 3) generate → edit → export code",
"# 또는 이 사이트의 ./studio.html": "# or ./studio.html on this site",
"# 실행": "# run",
"0.8배에서 살짝 넘겼다가(1.07) 제자리로. 작은 상태 변화에만 씁니다.": "From 0.8, overshooting slightly (1.07) and back. For small state changes only.",
"14px 아래에서 페이드 인. 카드·문단이 화면에 처음 들어올 때 한 번만 재생합니다.": "Fades in from 14px below. Plays once, when a card or paragraph first enters the screen.",
"17:16 · 고도 +6.7°": "17:16 · elevation +6.7°",
"18:10 · 고도 -0.1°": "18:10 · elevation -0.1°",
"18:55 · 고도 -5.8°": "18:55 · elevation -5.8°",
"19:34 · 고도 -10.7°": "19:34 · elevation -10.7°",
"401/429/5xx 상태별 안내, 20MB 제한, 잘못된 JSON 복구 안내.": "Per-status guidance for 401/429/5xx, the 20MB cap, and recovery from malformed JSON.",
"5색 스톱 + 글로우 2종 —": "Five colour stops + two glows —",
"5색 스톱 + 글로우 2종 — --sky 한 줄로 붙여넣기": "Five colour stops + two glows — one <code>--sky</code> line to paste",
"60fps 모션 프리셋": "60fps motion presets",
"CORS 3종": "3 CORS headers",
"CORS 3종 헤더": "The three CORS headers",
"CORS 헤더": "CORS headers",
"CSS 복사": "Copy CSS",
"Claude 웹세션 산출물을 정리한 공개 아카이브 · 원본 저장소 changgi/design-studio · 조명 레퍼런스 StarKnightt/golden-line · GitHub Pages(docs/)로 게시": "A public archive of Claude web-session output · original repository <code>changgi/design-studio</code> · lighting reference <code>StarKnightt/golden-line</code> · published with GitHub Pages (<code>docs/</code>)",
"Claude 웹세션 아카이브 · 디자인 도구 · 2026-12-06": "Claude web-session archive · design tooling · 2026-12-06",
"GitHub 저장소": "GitHub repository",
"HTML 또는 React 컴포넌트로 다운로드(Blob).": "Download as HTML or a React component (Blob).",
"PDF 20MB 이하 / 요구사항 문장": "PDF up to 20MB / a requirements sentence",
"PDF → 디자인": "PDF → design",
"PDF 제한": "PDF limit",
"PDF 한 장이,": "One PDF becomes",
"PDF 한 장이, 편집 가능한 디자인이 된다.": "One PDF becomes<br><span class=\"grad\">an editable design</span>.",
"PDF를 document 블록으로 그대로 전달 — 별도 텍스트 추출 없이 구조를 읽습니다.": "The PDF goes in as a document block — the structure is read without separate text extraction.",
"PDF를 올리면 디자인이 나오는 단일 HTML 스튜디오": "A single HTML studio that turns a PDF into a design",
"Pop — 배지·칩": "Pop — badge and chip",
"README 전문": "Full README",
"Rise — 등장": "Rise — entrance",
"Slide — 가로 등장": "Slide — sideways entrance",
"Stagger — 목록 3단": "Stagger — a list in three steps",
"Three.js 조명 레퍼런스 golden-line을 캔버스·CSS 프리셋으로": "The golden-line Three.js lighting reference, as canvas and CSS presets",
"localStorage(nak_api_key)만": "localStorage (nak_api_key) only",
"transform·opacity만 · prefers-reduced-motion 준수": "transform and opacity only · prefers-reduced-motion respected",
"x-api-key + anthropic-version + dangerous-direct-browser-access 3헤더.": "Three headers: x-api-key, anthropic-version and dangerous-direct-browser-access.",
"© 2026 송창기 · 공개 아카이브 저장소": "© 2026 Changgi Song · public archive repository",
"→ PDF 업로드 → 디자인 생성": "→ upload a PDF → generate the design",
"→ 우측 AI 탭에 API 키 입력 (localStorage)": "→ enter the API key in the AI tab on the right (localStorage)",
"⏸ 자동 재생": "⏸ Autoplay",
"└── README.md # CORS 3종 헤더 · 주의사항": "└── README.md               # the three CORS headers · caveats",
"├── design-studio-v2.html # 실행본 (1,871줄)": "├── design-studio-v2.html   # the running app (1,871 lines)",
"├── design-studio-v2.jsx # Artifacts/번들러용 동기화본": "├── design-studio-v2.jsx    # kept in sync for Artifacts/bundlers",
"▶ 재생": "▶ Play",
"값": "Value",
"강사 배정표를 읽어 강사마다 개별 출강 안내 페이지를 생성.": "Reads an instructor assignment sheet and builds an individual teaching brief for each instructor.",
"강사별 안내 생성": "Per-instructor briefs",
"같은 트랜지션에 70ms씩 늦춰 순서를 만듭니다. 목록·표 행에.": "The same transition, delayed 70ms each time, to make an order. For list and table rows.",
"개인 PC에서만 사용": "Use it on your own machine only",
"검증": "Verification",
"검증 통과": "checks passed",
"고도": "Elevation",
"골든 아워": "Golden hour",
"골든 아워에서 황혼까지, 절차적 하늘": "From golden hour to dusk, a procedural sky",
"골든 아워에서 황혼으로 가는 절차적 하늘 프리뷰": "Procedural sky preview from golden hour to dusk",
"공개 전 점검": "Pre-publish check",
"구조": "Structure",
"구조와 규모": "Structure and scale",
"그대로 붙여넣기": "Paste it as it is",
"글로우는 ::after의 mix-blend-mode:screen — 이미지 파일 없이 0KB입니다.": "The glow is <code>mix-blend-mode:screen</code> on <code>::after</code> — no image file, 0KB.",
"기능": "Features",
"내용": "Detail",
"단일 HTML (빌드 없음)": "Single HTML file (no build)",
"디자인 17선 A+": "Design-17 A+",
"디자인 JSON · HTML · React": "Design JSON · HTML · React",
"모션": "Motion",
"버전 v1.1.0 · 최종 갱신 2026-12-06": "Version v1.1.0 · last updated 2026-12-06",
"버전 v1.2.0 · 최종 갱신 2026-12-11": "Version v1.2.0 · last updated 2026-12-11",
"변경 이력": "Changelog",
"본문으로 건너뛰기": "Skip to content",
"브라우저 직접 호출": "Direct browser calls",
"브라우저로 design-studio-v2.html 열기": "Open design-studio-v2.html in a browser",
"브라우저에서 PDF를 올리면 문서 제목·본문·표·목록을 반영한 페이지/슬라이드 디자인(JSON 트리)을 만들어 줍니다. 요소를 옮기고 문구를 고친 뒤 HTML 또는 React 코드로 내려받습니다. 빌드 도구 없이 React 18과 Babel을 저장소에서 그대로 불러 씁니다.": "Upload a PDF in the browser and it builds a page and slide design (a JSON tree) that carries the document's title, body, tables and lists. Move elements, edit the copy, then download it as HTML or React code. No build tools — React 18 and Babel load from the repository itself.",
"블루 아워": "Blue hour",
"사용자 키": "your key",
"상태 코드별": "Per status code",
"생성·편집·내보내기": "Generate, edit, export",
"선셋": "Sunset",
"송창기": "Changgi Song",
"송창기 · Archive": "Changgi Song · Archive",
"스튜디오 열기": "Open the studio",
"시각": "Time",
"실무 시나리오": "Use case",
"실행": "Run",
"실행 안내": "Run guide",
"열고, 키 넣고, 생성": "Open it, add a key, generate",
"오류 설계": "Error design",
"왼쪽 20px에서 들어옵니다. 진행바·토스트처럼 방향이 있는 요소에.": "Enters from 20px to the left. For elements with a direction, like a progress bar or a toast.",
"요소 복제·순서 이동, 텍스트·미디어 교체, 이미지·영상·오디오 업로드, JSON 직접 수정.": "Duplicate or reorder elements, swap text and media, upload images, video or audio, and edit the JSON directly.",
"원본 세션 29/29 통과": "29/29 checks from the original session passed",
"의존성": "Dependencies",
"이 페이지는 docs/의 정적 쇼케이스입니다. 저장소를 클론한 뒤 위 03 / GET STARTED의 명령과 README.md 절차를 그대로 따르면 됩니다.": "This page is the static showcase in <code>docs/</code>. Clone the repository, then follow the commands under <b>03 / GET STARTED</b> above and the steps in <code>README.md</code>.",
"이미지 파일 없이 그라데이션만": "Gradients only, no image files",
"입력": "Input",
"자동 재생은 화면에 보일 때만 돌고, prefers-reduced-motion 환경에서는 처음부터 멈춰 있습니다.": "Autoplay runs only while the stage is on screen, and starts out paused where <b>prefers-reduced-motion</b> is set.",
"저장소 · 문서": "Repository · docs",
"절차적 · 이미지 0KB": "Procedural · 0KB of images",
"제품군": "Product family",
"조명": "Lighting",
"조명 프리셋": "Lighting presets",
"주요 섹션": "Main sections",
"줄 HTML": "lines of HTML",
"출력": "Output",
"출처 · 고지": "Sources · notices",
"코드 내보내기": "Code export",
"키 저장": "Key storage",
"태양 고도 · 시간": "Sun elevation · time",
"태양 고도 하나로 하늘 5색·글로우·산 실루엣을 매 프레임 계산합니다. 프리셋을 누르거나 타임라인을 끌어 보세요.": "A single sun elevation drives five sky colours, the glow and the mountain silhouette, every frame. Pick a preset or drag the timeline.",
"토큰 7개와 --sky 한 줄이면 같은 하늘이 됩니다. 프리셋을 바꾸면 코드도 같이 바뀝니다.": "Seven tokens and one <code>--sky</code> line give you the same sky. Change the preset and the code changes with it.",
"특징": "At a glance",
"파일 안에 실제 API 키는 없습니다. 입력한 키는 브라우저 localStorage에만 저장되고 다른 곳으로 전송되지 않습니다. 공용 PC나 공개 호스팅에 올려 쓰지 마세요 — 외부 공개 시에는 서버 프록시로 키를 옮겨야 합니다. public 저장소입니다.": "No real API key is in the file. The key you enter is stored only in the browser's <code>localStorage</code> and is not sent anywhere else. Do not use it on a shared PC or a public host — if you publish it, the key has to move to a server proxy first. This is a <b>public</b> repository.",
"편집 가능한 디자인": "an editable design",
"편집 탭": "Edit tab",
"편집기": "Editor",
"포트폴리오": "Portfolio",
"포트폴리오 허브": "Portfolio hub",
"아키텍처": "Architecture",
"아키텍처 문서": "Architecture notes",
"한 줄로 붙여넣기": "one line to paste",
"한 파일 안에서 끝나는 디자인 파이프라인": "A design pipeline that fits in one file",
"항목": "Item",
"헤더": "Header",
"현재 프리셋 · 실시간 갱신": "Current preset · updates live",
"현재 프리셋의 CSS 그라데이션 코드": "CSS gradient code for the current preset",
"형태": "Form",
"황혼": "Dusk",
/* 2026-12-15 첫 화면·실측·처리 위치·밝은 종이 추가 */
"실측": "Measured",
"처리 위치": "Where it runs",
"밝은 종이": "Light paper",
"어두운 화면": "Dark screen",
"교육·보고 자료를 만드는 담당자 · 디자인 도구 · 2026-12": "For the people who build training and report material · design tooling · 2026-12",
"빈 슬라이드에서 시작하지 않습니다.": "No one starts from a blank slide here.",
"PDF 한 장": "One PDF",
"이면 초안이 섭니다.": "is enough to raise a draft.",
"강사 배정표·교재·공고 PDF를 올리면 제목·본문·표·목록을 읽어 페이지·슬라이드 초안(JSON)을 만듭니다. 문구와 순서는 화면에서 고치고 HTML 또는 React 코드로 내려받습니다. 설치·빌드·서버 없이 파일 하나로 돕니다.": "Drop in a trainer schedule, a handout or a notice PDF and it reads headings, body text, tables and lists to build a page or slide draft (JSON). Wording and order are edited on screen, then downloaded as HTML or React. One file — no install, no build, no server.",
"지금 하는 방식과 이 도구를 쓴 뒤의 방식": "The way it is done now, and the way it goes with this tool",
"지금": "Today",
"빈 슬라이드에 제목과 표를 처음부터 얹는다": "titles and tables go onto a blank slide by hand",
"여기서는": "Here",
"PDF를 올리면 구조를 읽어 초안이 선다": "the PDF is read for structure and a draft stands up",
"고칠 때마다 파일을 다시 만들어 내려받는다": "every fix means rebuilding and downloading the file",
"화면에서 문구와 순서를 바로 고친다": "wording and order are fixed on screen",
"결과가 문서 파일 하나로만 남는다": "the result stays a single document file",
"HTML·React 코드로 내려받는다": "the result comes out as HTML or React",
"수작업 소요 시간은 재지 않았습니다 — 위 비교는 과정 비교이고, 잰 숫자는": "Manual work time was not measured — the rows above compare steps; measured numbers live in",
"01 / 실측": "01 / MEASURED",
"에만 적었습니다.": "only.",
"줄 · 단일 HTML 파일": "lines · one HTML file",
"PDF 상한": "PDF ceiling",
"교차 출처 요청": "Cross-origin requests",
"원본 점검 항목": "Source checks",
"잰 것만 숫자로": "Only what was measured",
"표본과 조건, 한계를 같이 적습니다": "Sample, conditions and limits sit next to every number",
"항목 · 표본/조건": "Item · sample/conditions",
"측정값": "Measured",
"한계 · 가정": "Limit · assumption",
"원본 세션 점검": "Source session checks",
"표본 · 2026-12-06 원본 대화에서 세운 점검 항목 29개": "Sample · the 29 checks set in the 2026-12-06 source conversation",
"한계": "Limit",
"· 작성자 본인이 점검한 항목이고 외부 감사가 아닙니다": "· checked by the author, not an outside audit",
"첫 화면 전송량": "First-screen transfer",
"조건 · 1920×1080, 캐시 없음, 2026-12-15 서울 1회 / 허브 스크립트 포함": "Conditions · 1920×1080, cold cache, one run in Seoul on 2026-12-15 / hub script included",
"35.9KB · 요청 3건": "35.9KB · 3 requests",
"· 회선과 지역에 따라 달라지고, 여러 번 재지 않았습니다": "· varies by line and region; not run repeatedly",
"같은 조건 · 문서에 걸린 모든 요청을 셈": "Same conditions · every request the document makes, counted",
"1건 · hub-nav.js": "1 · hub-nav.js",
"가정": "Assumption",
"· 광고·추적·폰트 CDN은 0건이고, 하나 남은 요청은 포트폴리오 허브 내비게이션입니다": "· no ads, trackers or font CDNs; the one remaining request is the portfolio hub navigation",
"좁은 화면 가로 넘침": "Narrow-screen overflow",
"조건 · 390×844 한 기기": "Conditions · one 390×844 device",
"· 여러 단말의 글꼴 크기·확대 설정은 재지 않았습니다": "· font sizes and zoom settings on other devices were not measured",
"표본 · 실행본 코드의 상한 상수": "Sample · the ceiling constant in the running code",
"· 스캔 이미지 PDF의 구조 인식 품질은 재지 않았습니다": "· structure reading on scanned-image PDFs was not measured",
"키 저장 위치": "Where the key sits",
"표본 · 실행본 코드의 저장 경로": "Sample · the storage path in the running code",
"localStorage 1곳": "localStorage, one place",
"· 공용 PC에서는 쓴 뒤 직접 지워야 합니다": "· on a shared PC you have to clear it yourself",
"측정일 2026-12-15 · Chromium 헤드리스 · 서울 · 캐시 없음. 위 표에": "Measured 2026-12-15 · headless Chromium · Seoul · cold cache. The table holds no",
"모델이 만든 결과의 품질은 없습니다": "figure for the quality of what the model produces",
"— 모델 호출은 키를 넣은 사람의 계정에서 일어나고, 여기서 잰 것은 화면과 파일의 값입니다.": "— the model call runs on the account that holds the key; what is measured here are screen and file values.",
"02 / 처리 위치": "02 / WHERE IT RUNS",
"무엇이 PC 안에서 끝나고, 무엇이 밖으로 나가는가": "What finishes on this PC, and what leaves it",
"0바이트와 외부 1건을 나눠 적습니다": "Zero bytes, kept apart from the one external call",
"PC 안에서 끝남 · 전송 0바이트": "Finishes on this PC · 0 bytes sent",
"PDF 읽기": "Reading the PDF",
"파일을 문서 블록으로 바꾸는 일은 브라우저 안에서만": "turning the file into document blocks stays in the browser",
"편집": "Editing",
"요소 이동·문구 교체·미디어 업로드": "moving elements, replacing wording, uploading media",
"내보내기": "Export",
"HTML·React 파일을 Blob으로 내려받기": "HTML or React downloaded as a Blob",
"키 보관": "Key storage",
"브라우저 저장소 한 곳, 서버 저장 없음": "one browser store, nothing saved on a server",
"밖으로 나가는 것": "What leaves",
"모델 호출": "Model call",
"디자인을 만드는 1건이 api.anthropic.com 으로 나갑니다": "the one call that builds the design goes to api.anthropic.com",
"키": "Key",
"사용자가 넣은 키가 그 요청 헤더에 붙습니다": "the key you entered rides in that request header",
"중계 서버": "Relay server",
"없음 — 개발자 서버를 거치지 않습니다": "none — no server of the author's is involved",
"망분리·인터넷 없는 PC에서는 생성 단계가 동작하지 않습니다.": "On an air-gapped PC with no internet the generation step does not work.",
"읽기·편집·내보내기만으로는 이 도구의 목적을 이루지 못해, 이 페이지를 「망분리 대응」이라고 적지 않습니다. 로컬 모델(Ollama·vLLM 같은 OpenAI 호환 엔드포인트)로 돌리려면 실행본의 callAPI 주소를 그곳으로 바꿔야 하고, 그 교체는 아직 하지 않았습니다.": "Reading, editing and exporting alone do not meet the purpose of the tool, so this page does not call itself “air-gap ready”. Running it on a local model (an OpenAI-compatible endpoint such as Ollama or vLLM) means changing the callAPI address in the running app; that swap has not been made.",
"내보내기 정확도": "Export accuracy",
"표본 · 3단 중첩에 문구 12개를 가진 합성 디자인 트리 / 조건 · 실행본 toHTML 1회": "Sample · a synthetic design tree with 12 strings nested three levels deep / conditions · one toHTML run in the running app",
"12/12 · 0.3ms": "12/12 · 0.3ms",
"· 문구가 남는지만 셈습니다. 모델이 만든 실제 디자인으로는 재지 않았습니다": "· only whether the wording survives was counted; it was not run on a design the model produced",
"내보낸 파일": "Exported file",
"바깥 자원 참조 0건 — 서체도 시스템 서체로 떨어집니다": "zero references to outside resources — fonts fall back to the system stack",
"이 페이지는 docs 폴더의 정적 쇼케이스입니다. 저장소를 클론한 뒤 위 05 / GET STARTED 명령과 README.md 절차를 그대로 따르면 됩니다.": "This page is the static showcase in the docs folder. Clone the repository and follow the 05 / GET STARTED commands above and the README.md steps.",
};
  var RULES = [["^⏸ 자동 재생$", "g", "⏸ Autoplay"], ["^▶ 자동 재생$", "g", "▶ Autoplay"], ["^복사됨 ✓$", "g", "Copied ✓"], ["^절차적 하늘 프리뷰 — (.+?), 태양 고도 (.+)$", "g", "Procedural sky preview — $1, sun elevation $2"], ["^(\\d{2}:\\d{2}) · 태양 고도 ([+-]?[\\d.]+°)$", "g", "$1 · sun elevation $2"], ["^(\\d{2}:\\d{2}) · 고도 ([+-]?[\\d.]+°)$", "g", "$1 · elevation $2"], ["^\\s*· 태양 고도\\s*$", "g", " · sun elevation "], ["^접힌 상태$", "g", "collapsed"]];
  var TITLE_EN = "NAK Design Studio v2.0 — a single HTML studio that turns a PDF into a design";
  var META_EN = {"description": "A browser-based design studio that runs from one file (design-studio-v2.html): PDF to page/slide design JSON, editing, and HTML/React export, with golden-hour to dusk procedural lighting presets, 60fps motion presets (copy-ready CSS) and the three CORS headers.", "og:title": "NAK Design Studio v2.0 — a single HTML studio that turns a PDF into a design", "og:description": "A browser-based design studio that runs from one file (design-studio-v2.html): PDF to page/slide design JSON, editing, and HTML/React export, with golden-hour to dusk procedural lighting presets, 60fps motion presets (copy-ready CSS) and the three CORS headers.", "twitter:title": "NAK Design Studio v2.0 — a single HTML studio that turns a PDF into a design", "twitter:description": "A browser-based design studio that runs from one file (design-studio-v2.html): PDF to page/slide design JSON, editing, and HTML/React export, with golden-hour to dusk procedural lighting presets, 60fps motion presets (copy-ready CSS) and the three CORS headers.", "og:image:alt": "NAK Design Studio v2.0 — a single HTML studio that turns a PDF into a design"};
  var SITE_CSS = "";

  var KO = /[\uac00-\ud7af]/;
  var KO_G = /[\uac00-\ud7af]/g;
  var script = document.currentScript || document.querySelector('script[src*="i18n.js"]');
  var ds = (script && script.dataset) || {};
  var theme = ds.theme || 'light';
  var slotSel = ds.slot || '';

  var params;
  try { params = new URLSearchParams(location.search); } catch (e) { params = null; }

  /* ── 접속 환경 자동 언어 (2026-12-08) ──────────────────────────────────────
     우선순위: ① ?lang=ko|en  ② KO|EN 을 직접 눌러 저장한 localStorage  ③ 자동 판별.
     시간대가 Asia/Seoul 이거나 브라우저 언어가 ko* 이면 한국어, 그 외(해외 시간대 +
     비한국어 브라우저)면 영어. 외부 네트워크 요청 없음 — Intl·localStorage 만 쓴다. */
  var LKEY = 'ls-lang:' + (location.pathname.split('/')[1] || 'root');
  var qLang = '', savedLang = '';
  try { qLang = String((params && params.get('lang')) || '').toLowerCase(); } catch (e) { qLang = ''; }
  try { savedLang = String(localStorage.getItem(LKEY) || '').toLowerCase(); } catch (e) { savedLang = ''; }

  function autoLang() {
    try {
      var tz = '';
      try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { tz = ''; }
      var nl = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
      if (tz === 'Asia/Seoul' || nl.indexOf('ko') === 0) return 'ko';
    } catch (e) { /* noop */ }
    return 'en';
  }

  var LANG = (qLang === 'ko' || qLang === 'en') ? qLang
           : (savedLang === 'ko' || savedLang === 'en') ? savedLang
           : autoLang();
  var isEN = LANG === 'en';

  /* 자동으로 정한 언어도 주소에 반영한다 — 일부 앱 스크립트가 ?lang= 을 직접 읽어
     데이터 라벨·영문 스냅샷을 고르기 때문(예: regional-balance-finder·semi-dashboard).
     방문 기록을 늘리지 않도록 replaceState 로만 바꾼다. */
  if (!qLang) {
    try {
      var u0 = new URL(location.href);
      u0.searchParams.set('lang', LANG);
      history.replaceState(null, '', u0.pathname + (u0.search || '') + u0.hash);
    } catch (e) { /* noop */ }
  }

  /* KO|EN 을 직접 누르면 그 선택을 저장한다 — 해외에서도 한국어로 고정되고 다음 방문에도 유지된다 */
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('.ls a[lang], #lang-switch a[lang]') : null;
    if (!a) return;
    var v = String(a.getAttribute('hreflang') || a.getAttribute('lang') || '').toLowerCase();
    if (v !== 'ko' && v !== 'en') return;
    try { localStorage.setItem(LKEY, v); } catch (e) { /* noop */ }
  }, true);

  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  function lookup(s) {
    var k = norm(s);
    if (!k || !KO.test(k)) return null;
    return Object.prototype.hasOwnProperty.call(DICT, k) ? DICT[k] : null;
  }

  /* Dynamic strings (counts, dates, numbers) — an ordered rule list per site. */
  /* 억원 → KRW with a readable magnitude (437억원 → KRW 43.7bn, 74,000억원 → KRW 7.4tn). */
  function eok(n) {
    if (!isFinite(n)) return null;
    var v, u;
    if (n >= 10000) { v = n / 10000; u = 'tn'; }
    else if (n >= 10) { v = n / 10; u = 'bn'; }
    else { v = n * 100; u = 'm'; }
    var d = v >= 100 ? 0 : 1;
    return 'KRW ' + v.toFixed(d).replace(/\.0$/, '') + u;
  }

  function ruleify(s) {
    if (!KO.test(s)) return null;
    var out = s;
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i], fmt = r[3] || '';
      try {
        if (fmt === 'eok') {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), function (m, g1) {
            var t = eok(parseFloat(String(g1).replace(/,/g, '')));
            return t == null ? m : t;
          });
        } else {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), r[2]);
        }
      } catch (e) { /* noop */ }
    }
    /* Accept a partial rule pass when most of the Korean is gone — the echo of a
       user's own query (?q=진료기록부) legitimately stays in Korean. */
    if (out === s) return null;
    var before = (s.match(KO_G) || []).length, after = (out.match(KO_G) || []).length;
    return !after || after <= before * 0.4 ? out : null;
  }

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'aria-description'];

  function applyAttrs(root) {
    var els = root.querySelectorAll('[placeholder],[aria-label],[title],[alt],[aria-description]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      for (var j = 0; j < ATTRS.length; j++) {
        var a = ATTRS[j], v = el.getAttribute(a);
        if (!v || !KO.test(v)) continue;
        var t = lookup(v) || ruleify(v);
        if (t != null) el.setAttribute(a, t);
      }
    }
  }

  /* A text node inside <pre>/<code> can hold several lines; translate line by line so the
     terminal layout and its indentation survive. */
  function applyLines(n) {
    var raw = n.nodeValue;
    if (raw.indexOf('\n') < 0) return null;
    var lines = raw.split('\n'), hit = false;
    for (var i = 0; i < lines.length; i++) {
      var m = lines[i].match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!m || !KO.test(m[2])) continue;
      var t = lookup(m[2]) || ruleify(m[2]);
      if (t != null) { lines[i] = m[1] + t + m[3]; hit = true; }
    }
    return hit ? lines.join('\n') : null;
  }

  function applyTextNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var jobs = [], n, t, r;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || !KO.test(n.nodeValue)) continue;
      t = lookup(n.nodeValue);
      if (t != null) { jobs.push([n, t, 1]); continue; }
      var pl = applyLines(n);
      if (pl != null) { jobs.push([n, pl, 0]); continue; }
      r = ruleify(n.nodeValue);
      if (r != null) jobs.push([n, r, 0]);
    }
    for (var i = 0; i < jobs.length; i++) {
      if (!jobs[i][2]) { jobs[i][0].nodeValue = jobs[i][1]; continue; }
      var raw = jobs[i][0].nodeValue;
      var lead = (raw.match(/^\s*/) || [''])[0];
      var trail = (raw.match(/\s*$/) || [''])[0];
      jobs[i][0].nodeValue = lead + jobs[i][1] + trail;
    }
  }

  /* Block pass: a sentence split by inline markup (<b>, <br>, <em>) is matched whole.
     Interactive or media descendants are never replaced unless the EN edition carries
     its own <a> markup, so links, buttons, images and players keep working. */
  var BLOCK_SEL = 'h1,h2,h3,h4,h5,h6,p,li,td,th,summary,figcaption,dt,dd,blockquote,caption,label,div,strong,em,b,small';
  var GUARD = 'a,button,input,select,textarea,img,svg,video,iframe,audio,[role="button"],[onclick]';

  function applyBlocks(root) {
    var els = root.querySelectorAll(BLOCK_SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.children.length) continue;
      if (!KO.test(el.textContent)) continue;
      var t = lookup(el.innerText) || lookup(el.textContent);
      if (t == null) continue;
      if (el.querySelector(GUARD) && t.indexOf('<a ') === -1 && t.indexOf('<button') === -1) continue;
      el.innerHTML = t;
    }
  }

  function setMeta() {
    if (!isEN) return;
    if (TITLE_EN && document.title !== TITLE_EN) document.title = TITLE_EN;
    for (var k in META_EN) {
      if (!Object.prototype.hasOwnProperty.call(META_EN, k)) continue;
      var el = document.querySelector('meta[name="' + k + '"],meta[property="' + k + '"]');
      if (el) el.setAttribute('content', META_EN[k]);
    }
  }

  function applyAll() {
    applyBlocks(document.body);
    applyTextNodes(document.body);
    applyAttrs(document.body);
    setMeta();
    document.documentElement.lang = 'en';
    document.documentElement.setAttribute('data-lang', 'en');
  }

  /* ── KO/EN control — header slot, fixed pill as fallback ─────────────────── */
  var CSS = '' +
    '.ls{--ls-line:rgba(127,127,127,.42);--ls-hover:rgba(127,127,127,.14);--ls-on:rgba(127,127,127,.20);' +
    '--ls-ink:#0f172a;color:var(--ls-ink);' +
    'display:inline-flex;align-items:center;gap:0;flex:0 0 auto;padding:2px;border:1px solid var(--ls-line);' +
    'border-radius:999px;font:800 12px/1 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;' +
    'letter-spacing:.04em;vertical-align:middle}' +
    '.ls[data-ink="light"]{--ls-ink:#f5f7fa;--ls-line:rgba(255,255,255,.30);--ls-hover:rgba(255,255,255,.12);--ls-on:rgba(255,255,255,.18)}' +
    '.ls a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 10px;' +
    'border-radius:999px;color:var(--ls-ink);text-decoration:none;transition:background-color .18s,color .18s}' +
    '.ls a:hover{background:var(--ls-hover)}' +
    '.ls a:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '.ls a[aria-current="true"]{background:var(--ls-on);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px}' +
    '.ls-sep{width:1px;height:14px;background:var(--ls-line)}' +
    '.ls .ls-d{display:contents}' +
    '.ls .ls-m{display:none}' +
    '@media (max-width:640px){.ls .ls-d{display:none}.ls .ls-m{display:inline-flex}}' +
    '#ls-fixed{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    'background:rgba(18,22,30,.86);color:#f8fafc;--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.32);' +
    '--ls-hover:rgba(255,255,255,.14);--ls-on:rgba(255,255,255,.22);' +
    '-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '#ls-fixed[data-inv="1"]{background:rgba(255,255,255,.92);color:#0f172a;--ls-ink:#0f172a;' +
    '--ls-line:rgba(15,23,42,.18);--ls-hover:rgba(15,23,42,.06);--ls-on:rgba(15,23,42,.12)}' +
    '@media print{.ls,#ls-fixed{display:none}}';

  function hrefFor(lang) {
    var u;
    try { u = new URL(location.href); } catch (e) { return lang === 'en' ? '?lang=en' : '?'; }
    /* KO 도 ?lang=ko 로 남긴다 — 해외 접속자가 링크를 복사·북마크해도 한국어로 고정된다 */
    u.searchParams.set('lang', lang === 'en' ? 'en' : 'ko');
    return u.pathname + (u.search || '') + u.hash;
  }

  function esc(s) { return String(s).replace(/"/g, '%22').replace(/</g, '%3C'); }

  function buildSwitch() {
    if (document.getElementById('ls-fixed') || document.querySelector('.ls')) return;
    var st = document.createElement('style');
    st.textContent = CSS + SITE_CSS;
    document.head.appendChild(st);

    var box = document.createElement('div');
    box.className = 'ls';
    box.setAttribute('data-ink', ds.ink || 'dark');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', isEN ? 'Language' : 'Language / 언어');
    box.innerHTML =
      '<span class="ls-d">' +
      '<a href="' + esc(hrefFor('ko')) + '" lang="ko" hreflang="ko"' + (isEN ? '' : ' aria-current="true"') + '>KO</a>' +
      '<span class="ls-sep" aria-hidden="true"></span>' +
      '<a href="' + esc(hrefFor('en')) + '" lang="en" hreflang="en"' + (isEN ? ' aria-current="true"' : '') + '>EN</a>' +
      '</span>' +
      '<a class="ls-m" href="' + esc(hrefFor(isEN ? 'ko' : 'en')) + '" lang="' + (isEN ? 'ko' : 'en') + '"' +
      ' hreflang="' + (isEN ? 'ko' : 'en') + '" aria-label="' + (isEN ? 'View in Korean' : 'View in English') + '">' +
      (isEN ? 'KO' : 'EN') + '</a>';

    var host = null;
    if (slotSel) {
      try { host = document.querySelector(slotSel); } catch (e) { host = null; }
    }
    if (host) {
      host.appendChild(box);
    } else {
      box.id = 'ls-fixed';
      document.body.appendChild(box);
    }
  }

  function start() {
    if (isEN) applyAll();
    buildSwitch();
    if (!isEN) return;
    // dynamic content (React views, hub-nav, tab panels) — re-apply as it appears
    var pending = false;
    var obs = new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; applyAll(); }, 60);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function boot() {
    var delay = Number(ds.delay || 0);
    if (ds.when === 'load') setTimeout(start, delay || 150);
    else start();
  }
  if (document.readyState === 'complete') boot();
  else if (ds.when === 'load') window.addEventListener('load', boot);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
