import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// NAK Design Studio v2.1.0 — 국가기록원 교육센터 AI 디자인 시스템
// ============================================================

const genId = (() => { let c = 0; return () => `n${Date.now()}-${c++}`; })();

// --- Component Palette ---
const PALETTE = [
  { type: "header", label: "헤더", icon: "🔝", ds: { padding: "16px 32px", background: "#1B3A5C", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }, dc: "헤더 영역", container: true },
  { type: "section", label: "섹션", icon: "📦", ds: { padding: "48px 32px" }, dc: "", container: true },
  { type: "card", label: "카드", icon: "🃏", ds: { padding: "24px", background: "#fff", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }, dc: "", container: true },
  { type: "div", label: "컨테이너", icon: "📐", ds: { padding: "16px" }, dc: "", container: true },
  { type: "text", label: "제목 H1", icon: "🔤", ds: { fontSize: "36px", fontWeight: "800" }, dc: "제목을 입력하세요", tag: "h1" },
  { type: "text", label: "제목 H2", icon: "🔡", ds: { fontSize: "24px", fontWeight: "700" }, dc: "소제목", tag: "h2" },
  { type: "text", label: "본문", icon: "✏️", ds: { fontSize: "16px", lineHeight: "1.6" }, dc: "텍스트를 입력하세요", tag: "p" },
  { type: "button", label: "버튼", icon: "🔘", ds: { padding: "12px 32px", background: "#C4452C", color: "#fff", border: "none", borderRadius: "8px", fontSize: "16px", fontWeight: "600", cursor: "pointer" }, dc: "버튼" },
  { type: "badge", label: "배지", icon: "🏷️", ds: { display: "inline-block", padding: "4px 12px", background: "#C4452C", color: "#fff", borderRadius: "20px", fontSize: "12px", fontWeight: "600" }, dc: "NEW" },
  { type: "link", label: "링크", icon: "🔗", ds: { color: "#2E5F8A", fontSize: "14px", textDecoration: "underline", cursor: "pointer" }, dc: "링크 텍스트", extra: { href: "", target: "_blank" } },
  { type: "nav", label: "네비게이션", icon: "🧭", ds: { display: "flex", gap: "24px" }, dc: "", container: true },
  { type: "footer", label: "푸터", icon: "🔚", ds: { padding: "32px", background: "#0F2440", color: "#fff", textAlign: "center" }, dc: "© 2026 국가기록원", container: true },
  { type: "img", label: "이미지", icon: "🖼️", ds: { width: "100%", height: "auto", maxHeight: "400px", borderRadius: "8px", objectFit: "cover" }, dc: "", extra: { src: "" } },
  { type: "video", label: "영상", icon: "🎬", ds: { width: "100%", maxWidth: "640px", borderRadius: "8px" }, dc: "", extra: { src: "", poster: "", autoplay: false, controls: true, loop: false, muted: false } },
  { type: "audio", label: "음악/오디오", icon: "🎵", ds: { width: "100%", maxWidth: "480px" }, dc: "", extra: { src: "", controls: true, loop: false, autoplay: false } },
  { type: "icon", label: "아이콘", icon: "⭐", ds: { fontSize: "48px", textAlign: "center", lineHeight: "1" }, dc: "⭐", extra: { iconType: "emoji" } },
];

// --- Templates ---
const TMPLS = {
  "landing": {
    n: "랜딩 페이지", i: "🏛️", d: "교육센터 메인",
    j: { type:"page",name:"LandingPage",id:"root",style:{background:"#FAFAF8",minHeight:"100vh"},children:[
      {type:"header",id:"hd",style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 32px",background:"#1B3A5C",color:"#fff"},children:[
        {type:"text",id:"logo",content:"🏛️ 국가기록원 기록관리교육센터",style:{fontSize:"18px",fontWeight:"700"}},
        {type:"nav",id:"nav",style:{display:"flex",gap:"24px"},children:[
          {type:"link",id:"l1",content:"교육과정",style:{color:"#F5E6D3"}},
          {type:"link",id:"l2",content:"교육일정",style:{color:"#F5E6D3"}},
          {type:"link",id:"l3",content:"자료실",style:{color:"#F5E6D3"}},
          {type:"link",id:"l4",content:"공지사항",style:{color:"#F5E6D3"}},
        ]},
      ]},
      {type:"section",id:"hero",style:{padding:"80px 32px",textAlign:"center",background:"linear-gradient(135deg,#1B3A5C 0%,#2E5F8A 100%)",color:"#fff"},children:[
        {type:"text",id:"ht",tag:"h1",content:"기록관리 전문인력 양성",style:{fontSize:"48px",fontWeight:"800",marginBottom:"16px",letterSpacing:"-1px"}},
        {type:"text",id:"hp",tag:"p",content:"체계적인 교육과정으로 기록관리 전문성을 높이세요",style:{fontSize:"20px",opacity:"0.85",maxWidth:"600px",margin:"0 auto"}},
        {type:"button",id:"hb",content:"교육과정 보기",style:{marginTop:"32px",padding:"16px 40px",background:"#C4452C",color:"#fff",border:"none",borderRadius:"8px",fontSize:"18px",fontWeight:"600",cursor:"pointer"}},
      ]},
      {type:"section",id:"feat",style:{padding:"64px 32px",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"32px",maxWidth:"1200px",margin:"0 auto"},children:[
        {type:"card",id:"c1",style:{padding:"32px",background:"#fff",borderRadius:"12px",boxShadow:"0 4px 12px rgba(0,0,0,0.08)",textAlign:"center"},children:[
          {type:"text",id:"c1i",content:"📚",style:{fontSize:"48px"}},
          {type:"text",id:"c1t",tag:"h3",content:"기록관리 기초과정",style:{fontSize:"20px",fontWeight:"700",margin:"16px 0 8px"}},
          {type:"text",id:"c1d",tag:"p",content:"기록관리의 기본 원리와 실무를 학습합니다",style:{color:"#6B6B6B",lineHeight:"1.5"}},
        ]},
        {type:"card",id:"c2",style:{padding:"32px",background:"#fff",borderRadius:"12px",boxShadow:"0 4px 12px rgba(0,0,0,0.08)",textAlign:"center"},children:[
          {type:"text",id:"c2i",content:"🖥️",style:{fontSize:"48px"}},
          {type:"text",id:"c2t",tag:"h3",content:"전자기록 관리과정",style:{fontSize:"20px",fontWeight:"700",margin:"16px 0 8px"}},
          {type:"text",id:"c2d",tag:"p",content:"전자기록 시스템 운영 및 관리 역량을 강화합니다",style:{color:"#6B6B6B",lineHeight:"1.5"}},
        ]},
        {type:"card",id:"c3",style:{padding:"32px",background:"#fff",borderRadius:"12px",boxShadow:"0 4px 12px rgba(0,0,0,0.08)",textAlign:"center"},children:[
          {type:"text",id:"c3i",content:"🤖",style:{fontSize:"48px"}},
          {type:"text",id:"c3t",tag:"h3",content:"AI 기록관리 과정",style:{fontSize:"20px",fontWeight:"700",margin:"16px 0 8px"}},
          {type:"text",id:"c3d",tag:"p",content:"AI를 활용한 차세대 기록관리 기법을 배웁니다",style:{color:"#6B6B6B",lineHeight:"1.5"}},
        ]},
      ]},
      {type:"footer",id:"ft",style:{padding:"32px",background:"#0F2440",color:"#fff",textAlign:"center"},children:[
        {type:"text",id:"ftt",content:"© 2026 국가기록원 기록관리교육센터",style:{opacity:"0.7",fontSize:"14px"}},
      ]},
    ]}
  },
  "mobile": {
    n: "모바일 앱", i: "📱", d: "모바일 앱 화면",
    j: {type:"phone-frame",name:"MobileApp",id:"root",style:{width:"375px",height:"812px",background:"#FAFAF8",borderRadius:"40px",overflow:"hidden",position:"relative"},children:[
      {type:"header",id:"mh",style:{padding:"60px 24px 20px",background:"linear-gradient(135deg,#1B3A5C,#2E5F8A)",color:"#fff"},children:[
        {type:"text",id:"mg",content:"안녕하세요, 교육생님 👋",style:{fontSize:"14px",opacity:"0.8"}},
        {type:"text",id:"mt",content:"오늘의 학습",style:{fontSize:"24px",fontWeight:"800",marginTop:"4px"}},
      ]},
      {type:"section",id:"mb",style:{padding:"20px 24px"},children:[
        {type:"card",id:"mc1",style:{padding:"20px",background:"linear-gradient(135deg,#C4452C,#FF7A5C)",borderRadius:"16px",color:"#fff",marginBottom:"16px"},children:[
          {type:"badge",id:"mbg",content:"진행중",style:{display:"inline-block",padding:"4px 10px",background:"rgba(255,255,255,0.25)",borderRadius:"12px",fontSize:"11px",fontWeight:"600"}},
          {type:"text",id:"mcn",tag:"h3",content:"AI 활용 기록관리 실무",style:{fontSize:"18px",fontWeight:"700",margin:"10px 0 6px"}},
          {type:"text",id:"mcd",content:"3/15 ~ 3/19 | 60% 완료",style:{fontSize:"13px",opacity:"0.85"}},
        ]},
        {type:"text",id:"mut",tag:"h4",content:"다가오는 교육",style:{fontSize:"16px",fontWeight:"700",marginBottom:"12px",marginTop:"8px"}},
        {type:"card",id:"mc2",style:{padding:"16px",background:"#fff",borderRadius:"12px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)",marginBottom:"10px"},children:[
          {type:"text",id:"mc2n",content:"📋 전자기록 관리 기초",style:{fontWeight:"600",fontSize:"14px"}},
          {type:"text",id:"mc2d",content:"3/22 (월) | 오전 10:00",style:{fontSize:"12px",color:"#9A9A9A",marginTop:"4px"}},
        ]},
        {type:"card",id:"mc3",style:{padding:"16px",background:"#fff",borderRadius:"12px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"},children:[
          {type:"text",id:"mc3n",content:"📝 기록물 평가·폐기 실무",style:{fontWeight:"600",fontSize:"14px"}},
          {type:"text",id:"mc3d",content:"4/5 (월) | 오전 10:00",style:{fontSize:"12px",color:"#9A9A9A",marginTop:"4px"}},
        ]},
      ]},
      {type:"nav",id:"mn",style:{position:"absolute",bottom:"0",left:"0",right:"0",display:"flex",justifyContent:"space-around",padding:"12px 0 28px",background:"#fff",borderTop:"1px solid #E0DDD8"},children:[
        {type:"text",id:"mn1",content:"🏠\n홈",style:{textAlign:"center",fontSize:"11px",color:"#1B3A5C",fontWeight:"600",whiteSpace:"pre-line"}},
        {type:"text",id:"mn2",content:"📅\n일정",style:{textAlign:"center",fontSize:"11px",color:"#9A9A9A",whiteSpace:"pre-line"}},
        {type:"text",id:"mn3",content:"📖\n학습",style:{textAlign:"center",fontSize:"11px",color:"#9A9A9A",whiteSpace:"pre-line"}},
        {type:"text",id:"mn4",content:"👤\n마이",style:{textAlign:"center",fontSize:"11px",color:"#9A9A9A",whiteSpace:"pre-line"}},
      ]},
    ]}
  },
  "dashboard": {
    n: "대시보드", i: "📊", d: "교육 관리",
    j: {type:"page",name:"Dashboard",id:"root",style:{display:"flex",minHeight:"100vh",background:"#F0EDE8"},children:[
      {type:"aside",id:"sb",style:{width:"240px",background:"#1B3A5C",color:"#fff",padding:"24px 0",flexShrink:"0"},children:[
        {type:"text",id:"sbl",content:"📋 교육관리시스템",style:{padding:"0 20px",fontSize:"15px",fontWeight:"700",marginBottom:"28px"}},
        {type:"link",id:"sb1",content:"📊 대시보드",style:{display:"block",padding:"11px 20px",background:"rgba(255,255,255,0.1)",color:"#fff",fontWeight:"600"}},
        {type:"link",id:"sb2",content:"📚 교육과정 관리",style:{display:"block",padding:"11px 20px",color:"rgba(255,255,255,0.6)"}},
        {type:"link",id:"sb3",content:"👥 수강생 관리",style:{display:"block",padding:"11px 20px",color:"rgba(255,255,255,0.6)"}},
        {type:"link",id:"sb4",content:"📝 평가 관리",style:{display:"block",padding:"11px 20px",color:"rgba(255,255,255,0.6)"}},
      ]},
      {type:"main",id:"dm",style:{flex:"1",padding:"28px"},children:[
        {type:"text",id:"dtt",tag:"h1",content:"교육 대시보드",style:{fontSize:"26px",fontWeight:"800",marginBottom:"24px"}},
        {type:"section",id:"dst",style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"14px",marginBottom:"28px"},children:[
          {type:"card",id:"s1",style:{padding:"20px",background:"#fff",borderRadius:"12px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"},children:[
            {type:"text",id:"s1l",content:"진행중 교육",style:{fontSize:"12px",color:"#6B6B6B"}},
            {type:"text",id:"s1v",content:"12",style:{fontSize:"32px",fontWeight:"800",color:"#1B3A5C"}},
          ]},
          {type:"card",id:"s2",style:{padding:"20px",background:"#fff",borderRadius:"12px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"},children:[
            {type:"text",id:"s2l",content:"수강생 수",style:{fontSize:"12px",color:"#6B6B6B"}},
            {type:"text",id:"s2v",content:"1,247",style:{fontSize:"32px",fontWeight:"800",color:"#C4452C"}},
          ]},
          {type:"card",id:"s3",style:{padding:"20px",background:"#fff",borderRadius:"12px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"},children:[
            {type:"text",id:"s3l",content:"수료율",style:{fontSize:"12px",color:"#6B6B6B"}},
            {type:"text",id:"s3v",content:"94.2%",style:{fontSize:"32px",fontWeight:"800",color:"#2D8A56"}},
          ]},
          {type:"card",id:"s4",style:{padding:"20px",background:"#fff",borderRadius:"12px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)"},children:[
            {type:"text",id:"s4l",content:"만족도",style:{fontSize:"12px",color:"#6B6B6B"}},
            {type:"text",id:"s4v",content:"4.8",style:{fontSize:"32px",fontWeight:"800",color:"#D4930D"}},
          ]},
        ]},
      ]},
    ]}
  },
  "form": {
    n: "수강신청 폼", i: "📝", d: "수강 신청",
    j: {type:"page",name:"EnrollForm",id:"root",style:{background:"#F0EDE8",minHeight:"100vh",display:"flex",justifyContent:"center",padding:"48px 24px"},children:[
      {type:"card",id:"fc",style:{width:"100%",maxWidth:"580px",padding:"40px",background:"#fff",borderRadius:"16px",boxShadow:"0 8px 32px rgba(0,0,0,0.1)"},children:[
        {type:"text",id:"ft",tag:"h1",content:"수강 신청",style:{fontSize:"28px",fontWeight:"800",color:"#1B3A5C",marginBottom:"8px"}},
        {type:"text",id:"fd",tag:"p",content:"AI 활용 기록관리 실무과정 (2026.03.15 ~ 03.19)",style:{fontSize:"14px",color:"#6B6B6B",marginBottom:"28px",paddingBottom:"16px",borderBottom:"1px solid #E0DDD8"}},
        {type:"div",id:"f1",style:{marginBottom:"18px"},children:[
          {type:"text",id:"fl1",content:"성명 *",style:{fontSize:"13px",fontWeight:"600",marginBottom:"6px",display:"block"}},
          {type:"div",id:"fi1",style:{padding:"11px 14px",border:"1px solid #E0DDD8",borderRadius:"8px",fontSize:"14px",color:"#9A9A9A",background:"#FAFAF8"},content:"이름을 입력해주세요"},
        ]},
        {type:"div",id:"f2",style:{marginBottom:"18px"},children:[
          {type:"text",id:"fl2",content:"소속기관 *",style:{fontSize:"13px",fontWeight:"600",marginBottom:"6px",display:"block"}},
          {type:"div",id:"fi2",style:{padding:"11px 14px",border:"1px solid #E0DDD8",borderRadius:"8px",fontSize:"14px",color:"#9A9A9A",background:"#FAFAF8"},content:"소속 기관명"},
        ]},
        {type:"div",id:"f3",style:{marginBottom:"18px"},children:[
          {type:"text",id:"fl3",content:"연락처 *",style:{fontSize:"13px",fontWeight:"600",marginBottom:"6px",display:"block"}},
          {type:"div",id:"fi3",style:{padding:"11px 14px",border:"1px solid #E0DDD8",borderRadius:"8px",fontSize:"14px",color:"#9A9A9A",background:"#FAFAF8"},content:"010-0000-0000"},
        ]},
        {type:"div",id:"f4",style:{marginBottom:"24px"},children:[
          {type:"text",id:"fl4",content:"이메일 *",style:{fontSize:"13px",fontWeight:"600",marginBottom:"6px",display:"block"}},
          {type:"div",id:"fi4",style:{padding:"11px 14px",border:"1px solid #E0DDD8",borderRadius:"8px",fontSize:"14px",color:"#9A9A9A",background:"#FAFAF8"},content:"email@example.go.kr"},
        ]},
        {type:"button",id:"fsb",content:"수강 신청하기",style:{width:"100%",padding:"14px",background:"#C4452C",color:"#fff",border:"none",borderRadius:"10px",fontSize:"16px",fontWeight:"700",cursor:"pointer"}},
      ]},
    ]}
  },
  "notice": {
    n: "공지사항", i: "📢", d: "공지 게시판",
    j: {type:"page",name:"Notice",id:"root",style:{background:"#FAFAF8",minHeight:"100vh"},children:[
      {type:"header",id:"nh",style:{padding:"16px 32px",background:"#1B3A5C",color:"#fff"},children:[
        {type:"text",id:"nl",content:"🏛️ 국가기록원 기록관리교육센터",style:{fontSize:"18px",fontWeight:"700"}},
      ]},
      {type:"section",id:"nb",style:{maxWidth:"900px",margin:"0 auto",padding:"40px 32px"},children:[
        {type:"text",id:"nt",tag:"h1",content:"공지사항",style:{fontSize:"30px",fontWeight:"800",marginBottom:"24px"}},
        {type:"card",id:"n1",style:{padding:"18px 20px",background:"#fff",borderRadius:"10px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)",marginBottom:"10px",borderLeft:"4px solid #C4452C"},children:[
          {type:"badge",id:"nb1",content:"중요",style:{display:"inline-block",padding:"3px 8px",background:"#FFF3E0",color:"#D4930D",borderRadius:"4px",fontSize:"11px",fontWeight:"600",marginBottom:"6px"}},
          {type:"text",id:"nn1",tag:"h3",content:"2026년 상반기 교육과정 안내",style:{fontSize:"15px",fontWeight:"700"}},
          {type:"text",id:"nd1",content:"2026.02.28",style:{fontSize:"12px",color:"#9A9A9A",marginTop:"4px"}},
        ]},
        {type:"card",id:"n2",style:{padding:"18px 20px",background:"#fff",borderRadius:"10px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)",marginBottom:"10px"},children:[
          {type:"text",id:"nn2",tag:"h3",content:"AI 기록관리 특별과정 개설 안내",style:{fontSize:"15px",fontWeight:"600"}},
          {type:"text",id:"nd2",content:"2026.02.20",style:{fontSize:"12px",color:"#9A9A9A",marginTop:"4px"}},
        ]},
        {type:"card",id:"n3",style:{padding:"18px 20px",background:"#fff",borderRadius:"10px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)",marginBottom:"10px"},children:[
          {type:"text",id:"nn3",tag:"h3",content:"교육시설 리모델링 완료 안내",style:{fontSize:"15px",fontWeight:"600"}},
          {type:"text",id:"nd3",content:"2026.02.15",style:{fontSize:"12px",color:"#9A9A9A",marginTop:"4px"}},
        ]},
      ]},
    ]}
  },
  "cert": {
    n: "수료증", i: "🎓", d: "교육 수료증",
    j: {type:"page",name:"Certificate",id:"root",style:{background:"#F0EDE8",minHeight:"100vh",display:"flex",justifyContent:"center",alignItems:"center",padding:"48px"},children:[
      {type:"card",id:"cc",style:{width:"720px",padding:"56px",background:"#fff",borderRadius:"4px",boxShadow:"0 8px 40px rgba(0,0,0,0.12)",border:"2px solid #D4C4B0",textAlign:"center"},children:[
        {type:"text",id:"co",content:"국가기록원",style:{fontSize:"14px",color:"#6B6B6B",letterSpacing:"4px"}},
        {type:"text",id:"ct",tag:"h1",content:"수 료 증",style:{fontSize:"44px",fontWeight:"800",color:"#1B3A5C",margin:"16px 0",letterSpacing:"12px"}},
        {type:"div",id:"cl",style:{width:"80px",height:"3px",background:"#C4452C",margin:"0 auto 28px"},content:""},
        {type:"text",id:"cn",tag:"h2",content:"홍 길 동",style:{fontSize:"30px",fontWeight:"700",marginBottom:"8px"}},
        {type:"text",id:"cs",tag:"p",content:"위 사람은 아래의 교육과정을 성실히 이수하였으므로 이 증서를 수여합니다.",style:{fontSize:"15px",color:"#6B6B6B",lineHeight:"1.8",marginBottom:"28px"}},
        {type:"card",id:"ci",style:{padding:"20px 28px",background:"#FAFAF8",borderRadius:"8px",textAlign:"left",display:"inline-block",marginBottom:"28px"},children:[
          {type:"text",id:"ci1",content:"교육과정: AI 활용 기록관리 실무과정",style:{fontSize:"14px",marginBottom:"6px"}},
          {type:"text",id:"ci2",content:"교육기간: 2026.03.15 ~ 2026.03.19 (30시간)",style:{fontSize:"14px",marginBottom:"6px"}},
          {type:"text",id:"ci3",content:"교육장소: 국가기록원 기록관리교육센터",style:{fontSize:"14px"}},
        ]},
        {type:"text",id:"cd",content:"2026년 3월 19일",style:{fontSize:"16px",color:"#6B6B6B",marginBottom:"20px"}},
        {type:"text",id:"csg",content:"국가기록원장",style:{fontSize:"18px",fontWeight:"700",color:"#1B3A5C"}},
      ]},
    ]}
  },
  "mypage": {
    n: "마이 학습현황", i: "📈", d: "개인 학습현황",
    j: {type:"page",name:"MyPage",id:"root",style:{background:"#FAFAF8",minHeight:"100vh"},children:[
      {type:"header",id:"mh",style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 32px",background:"#1B3A5C",color:"#fff"},children:[
        {type:"text",id:"ml",content:"🏛️ 국가기록원 기록관리교육센터",style:{fontSize:"18px",fontWeight:"700"}},
        {type:"text",id:"mu",content:"👤 홍길동님",style:{fontSize:"14px"}},
      ]},
      {type:"section",id:"mp",style:{maxWidth:"1000px",margin:"0 auto",padding:"36px 32px"},children:[
        {type:"text",id:"mpt",tag:"h1",content:"나의 학습현황",style:{fontSize:"26px",fontWeight:"800",marginBottom:"24px"}},
        {type:"section",id:"mps",style:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"14px",marginBottom:"28px"},children:[
          {type:"card",id:"mp1",style:{padding:"22px",background:"linear-gradient(135deg,#1B3A5C,#2E5F8A)",borderRadius:"14px",color:"#fff"},children:[
            {type:"text",id:"mp1l",content:"총 수료 과정",style:{fontSize:"12px",opacity:"0.8"}},
            {type:"text",id:"mp1v",content:"8개",style:{fontSize:"32px",fontWeight:"800",margin:"4px 0"}},
            {type:"text",id:"mp1d",content:"누적 240시간",style:{fontSize:"11px",opacity:"0.7"}},
          ]},
          {type:"card",id:"mp2",style:{padding:"22px",background:"linear-gradient(135deg,#C4452C,#FF7A5C)",borderRadius:"14px",color:"#fff"},children:[
            {type:"text",id:"mp2l",content:"진행중 과정",style:{fontSize:"12px",opacity:"0.8"}},
            {type:"text",id:"mp2v",content:"1개",style:{fontSize:"32px",fontWeight:"800",margin:"4px 0"}},
            {type:"text",id:"mp2d",content:"60% 진행",style:{fontSize:"11px",opacity:"0.7"}},
          ]},
          {type:"card",id:"mp3",style:{padding:"22px",background:"linear-gradient(135deg,#2D8A56,#3DB06E)",borderRadius:"14px",color:"#fff"},children:[
            {type:"text",id:"mp3l",content:"평균 평가점수",style:{fontSize:"12px",opacity:"0.8"}},
            {type:"text",id:"mp3v",content:"92점",style:{fontSize:"32px",fontWeight:"800",margin:"4px 0"}},
            {type:"text",id:"mp3d",content:"상위 15%",style:{fontSize:"11px",opacity:"0.7"}},
          ]},
        ]},
        {type:"card",id:"mph",style:{padding:"24px",background:"#fff",borderRadius:"14px",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"},children:[
          {type:"text",id:"mpht",tag:"h3",content:"수료 이력",style:{fontSize:"17px",fontWeight:"700",marginBottom:"14px"}},
          {type:"div",id:"mpr1",style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid #EEEAE5"},children:[
            {type:"text",id:"mpr1n",content:"기록관리 기초과정 (2025.09)",style:{fontSize:"14px"}},
            {type:"badge",id:"mpr1b",content:"수료",style:{display:"inline-block",padding:"3px 10px",background:"#E8F5E9",color:"#2D8A56",borderRadius:"10px",fontSize:"11px",fontWeight:"600"}},
          ]},
          {type:"div",id:"mpr2",style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid #EEEAE5"},children:[
            {type:"text",id:"mpr2n",content:"전자기록 관리 심화 (2025.11)",style:{fontSize:"14px"}},
            {type:"badge",id:"mpr2b",content:"수료",style:{display:"inline-block",padding:"3px 10px",background:"#E8F5E9",color:"#2D8A56",borderRadius:"10px",fontSize:"11px",fontWeight:"600"}},
          ]},
          {type:"div",id:"mpr3",style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0"},children:[
            {type:"text",id:"mpr3n",content:"AI 활용 기록관리 실무 (2026.03)",style:{fontSize:"14px"}},
            {type:"badge",id:"mpr3b",content:"진행중",style:{display:"inline-block",padding:"3px 10px",background:"#FFF3E0",color:"#D4930D",borderRadius:"10px",fontSize:"11px",fontWeight:"600"}},
          ]},
        ]},
      ]},
    ]}
  },
  "course-landing": {
    n: "과정 안내 랜딩", i: "🎯", d: "교육과정 안내 랜딩페이지",
    j: {type:"page",name:"CourseLanding",id:"root",style:{background:"#FAFAF8",minHeight:"100vh"},children:[
      {type:"header",id:"cl-hd",style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 32px",background:"#fff",borderBottom:"1px solid #E0DDD8"},children:[
        {type:"text",id:"cl-logo",content:"🏛️ 국가기록원 기록관리교육센터",style:{fontSize:"16px",fontWeight:"700",color:"#1B3A5C"}},
        {type:"nav",id:"cl-nav",style:{display:"flex",gap:"20px",alignItems:"center"},children:[
          {type:"link",id:"cl-n1",content:"전체 과정",style:{color:"#6B6B6B",fontSize:"14px",fontWeight:"500"}},
          {type:"link",id:"cl-n2",content:"교육일정",style:{color:"#6B6B6B",fontSize:"14px",fontWeight:"500"}},
          {type:"link",id:"cl-n3",content:"FAQ",style:{color:"#6B6B6B",fontSize:"14px",fontWeight:"500"}},
          {type:"button",id:"cl-nb",content:"수강 신청",style:{padding:"8px 20px",background:"#C4452C",color:"#fff",border:"none",borderRadius:"6px",fontSize:"13px",fontWeight:"600",cursor:"pointer"}},
        ]},
      ]},
      {type:"section",id:"cl-hero",style:{padding:"72px 32px 56px",textAlign:"center",background:"linear-gradient(165deg,#0F2440 0%,#1B3A5C 40%,#2E5F8A 100%)",color:"#fff",position:"relative",overflow:"hidden"},children:[
        {type:"div",id:"cl-deco1",style:{position:"absolute",top:"-60px",right:"-60px",width:"200px",height:"200px",background:"rgba(232,87,58,0.15)",borderRadius:"50%"},content:""},
        {type:"div",id:"cl-deco2",style:{position:"absolute",bottom:"-40px",left:"-40px",width:"160px",height:"160px",background:"rgba(46,95,138,0.3)",borderRadius:"50%"},content:""},
        {type:"div",id:"cl-hero-inner",style:{position:"relative",zIndex:"1",maxWidth:"800px",margin:"0 auto"},children:[
          {type:"badge",id:"cl-badge",content:"2026 상반기 신규과정",style:{display:"inline-block",padding:"6px 18px",background:"rgba(232,87,58,0.9)",borderRadius:"20px",fontSize:"13px",fontWeight:"600",marginBottom:"20px"}},
          {type:"text",id:"cl-title",tag:"h1",content:"AI 활용 기록관리\n실무과정",style:{fontSize:"44px",fontWeight:"800",lineHeight:"1.3",marginBottom:"16px",letterSpacing:"-1px",whiteSpace:"pre-line"}},
          {type:"text",id:"cl-sub",tag:"p",content:"ChatGPT·Claude 등 최신 AI 기술로 기록관리 업무를 혁신하세요.\n5일간 실습 중심의 집중 교육으로 현장 적용 역량을 키웁니다.",style:{fontSize:"17px",opacity:"0.85",lineHeight:"1.7",maxWidth:"600px",margin:"0 auto",whiteSpace:"pre-line"}},
          {type:"div",id:"cl-btns",style:{marginTop:"32px",display:"flex",gap:"12px",justifyContent:"center"},children:[
            {type:"button",id:"cl-btn1",content:"수강 신청하기",style:{padding:"15px 36px",background:"#C4452C",color:"#fff",border:"none",borderRadius:"10px",fontSize:"16px",fontWeight:"700",cursor:"pointer"}},
            {type:"button",id:"cl-btn2",content:"커리큘럼 보기 ↓",style:{padding:"15px 36px",background:"rgba(255,255,255,0.15)",color:"#fff",border:"1px solid rgba(255,255,255,0.3)",borderRadius:"10px",fontSize:"16px",fontWeight:"600",cursor:"pointer"}},
          ]},
        ]},
      ]},
      {type:"section",id:"cl-info",style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"0",maxWidth:"960px",margin:"-28px auto 0",position:"relative",zIndex:"2",borderRadius:"14px",overflow:"hidden",boxShadow:"0 8px 32px rgba(0,0,0,0.12)"},children:[
        {type:"div",id:"cl-i1",style:{padding:"22px 20px",background:"#fff",textAlign:"center",borderRight:"1px solid #EEEAE5"},children:[
          {type:"text",id:"cl-i1i",content:"📅",style:{fontSize:"24px"}},
          {type:"text",id:"cl-i1l",content:"교육기간",style:{fontSize:"11px",color:"#9A9A9A",marginTop:"6px",display:"block"}},
          {type:"text",id:"cl-i1v",content:"3.15 ~ 3.19",style:{fontSize:"15px",fontWeight:"700",color:"#1B3A5C",marginTop:"4px",display:"block"}},
        ]},
        {type:"div",id:"cl-i2",style:{padding:"22px 20px",background:"#fff",textAlign:"center",borderRight:"1px solid #EEEAE5"},children:[
          {type:"text",id:"cl-i2i",content:"⏰",style:{fontSize:"24px"}},
          {type:"text",id:"cl-i2l",content:"교육시간",style:{fontSize:"11px",color:"#9A9A9A",marginTop:"6px",display:"block"}},
          {type:"text",id:"cl-i2v",content:"30시간 (6h/일)",style:{fontSize:"15px",fontWeight:"700",color:"#1B3A5C",marginTop:"4px",display:"block"}},
        ]},
        {type:"div",id:"cl-i3",style:{padding:"22px 20px",background:"#fff",textAlign:"center",borderRight:"1px solid #EEEAE5"},children:[
          {type:"text",id:"cl-i3i",content:"👥",style:{fontSize:"24px"}},
          {type:"text",id:"cl-i3l",content:"모집정원",style:{fontSize:"11px",color:"#9A9A9A",marginTop:"6px",display:"block"}},
          {type:"text",id:"cl-i3v",content:"30명 (선착순)",style:{fontSize:"15px",fontWeight:"700",color:"#C4452C",marginTop:"4px",display:"block"}},
        ]},
        {type:"div",id:"cl-i4",style:{padding:"22px 20px",background:"#fff",textAlign:"center"},children:[
          {type:"text",id:"cl-i4i",content:"📍",style:{fontSize:"24px"}},
          {type:"text",id:"cl-i4l",content:"교육장소",style:{fontSize:"11px",color:"#9A9A9A",marginTop:"6px",display:"block"}},
          {type:"text",id:"cl-i4v",content:"국가기록원 교육장",style:{fontSize:"15px",fontWeight:"700",color:"#1B3A5C",marginTop:"4px",display:"block"}},
        ]},
      ]},
      {type:"section",id:"cl-why",style:{padding:"72px 32px",maxWidth:"960px",margin:"0 auto"},children:[
        {type:"text",id:"cl-why-t",tag:"h2",content:"왜 이 과정을 수강해야 할까요?",style:{fontSize:"28px",fontWeight:"800",textAlign:"center",marginBottom:"12px",color:"#1B3A5C"}},
        {type:"text",id:"cl-why-s",tag:"p",content:"기록관리 현장에서 즉시 활용 가능한 AI 실무 역량을 갖출 수 있습니다.",style:{fontSize:"16px",color:"#6B6B6B",textAlign:"center",marginBottom:"40px"}},
        {type:"div",id:"cl-why-grid",style:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"24px"},children:[
          {type:"card",id:"cl-w1",style:{padding:"28px",background:"#fff",borderRadius:"14px",boxShadow:"0 2px 12px rgba(0,0,0,0.06)",borderTop:"3px solid #C4452C"},children:[
            {type:"text",id:"cl-w1i",content:"🧠",style:{fontSize:"36px"}},
            {type:"text",id:"cl-w1t",tag:"h3",content:"실습 중심 교육",style:{fontSize:"18px",fontWeight:"700",margin:"14px 0 8px"}},
            {type:"text",id:"cl-w1d",tag:"p",content:"이론 30% + 실습 70%로 구성하여 현장에서 바로 활용할 수 있는 실무 역량을 갖춥니다.",style:{fontSize:"14px",color:"#6B6B6B",lineHeight:"1.6"}},
          ]},
          {type:"card",id:"cl-w2",style:{padding:"28px",background:"#fff",borderRadius:"14px",boxShadow:"0 2px 12px rgba(0,0,0,0.06)",borderTop:"3px solid #2E5F8A"},children:[
            {type:"text",id:"cl-w2i",content:"🤖",style:{fontSize:"36px"}},
            {type:"text",id:"cl-w2t",tag:"h3",content:"최신 AI 기술",style:{fontSize:"18px",fontWeight:"700",margin:"14px 0 8px"}},
            {type:"text",id:"cl-w2d",tag:"p",content:"ChatGPT, Claude, Gemini 등 주요 LLM을 기록관리 업무에 직접 적용하는 방법을 배웁니다.",style:{fontSize:"14px",color:"#6B6B6B",lineHeight:"1.6"}},
          ]},
          {type:"card",id:"cl-w3",style:{padding:"28px",background:"#fff",borderRadius:"14px",boxShadow:"0 2px 12px rgba(0,0,0,0.06)",borderTop:"3px solid #2D8A56"},children:[
            {type:"text",id:"cl-w3i",content:"📋",style:{fontSize:"36px"}},
            {type:"text",id:"cl-w3t",tag:"h3",content:"기록관리 특화",style:{fontSize:"18px",fontWeight:"700",margin:"14px 0 8px"}},
            {type:"text",id:"cl-w3d",tag:"p",content:"일반 AI 교육이 아닌, 기록물 분류·메타데이터·검색 등 기록관리 실무에 특화된 교육입니다.",style:{fontSize:"14px",color:"#6B6B6B",lineHeight:"1.6"}},
          ]},
        ]},
      ]},
      {type:"section",id:"cl-cur",style:{padding:"64px 32px",background:"#F0EDE8"},children:[
        {type:"div",id:"cl-cur-inner",style:{maxWidth:"800px",margin:"0 auto"},children:[
          {type:"text",id:"cl-cur-t",tag:"h2",content:"커리큘럼",style:{fontSize:"28px",fontWeight:"800",textAlign:"center",marginBottom:"8px",color:"#1B3A5C"}},
          {type:"text",id:"cl-cur-s",tag:"p",content:"5일간의 체계적인 교육 로드맵",style:{fontSize:"16px",color:"#6B6B6B",textAlign:"center",marginBottom:"36px"}},
          {type:"card",id:"cl-d1",style:{padding:"22px 28px",background:"#fff",borderRadius:"12px",marginBottom:"12px",display:"flex",gap:"20px",alignItems:"flex-start",boxShadow:"0 2px 8px rgba(0,0,0,0.05)"},children:[
            {type:"div",id:"cl-d1n",style:{width:"48px",height:"48px",background:"linear-gradient(135deg,#1B3A5C,#2E5F8A)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:"800",fontSize:"18px",flexShrink:"0"},content:"1"},
            {type:"div",id:"cl-d1c",children:[
              {type:"text",id:"cl-d1t",tag:"h4",content:"AI와 기록관리 개론",style:{fontSize:"16px",fontWeight:"700",marginBottom:"4px"}},
              {type:"text",id:"cl-d1d",tag:"p",content:"AI/LLM 기본 개념 이해, 기록관리 분야 AI 활용 사례 분석, 실습 환경 구축",style:{fontSize:"13px",color:"#6B6B6B",lineHeight:"1.5"}},
            ]},
          ]},
          {type:"card",id:"cl-d2",style:{padding:"22px 28px",background:"#fff",borderRadius:"12px",marginBottom:"12px",display:"flex",gap:"20px",alignItems:"flex-start",boxShadow:"0 2px 8px rgba(0,0,0,0.05)"},children:[
            {type:"div",id:"cl-d2n",style:{width:"48px",height:"48px",background:"linear-gradient(135deg,#1B3A5C,#2E5F8A)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:"800",fontSize:"18px",flexShrink:"0"},content:"2"},
            {type:"div",id:"cl-d2c",children:[
              {type:"text",id:"cl-d2t",tag:"h4",content:"LLM 활용 기록물 분류 실습",style:{fontSize:"16px",fontWeight:"700",marginBottom:"4px"}},
              {type:"text",id:"cl-d2d",tag:"p",content:"프롬프트 엔지니어링 기법, 기록물 자동 분류 시스템 구축, 정확도 검증",style:{fontSize:"13px",color:"#6B6B6B",lineHeight:"1.5"}},
            ]},
          ]},
          {type:"card",id:"cl-d3",style:{padding:"22px 28px",background:"#fff",borderRadius:"12px",marginBottom:"12px",display:"flex",gap:"20px",alignItems:"flex-start",boxShadow:"0 2px 8px rgba(0,0,0,0.05)"},children:[
            {type:"div",id:"cl-d3n",style:{width:"48px",height:"48px",background:"linear-gradient(135deg,#1B3A5C,#2E5F8A)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:"800",fontSize:"18px",flexShrink:"0"},content:"3"},
            {type:"div",id:"cl-d3c",children:[
              {type:"text",id:"cl-d3t",tag:"h4",content:"메타데이터 자동 생성 실습",style:{fontSize:"16px",fontWeight:"700",marginBottom:"4px"}},
              {type:"text",id:"cl-d3d",tag:"p",content:"기록물 메타데이터 자동 추출/생성, 표준 메타데이터 매핑, 품질 검증 워크플로우",style:{fontSize:"13px",color:"#6B6B6B",lineHeight:"1.5"}},
            ]},
          ]},
          {type:"card",id:"cl-d4",style:{padding:"22px 28px",background:"#fff",borderRadius:"12px",marginBottom:"12px",display:"flex",gap:"20px",alignItems:"flex-start",boxShadow:"0 2px 8px rgba(0,0,0,0.05)"},children:[
            {type:"div",id:"cl-d4n",style:{width:"48px",height:"48px",background:"linear-gradient(135deg,#1B3A5C,#2E5F8A)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:"800",fontSize:"18px",flexShrink:"0"},content:"4"},
            {type:"div",id:"cl-d4c",children:[
              {type:"text",id:"cl-d4t",tag:"h4",content:"AI 기반 검색 시스템 구축",style:{fontSize:"16px",fontWeight:"700",marginBottom:"4px"}},
              {type:"text",id:"cl-d4d",tag:"p",content:"시맨틱 검색 엔진 구현, RAG(검색증강생성) 기록관리 적용, 자연어 검색 인터페이스",style:{fontSize:"13px",color:"#6B6B6B",lineHeight:"1.5"}},
            ]},
          ]},
          {type:"card",id:"cl-d5",style:{padding:"22px 28px",background:"#fff",borderRadius:"12px",display:"flex",gap:"20px",alignItems:"flex-start",boxShadow:"0 2px 8px rgba(0,0,0,0.05)"},children:[
            {type:"div",id:"cl-d5n",style:{width:"48px",height:"48px",background:"linear-gradient(135deg,#C4452C,#FF7A5C)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:"800",fontSize:"18px",flexShrink:"0"},content:"5"},
            {type:"div",id:"cl-d5c",children:[
              {type:"text",id:"cl-d5t",tag:"h4",content:"종합 프로젝트 및 평가",style:{fontSize:"16px",fontWeight:"700",marginBottom:"4px"}},
              {type:"text",id:"cl-d5d",tag:"p",content:"실제 기록물 데이터 기반 종합 프로젝트, 발표 및 피드백, 수료평가",style:{fontSize:"13px",color:"#6B6B6B",lineHeight:"1.5"}},
            ]},
          ]},
        ]},
      ]},
      {type:"section",id:"cl-target",style:{padding:"64px 32px",maxWidth:"960px",margin:"0 auto"},children:[
        {type:"text",id:"cl-tgt-t",tag:"h2",content:"이런 분께 추천합니다",style:{fontSize:"28px",fontWeight:"800",textAlign:"center",marginBottom:"32px",color:"#1B3A5C"}},
        {type:"div",id:"cl-tgt-grid",style:{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"16px"},children:[
          {type:"card",id:"cl-tg1",style:{padding:"20px 24px",background:"#fff",borderRadius:"12px",boxShadow:"0 2px 8px rgba(0,0,0,0.05)",display:"flex",gap:"14px",alignItems:"center"},children:[
            {type:"div",id:"cl-tg1i",style:{width:"40px",height:"40px",background:"#EEF2FF",borderRadius:"10px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"20px",flexShrink:"0"},content:"🏢"},
            {type:"text",id:"cl-tg1t",content:"공공기관 기록물관리 전문요원",style:{fontSize:"14px",fontWeight:"600"}},
          ]},
          {type:"card",id:"cl-tg2",style:{padding:"20px 24px",background:"#fff",borderRadius:"12px",boxShadow:"0 2px 8px rgba(0,0,0,0.05)",display:"flex",gap:"14px",alignItems:"center"},children:[
            {type:"div",id:"cl-tg2i",style:{width:"40px",height:"40px",background:"#FFF3ED",borderRadius:"10px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"20px",flexShrink:"0"},content:"📋"},
            {type:"text",id:"cl-tg2t",content:"기록관리 업무 담당 공무원",style:{fontSize:"14px",fontWeight:"600"}},
          ]},
          {type:"card",id:"cl-tg3",style:{padding:"20px 24px",background:"#fff",borderRadius:"12px",boxShadow:"0 2px 8px rgba(0,0,0,0.05)",display:"flex",gap:"14px",alignItems:"center"},children:[
            {type:"div",id:"cl-tg3i",style:{width:"40px",height:"40px",background:"#E8F5E9",borderRadius:"10px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"20px",flexShrink:"0"},content:"💻"},
            {type:"text",id:"cl-tg3t",content:"기록관리시스템 운영/개발자",style:{fontSize:"14px",fontWeight:"600"}},
          ]},
          {type:"card",id:"cl-tg4",style:{padding:"20px 24px",background:"#fff",borderRadius:"12px",boxShadow:"0 2px 8px rgba(0,0,0,0.05)",display:"flex",gap:"14px",alignItems:"center"},children:[
            {type:"div",id:"cl-tg4i",style:{width:"40px",height:"40px",background:"#FFF8E1",borderRadius:"10px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"20px",flexShrink:"0"},content:"🎓"},
            {type:"text",id:"cl-tg4t",content:"AI 기록관리에 관심있는 모든 분",style:{fontSize:"14px",fontWeight:"600"}},
          ]},
        ]},
      ]},
      {type:"section",id:"cl-cta",style:{padding:"56px 32px",background:"linear-gradient(135deg,#1B3A5C,#2E5F8A)",textAlign:"center",color:"#fff"},children:[
        {type:"text",id:"cl-cta-t",tag:"h2",content:"지금 바로 신청하세요",style:{fontSize:"28px",fontWeight:"800",marginBottom:"8px"}},
        {type:"text",id:"cl-cta-s",tag:"p",content:"선착순 30명 | 잔여석이 얼마 남지 않았습니다",style:{fontSize:"16px",opacity:"0.8",marginBottom:"28px"}},
        {type:"button",id:"cl-cta-btn",content:"수강 신청하기 →",style:{padding:"16px 44px",background:"#C4452C",color:"#fff",border:"none",borderRadius:"10px",fontSize:"18px",fontWeight:"700",cursor:"pointer"}},
      ]},
      {type:"footer",id:"cl-ft",style:{padding:"28px 32px",background:"#0F2440",color:"#fff",textAlign:"center"},children:[
        {type:"text",id:"cl-ft1",content:"국가기록원 기록관리교육센터",style:{fontWeight:"600",fontSize:"14px",marginBottom:"6px"}},
        {type:"text",id:"cl-ft2",content:"대전광역시 서구 청사로 189 | ☎ 042-481-6100 | edu@archives.go.kr",style:{fontSize:"12px",opacity:"0.6"}},
      ]},
    ]}
  },
  "instructor-guide": {
    n: "강사용 과정안내", i: "👨‍🏫", d: "강사 프레젠테이션용 과정안내",
    j: {type:"page",name:"InstructorGuide",id:"root",style:{background:"#0F2440",minHeight:"100vh",color:"#fff"},children:[
      // 슬라이드 1: 타이틀
      {type:"section",id:"ig-s1",style:{minHeight:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",padding:"60px 48px",textAlign:"center",background:"linear-gradient(165deg,#0F2440 0%,#1B3A5C 50%,#2E5F8A 100%)",position:"relative",overflow:"hidden"},children:[
        {type:"div",id:"ig-deco1",style:{position:"absolute",top:"-100px",right:"-100px",width:"350px",height:"350px",background:"rgba(232,87,58,0.08)",borderRadius:"50%"},content:""},
        {type:"div",id:"ig-deco2",style:{position:"absolute",bottom:"-80px",left:"-80px",width:"280px",height:"280px",background:"rgba(46,95,138,0.2)",borderRadius:"50%"},content:""},
        {type:"div",id:"ig-s1-inner",style:{position:"relative",zIndex:"1",maxWidth:"900px"},children:[
          {type:"div",id:"ig-org",style:{display:"flex",alignItems:"center",justifyContent:"center",gap:"12px",marginBottom:"32px"},children:[
            {type:"text",id:"ig-org-icon",content:"🏛️",style:{fontSize:"28px"}},
            {type:"text",id:"ig-org-name",content:"국가기록원 기록관리교육센터",style:{fontSize:"16px",fontWeight:"600",opacity:"0.8",letterSpacing:"2px"}},
          ]},
          {type:"badge",id:"ig-badge",content:"2026 상반기 · 신규과정",style:{display:"inline-block",padding:"8px 24px",background:"rgba(232,87,58,0.9)",borderRadius:"24px",fontSize:"14px",fontWeight:"600",marginBottom:"24px",letterSpacing:"0.5px"}},
          {type:"text",id:"ig-title",tag:"h1",content:"AI 활용 기록관리\n실무과정",style:{fontSize:"56px",fontWeight:"800",lineHeight:"1.25",letterSpacing:"-2px",whiteSpace:"pre-line",marginBottom:"20px"}},
          {type:"div",id:"ig-line",style:{width:"60px",height:"4px",background:"#C4452C",margin:"0 auto 24px",borderRadius:"2px"},content:""},
          {type:"text",id:"ig-sub",tag:"p",content:"ChatGPT · Claude · Gemini 등 최신 AI 기술을 활용하여\n기록관리 업무를 혁신하는 5일 집중 실무과정",style:{fontSize:"20px",opacity:"0.75",lineHeight:"1.7",whiteSpace:"pre-line"}},
          {type:"div",id:"ig-meta",style:{marginTop:"40px",display:"flex",gap:"32px",justifyContent:"center",opacity:"0.6",fontSize:"14px"},children:[
            {type:"text",id:"ig-m1",content:"📅 2026.03.15 ~ 03.19"},
            {type:"text",id:"ig-m2",content:"⏰ 10:00 ~ 17:00 (30h)"},
            {type:"text",id:"ig-m3",content:"📍 국가기록원 교육장"},
          ]},
        ]},
      ]},
      // 슬라이드 2: 과정 개요
      {type:"section",id:"ig-s2",style:{minHeight:"100vh",padding:"80px 48px",display:"flex",flexDirection:"column",justifyContent:"center",background:"#FAFAF8",color:"#1A1A1A"},children:[
        {type:"div",id:"ig-s2-inner",style:{maxWidth:"1000px",margin:"0 auto",width:"100%"},children:[
          {type:"div",id:"ig-s2-head",style:{marginBottom:"48px"},children:[
            {type:"text",id:"ig-s2-num",content:"01",style:{fontSize:"48px",fontWeight:"800",color:"#C4452C",opacity:"0.3",lineHeight:"1"}},
            {type:"text",id:"ig-s2-t",tag:"h2",content:"과정 개요",style:{fontSize:"36px",fontWeight:"800",color:"#1B3A5C",marginTop:"-8px"}},
          ]},
          {type:"div",id:"ig-s2-grid",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"40px"},children:[
            {type:"div",id:"ig-s2-left",children:[
              {type:"text",id:"ig-s2-desc",tag:"p",content:"본 과정은 공공기관 기록관리 담당자를 대상으로 AI/LLM 기술의 기록관리 분야 적용 방법을 실습 중심(이론 30% + 실습 70%)으로 교육합니다.",style:{fontSize:"17px",lineHeight:"1.8",color:"#4A4A4A",marginBottom:"28px"}},
              {type:"text",id:"ig-s2-desc2",tag:"p",content:"교육 수료 후 참여자는 AI를 활용한 기록물 자동 분류, 메타데이터 생성, 지능형 검색 시스템 구축 역량을 갖추게 됩니다.",style:{fontSize:"17px",lineHeight:"1.8",color:"#4A4A4A"}},
            ]},
            {type:"div",id:"ig-s2-right",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px"},children:[
              {type:"card",id:"ig-s2-c1",style:{padding:"22px",background:"#fff",borderRadius:"14px",boxShadow:"0 4px 16px rgba(0,0,0,0.06)",textAlign:"center"},children:[
                {type:"text",id:"ig-s2-c1i",content:"📅",style:{fontSize:"28px"}},
                {type:"text",id:"ig-s2-c1l",content:"교육기간",style:{fontSize:"12px",color:"#9A9A9A",display:"block",marginTop:"8px"}},
                {type:"text",id:"ig-s2-c1v",content:"5일 (30시간)",style:{fontSize:"16px",fontWeight:"700",color:"#1B3A5C",display:"block",marginTop:"4px"}},
              ]},
              {type:"card",id:"ig-s2-c2",style:{padding:"22px",background:"#fff",borderRadius:"14px",boxShadow:"0 4px 16px rgba(0,0,0,0.06)",textAlign:"center"},children:[
                {type:"text",id:"ig-s2-c2i",content:"👥",style:{fontSize:"28px"}},
                {type:"text",id:"ig-s2-c2l",content:"교육인원",style:{fontSize:"12px",color:"#9A9A9A",display:"block",marginTop:"8px"}},
                {type:"text",id:"ig-s2-c2v",content:"30명",style:{fontSize:"16px",fontWeight:"700",color:"#1B3A5C",display:"block",marginTop:"4px"}},
              ]},
              {type:"card",id:"ig-s2-c3",style:{padding:"22px",background:"#fff",borderRadius:"14px",boxShadow:"0 4px 16px rgba(0,0,0,0.06)",textAlign:"center"},children:[
                {type:"text",id:"ig-s2-c3i",content:"🎯",style:{fontSize:"28px"}},
                {type:"text",id:"ig-s2-c3l",content:"교육방식",style:{fontSize:"12px",color:"#9A9A9A",display:"block",marginTop:"8px"}},
                {type:"text",id:"ig-s2-c3v",content:"실습 70%",style:{fontSize:"16px",fontWeight:"700",color:"#C4452C",display:"block",marginTop:"4px"}},
              ]},
              {type:"card",id:"ig-s2-c4",style:{padding:"22px",background:"#fff",borderRadius:"14px",boxShadow:"0 4px 16px rgba(0,0,0,0.06)",textAlign:"center"},children:[
                {type:"text",id:"ig-s2-c4i",content:"🏆",style:{fontSize:"28px"}},
                {type:"text",id:"ig-s2-c4l",content:"수료기준",style:{fontSize:"12px",color:"#9A9A9A",display:"block",marginTop:"8px"}},
                {type:"text",id:"ig-s2-c4v",content:"80% 이상 출석",style:{fontSize:"16px",fontWeight:"700",color:"#1B3A5C",display:"block",marginTop:"4px"}},
              ]},
            ]},
          ]},
        ]},
      ]},
      // 슬라이드 3: 교육 목표
      {type:"section",id:"ig-s3",style:{minHeight:"100vh",padding:"80px 48px",display:"flex",flexDirection:"column",justifyContent:"center",background:"#1B3A5C"},children:[
        {type:"div",id:"ig-s3-inner",style:{maxWidth:"1000px",margin:"0 auto",width:"100%"},children:[
          {type:"div",id:"ig-s3-head",style:{marginBottom:"48px"},children:[
            {type:"text",id:"ig-s3-num",content:"02",style:{fontSize:"48px",fontWeight:"800",color:"#C4452C",opacity:"0.4",lineHeight:"1"}},
            {type:"text",id:"ig-s3-t",tag:"h2",content:"교육 목표",style:{fontSize:"36px",fontWeight:"800",color:"#fff",marginTop:"-8px"}},
          ]},
          {type:"div",id:"ig-s3-goals",style:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"24px"},children:[
            {type:"card",id:"ig-g1",style:{padding:"36px 28px",background:"rgba(255,255,255,0.06)",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.1)",backdropFilter:"blur(8px)"},children:[
              {type:"div",id:"ig-g1-num",style:{width:"44px",height:"44px",background:"linear-gradient(135deg,#C4452C,#FF7A5C)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"800",fontSize:"18px",marginBottom:"20px"},content:"1"},
              {type:"text",id:"ig-g1-t",tag:"h3",content:"AI 기본 역량 확보",style:{fontSize:"20px",fontWeight:"700",marginBottom:"12px"}},
              {type:"text",id:"ig-g1-d",tag:"p",content:"LLM의 작동 원리를 이해하고, 프롬프트 엔지니어링을 통해 원하는 결과를 도출하는 능력을 갖춥니다.",style:{fontSize:"14px",lineHeight:"1.7",opacity:"0.75"}},
            ]},
            {type:"card",id:"ig-g2",style:{padding:"36px 28px",background:"rgba(255,255,255,0.06)",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.1)",backdropFilter:"blur(8px)"},children:[
              {type:"div",id:"ig-g2-num",style:{width:"44px",height:"44px",background:"linear-gradient(135deg,#2E5F8A,#58A6FF)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"800",fontSize:"18px",marginBottom:"20px"},content:"2"},
              {type:"text",id:"ig-g2-t",tag:"h3",content:"기록관리 AI 적용",style:{fontSize:"20px",fontWeight:"700",marginBottom:"12px"}},
              {type:"text",id:"ig-g2-d",tag:"p",content:"기록물 분류, 메타데이터 생성, 검색 고도화 등 핵심 기록관리 업무에 AI를 직접 적용합니다.",style:{fontSize:"14px",lineHeight:"1.7",opacity:"0.75"}},
            ]},
            {type:"card",id:"ig-g3",style:{padding:"36px 28px",background:"rgba(255,255,255,0.06)",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.1)",backdropFilter:"blur(8px)"},children:[
              {type:"div",id:"ig-g3-num",style:{width:"44px",height:"44px",background:"linear-gradient(135deg,#2D8A56,#3DB06E)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"800",fontSize:"18px",marginBottom:"20px"},content:"3"},
              {type:"text",id:"ig-g3-t",tag:"h3",content:"실무 프로젝트 수행",style:{fontSize:"20px",fontWeight:"700",marginBottom:"12px"}},
              {type:"text",id:"ig-g3-d",tag:"p",content:"실제 기록물 데이터를 활용한 종합 프로젝트를 수행하여 현장 적용 역량을 검증합니다.",style:{fontSize:"14px",lineHeight:"1.7",opacity:"0.75"}},
            ]},
          ]},
        ]},
      ]},
      // 슬라이드 4: 일자별 커리큘럼
      {type:"section",id:"ig-s4",style:{minHeight:"100vh",padding:"80px 48px",display:"flex",flexDirection:"column",justifyContent:"center",background:"#FAFAF8",color:"#1A1A1A"},children:[
        {type:"div",id:"ig-s4-inner",style:{maxWidth:"1000px",margin:"0 auto",width:"100%"},children:[
          {type:"div",id:"ig-s4-head",style:{marginBottom:"40px"},children:[
            {type:"text",id:"ig-s4-num",content:"03",style:{fontSize:"48px",fontWeight:"800",color:"#C4452C",opacity:"0.3",lineHeight:"1"}},
            {type:"text",id:"ig-s4-t",tag:"h2",content:"일자별 커리큘럼",style:{fontSize:"36px",fontWeight:"800",color:"#1B3A5C",marginTop:"-8px"}},
          ]},
          {type:"div",id:"ig-days",style:{display:"flex",flexDirection:"column",gap:"14px"},children:[
            {type:"card",id:"ig-dy1",style:{padding:"24px 28px",background:"#fff",borderRadius:"14px",boxShadow:"0 2px 12px rgba(0,0,0,0.05)",display:"grid",gridTemplateColumns:"100px 200px 1fr",gap:"20px",alignItems:"center"},children:[
              {type:"div",id:"ig-dy1-d",style:{background:"linear-gradient(135deg,#1B3A5C,#2E5F8A)",borderRadius:"10px",padding:"12px",textAlign:"center",color:"#fff"},children:[
                {type:"text",id:"ig-dy1-dn",content:"DAY 1",style:{fontSize:"14px",fontWeight:"800"}},
                {type:"text",id:"ig-dy1-dd",content:"3/15 (월)",style:{fontSize:"11px",opacity:"0.7",marginTop:"2px",display:"block"}},
              ]},
              {type:"text",id:"ig-dy1-t",tag:"h4",content:"AI와 기록관리 개론",style:{fontSize:"16px",fontWeight:"700",color:"#1B3A5C"}},
              {type:"text",id:"ig-dy1-c",tag:"p",content:"AI/LLM 기본 개념 · 기록관리 AI 활용 사례 · 실습 환경 구축 · API 연동 기초",style:{fontSize:"13px",color:"#6B6B6B",lineHeight:"1.5"}},
            ]},
            {type:"card",id:"ig-dy2",style:{padding:"24px 28px",background:"#fff",borderRadius:"14px",boxShadow:"0 2px 12px rgba(0,0,0,0.05)",display:"grid",gridTemplateColumns:"100px 200px 1fr",gap:"20px",alignItems:"center"},children:[
              {type:"div",id:"ig-dy2-d",style:{background:"linear-gradient(135deg,#1B3A5C,#2E5F8A)",borderRadius:"10px",padding:"12px",textAlign:"center",color:"#fff"},children:[
                {type:"text",id:"ig-dy2-dn",content:"DAY 2",style:{fontSize:"14px",fontWeight:"800"}},
                {type:"text",id:"ig-dy2-dd",content:"3/16 (화)",style:{fontSize:"11px",opacity:"0.7",marginTop:"2px",display:"block"}},
              ]},
              {type:"text",id:"ig-dy2-t",tag:"h4",content:"기록물 자동 분류",style:{fontSize:"16px",fontWeight:"700",color:"#1B3A5C"}},
              {type:"text",id:"ig-dy2-c",tag:"p",content:"프롬프트 엔지니어링 · 기록물 자동 분류 시스템 · 분류 정확도 검증 · 개선 방법론",style:{fontSize:"13px",color:"#6B6B6B",lineHeight:"1.5"}},
            ]},
            {type:"card",id:"ig-dy3",style:{padding:"24px 28px",background:"#fff",borderRadius:"14px",boxShadow:"0 2px 12px rgba(0,0,0,0.05)",display:"grid",gridTemplateColumns:"100px 200px 1fr",gap:"20px",alignItems:"center"},children:[
              {type:"div",id:"ig-dy3-d",style:{background:"linear-gradient(135deg,#1B3A5C,#2E5F8A)",borderRadius:"10px",padding:"12px",textAlign:"center",color:"#fff"},children:[
                {type:"text",id:"ig-dy3-dn",content:"DAY 3",style:{fontSize:"14px",fontWeight:"800"}},
                {type:"text",id:"ig-dy3-dd",content:"3/17 (수)",style:{fontSize:"11px",opacity:"0.7",marginTop:"2px",display:"block"}},
              ]},
              {type:"text",id:"ig-dy3-t",tag:"h4",content:"메타데이터 자동 생성",style:{fontSize:"16px",fontWeight:"700",color:"#1B3A5C"}},
              {type:"text",id:"ig-dy3-c",tag:"p",content:"메타데이터 자동 추출/생성 · 표준 매핑 · 품질 검증 워크플로우 · 대량 처리 자동화",style:{fontSize:"13px",color:"#6B6B6B",lineHeight:"1.5"}},
            ]},
            {type:"card",id:"ig-dy4",style:{padding:"24px 28px",background:"#fff",borderRadius:"14px",boxShadow:"0 2px 12px rgba(0,0,0,0.05)",display:"grid",gridTemplateColumns:"100px 200px 1fr",gap:"20px",alignItems:"center"},children:[
              {type:"div",id:"ig-dy4-d",style:{background:"linear-gradient(135deg,#1B3A5C,#2E5F8A)",borderRadius:"10px",padding:"12px",textAlign:"center",color:"#fff"},children:[
                {type:"text",id:"ig-dy4-dn",content:"DAY 4",style:{fontSize:"14px",fontWeight:"800"}},
                {type:"text",id:"ig-dy4-dd",content:"3/18 (목)",style:{fontSize:"11px",opacity:"0.7",marginTop:"2px",display:"block"}},
              ]},
              {type:"text",id:"ig-dy4-t",tag:"h4",content:"AI 검색 시스템 구축",style:{fontSize:"16px",fontWeight:"700",color:"#1B3A5C"}},
              {type:"text",id:"ig-dy4-c",tag:"p",content:"시맨틱 검색 엔진 · RAG 기록관리 적용 · 자연어 검색 인터페이스 · 검색 품질 평가",style:{fontSize:"13px",color:"#6B6B6B",lineHeight:"1.5"}},
            ]},
            {type:"card",id:"ig-dy5",style:{padding:"24px 28px",background:"#fff",borderRadius:"14px",boxShadow:"0 2px 12px rgba(0,0,0,0.05)",display:"grid",gridTemplateColumns:"100px 200px 1fr",gap:"20px",alignItems:"center",border:"2px solid #C4452C"},children:[
              {type:"div",id:"ig-dy5-d",style:{background:"linear-gradient(135deg,#C4452C,#FF7A5C)",borderRadius:"10px",padding:"12px",textAlign:"center",color:"#fff"},children:[
                {type:"text",id:"ig-dy5-dn",content:"DAY 5",style:{fontSize:"14px",fontWeight:"800"}},
                {type:"text",id:"ig-dy5-dd",content:"3/19 (금)",style:{fontSize:"11px",opacity:"0.7",marginTop:"2px",display:"block"}},
              ]},
              {type:"text",id:"ig-dy5-t",tag:"h4",content:"종합 프로젝트 & 평가",style:{fontSize:"16px",fontWeight:"700",color:"#C4452C"}},
              {type:"text",id:"ig-dy5-c",tag:"p",content:"실제 데이터 기반 종합 프로젝트 · 팀별 발표 · 상호 피드백 · 수료 평가 · 수료식",style:{fontSize:"13px",color:"#6B6B6B",lineHeight:"1.5"}},
            ]},
          ]},
        ]},
      ]},
      // 슬라이드 5: 교육 준비사항 & 평가
      {type:"section",id:"ig-s5",style:{minHeight:"100vh",padding:"80px 48px",display:"flex",flexDirection:"column",justifyContent:"center",background:"#1B3A5C"},children:[
        {type:"div",id:"ig-s5-inner",style:{maxWidth:"1000px",margin:"0 auto",width:"100%"},children:[
          {type:"div",id:"ig-s5-head",style:{marginBottom:"48px"},children:[
            {type:"text",id:"ig-s5-num",content:"04",style:{fontSize:"48px",fontWeight:"800",color:"#C4452C",opacity:"0.4",lineHeight:"1"}},
            {type:"text",id:"ig-s5-t",tag:"h2",content:"교육 준비사항 & 평가",style:{fontSize:"36px",fontWeight:"800",color:"#fff",marginTop:"-8px"}},
          ]},
          {type:"div",id:"ig-s5-grid",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"28px"},children:[
            {type:"card",id:"ig-prep",style:{padding:"32px",background:"rgba(255,255,255,0.06)",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.1)"},children:[
              {type:"text",id:"ig-prep-t",tag:"h3",content:"🛠️ 사전 준비사항",style:{fontSize:"20px",fontWeight:"700",marginBottom:"20px"}},
              {type:"text",id:"ig-prep-1",content:"✅ 노트북 지참 (Windows/Mac)",style:{fontSize:"14px",marginBottom:"10px",opacity:"0.85",display:"block"}},
              {type:"text",id:"ig-prep-2",content:"✅ Chrome 브라우저 설치",style:{fontSize:"14px",marginBottom:"10px",opacity:"0.85",display:"block"}},
              {type:"text",id:"ig-prep-3",content:"✅ ChatGPT / Claude 계정 생성",style:{fontSize:"14px",marginBottom:"10px",opacity:"0.85",display:"block"}},
              {type:"text",id:"ig-prep-4",content:"✅ Python 3.10+ 설치 (안내 자료 배포 예정)",style:{fontSize:"14px",marginBottom:"10px",opacity:"0.85",display:"block"}},
              {type:"text",id:"ig-prep-5",content:"✅ 교육 전 사전학습 자료 확인 (이메일 발송)",style:{fontSize:"14px",opacity:"0.85",display:"block"}},
            ]},
            {type:"card",id:"ig-eval",style:{padding:"32px",background:"rgba(255,255,255,0.06)",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.1)"},children:[
              {type:"text",id:"ig-eval-t",tag:"h3",content:"📋 평가 방법",style:{fontSize:"20px",fontWeight:"700",marginBottom:"20px"}},
              {type:"div",id:"ig-ev1",style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid rgba(255,255,255,0.1)"},children:[
                {type:"text",id:"ig-ev1l",content:"출석",style:{fontSize:"14px",opacity:"0.85"}},
                {type:"text",id:"ig-ev1v",content:"30%",style:{fontSize:"18px",fontWeight:"700",color:"#58A6FF"}},
              ]},
              {type:"div",id:"ig-ev2",style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid rgba(255,255,255,0.1)"},children:[
                {type:"text",id:"ig-ev2l",content:"일일 실습 과제",style:{fontSize:"14px",opacity:"0.85"}},
                {type:"text",id:"ig-ev2v",content:"30%",style:{fontSize:"18px",fontWeight:"700",color:"#58A6FF"}},
              ]},
              {type:"div",id:"ig-ev3",style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid rgba(255,255,255,0.1)"},children:[
                {type:"text",id:"ig-ev3l",content:"종합 프로젝트",style:{fontSize:"14px",opacity:"0.85"}},
                {type:"text",id:"ig-ev3v",content:"40%",style:{fontSize:"18px",fontWeight:"700",color:"#C4452C"}},
              ]},
              {type:"div",id:"ig-ev-note",style:{marginTop:"16px",padding:"14px",background:"rgba(232,87,58,0.12)",borderRadius:"10px"},children:[
                {type:"text",id:"ig-ev-note-t",content:"수료 기준: 총점 60점 이상 + 출석 80% 이상",style:{fontSize:"13px",fontWeight:"600",color:"#FF7A5C"}},
              ]},
            ]},
          ]},
        ]},
      ]},
      // 슬라이드 6: 강사 소개 & 문의
      {type:"section",id:"ig-s6",style:{minHeight:"100vh",padding:"80px 48px",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",background:"linear-gradient(165deg,#0F2440,#1B3A5C 60%,#2E5F8A 100%)",textAlign:"center"},children:[
        {type:"div",id:"ig-s6-inner",style:{maxWidth:"700px"},children:[
          {type:"div",id:"ig-s6-head",style:{marginBottom:"48px"},children:[
            {type:"text",id:"ig-s6-num",content:"05",style:{fontSize:"48px",fontWeight:"800",color:"#C4452C",opacity:"0.4",lineHeight:"1"}},
            {type:"text",id:"ig-s6-t",tag:"h2",content:"강사 소개",style:{fontSize:"36px",fontWeight:"800",marginTop:"-8px"}},
          ]},
          {type:"div",id:"ig-prof",style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"20px",marginBottom:"48px"},children:[
            {type:"div",id:"ig-avatar",style:{width:"100px",height:"100px",background:"linear-gradient(135deg,#C4452C,#FF7A5C)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"44px"},content:"👨‍🏫"},
            {type:"text",id:"ig-pname",tag:"h3",content:"홍길동 강사",style:{fontSize:"24px",fontWeight:"700"}},
            {type:"text",id:"ig-ptitle",content:"국가기록원 기록관리교육센터 · AI 기록관리 전문강사",style:{fontSize:"14px",opacity:"0.7"}},
            {type:"div",id:"ig-pcareer",style:{display:"flex",flexDirection:"column",gap:"6px",marginTop:"8px"},children:[
              {type:"text",id:"ig-pc1",content:"• 국가기록원 기록관리 20년 경력",style:{fontSize:"13px",opacity:"0.6"}},
              {type:"text",id:"ig-pc2",content:"• AI/LLM 기록관리 적용 연구 프로젝트 주관",style:{fontSize:"13px",opacity:"0.6"}},
              {type:"text",id:"ig-pc3",content:"• 정보관리기술사 · 기록관리학 박사",style:{fontSize:"13px",opacity:"0.6"}},
            ]},
          ]},
          {type:"div",id:"ig-line2",style:{width:"60px",height:"2px",background:"rgba(255,255,255,0.2)",margin:"0 auto 36px"},content:""},
          {type:"text",id:"ig-contact-t",tag:"h3",content:"문의 안내",style:{fontSize:"20px",fontWeight:"700",marginBottom:"16px"}},
          {type:"card",id:"ig-contact",style:{padding:"24px",background:"rgba(255,255,255,0.06)",borderRadius:"14px",border:"1px solid rgba(255,255,255,0.1)",textAlign:"left"},children:[
            {type:"text",id:"ig-ct1",content:"📞 042-481-6100",style:{fontSize:"14px",marginBottom:"8px",opacity:"0.8",display:"block"}},
            {type:"text",id:"ig-ct2",content:"📧 edu@archives.go.kr",style:{fontSize:"14px",marginBottom:"8px",opacity:"0.8",display:"block"}},
            {type:"text",id:"ig-ct3",content:"🌐 www.archives.go.kr/edu",style:{fontSize:"14px",opacity:"0.8",display:"block"}},
          ]},
          {type:"div",id:"ig-thanks",style:{marginTop:"48px"},children:[
            {type:"text",id:"ig-thanks-t",tag:"h2",content:"감사합니다",style:{fontSize:"32px",fontWeight:"800",marginBottom:"8px"}},
            {type:"text",id:"ig-thanks-s",content:"함께 배우고 성장하는 5일이 되길 바랍니다 🙏",style:{fontSize:"16px",opacity:"0.7"}},
          ]},
        ]},
      ]},
    ]}
  },
  "lecturer-brief": {
    n: "강사 출강안내", i: "📨", d: "강사에게 보내는 과정안내",
    j: {type:"page",name:"LecturerBrief",id:"root",style:{background:"#FAFAF8",minHeight:"100vh"},children:[
      // 헤더
      {type:"header",id:"lb-hd",style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 32px",background:"#1B3A5C",color:"#fff"},children:[
        {type:"text",id:"lb-logo",content:"🏛️ 국가기록원 기록관리교육센터",style:{fontSize:"16px",fontWeight:"700"}},
        {type:"text",id:"lb-doc",content:"강의 의뢰 및 출강 안내",style:{fontSize:"13px",opacity:"0.7"}},
      ]},
      // 타이틀
      {type:"section",id:"lb-hero",style:{padding:"48px 32px 40px",textAlign:"center",background:"linear-gradient(165deg,#0F2440,#1B3A5C 60%,#2E5F8A)",color:"#fff"},children:[
        {type:"badge",id:"lb-badge",content:"2026년 상반기",style:{display:"inline-block",padding:"6px 18px",background:"rgba(232,87,58,0.9)",borderRadius:"20px",fontSize:"13px",fontWeight:"600",marginBottom:"16px"}},
        {type:"text",id:"lb-title",tag:"h1",content:"인공지능 기술의 이해",style:{fontSize:"40px",fontWeight:"800",marginBottom:"10px",letterSpacing:"-1px"}},
        {type:"text",id:"lb-sub",tag:"p",content:"강의 의뢰 및 출강 안내",style:{fontSize:"18px",opacity:"0.75"}},
      ]},
      // Ⅰ. 강의 개요
      {type:"section",id:"lb-overview",style:{maxWidth:"900px",margin:"0 auto",padding:"40px 32px"},children:[
        {type:"div",id:"lb-sec1-head",style:{display:"flex",alignItems:"center",gap:"12px",marginBottom:"24px",paddingBottom:"12px",borderBottom:"2px solid #1B3A5C"},children:[
          {type:"div",id:"lb-sec1-num",style:{width:"32px",height:"32px",background:"#1B3A5C",borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:"800",fontSize:"14px"},content:"Ⅰ"},
          {type:"text",id:"lb-sec1-t",tag:"h2",content:"강의 개요",style:{fontSize:"22px",fontWeight:"800",color:"#1B3A5C"}},
        ]},
        // 테이블
        {type:"card",id:"lb-table",style:{background:"#fff",borderRadius:"12px",overflow:"hidden",boxShadow:"0 2px 12px rgba(0,0,0,0.06)",marginBottom:"16px"},children:[
          {type:"div",id:"lb-th",style:{display:"grid",gridTemplateColumns:"140px 100px 60px 60px 180px 60px 150px",background:"#1B3A5C",color:"#fff",fontSize:"12px",fontWeight:"600",textAlign:"center"},children:[
            {type:"text",id:"th-1",content:"과정명",style:{padding:"12px 8px"}},
            {type:"text",id:"th-2",content:"교육대상",style:{padding:"12px 8px"}},
            {type:"text",id:"th-3",content:"형태",style:{padding:"12px 8px"}},
            {type:"text",id:"th-4",content:"기수",style:{padding:"12px 8px"}},
            {type:"text",id:"th-5",content:"강의 일시",style:{padding:"12px 8px"}},
            {type:"text",id:"th-6",content:"정원",style:{padding:"12px 8px"}},
            {type:"text",id:"th-7",content:"교육장소",style:{padding:"12px 8px"}},
          ]},
          {type:"div",id:"lb-tr1",style:{display:"grid",gridTemplateColumns:"140px 100px 60px 60px 180px 60px 150px",fontSize:"13px",textAlign:"center",borderBottom:"1px solid #EEEAE5",alignItems:"center"},children:[
            {type:"text",id:"td-1a",content:"인공지능\n기술의 이해",style:{padding:"14px 8px",fontWeight:"600",whiteSpace:"pre-line"}},
            {type:"text",id:"td-2a",content:"기록관\n종사자",style:{padding:"14px 8px",color:"#6B6B6B",whiteSpace:"pre-line"}},
            {type:"text",id:"td-3a",content:"집합",style:{padding:"14px 8px",color:"#6B6B6B"}},
            {type:"text",id:"td-4a",content:"1기",style:{padding:"14px 8px",fontWeight:"600"}},
            {type:"text",id:"td-5a",content:"3.26.(목) 13:00~17:00",style:{padding:"14px 8px",color:"#C4452C",fontWeight:"600"}},
            {type:"text",id:"td-6a",content:"30명",style:{padding:"14px 8px"}},
            {type:"text",id:"td-7a",content:"국가기록원\n성남분원",style:{padding:"14px 8px",color:"#6B6B6B",whiteSpace:"pre-line"}},
          ]},
          {type:"div",id:"lb-tr2",style:{display:"grid",gridTemplateColumns:"140px 100px 60px 60px 180px 60px 150px",fontSize:"13px",textAlign:"center",alignItems:"center"},children:[
            {type:"text",id:"td-1b",content:"",style:{padding:"14px 8px"}},
            {type:"text",id:"td-2b",content:"",style:{padding:"14px 8px"}},
            {type:"text",id:"td-3b",content:"",style:{padding:"14px 8px"}},
            {type:"text",id:"td-4b",content:"2기",style:{padding:"14px 8px",fontWeight:"600"}},
            {type:"text",id:"td-5b",content:"10.14.(수) 13:00~17:00",style:{padding:"14px 8px",color:"#C4452C",fontWeight:"600"}},
            {type:"text",id:"td-6b",content:"30명",style:{padding:"14px 8px"}},
            {type:"text",id:"td-7b",content:"",style:{padding:"14px 8px"}},
          ]},
        ]},
        {type:"text",id:"lb-note1",content:"※ 교육 내용 및 시간표는 아래를 참조해 주시기 바랍니다.",style:{fontSize:"12px",color:"#9A9A9A",marginTop:"8px"}},
      ]},
      // Ⅱ. 귀하의 강의 일정 (강사별 맞춤)
      {type:"section",id:"lb-your-slot",style:{maxWidth:"900px",margin:"0 auto",padding:"0 32px 40px"},children:[
        {type:"div",id:"lb-slot-head",style:{display:"flex",alignItems:"center",gap:"12px",marginBottom:"24px",paddingBottom:"12px",borderBottom:"2px solid #C4452C"},children:[
          {type:"div",id:"lb-slot-num",style:{width:"32px",height:"32px",background:"#C4452C",borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:"800",fontSize:"14px"},content:"★"},
          {type:"text",id:"lb-slot-t",tag:"h2",content:"귀하의 강의 일정",style:{fontSize:"22px",fontWeight:"800",color:"#C4452C"}},
        ]},
        {type:"card",id:"lb-slot-card",style:{padding:"28px",background:"linear-gradient(135deg,#FFF8F6,#fff)",borderRadius:"14px",boxShadow:"0 4px 20px rgba(232,87,58,0.12)",border:"2px solid #C4452C"},children:[
          {type:"div",id:"lb-slot-grid",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"20px",marginBottom:"20px"},children:[
            {type:"div",id:"lb-slot-time",children:[
              {type:"text",id:"lb-slot-tl",content:"강의 시간",style:{fontSize:"11px",color:"#9A9A9A",display:"block",marginBottom:"4px",fontWeight:"600"}},
              {type:"text",id:"lb-slot-tv",content:"1기: 3.26.(목) 13:00~14:30\n2기: 10.14.(수) 13:00~14:30",style:{fontSize:"16px",fontWeight:"700",color:"#C4452C",whiteSpace:"pre-line",lineHeight:"1.6"}},
            ]},
            {type:"div",id:"lb-slot-subj",children:[
              {type:"text",id:"lb-slot-sl",content:"담당 과목",style:{fontSize:"11px",color:"#9A9A9A",display:"block",marginBottom:"4px",fontWeight:"600"}},
              {type:"text",id:"lb-slot-sv",content:"• 인공지능 현황 및 서비스 소개\n• 인공지능 도구 실습",style:{fontSize:"14px",fontWeight:"600",color:"#1B3A5C",whiteSpace:"pre-line",lineHeight:"1.7"}},
            ]},
          ]},
          {type:"text",id:"lb-slot-note",content:"※ 위 시간은 강사님 담당 시간입니다. 전체 시간표는 아래를 참조해 주세요.",style:{fontSize:"12px",color:"#9A9A9A",fontStyle:"italic"}},
        ]},
      ]},
      // Ⅲ. 준비 및 제출 사항
      {type:"section",id:"lb-submit",style:{maxWidth:"900px",margin:"0 auto",padding:"0 32px 40px"},children:[
        {type:"div",id:"lb-sec2-head",style:{display:"flex",alignItems:"center",gap:"12px",marginBottom:"24px",paddingBottom:"12px",borderBottom:"2px solid #1B3A5C"},children:[
          {type:"div",id:"lb-sec2-num",style:{width:"32px",height:"32px",background:"#1B3A5C",borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:"800",fontSize:"14px"},content:"Ⅲ"},
          {type:"text",id:"lb-sec2-t",tag:"h2",content:"준비 및 제출 사항",style:{fontSize:"22px",fontWeight:"800",color:"#1B3A5C"}},
        ]},
        {type:"card",id:"lb-submit-card",style:{padding:"28px",background:"#fff",borderRadius:"12px",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"},children:[
          {type:"text",id:"lb-s1",tag:"p",content:"❍ 제출 서류",style:{fontSize:"15px",fontWeight:"700",marginBottom:"12px"}},
          {type:"div",id:"lb-docs",style:{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"10px",marginBottom:"20px"},children:[
            {type:"div",id:"lb-d1",style:{padding:"12px 16px",background:"#F0EDE8",borderRadius:"8px",display:"flex",alignItems:"center",gap:"10px"},children:[
              {type:"text",id:"lb-d1i",content:"📄",style:{fontSize:"20px"}},
              {type:"text",id:"lb-d1t",content:"교안 (한글/PPT 등)",style:{fontSize:"13px",fontWeight:"600"}},
            ]},
            {type:"div",id:"lb-d2",style:{padding:"12px 16px",background:"#F0EDE8",borderRadius:"8px",display:"flex",alignItems:"center",gap:"10px"},children:[
              {type:"text",id:"lb-d2i",content:"📝",style:{fontSize:"20px"}},
              {type:"text",id:"lb-d2t",content:"저작물 이용동의서",style:{fontSize:"13px",fontWeight:"600"}},
            ]},
            {type:"div",id:"lb-d3",style:{padding:"12px 16px",background:"#F0EDE8",borderRadius:"8px",display:"flex",alignItems:"center",gap:"10px"},children:[
              {type:"text",id:"lb-d3i",content:"👤",style:{fontSize:"20px"}},
              {type:"text",id:"lb-d3t",content:"강사 프로필",style:{fontSize:"13px",fontWeight:"600"}},
            ]},
            {type:"div",id:"lb-d4",style:{padding:"12px 16px",background:"#F0EDE8",borderRadius:"8px",display:"flex",alignItems:"center",gap:"10px"},children:[
              {type:"text",id:"lb-d4i",content:"🔒",style:{fontSize:"20px"}},
              {type:"text",id:"lb-d4t",content:"개인정보 수집·이용동의서",style:{fontSize:"13px",fontWeight:"600"}},
            ]},
          ]},
          {type:"div",id:"lb-deadline",style:{padding:"16px 20px",background:"#FFF3E0",borderRadius:"10px",border:"1px solid #FFE0B2",marginBottom:"12px"},children:[
            {type:"text",id:"lb-dl-t",content:"⏰ 제출 기한: 2026. 2. 20.(금) 17:00까지",style:{fontSize:"14px",fontWeight:"700",color:"#E65100"}},
          ]},
          {type:"text",id:"lb-s-where",content:"📧 보내실 곳: 교육 담당 온메일 송부",style:{fontSize:"13px",color:"#6B6B6B"}},
        ]},
      ]},
      // Ⅲ. 유의 및 참고 사항
      {type:"section",id:"lb-notes",style:{maxWidth:"900px",margin:"0 auto",padding:"0 32px 40px"},children:[
        {type:"div",id:"lb-sec3-head",style:{display:"flex",alignItems:"center",gap:"12px",marginBottom:"24px",paddingBottom:"12px",borderBottom:"2px solid #1B3A5C"},children:[
          {type:"div",id:"lb-sec3-num",style:{width:"32px",height:"32px",background:"#1B3A5C",borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:"800",fontSize:"14px"},content:"Ⅳ"},
          {type:"text",id:"lb-sec3-t",tag:"h2",content:"유의 및 참고 사항",style:{fontSize:"22px",fontWeight:"800",color:"#1B3A5C"}},
        ]},
        {type:"card",id:"lb-notes-card",style:{padding:"28px",background:"#fff",borderRadius:"12px",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"},children:[
          {type:"text",id:"lb-n1",content:"❍ 교안 작성 시 「교안 작성 및 강의 시 유의 사항」과 「출처 명시 방법 및 예시」를 참조해 주시기 바랍니다.",style:{fontSize:"14px",lineHeight:"1.7",marginBottom:"12px",color:"#4A4A4A",display:"block"}},
          {type:"text",id:"lb-n2",content:"❍ 강의 시작 10분 전까지는 강의실에 도착해 주시기 바랍니다.",style:{fontSize:"14px",lineHeight:"1.7",marginBottom:"12px",color:"#4A4A4A",display:"block"}},
          {type:"text",id:"lb-n3",content:"❍ 교육생과 소통을 위해 강의 시간의 약 10%는 '질의·응답'이 이뤄지도록 구성해 주시기 바랍니다.",style:{fontSize:"14px",lineHeight:"1.7",marginBottom:"12px",color:"#4A4A4A",display:"block"}},
          {type:"text",id:"lb-n4",content:"❍ 주차가 필요하신 경우 사전 차량출입을 위해 차량번호를 교육담당에게 알려주시기 바랍니다.",style:{fontSize:"14px",lineHeight:"1.7",marginBottom:"12px",color:"#4A4A4A",display:"block"}},
          {type:"text",id:"lb-n5",content:"❍ 강사수당은 관련 규정에 따라 지급됩니다.",style:{fontSize:"14px",lineHeight:"1.7",marginBottom:"4px",color:"#4A4A4A",display:"block"}},
          {type:"text",id:"lb-n5-sub",content:"   * 교통비 지급이 필요한 경우 증빙자료(영수증 또는 승차권 등) 준비·제출을 부탁드립니다.",style:{fontSize:"12px",color:"#9A9A9A",display:"block"}},
        ]},
      ]},
      // 교육 내용 및 시간표
      {type:"section",id:"lb-curriculum",style:{maxWidth:"900px",margin:"0 auto",padding:"0 32px 40px"},children:[
        {type:"div",id:"lb-sec4-head",style:{display:"flex",alignItems:"center",gap:"12px",marginBottom:"24px",paddingBottom:"12px",borderBottom:"2px solid #1B3A5C"},children:[
          {type:"text",id:"lb-sec4-icon",content:"📋",style:{fontSize:"20px"}},
          {type:"text",id:"lb-sec4-t",tag:"h2",content:"교육 내용",style:{fontSize:"22px",fontWeight:"800",color:"#1B3A5C"}},
        ]},
        {type:"div",id:"lb-cur-list",style:{display:"flex",flexDirection:"column",gap:"10px"},children:[
          {type:"card",id:"lb-c1",style:{padding:"18px 22px",background:"#fff",borderRadius:"10px",boxShadow:"0 2px 8px rgba(0,0,0,0.05)",display:"grid",gridTemplateColumns:"1fr auto",gap:"16px",alignItems:"center"},children:[
            {type:"div",id:"lb-c1-info",children:[
              {type:"text",id:"lb-c1-t",tag:"h4",content:"인공지능 현황 및 서비스 소개",style:{fontSize:"15px",fontWeight:"700",marginBottom:"4px"}},
              {type:"text",id:"lb-c1-d",content:"최근의 인공지능 기술 현황 및 인공지능 서비스 도구 소개",style:{fontSize:"12px",color:"#6B6B6B"}},
            ]},
            {type:"badge",id:"lb-c1-h",content:"1.5h",style:{display:"inline-block",padding:"4px 12px",background:"#EEF2FF",color:"#1B3A5C",borderRadius:"8px",fontSize:"12px",fontWeight:"700"}},
          ]},
          {type:"card",id:"lb-c2",style:{padding:"18px 22px",background:"#fff",borderRadius:"10px",boxShadow:"0 2px 8px rgba(0,0,0,0.05)",display:"grid",gridTemplateColumns:"1fr auto",gap:"16px",alignItems:"center"},children:[
            {type:"div",id:"lb-c2-info",children:[
              {type:"text",id:"lb-c2-t",tag:"h4",content:"인공지능 에이전트(Agent) 서비스 소개",style:{fontSize:"15px",fontWeight:"700",marginBottom:"4px"}},
              {type:"text",id:"lb-c2-d",content:"다양한 인공지능 에이전트 소개",style:{fontSize:"12px",color:"#6B6B6B"}},
            ]},
            {type:"badge",id:"lb-c2-h",content:"1.5h",style:{display:"inline-block",padding:"4px 12px",background:"#EEF2FF",color:"#1B3A5C",borderRadius:"8px",fontSize:"12px",fontWeight:"700"}},
          ]},
          {type:"card",id:"lb-c3",style:{padding:"18px 22px",background:"#fff",borderRadius:"10px",boxShadow:"0 2px 8px rgba(0,0,0,0.05)",display:"grid",gridTemplateColumns:"1fr auto",gap:"16px",alignItems:"center"},children:[
            {type:"div",id:"lb-c3-info",children:[
              {type:"text",id:"lb-c3-t",tag:"h4",content:"범정부 인공지능 전환(AX) 기반 마련 전략",style:{fontSize:"15px",fontWeight:"700",marginBottom:"4px"}},
              {type:"text",id:"lb-c3-d",content:"국가 차원의 인공지능 전환(AX) 전략 소개",style:{fontSize:"12px",color:"#6B6B6B"}},
            ]},
            {type:"badge",id:"lb-c3-h",content:"2h",style:{display:"inline-block",padding:"4px 12px",background:"#EEF2FF",color:"#1B3A5C",borderRadius:"8px",fontSize:"12px",fontWeight:"700"}},
          ]},
          {type:"card",id:"lb-c4",style:{padding:"18px 22px",background:"#fff",borderRadius:"10px",boxShadow:"0 2px 8px rgba(0,0,0,0.05)",display:"grid",gridTemplateColumns:"1fr auto",gap:"16px",alignItems:"center",borderLeft:"3px solid #C4452C"},children:[
            {type:"div",id:"lb-c4-info",children:[
              {type:"text",id:"lb-c4-t",tag:"h4",content:"인공지능 도구 실습",style:{fontSize:"15px",fontWeight:"700",marginBottom:"4px",color:"#C4452C"}},
              {type:"text",id:"lb-c4-d",content:"이미지·영상 생성형 인공지능 서비스를 활용한 콘텐츠 제작 실습",style:{fontSize:"12px",color:"#6B6B6B"}},
            ]},
            {type:"badge",id:"lb-c4-h",content:"1.5h 실습",style:{display:"inline-block",padding:"4px 12px",background:"#FFF3E0",color:"#C4452C",borderRadius:"8px",fontSize:"12px",fontWeight:"700"}},
          ]},
          {type:"card",id:"lb-c5",style:{padding:"18px 22px",background:"#fff",borderRadius:"10px",boxShadow:"0 2px 8px rgba(0,0,0,0.05)",display:"grid",gridTemplateColumns:"1fr auto",gap:"16px",alignItems:"center",borderLeft:"3px solid #C4452C"},children:[
            {type:"div",id:"lb-c5-info",children:[
              {type:"text",id:"lb-c5-t",tag:"h4",content:"인공지능 에이전트 서비스 실습",style:{fontSize:"15px",fontWeight:"700",marginBottom:"4px",color:"#C4452C"}},
              {type:"text",id:"lb-c5-d",content:"인공지능 에이전트를 활용한 업무 자동화 서비스 제작 실습",style:{fontSize:"12px",color:"#6B6B6B"}},
            ]},
            {type:"badge",id:"lb-c5-h",content:"1.5h 실습",style:{display:"inline-block",padding:"4px 12px",background:"#FFF3E0",color:"#C4452C",borderRadius:"8px",fontSize:"12px",fontWeight:"700"}},
          ]},
          {type:"card",id:"lb-c6",style:{padding:"18px 22px",background:"#fff",borderRadius:"10px",boxShadow:"0 2px 8px rgba(0,0,0,0.05)",display:"grid",gridTemplateColumns:"1fr auto",gap:"16px",alignItems:"center",borderLeft:"3px solid #C4452C"},children:[
            {type:"div",id:"lb-c6-info",children:[
              {type:"text",id:"lb-c6-t",tag:"h4",content:"인공지능을 활용한 홈페이지 제작",style:{fontSize:"15px",fontWeight:"700",marginBottom:"4px",color:"#C4452C"}},
              {type:"text",id:"lb-c6-d",content:"인공지능 서비스 도구를 활용한 개인/기관 홍보 랜딩 페이지 제작",style:{fontSize:"12px",color:"#6B6B6B"}},
            ]},
            {type:"badge",id:"lb-c6-h",content:"1.5h 실습",style:{display:"inline-block",padding:"4px 12px",background:"#FFF3E0",color:"#C4452C",borderRadius:"8px",fontSize:"12px",fontWeight:"700"}},
          ]},
          {type:"card",id:"lb-c7",style:{padding:"18px 22px",background:"#fff",borderRadius:"10px",boxShadow:"0 2px 8px rgba(0,0,0,0.05)",display:"grid",gridTemplateColumns:"1fr auto",gap:"16px",alignItems:"center",borderLeft:"3px solid #C4452C"},children:[
            {type:"div",id:"lb-c7-info",children:[
              {type:"text",id:"lb-c7-t",tag:"h4",content:"인공지능 도구를 활용한 미니 프로젝트",style:{fontSize:"15px",fontWeight:"700",marginBottom:"4px",color:"#C4452C"}},
              {type:"text",id:"lb-c7-d",content:"인공지능 도구를 활용한 개인/기관 챗봇 제작 실습",style:{fontSize:"12px",color:"#6B6B6B"}},
            ]},
            {type:"badge",id:"lb-c7-h",content:"2.5h 실습",style:{display:"inline-block",padding:"4px 12px",background:"#FFF3E0",color:"#C4452C",borderRadius:"8px",fontSize:"12px",fontWeight:"700"}},
          ]},
        ]},
        {type:"div",id:"lb-total",style:{display:"flex",justifyContent:"flex-end",marginTop:"12px"},children:[
          {type:"badge",id:"lb-total-badge",content:"총 교육시간: 13시간 (2일)",style:{display:"inline-block",padding:"8px 20px",background:"#1B3A5C",color:"#fff",borderRadius:"8px",fontSize:"13px",fontWeight:"700"}},
        ]},
      ]},
      // 시간표
      {type:"section",id:"lb-timetable",style:{maxWidth:"900px",margin:"0 auto",padding:"0 32px 40px"},children:[
        {type:"div",id:"lb-sec5-head",style:{display:"flex",alignItems:"center",gap:"12px",marginBottom:"24px",paddingBottom:"12px",borderBottom:"2px solid #1B3A5C"},children:[
          {type:"text",id:"lb-sec5-icon",content:"🕐",style:{fontSize:"20px"}},
          {type:"text",id:"lb-sec5-t",tag:"h2",content:"시간표",style:{fontSize:"22px",fontWeight:"800",color:"#1B3A5C"}},
        ]},
        {type:"card",id:"lb-tt",style:{background:"#fff",borderRadius:"12px",overflow:"hidden",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"},children:[
          // 헤더
          {type:"div",id:"lb-tt-h",style:{display:"grid",gridTemplateColumns:"120px 1fr 1fr",background:"#1B3A5C",color:"#fff",fontSize:"13px",fontWeight:"700",textAlign:"center"},children:[
            {type:"text",id:"tt-h0",content:"시간",style:{padding:"12px"}},
            {type:"text",id:"tt-h1",content:"1일차",style:{padding:"12px"}},
            {type:"text",id:"tt-h2",content:"2일차",style:{padding:"12px"}},
          ]},
          {type:"div",id:"lb-tt-r1",style:{display:"grid",gridTemplateColumns:"120px 1fr 1fr",fontSize:"12px",textAlign:"center",borderBottom:"1px solid #EEEAE5"},children:[
            {type:"text",id:"tt-t1",content:"10:00~12:00",style:{padding:"14px 8px",fontWeight:"600",background:"#F0EDE8"}},
            {type:"div",id:"tt-d1a",style:{padding:"14px 8px",borderRight:"1px solid #EEEAE5"},children:[
              {type:"text",id:"tt-d1a-t",content:"등록, 과정 안내 및 입교식",style:{fontWeight:"600",display:"block",marginBottom:"4px"}},
              {type:"text",id:"tt-d1a-d",content:"범정부 AI 전환(AX) 전략",style:{color:"#6B6B6B"}},
            ]},
            {type:"div",id:"tt-d1b",style:{padding:"14px 8px"},children:[
              {type:"text",id:"tt-d1b-t",content:"인공지능 현황 및\n서비스 소개",style:{fontWeight:"600",whiteSpace:"pre-line"}},
            ]},
          ]},
          {type:"div",id:"lb-tt-lunch",style:{display:"grid",gridTemplateColumns:"120px 1fr 1fr",fontSize:"12px",textAlign:"center",borderBottom:"1px solid #EEEAE5",background:"#FAFAF8"},children:[
            {type:"text",id:"tt-lunch-t",content:"12:00~13:00",style:{padding:"10px 8px",fontWeight:"600",background:"#F0EDE8"}},
            {type:"text",id:"tt-lunch-1",content:"🍽️ 점심",style:{padding:"10px 8px",color:"#9A9A9A",borderRight:"1px solid #EEEAE5"}},
            {type:"text",id:"tt-lunch-2",content:"🍽️ 점심",style:{padding:"10px 8px",color:"#9A9A9A"}},
          ]},
          {type:"div",id:"lb-tt-r2",style:{display:"grid",gridTemplateColumns:"120px 1fr 1fr",fontSize:"12px",textAlign:"center",borderBottom:"1px solid #EEEAE5"},children:[
            {type:"text",id:"tt-t2",content:"13:00~14:30",style:{padding:"14px 8px",fontWeight:"600",background:"#F0EDE8"}},
            {type:"div",id:"tt-d2a",style:{padding:"14px 8px",borderRight:"1px solid #EEEAE5",background:"#FFF8F6"},children:[
              {type:"text",id:"tt-d2a-t",content:"🔧 인공지능 도구 실습",style:{fontWeight:"600",color:"#C4452C",display:"block",marginBottom:"2px"}},
              {type:"text",id:"tt-d2a-d",content:"콘텐츠 제작",style:{color:"#6B6B6B"}},
            ]},
            {type:"div",id:"tt-d2b",style:{padding:"14px 8px",background:"#FFF8F6"},children:[
              {type:"text",id:"tt-d2b-t",content:"🔧 AI 홈페이지 제작",style:{fontWeight:"600",color:"#C4452C",display:"block",marginBottom:"2px"}},
              {type:"text",id:"tt-d2b-d",content:"랜딩페이지 제작",style:{color:"#6B6B6B"}},
            ]},
          ]},
          {type:"div",id:"lb-tt-r3",style:{display:"grid",gridTemplateColumns:"120px 1fr 1fr",fontSize:"12px",textAlign:"center",borderBottom:"1px solid #EEEAE5"},children:[
            {type:"text",id:"tt-t3",content:"14:30~17:00",style:{padding:"14px 8px",fontWeight:"600",background:"#F0EDE8"}},
            {type:"div",id:"tt-d3a",style:{padding:"14px 8px",borderRight:"1px solid #EEEAE5"},children:[
              {type:"text",id:"tt-d3a-t",content:"AI 에이전트 서비스 소개",style:{fontWeight:"600",display:"block",marginBottom:"4px"}},
              {type:"text",id:"tt-d3a-d",content:"🔧 에이전트 서비스 실습\n(업무 자동화)",style:{color:"#C4452C",fontWeight:"600",whiteSpace:"pre-line"}},
            ]},
            {type:"div",id:"tt-d3b",style:{padding:"14px 8px",background:"#FFF8F6"},children:[
              {type:"text",id:"tt-d3b-t",content:"🔧 미니 프로젝트",style:{fontWeight:"600",color:"#C4452C",display:"block",marginBottom:"2px"}},
              {type:"text",id:"tt-d3b-d",content:"개인/기관 챗봇 제작",style:{color:"#6B6B6B"}},
            ]},
          ]},
          {type:"div",id:"lb-tt-r4",style:{display:"grid",gridTemplateColumns:"120px 1fr 1fr",fontSize:"12px",textAlign:"center",background:"#F0EDE8"},children:[
            {type:"text",id:"tt-t4",content:"17:00~17:30",style:{padding:"10px 8px",fontWeight:"600"}},
            {type:"text",id:"tt-d4a",content:"",style:{padding:"10px 8px",borderRight:"1px solid #EEEAE5"}},
            {type:"text",id:"tt-d4b",content:"설문조사 및 마무리",style:{padding:"10px 8px",color:"#6B6B6B"}},
          ]},
        ]},
      ]},
      // 교육장소 안내
      {type:"section",id:"lb-location",style:{maxWidth:"900px",margin:"0 auto",padding:"0 32px 40px"},children:[
        {type:"div",id:"lb-sec6-head",style:{display:"flex",alignItems:"center",gap:"12px",marginBottom:"24px",paddingBottom:"12px",borderBottom:"2px solid #1B3A5C"},children:[
          {type:"text",id:"lb-sec6-icon",content:"📍",style:{fontSize:"20px"}},
          {type:"text",id:"lb-sec6-t",tag:"h2",content:"교육 장소",style:{fontSize:"22px",fontWeight:"800",color:"#1B3A5C"}},
        ]},
        {type:"card",id:"lb-loc-card",style:{padding:"28px",background:"#fff",borderRadius:"12px",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"},children:[
          {type:"text",id:"lb-loc-name",tag:"h3",content:"국가기록원 성남분원 (기록관리교육센터)",style:{fontSize:"18px",fontWeight:"700",marginBottom:"12px",color:"#1B3A5C"}},
          {type:"text",id:"lb-loc-addr",content:"📍 경기도 성남시 수정구 대왕판교로 851번길 30",style:{fontSize:"14px",color:"#6B6B6B",marginBottom:"16px",display:"block"}},
          {type:"div",id:"lb-loc-map",style:{width:"100%",height:"200px",background:"linear-gradient(135deg,#E0DDD8,#F5E6D3)",borderRadius:"10px",display:"flex",alignItems:"center",justifyContent:"center"},children:[
            {type:"text",id:"lb-loc-map-placeholder",content:"🗺️ 지도 영역",style:{fontSize:"24px",color:"#9A9A9A"}},
          ]},
        ]},
      ]},
      // 강사 수당 안내
      {type:"section",id:"lb-fee",style:{maxWidth:"900px",margin:"0 auto",padding:"0 32px 40px"},children:[
        {type:"div",id:"lb-sec7-head",style:{display:"flex",alignItems:"center",gap:"12px",marginBottom:"24px",paddingBottom:"12px",borderBottom:"2px solid #1B3A5C"},children:[
          {type:"text",id:"lb-sec7-icon",content:"💰",style:{fontSize:"20px"}},
          {type:"text",id:"lb-sec7-t",tag:"h2",content:"강사 수당 안내",style:{fontSize:"22px",fontWeight:"800",color:"#1B3A5C"}},
        ]},
        {type:"card",id:"lb-fee-card",style:{background:"#fff",borderRadius:"12px",overflow:"hidden",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"},children:[
          {type:"div",id:"lb-fee-th",style:{display:"grid",gridTemplateColumns:"80px 1fr 1fr",background:"#1B3A5C",color:"#fff",fontSize:"12px",fontWeight:"600",textAlign:"center"},children:[
            {type:"text",id:"fee-th0",content:"구분",style:{padding:"10px 8px"}},
            {type:"text",id:"fee-th1",content:"대상",style:{padding:"10px 8px"}},
            {type:"text",id:"fee-th2",content:"지급 기준",style:{padding:"10px 8px"}},
          ]},
          {type:"div",id:"lb-fee-r1",style:{display:"grid",gridTemplateColumns:"80px 1fr 1fr",fontSize:"12px",textAlign:"center",borderBottom:"1px solid #EEEAE5",alignItems:"center"},children:[
            {type:"text",id:"fee-r1a",content:"일반(Ⅰ)",style:{padding:"12px 8px",fontWeight:"600",background:"#F0EDE8"}},
            {type:"text",id:"fee-r1b",content:"대학교수, 4급이상 공무원,\n공공기관 임원",style:{padding:"12px 8px",color:"#6B6B6B",whiteSpace:"pre-line",fontSize:"11px"}},
            {type:"text",id:"fee-r1c",content:"최초 1h 30만원\n초과 1h당 15만원",style:{padding:"12px 8px",fontWeight:"600",color:"#C4452C",whiteSpace:"pre-line"}},
          ]},
          {type:"div",id:"lb-fee-r2",style:{display:"grid",gridTemplateColumns:"80px 1fr 1fr",fontSize:"12px",textAlign:"center",alignItems:"center"},children:[
            {type:"text",id:"fee-r2a",content:"일반(Ⅱ)",style:{padding:"12px 8px",fontWeight:"600",background:"#F0EDE8"}},
            {type:"text",id:"fee-r2b",content:"5급이하 공무원,\n공공기관 직원 등",style:{padding:"12px 8px",color:"#6B6B6B",whiteSpace:"pre-line",fontSize:"11px"}},
            {type:"text",id:"fee-r2c",content:"최초 1h 20만원\n초과 1h당 10만원",style:{padding:"12px 8px",fontWeight:"600",color:"#1B3A5C",whiteSpace:"pre-line"}},
          ]},
        ]},
        {type:"text",id:"lb-fee-note",content:"* 강사 여비는 공무원여비규정에 따르되, 일비·식비를 제외한 교통비 지급 (교통비 증빙자료 준비·제출)",style:{fontSize:"11px",color:"#9A9A9A",marginTop:"10px"}},
      ]},
      // 푸터
      {type:"footer",id:"lb-ft",style:{padding:"24px 32px",background:"#0F2440",color:"#fff",textAlign:"center"},children:[
        {type:"text",id:"lb-ft1",content:"국가기록원 기록관리교육센터",style:{fontWeight:"600",fontSize:"14px",marginBottom:"4px"}},
        {type:"text",id:"lb-ft2",content:"문의: 교육 담당 온메일 | 국가기록원 성남분원",style:{fontSize:"12px",opacity:"0.6"}},
      ]},
    ]}
  },
};

// --- Renderer ---
const MEDIA_TYPES = ["img","video","audio","icon"];
const RN = ({ node, onSel, selId, isVisual, onEdit, onMediaChange }) => {
  const [editing, setEditing] = useState(false);
  const [popup, setPopup] = useState(null); // "url"|"file"|null
  const [urlVal, setUrlVal] = useState("");
  const editRef = useRef(null);
  const fileRef = useRef(null);
  const urlRef = useRef(null);
  if (!node) return null;
  const tm = {page:"div","phone-frame":"div",section:"section",header:"header",nav:"nav",main:"main",aside:"aside",footer:"footer",card:"div",text:"div",button:"div",link:"div",badge:"span",div:"div",img:"div",video:"div",audio:"div",icon:"div",form:"div"};
  const Tag = node.tag || tm[node.type] || "div";
  const isCanvasRoot = node.type === "page" || node.type === "phone-frame";
  const st = {...(node.style||{})};
  // 캔버스 최상위(page·phone-frame)는 밝은 배경이므로 글자색이 없으면 어두운 잉크색으로 상속
  if ((node.type === "page" || node.type === "phone-frame") && !st.color) st.color = "#1A1A1A";
  const isSel = selId && node.id === selId;
  if (isSel) { st.outline = "2px solid #58A6FF"; st.outlineOffset = "-2px"; }
  if (isVisual) { st.cursor = "pointer"; st.minHeight = st.minHeight || "8px"; st.position = st.position || "relative"; }
  if (editing || popup) { st.outline = "2px solid #C4452C"; st.outlineOffset = "-2px"; }

  const click = (e) => { e.preventDefault(); e.stopPropagation(); if (!editing && !popup) onSel?.(node); };

  // --- Popover for media/link ---
  const popStyle = {position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",zIndex:999,background:"#fff",borderRadius:12,boxShadow:"0 8px 32px rgba(0,0,0,0.22)",padding:16,minWidth:260,maxWidth:320};
  const popBtnBase = {padding:"8px 12px",border:"none",borderRadius:8,fontSize:12,fontWeight:600,cursor:"pointer",width:"100%",marginBottom:6,display:"flex",alignItems:"center",gap:8};

  const showMediaPopup = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (!isVisual) return;
    setPopup("choose"); setUrlVal(node.src||node.href||"");
  };

  const submitUrl = () => {
    if (!urlVal.trim()) { setPopup(null); return; }
    if (node.type === "link" || node.type === "button") {
      onMediaChange?.(node.id, "href", urlVal.trim());
    } else {
      onMediaChange?.(node.id, "src", urlVal.trim());
    }
    setPopup(null); setUrlVal("");
  };

  const handleFile = (e) => {
    const f = e.target.files?.[0]; if (!f || !onMediaChange) return;
    const reader = new FileReader();
    reader.onload = (ev) => { onMediaChange(node.id, "src", ev.target.result); };
    reader.readAsDataURL(f);
    e.target.value = ""; setPopup(null);
  };

  // --- Text inline editing ---
  const dblClickText = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (!isVisual || !node.content) return;
    setEditing(true);
    setTimeout(() => {
      if (editRef.current) {
        editRef.current.focus();
        try { const r = document.createRange(); r.selectNodeContents(editRef.current); const s = window.getSelection(); s.removeAllRanges(); s.addRange(r); } catch(ex) {}
      }
    }, 20);
  };
  const handleBlur = () => {
    if (editRef.current && onEdit) {
      const newText = editRef.current.innerText;
      if (newText !== node.content) onEdit(node.id, newText);
    }
    setEditing(false);
  };
  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); editRef.current?.blur(); }
    if (e.key === "Escape") { editRef.current.innerText = node.content || ""; setEditing(false); }
  };

  const editableSpan = (text) => (
    <span ref={editRef} contentEditable suppressContentEditableWarning onBlur={handleBlur} onKeyDown={handleKey}
      style={{whiteSpace:"pre-line",outline:"none",display:"inline-block",minWidth:20,caretColor:"#C4452C"}}>{text}</span>
  );
  const placeholder = (icon, label, sub) => (
    <>{isVisual ? <><span style={{fontSize:32,opacity:0.5}}>{icon}</span><span style={{fontSize:11,color:"#9A9A9A",fontWeight:600}}>{label}</span><span style={{fontSize:10,color:"#BCBCBC"}}>{sub}</span></> : <span style={{fontSize:32,opacity:0.4}}>{icon}</span>}</>
  );
  const phStyle = (extra) => ({...st, background: st.background || "linear-gradient(135deg,#E0DDD8,#F5E6D3)", display:"flex", alignItems:"center", justifyContent:"center", minHeight: st.minHeight||st.height||"140px", flexDirection:"column", gap:"8px", ...extra});

  const fileAcceptMap = {img:"image/*",video:"video/*",audio:"audio/*"};
  const typeLabels = {img:{icon:"🖼️",name:"이미지",ph:"https://example.com/image.jpg"},video:{icon:"🎬",name:"영상",ph:"YouTube URL 또는 영상 파일 URL"},audio:{icon:"🎵",name:"오디오",ph:"https://example.com/audio.mp3"},link:{icon:"🔗",name:"링크",ph:"https://example.com"},button:{icon:"🔘",name:"버튼 링크",ph:"https://example.com"}};

  // --- Shared popup overlay ---
  const popoverEl = popup && isVisual ? <div style={popStyle} onClick={e=>e.stopPropagation()}>
    {popup === "choose" && <>
      <div style={{fontSize:13,fontWeight:700,marginBottom:10,display:"flex",alignItems:"center",gap:6}}>
        <span>{typeLabels[node.type]?.icon||"📎"}</span>
        <span>{typeLabels[node.type]?.name||"미디어"} 설정</span>
        <span style={{marginLeft:"auto",cursor:"pointer",fontSize:14,opacity:0.5}} onClick={()=>setPopup(null)}>✕</span>
      </div>
      {/* Current source indicator */}
      {(node.src||node.href) && <div style={{marginBottom:8,padding:"6px 8px",background:"#F0FFF4",borderRadius:6,fontSize:10,color:"#2D8A56",wordBreak:"break-all",border:"1px solid #B7E4C7"}}>
        ✅ {(node.src||node.href).startsWith("data:")?"로컬 파일 (base64)":(node.src||node.href).slice(0,60)}{(node.src||node.href).length>60?"...":""}
      </div>}
      <button onClick={()=>{setPopup("url");setTimeout(()=>urlRef.current?.focus(),50);}} style={{...popBtnBase,background:"#EEF2FF",color:"#1B3A5C"}}>
        <span style={{fontSize:16}}>🌐</span> URL / 링크 입력
      </button>
      {fileAcceptMap[node.type] && <button onClick={()=>fileRef.current?.click()} style={{...popBtnBase,background:"#FFF8F6",color:"#C4452C"}}>
        <span style={{fontSize:16}}>📁</span> 파일에서 선택
      </button>}
      {(node.src||node.href) && <button onClick={()=>{
        if(node.type==="link"||node.type==="button")onMediaChange?.(node.id,"href","");
        else onMediaChange?.(node.id,"src","");
        setPopup(null);
      }} style={{...popBtnBase,background:"#FFF0F0",color:"#C5392F",marginBottom:0}}>
        <span style={{fontSize:16}}>🗑️</span> 제거
      </button>}
    </>}
    {popup === "url" && <>
      <div style={{fontSize:13,fontWeight:700,marginBottom:8,display:"flex",alignItems:"center",gap:6}}>
        <span>🌐</span> URL 입력
        <span style={{marginLeft:"auto",cursor:"pointer",fontSize:14,opacity:0.5}} onClick={()=>setPopup("choose")}>←</span>
      </div>
      <input ref={urlRef} value={urlVal} onChange={e=>setUrlVal(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")submitUrl();if(e.key==="Escape")setPopup(null);}}
        placeholder={typeLabels[node.type]?.ph||"URL 입력"} style={{width:"100%",padding:"10px 12px",border:"2px solid #C4452C",borderRadius:8,fontSize:12,outline:"none",marginBottom:8,fontFamily:"monospace"}}/>
      <div style={{display:"flex",gap:6}}>
        <button onClick={submitUrl} style={{flex:1,padding:"8px",background:"#C4452C",color:"#fff",border:"none",borderRadius:6,fontSize:12,fontWeight:700,cursor:"pointer"}}>✅ 적용</button>
        <button onClick={()=>setPopup("choose")} style={{flex:1,padding:"8px",background:"#F0EDE8",color:"#6B6B6B",border:"none",borderRadius:6,fontSize:12,fontWeight:600,cursor:"pointer"}}>취소</button>
      </div>
    </>}
  </div> : null;

  // --- IMG ---
  if (node.type === "img") {
    const hasSrc = node.src && node.src.length > 0;
    return <div style={hasSrc ? {...st,position:"relative"} : phStyle({position:"relative"})} onClick={click} onDoubleClick={showMediaPopup}>
      <input ref={fileRef} type="file" accept="image/*" style={{display:"none"}} onChange={handleFile}/>
      {hasSrc ? <img src={node.src} alt={node.content||"이미지"} style={{width:st.width||"100%",height:st.height||"auto",maxHeight:st.maxHeight||"400px",borderRadius:st.borderRadius||"8px",objectFit:st.objectFit||"cover",display:"block"}} onError={e=>{e.target.style.display="none";}}/> : placeholder("🖼️","더블클릭: 이미지 추가","URL 입력 또는 파일 업로드")}
      {popoverEl}
    </div>;
  }

  // --- VIDEO ---
  if (node.type === "video") {
    const hasSrc = node.src && node.src.length > 0;
    const isYT = hasSrc && (node.src.includes("youtube.com") || node.src.includes("youtu.be"));
    const ytId = isYT ? (node.src.match(/(?:v=|youtu\.be\/|embed\/)([^&?\s]+)/)?.[1] || "") : "";
    return <div style={hasSrc ? {...st,position:"relative"} : phStyle({minHeight:"200px",position:"relative"})} onClick={click} onDoubleClick={showMediaPopup}>
      <input ref={fileRef} type="file" accept="video/*" style={{display:"none"}} onChange={handleFile}/>
      {hasSrc ? (isYT && ytId
        ? <iframe src={`https://www.youtube.com/embed/${ytId}`} style={{width:st.width||"100%",height:st.height||"360px",borderRadius:st.borderRadius||"8px",border:"none"}} allowFullScreen title="YouTube"/>
        : <video src={node.src} controls={node.controls!==false} loop={!!node.loop} muted={!!node.muted} autoPlay={!!node.autoplay} poster={node.poster||""} style={{width:st.width||"100%",maxWidth:st.maxWidth||"640px",borderRadius:st.borderRadius||"8px"}} onClick={e=>e.stopPropagation()}/>
      ) : placeholder("🎬","더블클릭: 영상 추가","YouTube URL 또는 파일 업로드")}
      {popoverEl}
    </div>;
  }

  // --- AUDIO ---
  if (node.type === "audio") {
    const hasSrc = node.src && node.src.length > 0;
    return <div style={hasSrc ? {...st, padding:st.padding||"12px",position:"relative"} : phStyle({minHeight:"80px",position:"relative"})} onClick={click} onDoubleClick={showMediaPopup}>
      <input ref={fileRef} type="file" accept="audio/*" style={{display:"none"}} onChange={handleFile}/>
      {hasSrc ? <div style={{width:"100%"}}>
        {node.content && <div style={{fontSize:"14px",fontWeight:"600",marginBottom:"8px"}}>{node.content}</div>}
        <audio src={node.src} controls={node.controls!==false} loop={!!node.loop} autoPlay={!!node.autoplay} style={{width:"100%",maxWidth:st.maxWidth||"480px"}} onClick={e=>e.stopPropagation()}/>
      </div> : placeholder("🎵","더블클릭: 오디오 추가","MP3, WAV 파일 또는 URL")}
      {popoverEl}
    </div>;
  }

  // --- ICON ---
  if (node.type === "icon") {
    return <div style={st} onClick={click} onDoubleClick={dblClickText}>
      {editing ? editableSpan(node.content||"⭐") : (node.content || "⭐")}
    </div>;
  }

  // --- LINK (enhanced) ---
  if (node.type === "link") {
    const linkSt = {...st, position:"relative"};
    if (isVisual) {
      return <a href={node.href || "#"} style={linkSt} onClick={click} onDoubleClick={showMediaPopup}>
        <input ref={fileRef} type="file" style={{display:"none"}}/>
        <span style={{whiteSpace:"pre-line"}}>{node.content||"링크 텍스트"}{node.href ? <span style={{fontSize:9,opacity:0.5,marginLeft:4}}>↗</span> : <span style={{fontSize:9,opacity:0.3,marginLeft:4}}>(더블클릭: URL 설정)</span>}</span>
        {popoverEl}
      </a>;
    }
    return <a href={node.href||"#"} target={node.target||"_blank"} rel="noopener noreferrer" style={linkSt}>{node.content||"링크"}</a>;
  }

  // --- BUTTON (with optional href) ---
  if (node.type === "button") {
    const btnSt = {...st, position:"relative"};
    if (isVisual) {
      return <div style={btnSt} onClick={click} onDoubleClick={showMediaPopup}>
        <input ref={fileRef} type="file" style={{display:"none"}}/>
        {editing ? editableSpan(node.content||"버튼") : <span style={{whiteSpace:"pre-line"}}>{node.content||"버튼"}{node.href ? <span style={{fontSize:8,opacity:0.5,marginLeft:4}}>↗</span>:""}</span>}
        {popoverEl}
      </div>;
    }
    if (node.href) return <a href={node.href} target="_blank" rel="noopener noreferrer" style={{...btnSt,display:"inline-block",textDecoration:"none"}}>{node.content||""}</a>;
    return <button style={btnSt}>{node.content||""}</button>;
  }

  // --- Children ---
  if (node.children?.length) {
    return <Tag style={st} onClick={click} onDoubleClick={dblClickText} {...(isCanvasRoot ? {"data-canvas-page": "1"} : {})}>
      {node.content && (editing ? editableSpan(node.content) : <span style={{whiteSpace:"pre-line"}}>{node.content}</span>)}
      {node.children.map((c, i) => <RN key={c.id||i} node={c} onSel={onSel} selId={selId} isVisual={isVisual} onEdit={onEdit} onMediaChange={onMediaChange}/>)}
    </Tag>;
  }
  if (editing && node.content) return <Tag style={st} onClick={click}>{editableSpan(node.content)}</Tag>;
  return <Tag style={st} onClick={click} onDoubleClick={dblClickText} {...(isCanvasRoot ? {"data-canvas-page": "1"} : {})}>{node.content||(isVisual?"​":"")}</Tag>;
};

// --- Tree ---
const TN = ({node,d=0,onSel,selId}) => {
  const [exp,setExp]=useState(true);
  const has=node.children?.length>0;
  const sel=selId===node.id;
  const icons={header:"🔝",section:"📦",card:"🃏",text:"✏️",button:"🔘",nav:"🧭",link:"🔗",div:"📐",footer:"🔚",badge:"🏷️",aside:"📎",main:"📄",img:"🖼️",video:"🎬",audio:"🎵",icon:"⭐","phone-frame":"📱",page:"📄"};
  return <div>
    <div onClick={()=>onSel(node)} style={{display:"flex",alignItems:"center",gap:3,padding:`3px 6px 3px ${d*14+6}px`,cursor:"pointer",fontSize:11,background:sel?"rgba(88,166,255,0.15)":"transparent",borderRight:sel?"2px solid #58A6FF":"2px solid transparent",color:sel?"#58A6FF":"inherit"}}>
      {has?<span onClick={(e)=>{e.stopPropagation();setExp(!exp)}} style={{cursor:"pointer",fontSize:9,opacity:0.5}}>{exp?"▼":"▶"}</span>:<span style={{width:9}}/>}
      <span style={{fontSize:11}}>{icons[node.type]||"📦"}</span>
      <span style={{fontFamily:"monospace",fontWeight:sel?600:400}}>{node.name||node.type}{["img","video","audio"].includes(node.type)?(node.src?" ✅":" ⬜"):""}{node.type==="link"&&node.href?" ↗":""}</span>
    </div>
    {exp&&has&&node.children.map((c,i)=><TN key={c.id||i} node={c} d={d+1} onSel={onSel} selId={selId}/>)}
  </div>;
};

// --- Code Gen ---
const toReact = (j,nm="Component") => {
  const p=l=>"  ".repeat(l);
  const ss=s=>s?`{ ${Object.entries(s).map(([k,v])=>`${k}: "${v}"`).join(", ")} }`:"{}";
  const r=(n,l=2)=>{
    if(!n)return"";const pd=p(l);
    // Media types
    if(n.type==="img"&&n.src)return`${pd}<img src="${n.src}" alt="${n.content||"image"}" style={${ss(n.style)}} />`;
    if(n.type==="video"&&n.src){
      const isYT=n.src.includes("youtube.com")||n.src.includes("youtu.be");
      const ytId=isYT?(n.src.match(/(?:v=|youtu\.be\/|embed\/)([^&?\s]+)/)?.[1]||""):"";
      if(isYT&&ytId)return`${pd}<iframe src="https://www.youtube.com/embed/${ytId}" style={${ss(n.style)}} allowFullScreen title="${n.content||"video"}" />`;
      const attrs=[`src="${n.src}"`,n.controls!==false?'controls':'',n.loop?'loop':'',n.muted?'muted':'',n.autoplay?'autoPlay':'',n.poster?`poster="${n.poster}"`:''].filter(Boolean).join(' ');
      return`${pd}<video ${attrs} style={${ss(n.style)}} />`;
    }
    if(n.type==="audio"&&n.src){
      const attrs=[`src="${n.src}"`,n.controls!==false?'controls':'',n.loop?'loop':'',n.autoplay?'autoPlay':''].filter(Boolean).join(' ');
      return`${pd}<audio ${attrs} style={${ss(n.style)}} />`;
    }
    if(n.type==="icon")return`${pd}<span style={${ss(n.style)}}>${n.content||"⭐"}</span>`;
    // Link with href
    if(n.type==="link"&&n.href)return`${pd}<a href="${n.href}" target="${n.target||"_blank"}" rel="noopener noreferrer" style={${ss(n.style)}}>${n.content||"링크"}</a>`;
    // Button with href
    if(n.type==="button"&&n.href)return`${pd}<a href="${n.href}" target="_blank" rel="noopener noreferrer" style={${ss({...n.style,display:"inline-block",textDecoration:"none"})}}>${n.content||""}</a>`;
    const tg=n.tag||({page:"div","phone-frame":"div",card:"div",badge:"span",text:"span",link:"a",button:"button",img:"div",video:"div",audio:"div",icon:"span"}[n.type]||n.type);
    const st=n.style?` style={${ss(n.style)}}`:"";
    if(n.children?.length)return`${pd}<${tg}${st}>\n${n.content?`${p(l+1)}${n.content}\n`:""}${n.children.map(c=>r(c,l+1)).join("\n")}\n${pd}</${tg}>`;
    return`${pd}<${tg}${st}>${n.content||""}</${tg}>`;
  };
  return`import React from "react";\n\nconst ${nm} = () => (\n${r(j)}\n);\n\nexport default ${nm};`;
};
const toHTML = j => {
  const cs=s=>s?Object.entries(s).map(([k,v])=>`${k.replace(/([A-Z])/g,"-$1").toLowerCase()}:${v}`).join(";"):"";
  const r=(n,l=1)=>{
    if(!n)return"";const p="  ".repeat(l);
    if(n.type==="img"&&n.src)return`${p}<img src="${n.src}" alt="${n.content||"image"}" style="${cs(n.style)}" />`;
    if(n.type==="video"&&n.src){
      const isYT=n.src.includes("youtube.com")||n.src.includes("youtu.be");
      const ytId=isYT?(n.src.match(/(?:v=|youtu\.be\/|embed\/)([^&?\s]+)/)?.[1]||""):"";
      if(isYT&&ytId)return`${p}<iframe src="https://www.youtube.com/embed/${ytId}" style="${cs(n.style)}" allowfullscreen title="${n.content||"video"}"></iframe>`;
      const attrs=[`src="${n.src}"`,n.controls!==false?'controls':'',n.loop?'loop':'',n.muted?'muted':'',n.autoplay?'autoplay':'',n.poster?`poster="${n.poster}"`:''].filter(Boolean).join(' ');
      return`${p}<video ${attrs} style="${cs(n.style)}"></video>`;
    }
    if(n.type==="audio"&&n.src){
      const attrs=[`src="${n.src}"`,n.controls!==false?'controls':'',n.loop?'loop':'',n.autoplay?'autoplay':''].filter(Boolean).join(' ');
      return`${p}<audio ${attrs} style="${cs(n.style)}"></audio>`;
    }
    if(n.type==="icon")return`${p}<span style="${cs(n.style)}">${n.content||"⭐"}</span>`;
    if(n.type==="link"&&n.href)return`${p}<a href="${n.href}" target="${n.target||"_blank"}" rel="noopener noreferrer" style="${cs(n.style)}">${n.content||"링크"}</a>`;
    if(n.type==="button"&&n.href)return`${p}<a href="${n.href}" target="_blank" rel="noopener noreferrer" style="${cs({...n.style,display:"inline-block",textDecoration:"none"})}">${n.content||""}</a>`;
    const tg=n.tag||({page:"div","phone-frame":"div",card:"div",badge:"span",text:"span",link:"a",button:"button",img:"div",video:"div",audio:"div",icon:"span"}[n.type]||n.type);
    const st=n.style?` style="${cs(n.style)}"`:"";
    if(n.children?.length)return`${p}<${tg}${st}>\n${n.content?`${p}  ${n.content}\n`:""}${n.children.map(c=>r(c,l+1)).join("\n")}\n${p}</${tg}>`;
    return`${p}<${tg}${st}>${n.content||""}</${tg}>`;
  };
  return`<!DOCTYPE html>\n<html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${j.name||"Page"}</title>\n<link href="https://fonts.googleapis.com/css2?family=Pretendard:wght@400;500;600;700;800&display=swap" rel="stylesheet">\n<style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Pretendard',sans-serif}a{text-decoration:none;color:inherit}img,video,iframe{max-width:100%}</style></head>\n<body>\n${r(j)}\n</body></html>`;
};

const dl=(content,fn,type="text/plain")=>{const b=new Blob([content],{type});const u=URL.createObjectURL(b);const a=document.createElement("a");a.href=u;a.download=fn;document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(u);};

// ============================================================
export default function App() {
  const [tab,setTab]=useState("editor");
  const [dj,setDj]=useState(TMPLS.landing.j);
  const [jt,setJt]=useState(JSON.stringify(TMPLS.landing.j,null,2));
  const [selTpl,setSelTpl]=useState("landing");
  const [code,setCode]=useState("");
  const [fmt,setFmt]=useState("react");
  const [scale,setScale]=useState(0.5);
  const [aiP,setAiP]=useState("");
  const [aiT,setAiT]=useState("웹 페이지");
  const [aiG,setAiG]=useState(false);
  const [aiM,setAiM]=useState([]);
  const [pdfFile,setPdfFile]=useState(null); // {name, data (base64)}
  const [pdfProgress,setPdfProgress]=useState("");
  const [perInstructor,setPerInstructor]=useState(false);
  const [instrResults,setInstrResults]=useState([]); // [{name, design}]
  const [instrIdx,setInstrIdx]=useState(0);
  const [ntf,setNtf]=useState(null);
  const [jErr,setJErr]=useState(null);
  const [sidebar,setSidebar]=useState(true);
  const [selN,setSelN]=useState(null);
  const [hist,setHist]=useState([TMPLS.landing.j]);
  const [hIdx,setHIdx]=useState(0);
  const [dark,setDark]=useState(true);

  const notify=(m,t="info")=>{setNtf({m,t});setTimeout(()=>setNtf(null),2500);};
  const push=(j)=>{const h=[...hist.slice(0,hIdx+1),j];setHist(h);setHIdx(h.length-1);};

  const apply=(txt)=>{try{const p=JSON.parse(txt);setDj(p);setJErr(null);push(p);}catch(e){setJErr(e.message);}};
  const selTemplate=(k)=>{setSelTpl(k);const t=TMPLS[k];const j=JSON.parse(JSON.stringify(t.j));setDj(j);setJt(JSON.stringify(j,null,2));setJErr(null);setSelN(null);push(j);notify(`${t.n} 로드`,"success");};
  const genCode=()=>{setCode(fmt==="react"?toReact(dj,dj.name||"C"):toHTML(dj));notify("코드 생성!","success");};
  const undo=()=>{if(hIdx>0){const i=hIdx-1;setHIdx(i);setDj(hist[i]);setJt(JSON.stringify(hist[i],null,2));}};
  const redo=()=>{if(hIdx<hist.length-1){const i=hIdx+1;setHIdx(i);setDj(hist[i]);setJt(JSON.stringify(hist[i],null,2));}};

  const updNode=(tree,id,fn)=>{if(!tree)return tree;const c={...tree};if(c.id===id)return fn(c);if(c.children)c.children=c.children.map(x=>updNode(x,id,fn));return c;};
  const delNode=(tree,id)=>{if(!tree)return tree;const c={...tree};if(c.children)c.children=c.children.filter(x=>x.id!==id).map(x=>delNode(x,id));return c;};
  const addChild=(tree,pid,ch)=>{if(!tree)return tree;const c={...tree};if(c.id===pid){c.children=[...(c.children||[]),ch];return c;}if(c.children)c.children=c.children.map(x=>addChild(x,pid,ch));return c;};
  const findParent=(tree,cid)=>{if(!tree?.children)return null;for(const c of tree.children){if(c.id===cid)return tree;const r=findParent(c,cid);if(r)return r;}return null;};
  const findNode=(tree,id)=>{if(!tree)return null;if(tree.id===id)return tree;if(tree.children)for(const c of tree.children){const r=findNode(c,id);if(r)return r;}return null;};

  const updSel=(f,v)=>{if(!selN)return;
    const u=updNode(dj,selN.id,n=>{if(f.startsWith("style.")){const p=f.slice(6);return{...n,style:{...(n.style||{}),[p]:v}};}return{...n,[f]:v};});
    setDj(u);setJt(JSON.stringify(u,null,2));
    const fresh=findNode(u,selN.id);if(fresh)setSelN({...fresh});
  };
  const delSel=()=>{if(!selN)return;const u=delNode(dj,selN.id);setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN(null);notify("삭제됨");};

  const onDrop=(e)=>{e.preventDefault();const d=e.dataTransfer.getData("pi");if(!d)return;const it=JSON.parse(d);
    const ex = it.extra ? {...it.extra} : {};
    const nn={type:it.type,id:genId(),style:{...it.ds},content:it.dc||"",...(it.tag?{tag:it.tag}:{}),...(it.container?{children:[]}:{}), ...ex};
    let u;if(selN&&["section","card","div","nav","header","footer","main","aside","page","phone-frame"].includes(selN.type))u=addChild(dj,selN.id,nn);else u={...dj,children:[...(dj.children||[]),nn]};
    setDj(u);setJt(JSON.stringify(u,null,2));push(u);notify(`${it.label} 추가`,"success");};

  const AI_SYS = `당신은 국가기록원 기록관리교육센터의 웹 디자인 전문가입니다. 주어진 요구사항이나 PDF 문서 내용을 분석하여 디자인 JSON 트리를 생성합니다.

규칙:
1. 반드시 유효한 JSON만 출력하세요. 설명, 마크다운, 코드블록 없이 JSON 객체만.
2. 사용 가능한 type: page, phone-frame, header, section, card, text, button, nav, link, badge, div, footer, aside, main, img, video, audio, icon
3. 디자인토큰: Primary=#1B3A5C, Accent=#C4452C, BG=#FAFAF8, Surface=#fff, Font=Pretendard
4. 각 노드 구조: {type, id, style:{}, content:"", children:[], src:"", href:"", target:""}
5. PDF 문서가 제공된 경우: 문서의 실제 내용(제목, 본문, 표, 목록 등)을 그대로 반영하여 웹 페이지로 변환하세요
6. 표(테이블)는 div+grid로 구현, 목록은 section 안에 card들로 구현
7. 이미지 영역은 type:"img"로 placeholder, 지도 영역은 div로 placeholder
8. 한글 콘텐츠를 그대로 사용, 번역하지 마세요
9. 문서의 구조(헤더, 섹션, 표, 주의사항 등)를 최대한 보존하되 모던 웹 디자인으로 변환`;

  const AI_SYS_INSTR = `당신은 국가기록원 기록관리교육센터의 웹 디자인 전문가입니다.

PDF 문서에서 강사 배정 정보를 분석하여, 특정 강사 한 명에게 보낼 "강의 의뢰 및 출강 안내" 웹 페이지 디자인 JSON을 생성합니다.

규칙:
1. 반드시 유효한 JSON만 출력. 설명/마크다운/코드블록 없이 JSON 객체만.
2. 사용 가능한 type: page, header, section, card, text, button, nav, link, badge, div, footer, img, icon
3. 디자인토큰: Primary=#1B3A5C, Accent=#C4452C, BG=#FAFAF8
4. 필수 섹션 구성:
   - 헤더: 기관명, 문서 제목
   - 히어로: 과정명, 교육 기수
   - Ⅰ 강의 개요: 과정명, 대상, 형태, 기수별 일시, 정원, 장소 (표 형태)
   - ★ 귀하의 강의 일정: 해당 강사의 담당 시간과 과목만 강조 (Accent 컬러 카드)
   - Ⅱ 준비 및 제출 사항: 교안, 저작물이용동의서, 강사프로필, 개인정보동의서, 마감일
   - Ⅲ 유의 및 참고 사항: 도착 시간, 질의응답 10%, 주차, 수당 관련
   - 교육 내용: 전체 과목 목록 (해당 강사 담당 과목에 ★ 표시)
   - 시간표: 전체 일정 (해당 강사 시간 하이라이트)
   - 강사 수당 안내: 등급별 지급 기준
   - 교육 장소: 주소, 지도 placeholder
   - 푸터: 담당자 연락처
5. 이 강사가 담당하지 않는 시간/과목은 일반 스타일, 담당하는 부분만 Accent 강조
6. 한글 콘텐츠 그대로 사용`;

  const callAPI = async (sys, messages, maxTokens=8000) => {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", headers: {"Content-Type":"application/json"},
      body: JSON.stringify({model:"claude-sonnet-4-20250514", max_tokens: maxTokens, system: sys, messages})
    });
    const data = await res.json();
    return data.content?.map(c => c.text || "").join("") || "";
  };

  const aiGen=async()=>{
    if(!aiP.trim()&&!pdfFile){notify("설명을 입력하거나 PDF를 업로드하세요","warning");return;}
    setAiG(true); setInstrResults([]);

    // --- 강사별 분리 생성 모드 ---
    if (pdfFile && perInstructor) {
      const userMsg = `PDF 문서 "${pdfFile.name}"에서 강사별 출강 안내를 생성합니다.${aiP ? ` 추가 요구사항: ${aiP}` : ""}`;
      setAiM(p=>[...p,{r:"user",c:"📄 강사별 개별 생성 모드: " + userMsg}]);

      try {
        // Step 1: 강사 목록 추출
        setPdfProgress("📄 Step 1/2: 강사 목록 추출 중...");
        const step1 = await callAPI(
          `PDF 문서에서 강사 배정 정보를 추출합니다. 반드시 JSON 배열만 출력하세요.
각 강사 객체: {"name":"강사명(마스킹 포함)", "time":"담당 시간", "subjects":["담당 과목1","과목2"]}
설명 없이 JSON 배열만 출력.`,
          [{role:"user",content:[
            {type:"document",source:{type:"base64",media_type:"application/pdf",data:pdfFile.data}},
            {type:"text",text:"이 PDF에서 강사별 배정 정보를 추출해주세요. 강사명, 담당 시간, 담당 과목을 JSON 배열로."}
          ]}], 2000
        );
        const arrMatch = step1.match(/\[[\s\S]*\]/);
        if (!arrMatch) throw new Error("강사 목록 추출 실패");
        const instructors = JSON.parse(arrMatch[0]);
        setAiM(pr=>[...pr,{r:"ai",c:`✅ ${instructors.length}명의 강사 발견: ${instructors.map(i=>i.name).join(", ")}`}]);

        // Step 2: 각 강사별 디자인 생성
        const results = [];
        for (let idx = 0; idx < instructors.length; idx++) {
          const instr = instructors[idx];
          setPdfProgress(`🤖 Step 2/2: ${instr.name} 강사 디자인 생성 중... (${idx+1}/${instructors.length})`);
          setAiM(pr=>[...pr,{r:"ai",c:`⏳ ${instr.name} 강사 페이지 생성 중...`}]);

          const instrTxt = await callAPI(AI_SYS_INSTR,
            [{role:"user",content:[
              {type:"document",source:{type:"base64",media_type:"application/pdf",data:pdfFile.data}},
              {type:"text",text:`이 PDF 문서를 바탕으로 "${instr.name}" 강사에게 보낼 출강 안내 웹 페이지를 생성하세요.

이 강사의 정보:
- 강사명: ${instr.name}
- 담당 시간: ${instr.time}
- 담당 과목: ${instr.subjects?.join(", ")||"PDF에서 확인"}

"★ 귀하의 강의 일정" 섹션에는 이 강사의 시간과 과목만 표시하고, 시간표에서도 이 강사의 담당 시간을 하이라이트하세요.`}
            ]}]
          );
          const jm = instrTxt.match(/\{[\s\S]*\}/);
          if (jm) {
            const design = JSON.parse(jm[0]);
            results.push({name: instr.name, time: instr.time, subjects: instr.subjects, design});
            setAiM(pr=>[...pr,{r:"ai",c:`✅ ${instr.name} 강사 완료!`}]);
          } else {
            setAiM(pr=>[...pr,{r:"ai",c:`⚠️ ${instr.name} 강사 생성 실패`}]);
          }
        }

        if (results.length > 0) {
          setInstrResults(results);
          setInstrIdx(0);
          setDj(results[0].design);
          setJt(JSON.stringify(results[0].design, null, 2));
          push(results[0].design);
          setAiM(pr=>[...pr,{r:"ai",c:`🎉 ${results.length}명 강사별 디자인 모두 완료! 상단에서 강사를 전환하세요.`}]);
          notify(`${results.length}명 강사별 생성 완료!`,"success");
        }
        setPdfFile(null); setPdfProgress("");
      } catch(e) {
        setAiM(pr=>[...pr,{r:"ai",c:`⚠️ 강사별 생성 실패: ${e.message}`}]);
        setPdfProgress(""); notify("강사별 생성 실패","warning");
      }
      setAiG(false);
      return;
    }

    // --- 일반 모드 ---
    const userMsg = pdfFile ? `PDF 문서 "${pdfFile.name}"의 내용을 분석하여 ${aiT} 디자인을 생성해주세요.${aiP ? ` 추가 요구사항: ${aiP}` : ""}` : `${aiT} 디자인 생성: ${aiP}`;
    setAiM(p=>[...p,{r:"user",c:userMsg}]);
    setPdfProgress(pdfFile ? "📄 PDF 분석 중..." : "");
    try{
      const messages = [{role:"user",content: pdfFile
        ? [{type:"document",source:{type:"base64",media_type:"application/pdf",data:pdfFile.data}},{type:"text",text:userMsg}]
        : userMsg
      }];
      setPdfProgress(pdfFile ? "🤖 디자인 JSON 생성 중..." : "");
      const txt = await callAPI(AI_SYS, messages);
      const m=txt.match(/\{[\s\S]*\}/);
      if(m){
        const p=JSON.parse(m[0]);setDj(p);setJt(JSON.stringify(p,null,2));push(p);
        setAiM(pr=>[...pr,{r:"ai",c:`✅ ${pdfFile?"PDF 기반 ":""}디자인 생성 완료!`}]);
        notify(`${pdfFile?"PDF 기반 ":""}AI 생성 완료!`,"success");
        setPdfFile(null); setPdfProgress("");
      } else throw new Error("JSON 파싱 실패");
    }catch(e){
      setAiM(pr=>[...pr,{r:"ai",c:`⚠️ API 실패, 템플릿 매칭 시도 (${e.message})`}]);
      setPdfProgress("");
      const p=(aiP||"").toLowerCase();let k="landing";
      if(p.includes("모바일")||p.includes("앱"))k="mobile";else if(p.includes("대시보드")||p.includes("관리"))k="dashboard";
      else if(p.includes("신청")||p.includes("폼"))k="form";else if(p.includes("공지")||p.includes("게시"))k="notice";
      else if(p.includes("수료증")||p.includes("인증"))k="cert";else if(p.includes("학습")||p.includes("마이"))k="mypage";
      else if(p.includes("과정 안내")||p.includes("과정 랜딩")||p.includes("과정 소개")||p.includes("교육 안내"))k="course-landing";
      else if(p.includes("출강")||p.includes("강의 의뢰")||p.includes("강사 안내")||p.includes("출강안내"))k="lecturer-brief";
      else if(p.includes("강사")||p.includes("프레젠테이션")||p.includes("오리엔테이션")||p.includes("OT"))k="instructor-guide";
      const g=JSON.parse(JSON.stringify(TMPLS[k].j));setDj(g);setJt(JSON.stringify(g,null,2));push(g);
      notify(`템플릿: ${TMPLS[k].n}`,"success");
    }
    setAiG(false);
  };

  const handlePdfUpload = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.name.toLowerCase().endsWith(".pdf")) { notify("PDF 파일만 업로드 가능합니다","warning"); return; }
    if (f.size > 20*1024*1024) { notify("20MB 이하 파일만 가능합니다","warning"); return; }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const base64 = ev.target.result.split(",")[1];
      setPdfFile({name:f.name, data:base64, size: (f.size/1024/1024).toFixed(1)});
      notify(`📄 ${f.name} 업로드 완료`,"success");
    };
    reader.readAsDataURL(f);
    e.target.value = "";
  };

  const T=dark
    ?{bg:"#0D1117",sf:"#161B22",sa:"#1C2333",bd:"#30363D",tx:"#E6EDF3",mt:"#8B949E",ac:"#2F6DB5",aa:"#C4452C",ed:"#0D1117"}
    :{bg:"#F5F3EE",sf:"#FFFFFF",sa:"#FAFAF8",bd:"#E0DDD8",tx:"#1A1A1A",mt:"#6B6B6B",ac:"#1B3A5C",aa:"#C4452C",ed:"#FFFFFF"};

  const tb=(k,l)=><button key={k} onClick={()=>setTab(k)} style={{padding:"7px 14px",background:tab===k?T.ac:"transparent",color:tab===k?"#fff":T.mt,border:"none",borderRadius:7,cursor:"pointer",fontSize:12,fontWeight:tab===k?700:500,whiteSpace:"nowrap"}}>{l}</button>;

  return(
    <div style={{fontFamily:"'Pretendard',-apple-system,sans-serif",background:T.bg,color:T.tx,height:"100vh",display:"flex",flexDirection:"column",overflow:"hidden"}}>
      <link href="https://fonts.googleapis.com/css2?family=Pretendard:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet"/>
      <style>{`
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
  }
  @media (max-width: 900px) {
    button, [role="button"], a[href], input, select, textarea { min-height: 44px; min-width: 44px; }
    nav a[href], footer a[href] { display: inline-flex; align-items: center; }
    .canvas-scale { transform: none !important; }
    .topbar { overflow-x: auto; overflow-y: hidden; }
    .topbar > * { flex-shrink: 0; }
    .topbar::-webkit-scrollbar { height: 3px; }
  }
  @keyframes studioEnter { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  [data-canvas-page] { color: #1A1A1A; animation: studioEnter 240ms cubic-bezier(.2,.8,.2,1) both; }
      `}</style>

      {ntf&&<div style={{position:"fixed",top:14,right:14,zIndex:9999,padding:"10px 18px",borderRadius:9,background:ntf.t==="success"?"#2D8A56":ntf.t==="warning"?"#D4930D":"#58A6FF",color:"#fff",fontSize:12,fontWeight:600,boxShadow:"0 8px 24px rgba(0,0,0,0.3)"}}>{ntf.t==="success"?"✅":"⚠️"} {ntf.m}</div>}

      {/* Top Bar */}
      <div className="topbar" style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 16px",height:48,background:T.sf,borderBottom:`1px solid ${T.bd}`,flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:18}}>🏛️</span>
          <span style={{fontWeight:800,fontSize:14}}>NAK Design Studio</span>
          <span style={{fontSize:10,color:T.mt,background:T.sa,padding:"2px 7px",borderRadius:4}}>v2.1.0</span>
        </div>
        <div style={{display:"flex",gap:3,background:T.sa,padding:3,borderRadius:9}}>
          {tb("editor","📝 에디터")}{tb("visual","🎨 비주얼")}{tb("ai","🤖 AI")}{tb("code","💻 코드")}{tb("preview","👁️ 프리뷰")}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:5}}>
          <button onClick={undo} style={{padding:"4px 7px",background:"transparent",border:`1px solid ${T.bd}`,borderRadius:5,color:T.mt,cursor:"pointer",fontSize:12,opacity:hIdx<=0?.3:1}}>↩️</button>
          <button onClick={redo} style={{padding:"4px 7px",background:"transparent",border:`1px solid ${T.bd}`,borderRadius:5,color:T.mt,cursor:"pointer",fontSize:12,opacity:hIdx>=hist.length-1?.3:1}}>↪️</button>
          <div style={{width:1,height:18,background:T.bd,margin:"0 3px"}}/>
          <button onClick={()=>dl(JSON.stringify(dj,null,2),`${dj.name||"design"}.json`)} style={{padding:"4px 7px",background:"transparent",border:`1px solid ${T.bd}`,borderRadius:5,color:T.mt,cursor:"pointer",fontSize:11,fontWeight:600}}>📥JSON</button>
          <button onClick={()=>dl(toReact(dj,dj.name||"C"),`${dj.name||"C"}.jsx`,"text/javascript")} style={{padding:"4px 7px",background:"transparent",border:`1px solid ${T.bd}`,borderRadius:5,color:T.mt,cursor:"pointer",fontSize:11,fontWeight:600}}>⚛️JSX</button>
          <button onClick={()=>dl(toHTML(dj),`${dj.name||"page"}.html`,"text/html")} style={{padding:"4px 7px",background:"transparent",border:`1px solid ${T.bd}`,borderRadius:5,color:T.mt,cursor:"pointer",fontSize:11,fontWeight:600}}>🌐HTML</button>
          <div style={{width:1,height:18,background:T.bd,margin:"0 3px"}}/>
          <button onClick={()=>setDark(!dark)} style={{padding:"4px 7px",background:"transparent",border:`1px solid ${T.bd}`,borderRadius:5,color:T.mt,cursor:"pointer",fontSize:12}}>{dark?"☀️":"🌙"}</button>
        </div>
      </div>

      {/* Main */}
      <div style={{flex:1,display:"flex",overflow:"hidden"}}>

        {/* Sidebar */}
        {sidebar&&<div style={{width:200,background:T.sf,borderRight:`1px solid ${T.bd}`,display:"flex",flexDirection:"column",overflow:"hidden",flexShrink:0}}>
          <div style={{padding:"10px 10px 6px",borderBottom:`1px solid ${T.bd}`}}>
            <div style={{fontSize:10,fontWeight:700,color:T.mt,marginBottom:6,letterSpacing:"0.5px"}}>템플릿</div>
            {Object.entries(TMPLS).map(([k,t])=><button key={k} onClick={()=>selTemplate(k)} style={{width:"100%",textAlign:"left",padding:"6px 8px",marginBottom:2,background:selTpl===k?`${T.ac}18`:"transparent",border:selTpl===k?`1px solid ${T.ac}44`:"1px solid transparent",borderRadius:5,cursor:"pointer",color:T.tx,fontSize:11}}><span style={{fontWeight:600}}>{t.i} {t.n}</span></button>)}
          </div>
          <div style={{flex:1,overflow:"auto",paddingTop:6}}>
            <div style={{fontSize:10,fontWeight:700,color:T.mt,padding:"0 10px",marginBottom:4}}>구조</div>
            <TN node={dj} onSel={setSelN} selId={selN?.id}/>
          </div>
        </div>}

        <button onClick={()=>setSidebar(!sidebar)} style={{position:"absolute",left:sidebar?197:-3,top:"50%",transform:"translateY(-50%)",zIndex:10,width:18,height:36,background:T.sf,border:`1px solid ${T.bd}`,borderRadius:"0 4px 4px 0",cursor:"pointer",color:T.mt,fontSize:9,display:"flex",alignItems:"center",justifyContent:"center"}}>{sidebar?"◀":"▶"}</button>

        {/* Editor */}
        {tab==="editor"&&<div style={{flex:1,display:"flex",overflow:"hidden"}}>
          <div style={{flex:1,display:"flex",flexDirection:"column",borderRight:`1px solid ${T.bd}`}}>
            <div style={{padding:"7px 12px",borderBottom:`1px solid ${T.bd}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:T.sa,flexShrink:0}}>
              <span style={{fontSize:11,fontWeight:700,color:T.mt}}>JSON 에디터</span>
              <div style={{display:"flex",gap:5}}>
                <button onClick={()=>{try{setJt(JSON.stringify(JSON.parse(jt),null,2));notify("포맷팅");}catch{notify("JSON 오류","warning");}}} style={{padding:"3px 9px",background:T.ac,color:"#fff",border:"none",borderRadius:4,fontSize:10,fontWeight:600,cursor:"pointer"}}>포맷</button>
                <button onClick={()=>apply(jt)} style={{padding:"3px 9px",background:T.aa,color:"#fff",border:"none",borderRadius:4,fontSize:10,fontWeight:600,cursor:"pointer"}}>적용▶</button>
              </div>
            </div>
            {jErr&&<div style={{padding:"5px 12px",background:"#C5392F22",color:"#FF6B6B",fontSize:11,borderBottom:`1px solid ${T.bd}`}}>⚠️ {jErr}</div>}
            <textarea value={jt} onChange={e=>setJt(e.target.value)} spellCheck={false} style={{flex:1,padding:14,background:T.ed,color:T.tx,border:"none",outline:"none",resize:"none",fontFamily:"'JetBrains Mono',monospace",fontSize:11.5,lineHeight:1.55,tabSize:2}}/>
          </div>
          <div style={{flex:1,display:"flex",flexDirection:"column",background:T.sa}}>
            <div style={{padding:"7px 12px",borderBottom:`1px solid ${T.bd}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:T.sa,flexShrink:0}}>
              <span style={{fontSize:11,fontWeight:700,color:T.mt}}>프리뷰</span>
              <input type="range" min="0.25" max="1" step="0.05" value={scale} onChange={e=>setScale(+e.target.value)} style={{width:70,accentColor:T.ac}}/>
            </div>
            <div style={{flex:1,overflow:"auto",padding:20,display:"flex",justifyContent:"center",alignItems:"flex-start",background:dark?"#1A1D23":"#E8E6E1"}}>
              <div className="canvas-scale" style={{transform:`scale(${scale})`,transformOrigin:"top center",boxShadow:"0 16px 64px rgba(0,0,0,0.2)",borderRadius:dj.type==="phone-frame"?40:8,overflow:"hidden",border:dj.type==="phone-frame"?"8px solid #333":"none"}}>
                <RN node={dj} onSel={setSelN} selId={selN?.id}/>
              </div>
            </div>
          </div>
        </div>}

        {/* Visual */}
        {tab==="visual"&&<div style={{flex:1,display:"flex",overflow:"hidden"}}>
          {/* Palette */}
          <div style={{width:170,background:T.sf,borderRight:`1px solid ${T.bd}`,overflow:"auto",flexShrink:0,padding:8}}>
            <div style={{fontSize:10,fontWeight:700,color:T.mt,marginBottom:6}}>컴포넌트 (클릭하여 추가)</div>
            {PALETTE.map((it,i)=><div key={i}
              draggable onDragStart={e=>e.dataTransfer.setData("pi",JSON.stringify(it))}
              onClick={()=>{
                const ex = it.extra ? {...it.extra} : {};
                const nn={type:it.type,id:genId(),style:{...it.ds},content:it.dc||"",...(it.tag?{tag:it.tag}:{}),...(it.container?{children:[]}:{}), ...ex};
                let u;
                if(selN&&["section","card","div","nav","header","footer","main","aside","page","phone-frame"].includes(selN.type))
                  u=addChild(dj,selN.id,nn);
                else u={...dj,children:[...(dj.children||[]),nn]};
                setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN(nn);notify(`${it.label} 추가`,"success");
              }}
              style={{padding:"7px 10px",background:T.sa,border:`1px solid ${T.bd}`,borderRadius:6,cursor:"pointer",fontSize:11,display:"flex",alignItems:"center",gap:6,marginBottom:3,transition:"all 0.15s"}}
              onMouseEnter={e=>{e.currentTarget.style.background=`${T.ac}18`;e.currentTarget.style.borderColor=T.ac;}}
              onMouseLeave={e=>{e.currentTarget.style.background=T.sa;e.currentTarget.style.borderColor=T.bd;}}
            ><span style={{fontSize:14}}>{it.icon}</span><span style={{fontWeight:500}}>{it.label}</span><span style={{marginLeft:"auto",fontSize:9,color:T.mt}}>+</span></div>)}
            <div style={{marginTop:12,padding:"8px",background:T.sa,borderRadius:6,fontSize:10,color:T.mt,lineHeight:1.5}}>
              💡 <strong>사용법</strong><br/>
              • 컴포넌트 클릭 → 추가<br/>
              • 컨테이너 선택 후 클릭 → 안에 추가<br/>
              • 프리뷰에서 클릭 → 선택<br/>
              • <strong style={{color:"#C4452C"}}>더블클릭 → 설정 팝업</strong><br/>
              &nbsp;&nbsp;텍스트: 직접 수정<br/>
              &nbsp;&nbsp;미디어: URL/파일 선택<br/>
              &nbsp;&nbsp;링크/버튼: URL 설정<br/>
              • 우측 패널 → 상세 편집
            </div>
          </div>
          {/* Canvas */}
          <div style={{flex:1,display:"flex",flexDirection:"column"}} onDragOver={e=>e.preventDefault()} onDrop={onDrop}>
            <div style={{padding:"7px 12px",borderBottom:`1px solid ${T.bd}`,background:T.sa,flexShrink:0,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontSize:11,fontWeight:700,color:T.mt}}>🎨 비주얼 에디터 {selN?`| ${selN.type} (${selN.id.slice(0,8)})`:""}</span>
              <span style={{fontSize:10,color:T.mt,opacity:0.7,marginLeft:8}}>더블클릭: 텍스트 수정 · URL/파일 설정</span>
              <div style={{display:"flex",gap:4}}>
                {selN&&<>
                  <button onClick={()=>{
                    const clone=JSON.parse(JSON.stringify(selN));
                    const reId=(n)=>{n.id=genId();if(n.children)n.children.forEach(reId);return n;};
                    reId(clone);
                    const parent=findParent(dj,selN.id);
                    if(parent){const u=addChild(dj,parent.id,clone);setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN(clone);notify("복제됨","success");}
                  }} style={{padding:"3px 8px",background:T.sa,color:T.tx,border:`1px solid ${T.bd}`,borderRadius:4,fontSize:10,fontWeight:600,cursor:"pointer"}}>📋 복제</button>
                  <button onClick={()=>{
                    const parent=findParent(dj,selN.id);
                    if(parent?.children){const idx=parent.children.findIndex(c=>c.id===selN.id);if(idx>0){const nc=[...parent.children];[nc[idx-1],nc[idx]]=[nc[idx],nc[idx-1]];const u=updNode(dj,parent.id,n=>({...n,children:nc}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);notify("위로 이동");}}
                  }} style={{padding:"3px 8px",background:T.sa,color:T.tx,border:`1px solid ${T.bd}`,borderRadius:4,fontSize:10,fontWeight:600,cursor:"pointer"}}>⬆️</button>
                  <button onClick={()=>{
                    const parent=findParent(dj,selN.id);
                    if(parent?.children){const idx=parent.children.findIndex(c=>c.id===selN.id);if(idx<parent.children.length-1){const nc=[...parent.children];[nc[idx],nc[idx+1]]=[nc[idx+1],nc[idx]];const u=updNode(dj,parent.id,n=>({...n,children:nc}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);notify("아래로 이동");}}
                  }} style={{padding:"3px 8px",background:T.sa,color:T.tx,border:`1px solid ${T.bd}`,borderRadius:4,fontSize:10,fontWeight:600,cursor:"pointer"}}>⬇️</button>
                  <button onClick={delSel} style={{padding:"3px 8px",background:"#C5392F",color:"#fff",border:"none",borderRadius:4,fontSize:10,fontWeight:600,cursor:"pointer"}}>🗑️ 삭제</button>
                </>}
              </div>
            </div>
            <div style={{flex:1,overflow:"auto",padding:20,display:"flex",justifyContent:"center",alignItems:"flex-start",background:dark?"#1A1D23":"#E8E6E1"}}>
              <div className="canvas-scale" style={{transform:`scale(${scale})`,transformOrigin:"top center",boxShadow:"0 16px 64px rgba(0,0,0,0.2)",borderRadius:dj.type==="phone-frame"?40:8,overflow:"hidden",border:dj.type==="phone-frame"?"8px solid #333":"none",minWidth:dj.type==="phone-frame"?undefined:"800px"}}>
                <RN node={dj} onSel={setSelN} selId={selN?.id} isVisual={true} onEdit={(id,txt)=>{
                  const u=updNode(dj,id,n=>({...n,content:txt}));
                  setDj(u);setJt(JSON.stringify(u,null,2));push(u);
                  const fresh=findNode(u,id);if(fresh&&selN?.id===id)setSelN({...fresh});
                  notify("텍스트 수정됨","success");
                }} onMediaChange={(id,field,val)=>{
                  const u=updNode(dj,id,n=>({...n,[field]:val}));
                  setDj(u);setJt(JSON.stringify(u,null,2));push(u);
                  const fresh=findNode(u,id);if(fresh&&selN?.id===id)setSelN({...fresh});
                  notify("미디어 변경됨","success");
                }}/>
              </div>
            </div>
          </div>
          {/* Properties */}
          {selN&&<div style={{width:240,background:T.sf,borderLeft:`1px solid ${T.bd}`,overflow:"auto",flexShrink:0}}>
            <div style={{padding:"8px 12px",borderBottom:`1px solid ${T.bd}`,background:T.sa,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontSize:11,fontWeight:700,color:T.mt}}>속성 편집</span>
              <button onClick={()=>setSelN(null)} style={{background:"transparent",border:"none",color:T.mt,cursor:"pointer",fontSize:12}}>✕</button>
            </div>
            <div style={{padding:10}}>
              <div style={{marginBottom:12,padding:"8px 10px",background:T.sa,borderRadius:6}}>
                <div style={{fontSize:10,fontWeight:600,color:T.mt,marginBottom:2}}>타입</div>
                <div style={{fontSize:13,fontWeight:700,color:T.ac}}>{selN.type}{selN.tag?` <${selN.tag}>`:""}</div>
                <div style={{fontSize:9,color:T.mt,fontFamily:"monospace",marginTop:2}}>ID: {selN.id}</div>
              </div>
              <div style={{marginBottom:12}}>
                <div style={{fontSize:10,fontWeight:600,color:T.mt,marginBottom:4}}>콘텐츠</div>
                <textarea value={selN.content||""} onChange={e=>{updSel("content",e.target.value);setSelN({...selN,content:e.target.value});}} placeholder="텍스트 입력..." style={{width:"100%",padding:8,background:T.ed,color:T.tx,border:`1px solid ${T.bd}`,borderRadius:6,fontSize:12,fontFamily:"inherit",minHeight:60,resize:"vertical",outline:"none",lineHeight:1.5}}/>
              </div>
              {/* Image editing panel */}
              {selN.type==="img"&&<div style={{marginBottom:12,padding:"10px",background:T.sa,borderRadius:8,border:`1px solid ${T.bd}`}}>
                <div style={{fontSize:10,fontWeight:700,color:T.mt,marginBottom:8}}>🖼️ 이미지 설정</div>
                {selN.src && <div style={{marginBottom:8,borderRadius:6,overflow:"hidden",border:`1px solid ${T.bd}`}}><img src={selN.src} alt="미리보기" style={{width:"100%",maxHeight:120,objectFit:"cover",display:"block"}}/></div>}
                <div style={{marginBottom:6}}><div style={{fontSize:9,color:T.mt,marginBottom:3}}>이미지 URL</div>
                  <input value={selN.src||""} onChange={e=>{const v=e.target.value;const u=updNode(dj,selN.id,n=>({...n,src:v}));setDj(u);setJt(JSON.stringify(u,null,2));setSelN({...selN,src:v});}} onBlur={()=>push(dj)} placeholder="https://example.com/image.jpg" style={{width:"100%",padding:"6px 8px",background:T.ed,color:T.tx,border:`1px solid ${T.bd}`,borderRadius:4,fontSize:10,fontFamily:"monospace",outline:"none"}}/>
                </div>
                <div style={{marginBottom:6}}><div style={{fontSize:9,color:T.mt,marginBottom:3}}>파일 업로드</div>
                  <label style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6,padding:"8px",background:T.ed,border:`2px dashed ${T.bd}`,borderRadius:6,cursor:"pointer",fontSize:10,fontWeight:600,color:T.mt}}>
                    <span>📁 이미지 파일 선택</span>
                    <input type="file" accept="image/*" style={{display:"none"}} onChange={e=>{const f=e.target.files?.[0];if(!f)return;const reader=new FileReader();reader.onload=(ev)=>{const src=ev.target.result;const u=updNode(dj,selN.id,n=>({...n,src}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,src});notify("이미지 업로드됨","success");};reader.readAsDataURL(f);e.target.value="";}}/>
                  </label></div>
                <div style={{marginBottom:6}}><div style={{fontSize:9,color:T.mt,marginBottom:3}}>맞춤 방식</div>
                  <div style={{display:"flex",gap:3}}>{["cover","contain","fill","none"].map(fit=><button key={fit} onClick={()=>{const ns={...(selN.style||{}),objectFit:fit};const u=updNode(dj,selN.id,n=>({...n,style:ns}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,style:ns});}} style={{flex:1,padding:"3px",background:(selN.style?.objectFit||"cover")===fit?T.ac:T.ed,color:(selN.style?.objectFit||"cover")===fit?"#fff":T.mt,border:`1px solid ${T.bd}`,borderRadius:3,fontSize:9,fontWeight:600,cursor:"pointer"}}>{fit}</button>)}</div></div>
                <div><div style={{fontSize:9,color:T.mt,marginBottom:3}}>빠른 크기</div><div style={{display:"flex",flexWrap:"wrap",gap:3}}>{[{l:"전체폭",s:{width:"100%",height:"auto"}},{l:"반폭",s:{width:"50%",height:"auto"}},{l:"300x200",s:{width:"300px",height:"200px"}},{l:"원형",s:{width:"100px",height:"100px",borderRadius:"50%",objectFit:"cover"}},{l:"썸네일",s:{width:"80px",height:"80px",borderRadius:"8px",objectFit:"cover"}}].map((q,qi)=><button key={qi} onClick={()=>{const ns={...(selN.style||{}),...q.s};const u=updNode(dj,selN.id,n=>({...n,style:ns}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,style:ns});}} style={{padding:"3px 6px",background:T.ed,color:T.mt,border:`1px solid ${T.bd}`,borderRadius:3,fontSize:8,fontWeight:500,cursor:"pointer"}}>{q.l}</button>)}</div></div>
                {selN.src&&<button onClick={()=>{const u=updNode(dj,selN.id,n=>({...n,src:""}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,src:""});notify("이미지 제거됨");}} style={{marginTop:8,width:"100%",padding:"6px",background:"#C5392F",color:"#fff",border:"none",borderRadius:4,fontSize:10,fontWeight:600,cursor:"pointer"}}>🗑️ 이미지 제거</button>}
              </div>}
              {/* Video editing panel */}
              {selN.type==="video"&&<div style={{marginBottom:12,padding:"10px",background:T.sa,borderRadius:8,border:`1px solid ${T.bd}`}}>
                <div style={{fontSize:10,fontWeight:700,color:T.mt,marginBottom:8}}>🎬 영상 설정</div>
                <div style={{marginBottom:6}}><div style={{fontSize:9,color:T.mt,marginBottom:3}}>영상 URL (파일 또는 YouTube)</div>
                  <input value={selN.src||""} onChange={e=>{const v=e.target.value;const u=updNode(dj,selN.id,n=>({...n,src:v}));setDj(u);setJt(JSON.stringify(u,null,2));setSelN({...selN,src:v});}} onBlur={()=>push(dj)} placeholder="https://youtube.com/watch?v=... 또는 영상 URL" style={{width:"100%",padding:"6px 8px",background:T.ed,color:T.tx,border:`1px solid ${T.bd}`,borderRadius:4,fontSize:10,fontFamily:"monospace",outline:"none"}}/>
                </div>
                <div style={{marginBottom:6}}><div style={{fontSize:9,color:T.mt,marginBottom:3}}>파일 업로드</div>
                  <label style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6,padding:"8px",background:T.ed,border:`2px dashed ${T.bd}`,borderRadius:6,cursor:"pointer",fontSize:10,fontWeight:600,color:T.mt}}>
                    <span>📁 영상 파일 선택</span>
                    <input type="file" accept="video/*" style={{display:"none"}} onChange={e=>{const f=e.target.files?.[0];if(!f)return;const reader=new FileReader();reader.onload=(ev)=>{const src=ev.target.result;const u=updNode(dj,selN.id,n=>({...n,src}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,src});notify("영상 업로드됨","success");};reader.readAsDataURL(f);e.target.value="";}}/>
                  </label></div>
                <div style={{marginBottom:6}}><div style={{fontSize:9,color:T.mt,marginBottom:3}}>포스터 이미지 URL</div>
                  <input value={selN.poster||""} onChange={e=>{const v=e.target.value;const u=updNode(dj,selN.id,n=>({...n,poster:v}));setDj(u);setJt(JSON.stringify(u,null,2));setSelN({...selN,poster:v});}} onBlur={()=>push(dj)} placeholder="미리보기 이미지 URL (선택)" style={{width:"100%",padding:"6px 8px",background:T.ed,color:T.tx,border:`1px solid ${T.bd}`,borderRadius:4,fontSize:10,fontFamily:"monospace",outline:"none"}}/>
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:6,marginTop:6}}>{[{k:"controls",l:"🎛️ 컨트롤"},{k:"autoplay",l:"▶️ 자동재생"},{k:"loop",l:"🔁 반복"},{k:"muted",l:"🔇 음소거"}].map(o=>
                  <label key={o.k} style={{display:"flex",alignItems:"center",gap:3,fontSize:10,color:T.mt,cursor:"pointer"}}>
                    <input type="checkbox" checked={!!selN[o.k]} onChange={e=>{const v=e.target.checked;const u=updNode(dj,selN.id,n=>({...n,[o.k]:v}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,[o.k]:v});}} style={{width:14,height:14,cursor:"pointer"}}/>{o.l}
                  </label>)}</div>
                {selN.src&&<button onClick={()=>{const u=updNode(dj,selN.id,n=>({...n,src:"",poster:""}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,src:"",poster:""});notify("영상 제거됨");}} style={{marginTop:8,width:"100%",padding:"6px",background:"#C5392F",color:"#fff",border:"none",borderRadius:4,fontSize:10,fontWeight:600,cursor:"pointer"}}>🗑️ 영상 제거</button>}
              </div>}
              {/* Audio editing panel */}
              {selN.type==="audio"&&<div style={{marginBottom:12,padding:"10px",background:T.sa,borderRadius:8,border:`1px solid ${T.bd}`}}>
                <div style={{fontSize:10,fontWeight:700,color:T.mt,marginBottom:8}}>🎵 오디오 설정</div>
                <div style={{marginBottom:6}}><div style={{fontSize:9,color:T.mt,marginBottom:3}}>오디오 URL</div>
                  <input value={selN.src||""} onChange={e=>{const v=e.target.value;const u=updNode(dj,selN.id,n=>({...n,src:v}));setDj(u);setJt(JSON.stringify(u,null,2));setSelN({...selN,src:v});}} onBlur={()=>push(dj)} placeholder="https://example.com/audio.mp3" style={{width:"100%",padding:"6px 8px",background:T.ed,color:T.tx,border:`1px solid ${T.bd}`,borderRadius:4,fontSize:10,fontFamily:"monospace",outline:"none"}}/>
                </div>
                <div style={{marginBottom:6}}><div style={{fontSize:9,color:T.mt,marginBottom:3}}>파일 업로드</div>
                  <label style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6,padding:"8px",background:T.ed,border:`2px dashed ${T.bd}`,borderRadius:6,cursor:"pointer",fontSize:10,fontWeight:600,color:T.mt}}>
                    <span>📁 오디오 파일 선택 (MP3, WAV 등)</span>
                    <input type="file" accept="audio/*" style={{display:"none"}} onChange={e=>{const f=e.target.files?.[0];if(!f)return;const reader=new FileReader();reader.onload=(ev)=>{const src=ev.target.result;const u=updNode(dj,selN.id,n=>({...n,src}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,src});notify("오디오 업로드됨","success");};reader.readAsDataURL(f);e.target.value="";}}/>
                  </label></div>
                <div style={{display:"flex",flexWrap:"wrap",gap:6,marginTop:6}}>{[{k:"controls",l:"🎛️ 컨트롤"},{k:"loop",l:"🔁 반복"},{k:"autoplay",l:"▶️ 자동재생"}].map(o=>
                  <label key={o.k} style={{display:"flex",alignItems:"center",gap:3,fontSize:10,color:T.mt,cursor:"pointer"}}>
                    <input type="checkbox" checked={!!selN[o.k]} onChange={e=>{const v=e.target.checked;const u=updNode(dj,selN.id,n=>({...n,[o.k]:v}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,[o.k]:v});}} style={{width:14,height:14,cursor:"pointer"}}/>{o.l}
                  </label>)}</div>
                {selN.src&&<button onClick={()=>{const u=updNode(dj,selN.id,n=>({...n,src:""}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,src:""});notify("오디오 제거됨");}} style={{marginTop:8,width:"100%",padding:"6px",background:"#C5392F",color:"#fff",border:"none",borderRadius:4,fontSize:10,fontWeight:600,cursor:"pointer"}}>🗑️ 오디오 제거</button>}
              </div>}
              {/* Icon editing panel */}
              {selN.type==="icon"&&<div style={{marginBottom:12,padding:"10px",background:T.sa,borderRadius:8,border:`1px solid ${T.bd}`}}>
                <div style={{fontSize:10,fontWeight:700,color:T.mt,marginBottom:8}}>⭐ 아이콘 설정</div>
                <div style={{marginBottom:8,textAlign:"center",fontSize:48,lineHeight:1}}>{selN.content||"⭐"}</div>
                <div style={{fontSize:9,color:T.mt,marginBottom:4}}>자주 쓰는 아이콘</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:8}}>
                  {["⭐","📌","📎","📝","📄","📁","🔒","🔓","✅","❌","⚠️","💡","🔔","📞","📧","🌐","🏠","👤","👥","🏢","🏛️","📊","📈","🎯","🔍","⚙️","🛠️","💻","📱","🎬","🎵","🖼️","📷","🎓","📚","🏆","❤️","🔥","✨","🚀"].map(ic=>
                    <button key={ic} onClick={()=>{const u=updNode(dj,selN.id,n=>({...n,content:ic}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,content:ic});}} style={{width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",background:selN.content===ic?T.ac:T.ed,border:`1px solid ${T.bd}`,borderRadius:4,cursor:"pointer",fontSize:16}}>{ic}</button>
                  )}
                </div>
                <div style={{fontSize:9,color:T.mt,marginBottom:3}}>빠른 크기</div>
                <div style={{display:"flex",gap:3}}>{[{l:"24",v:"24px"},{l:"32",v:"32px"},{l:"48",v:"48px"},{l:"64",v:"64px"},{l:"96",v:"96px"}].map(sz=>
                  <button key={sz.l} onClick={()=>{const ns={...(selN.style||{}),fontSize:sz.v};const u=updNode(dj,selN.id,n=>({...n,style:ns}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,style:ns});}} style={{flex:1,padding:"4px",background:selN.style?.fontSize===sz.v?T.ac:T.ed,color:selN.style?.fontSize===sz.v?"#fff":T.mt,border:`1px solid ${T.bd}`,borderRadius:3,fontSize:9,fontWeight:600,cursor:"pointer"}}>{sz.l}</button>
                )}</div>
              </div>}
              {/* Link editing panel */}
              {selN.type==="link"&&<div style={{marginBottom:12,padding:"10px",background:T.sa,borderRadius:8,border:`1px solid ${T.bd}`}}>
                <div style={{fontSize:10,fontWeight:700,color:T.mt,marginBottom:8}}>🔗 링크 설정</div>
                <div style={{marginBottom:6}}><div style={{fontSize:9,color:T.mt,marginBottom:3}}>링크 URL (href)</div>
                  <input value={selN.href||""} onChange={e=>{const v=e.target.value;const u=updNode(dj,selN.id,n=>({...n,href:v}));setDj(u);setJt(JSON.stringify(u,null,2));setSelN({...selN,href:v});}} onBlur={()=>push(dj)} placeholder="https://example.com" style={{width:"100%",padding:"6px 8px",background:T.ed,color:T.tx,border:`1px solid ${T.bd}`,borderRadius:4,fontSize:10,fontFamily:"monospace",outline:"none"}}/>
                </div>
                <div style={{marginBottom:6}}><div style={{fontSize:9,color:T.mt,marginBottom:3}}>열기 방식</div>
                  <div style={{display:"flex",gap:3}}>{[{l:"새 탭",v:"_blank"},{l:"현재 탭",v:"_self"}].map(t=>
                    <button key={t.v} onClick={()=>{const u=updNode(dj,selN.id,n=>({...n,target:t.v}));setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,target:t.v});}} style={{flex:1,padding:"4px",background:(selN.target||"_blank")===t.v?T.ac:T.ed,color:(selN.target||"_blank")===t.v?"#fff":T.mt,border:`1px solid ${T.bd}`,borderRadius:3,fontSize:10,fontWeight:600,cursor:"pointer"}}>{t.l}</button>
                  )}</div></div>
                {selN.href&&<div style={{marginTop:6,padding:"6px 8px",background:T.ed,borderRadius:4,fontSize:9,color:T.mt,wordBreak:"break-all"}}>🔗 {selN.href}</div>}
              </div>}
              {/* Button link panel */}
              {selN.type==="button"&&<div style={{marginBottom:12,padding:"10px",background:T.sa,borderRadius:8,border:`1px solid ${T.bd}`}}>
                <div style={{fontSize:10,fontWeight:700,color:T.mt,marginBottom:8}}>🔘 버튼 링크 (선택)</div>
                <div style={{marginBottom:6}}><div style={{fontSize:9,color:T.mt,marginBottom:3}}>클릭 시 이동 URL</div>
                  <input value={selN.href||""} onChange={e=>{const v=e.target.value;const u=updNode(dj,selN.id,n=>({...n,href:v}));setDj(u);setJt(JSON.stringify(u,null,2));setSelN({...selN,href:v});}} onBlur={()=>push(dj)} placeholder="https://example.com (선택)" style={{width:"100%",padding:"6px 8px",background:T.ed,color:T.tx,border:`1px solid ${T.bd}`,borderRadius:4,fontSize:10,fontFamily:"monospace",outline:"none"}}/>
                </div>
              </div>}
              {selN.style&&<>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <div style={{fontSize:10,fontWeight:700,color:T.mt}}>스타일 ({Object.keys(selN.style).length})</div>
                  <button onClick={()=>{
                    const prop=prompt("스타일 속성명 (예: color, margin, display):");
                    if(prop&&prop.trim()){updSel(`style.${prop.trim()}`,"");setSelN({...selN,style:{...selN.style,[prop.trim()]:""}});notify(`${prop} 추가`);}
                  }} style={{padding:"2px 6px",background:T.ac,color:"#fff",border:"none",borderRadius:3,fontSize:9,fontWeight:600,cursor:"pointer"}}>+ 추가</button>
                </div>
                {Object.entries(selN.style).map(([k,v])=><div key={k} style={{marginBottom:5,display:"flex",gap:4,alignItems:"center"}}>
                  <div style={{fontSize:9,color:T.mt,fontFamily:"monospace",width:80,flexShrink:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}} title={k}>{k}</div>
                  <input value={v} onChange={e=>{updSel(`style.${k}`,e.target.value);setSelN({...selN,style:{...selN.style,[k]:e.target.value}});}} style={{flex:1,padding:"3px 5px",background:T.ed,color:T.tx,border:`1px solid ${T.bd}`,borderRadius:3,fontSize:10,fontFamily:"monospace",outline:"none"}}/>
                  <button onClick={()=>{
                    const ns={...selN.style};delete ns[k];
                    const u=updNode(dj,selN.id,n=>({...n,style:ns}));setDj(u);setJt(JSON.stringify(u,null,2));setSelN({...selN,style:ns});
                  }} style={{background:"transparent",border:"none",color:"#C5392F",cursor:"pointer",fontSize:10,padding:0,lineHeight:1}} title="삭제">✕</button>
                </div>)}
              </>}
              {/* Quick style buttons */}
              <div style={{marginTop:12,paddingTop:10,borderTop:`1px solid ${T.bd}`}}>
                <div style={{fontSize:10,fontWeight:700,color:T.mt,marginBottom:6}}>빠른 스타일</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:3}}>
                  {[
                    {l:"가운데 정렬",s:{textAlign:"center"}},
                    {l:"Flex 가로",s:{display:"flex",gap:"12px"}},
                    {l:"Flex 세로",s:{display:"flex",flexDirection:"column",gap:"12px"}},
                    {l:"2열 그리드",s:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px"}},
                    {l:"3열 그리드",s:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"16px"}},
                    {l:"패딩 추가",s:{padding:"24px"}},
                    {l:"둥근 모서리",s:{borderRadius:"12px"}},
                    {l:"그림자",s:{boxShadow:"0 4px 12px rgba(0,0,0,0.08)"}},
                    {l:"흰 배경",s:{background:"#fff"}},
                    {l:"Primary 배경",s:{background:"#1B3A5C",color:"#fff"}},
                    {l:"Accent 색",s:{color:"#C4452C"}},
                    {l:"Bold",s:{fontWeight:"700"}},
                  ].map((q,qi)=><button key={qi} onClick={()=>{
                    const ns={...(selN.style||{}),...q.s};
                    const u=updNode(dj,selN.id,n=>({...n,style:ns}));
                    setDj(u);setJt(JSON.stringify(u,null,2));push(u);setSelN({...selN,style:ns});notify(q.l);
                  }} style={{padding:"3px 7px",background:T.sa,color:T.mt,border:`1px solid ${T.bd}`,borderRadius:4,cursor:"pointer",fontSize:9,fontWeight:500}}>{q.l}</button>)}
                </div>
              </div>
            </div>
          </div>}
        </div>}

        {/* AI */}
        {tab==="ai"&&<div style={{flex:1,display:"flex",overflow:"hidden"}}>
          <div style={{flex:1,display:"flex",flexDirection:"column",borderRight:`1px solid ${T.bd}`}}>
            <div style={{padding:"7px 12px",borderBottom:`1px solid ${T.bd}`,background:T.sa,flexShrink:0}}>
              <span style={{fontSize:11,fontWeight:700,color:T.mt}}>🤖 AI 디자인 생성 (Claude API)</span>
            </div>
            <div style={{flex:1,padding:16,overflow:"auto"}}>
              <div style={{maxWidth:540}}>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:12,fontWeight:600,marginBottom:6}}>페이지 유형</div>
                  <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                    {["웹 페이지","모바일 앱","대시보드","폼/양식","게시판","수료증","마이페이지"].map(t=><button key={t} onClick={()=>setAiT(t)} style={{padding:"5px 12px",borderRadius:16,background:aiT===t?T.ac:T.sa,color:aiT===t?"#fff":T.mt,border:`1px solid ${aiT===t?T.ac:T.bd}`,cursor:"pointer",fontSize:11}}>{t}</button>)}
                  </div>
                </div>
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:12,fontWeight:600,marginBottom:6}}>디자인 설명</div>
                  <textarea value={aiP} onChange={e=>setAiP(e.target.value)} placeholder="예: 교육과정 목록 페이지..." style={{width:"100%",height:100,padding:12,background:T.ed,color:T.tx,border:`1px solid ${T.bd}`,borderRadius:8,fontFamily:"inherit",fontSize:13,lineHeight:1.5,resize:"vertical",outline:"none"}}/>
                </div>
                <div style={{marginBottom:16}}>
                  <div style={{fontSize:12,fontWeight:600,marginBottom:6}}>빠른 프롬프트</div>
                  <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                    {["교육과정 목록 카드","수강 신청 폼","공지사항 게시판","학습현황 대시보드","교육 수료증","강사용 과정안내","과정 안내 랜딩페이지","출강 안내 페이지","로그인 페이지","모바일 교육앱 메인"].map(p=><button key={p} onClick={()=>setAiP(p)} style={{padding:"4px 10px",background:T.sa,color:T.mt,border:`1px solid ${T.bd}`,borderRadius:5,cursor:"pointer",fontSize:10}}>{p}</button>)}
                  </div>
                </div>
                {/* PDF Upload Section */}
                <div style={{marginBottom:16}}>
                  <div style={{fontSize:12,fontWeight:600,marginBottom:6}}>📄 PDF 업로드 → 자동 템플릿 생성</div>
                  <div style={{padding:16,background:T.ed,border:`2px dashed ${pdfFile?T.ac:T.bd}`,borderRadius:10,textAlign:"center",transition:"all 0.2s"}}>
                    {pdfFile ? <div>
                      <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:8}}>
                        <span style={{fontSize:28}}>📄</span>
                        <div style={{textAlign:"left"}}>
                          <div style={{fontSize:12,fontWeight:700,color:T.tx}}>{pdfFile.name}</div>
                          <div style={{fontSize:10,color:T.mt}}>{pdfFile.size} MB</div>
                        </div>
                      </div>
                      <div style={{display:"flex",gap:6,justifyContent:"center"}}>
                        <label style={{padding:"5px 12px",background:T.sa,color:T.mt,border:`1px solid ${T.bd}`,borderRadius:5,cursor:"pointer",fontSize:10,fontWeight:600}}>
                          🔄 다른 파일 <input type="file" accept=".pdf" style={{display:"none"}} onChange={handlePdfUpload}/>
                        </label>
                        <button onClick={()=>setPdfFile(null)} style={{padding:"5px 12px",background:"#C5392F22",color:"#C5392F",border:"1px solid #C5392F44",borderRadius:5,cursor:"pointer",fontSize:10,fontWeight:600}}>✕ 제거</button>
                      </div>
                    </div> : <label style={{cursor:"pointer",display:"block"}}>
                      <div style={{marginBottom:6}}><span style={{fontSize:28}}>📂</span></div>
                      <div style={{fontSize:12,fontWeight:600,color:T.mt,marginBottom:2}}>PDF 파일을 선택하세요</div>
                      <div style={{fontSize:10,color:T.mt,opacity:0.7}}>강의 의뢰서, 교육 계획서, 안내문 등</div>
                      <div style={{fontSize:9,color:T.mt,opacity:0.5,marginTop:4}}>최대 20MB · PDF 분석 후 자동 디자인 생성</div>
                      <input type="file" accept=".pdf" style={{display:"none"}} onChange={handlePdfUpload}/>
                    </label>}
                  </div>
                  {pdfProgress && <div style={{marginTop:8,padding:"8px 12px",background:`${T.ac}18`,borderRadius:6,fontSize:11,color:T.ac,fontWeight:600,textAlign:"center"}}>
                    {pdfProgress}
                  </div>}
                  {pdfFile && <label style={{display:"flex",alignItems:"center",gap:8,marginTop:10,padding:"10px 12px",background:perInstructor?`${T.aa}12`:T.sa,border:`1px solid ${perInstructor?T.aa:T.bd}`,borderRadius:8,cursor:"pointer",transition:"all 0.2s"}}>
                    <input type="checkbox" checked={perInstructor} onChange={e=>setPerInstructor(e.target.checked)} style={{width:16,height:16,accentColor:T.aa,cursor:"pointer"}}/>
                    <div>
                      <div style={{fontSize:12,fontWeight:700,color:perInstructor?T.aa:T.tx}}>👥 강사별 개별 생성</div>
                      <div style={{fontSize:10,color:T.mt}}>PDF에서 강사를 자동 추출하여 각각의 출강 안내 페이지를 생성합니다</div>
                    </div>
                  </label>}
                </div>
                <button onClick={aiGen} disabled={aiG} style={{width:"100%",padding:12,background:aiG?T.mt:`linear-gradient(135deg,${T.ac},${T.aa})`,color:"#fff",border:"none",borderRadius:9,fontSize:14,fontWeight:700,cursor:aiG?"wait":"pointer"}}>
                  {aiG?(pdfProgress||"⚡ 생성 중..."):pdfFile?(perInstructor?"👥 강사별 개별 생성":"📄 PDF → 디자인 생성"):"🤖 AI로 디자인 생성"}
                </button>
                {aiM.length>0&&<div style={{marginTop:16,display:"flex",flexDirection:"column",gap:6,maxHeight:200,overflow:"auto"}}>
                  {aiM.map((m,i)=><div key={i} style={{padding:"8px 12px",borderRadius:8,fontSize:11,background:m.r==="user"?`${T.ac}18`:T.sa,border:`1px solid ${m.r==="user"?`${T.ac}33`:T.bd}`}}>
                    <span style={{fontSize:10,fontWeight:600,color:T.mt}}>{m.r==="user"?"👤":"🤖"}</span> {m.c}
                  </div>)}
                </div>}
              </div>
            </div>
          </div>
          <div style={{flex:1,display:"flex",flexDirection:"column",background:T.sa}}>
            <div style={{padding:"7px 12px",borderBottom:`1px solid ${T.bd}`,background:T.sa,flexShrink:0,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontSize:11,fontWeight:700,color:T.mt}}>AI 프리뷰</span>
              {instrResults.length>0&&<div style={{display:"flex",gap:4,alignItems:"center"}}>
                <button onClick={()=>{instrResults.forEach((r,i)=>{setTimeout(()=>dl(toHTML(r.design),`출강안내_${r.name}.html`,"text/html"),i*300);});notify(`${instrResults.length}개 HTML 다운로드`,"success");}} style={{padding:"3px 8px",background:T.aa,color:"#fff",border:"none",borderRadius:4,fontSize:10,fontWeight:600,cursor:"pointer"}}>📥 전체 다운로드</button>
              </div>}
            </div>
            {/* Instructor tabs */}
            {instrResults.length>0&&<div style={{padding:"6px 12px",borderBottom:`1px solid ${T.bd}`,background:T.sf,display:"flex",gap:4,flexWrap:"wrap",alignItems:"center"}}>
              <span style={{fontSize:10,color:T.mt,fontWeight:600,marginRight:4}}>👥 강사별:</span>
              {instrResults.map((r,i)=><button key={i} onClick={()=>{
                setInstrIdx(i);setDj(r.design);setJt(JSON.stringify(r.design,null,2));push(r.design);
              }} style={{padding:"4px 10px",borderRadius:6,background:instrIdx===i?T.aa:T.sa,color:instrIdx===i?"#fff":T.mt,border:`1px solid ${instrIdx===i?T.aa:T.bd}`,cursor:"pointer",fontSize:11,fontWeight:instrIdx===i?700:500,display:"flex",alignItems:"center",gap:4}}>
                <span>{r.name}</span>
                <span style={{fontSize:9,opacity:0.7}}>{r.time}</span>
              </button>)}
              {instrResults[instrIdx]&&<button onClick={()=>dl(toHTML(instrResults[instrIdx].design),`출강안내_${instrResults[instrIdx].name}.html`,"text/html")} style={{marginLeft:"auto",padding:"3px 8px",background:"transparent",color:T.mt,border:`1px solid ${T.bd}`,borderRadius:4,fontSize:10,fontWeight:600,cursor:"pointer"}}>🌐 이 강사 HTML</button>}
            </div>}
            <div style={{flex:1,overflow:"auto",padding:20,display:"flex",justifyContent:"center",alignItems:"flex-start",background:dark?"#1A1D23":"#E8E6E1"}}>
              <div className="canvas-scale" style={{transform:`scale(${scale})`,transformOrigin:"top center",boxShadow:"0 16px 64px rgba(0,0,0,0.2)",borderRadius:dj.type==="phone-frame"?40:8,overflow:"hidden",border:dj.type==="phone-frame"?"8px solid #333":"none"}}>
                <RN node={dj}/>
              </div>
            </div>
          </div>
        </div>}

        {/* Code */}
        {tab==="code"&&<div style={{flex:1,display:"flex",flexDirection:"column"}}>
          <div style={{padding:"7px 12px",borderBottom:`1px solid ${T.bd}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:T.sa,flexShrink:0}}>
            <div style={{display:"flex",gap:5}}>
              {["react","html"].map(f=><button key={f} onClick={()=>setFmt(f)} style={{padding:"4px 12px",borderRadius:5,background:fmt===f?T.ac:"transparent",color:fmt===f?"#fff":T.mt,border:`1px solid ${fmt===f?T.ac:T.bd}`,cursor:"pointer",fontSize:11,fontWeight:600,textTransform:"uppercase"}}>{f}</button>)}
            </div>
            <div style={{display:"flex",gap:5}}>
              <button onClick={genCode} style={{padding:"4px 10px",background:T.ac,color:"#fff",border:"none",borderRadius:5,fontSize:11,fontWeight:600,cursor:"pointer"}}>⚡생성</button>
              <button onClick={()=>{navigator.clipboard.writeText(code);notify("복사됨!");}} style={{padding:"4px 10px",background:T.sa,color:T.tx,border:`1px solid ${T.bd}`,borderRadius:5,fontSize:11,fontWeight:600,cursor:"pointer"}}>📋복사</button>
              <button onClick={()=>dl(code,fmt==="react"?`${dj.name||"C"}.jsx`:`${dj.name||"page"}.html`,fmt==="react"?"text/javascript":"text/html")} style={{padding:"4px 10px",background:T.aa,color:"#fff",border:"none",borderRadius:5,fontSize:11,fontWeight:600,cursor:"pointer"}}>💾저장</button>
            </div>
          </div>
          <pre style={{flex:1,margin:0,padding:16,overflow:"auto",background:T.ed,color:T.tx,fontFamily:"'JetBrains Mono',monospace",fontSize:11.5,lineHeight:1.55,whiteSpace:"pre-wrap"}}>{code||"// ⚡생성 버튼을 클릭하세요"}</pre>
        </div>}

        {/* Preview */}
        {tab==="preview"&&<div style={{flex:1,display:"flex",flexDirection:"column"}}>
          <div style={{padding:"7px 12px",borderBottom:`1px solid ${T.bd}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:T.sa,flexShrink:0}}>
            <span style={{fontSize:11,fontWeight:700,color:T.mt}}>전체 프리뷰 — {TMPLS[selTpl]?.n}</span>
            <div style={{display:"flex",gap:5}}>{[0.5,0.75,1].map(s=><button key={s} onClick={()=>setScale(s)} style={{padding:"3px 8px",borderRadius:4,background:scale===s?T.ac:"transparent",color:scale===s?"#fff":T.mt,border:`1px solid ${scale===s?T.ac:T.bd}`,cursor:"pointer",fontSize:10,fontWeight:600}}>{Math.round(s*100)}%</button>)}</div>
          </div>
          <div style={{flex:1,overflow:"auto",padding:28,display:"flex",justifyContent:"center",alignItems:"flex-start",background:dark?"#0D1117":"#D8D5D0"}}>
            <div className="canvas-scale" style={{transform:`scale(${scale})`,transformOrigin:"top center",boxShadow:"0 24px 80px rgba(0,0,0,0.25)",borderRadius:dj.type==="phone-frame"?40:10,overflow:"hidden",border:dj.type==="phone-frame"?"10px solid #222":"none",background:"#fff"}}>
              <RN node={dj}/>
            </div>
          </div>
        </div>}
      </div>

      {/* Status */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 14px",height:24,fontSize:10,background:T.sf,borderTop:`1px solid ${T.bd}`,color:T.mt,flexShrink:0}}>
        <div style={{display:"flex",gap:14}}>
          <span>📐{dj.type}</span><span>📦{dj.children?.length||0}</span>{selN&&<span>🎯{selN.type}</span>}
        </div>
        <div style={{display:"flex",gap:14}}>
          <span>🔄{hIdx+1}/{hist.length}</span><span>NAK Design Studio v2.1.0</span>
        </div>
      </div>

      <style>{`::-webkit-scrollbar{width:5px;height:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:${T.bd};border-radius:3px}`}</style>
    </div>
  );
}
