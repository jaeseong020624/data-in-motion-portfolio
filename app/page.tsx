"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Award, Database, Mail } from "lucide-react";
import { useEffect, useRef } from "react";

const skills = [
  { number: "01", title: "DATA ANALYSIS", description: "Pandas와 NumPy를 활용한 데이터 정제, 결합, 탐색적 분석 및 시각화", tags: ["Python", "Pandas", "NumPy", "EDA"] },
  { number: "02", title: "MACHINE LEARNING", description: "문제에 맞는 모델 비교, 특성 설계, 교차검증과 하이퍼파라미터 튜닝", tags: ["XGBoost", "CatBoost", "Scikit-learn", "K-Fold"] },
  { number: "03", title: "DEEP LEARNING", description: "영상과 시계열 문제를 위한 객체 탐지 및 딥러닝 모델 실험", tags: ["YOLO", "Autoencoder", "GRU", "OpenCV"] },
  { number: "04", title: "SERVICE BUILDING", description: "분석 결과를 웹과 자동 알림으로 연결하는 작지만 완결된 서비스 구현", tags: ["Flask", "REST API", "Linux", "Cron"] },
];

const projects = [
  { number: "01", title: "해양쓰레기 유입 위험도 예측", category: "DATA COMPETITION · 4학년 1학기", summary: "2008–2023년 해안쓰레기 모니터링 자료와 기상·해양 데이터를 결합해 해역별 위험도를 예측하고 우선 관리 지역을 선정했습니다.", details: ["위치 좌표 정리 및 데이터 매칭", "결측·중복 처리와 기간 정합성 확보", "VIF·EDA 및 GRU 모델 실험", "Autoencoder + XGBoost 최종 모델 선정"], tech: ["Python", "Autoencoder", "XGBoost", "CatBoost"], accent: "violet", visual: "ocean" },
  { number: "02", title: "대전 지하철 승차 통행량 예측", category: "TEAM PROJECT · 2학년 2학기", summary: "스마트카드와 기상 데이터를 결합해 대전광역시 1호선의 승차 통행량을 예측했습니다. 다양한 회귀 모델을 비교하고 일반화 성능을 검증했습니다.", details: ["스마트카드·기상 데이터 전처리", "시간·날짜 기반 특성 설계", "XGBoost 및 머신러닝 모델 비교", "교내 공모전 장려상 수상"], tech: ["XGBoost", "K-Fold", "Feature Engineering"], accent: "orange", visual: "metro" },
  { number: "03", title: "YOLO 군중 밀집 경고 시스템", category: "PERSONAL · 2학년 2학기", summary: "영상 속 사람을 탐지하고 설정한 임계값을 넘으면 경고 메시지와 현장 이미지를 전송하는 군중 밀집 감지 시스템을 구현했습니다.", details: ["YOLO 기반 사람 객체 탐지", "탐지 인원 자동 집계", "위험 판단 임계값 설정", "경고 메시지 및 이미지 전송"], tech: ["Python", "YOLO", "OpenCV", "Object Detection"], accent: "lime", visual: "crowd" },
  { number: "04", title: "횡단보도 검출 및 도색 분석", category: "PERSONAL · 2학년 1학기", summary: "도로 이미지의 원근을 보정한 뒤 임계값 처리와 형태학적 연산으로 횡단보도를 검출하고 도색 상태와 실패 사례를 분석했습니다.", details: ["로드뷰·도로 이미지 수집", "Perspective Warping으로 원근 보정", "임계값·형태학적 연산 적용", "성공·실패 사례 비교 발표"], tech: ["Python", "OpenCV", "Warping", "Thresholding"], accent: "blue", visual: "crosswalk" },
  { number: "05", title: "날씨 조회 & 텔레그램 알림", category: "PERSONAL · 3학년 2학기", summary: "도시별 날씨를 웹에서 조회하고 정해진 시간에 텔레그램으로 자동 전송하는 API 기반 서비스를 구축했습니다.", details: ["외부 날씨 API 데이터 호출", "Flask 웹페이지와 API 연결", "Telegram Bot 메시지 전송", "Linux Cron 자동 실행 설정"], tech: ["Flask", "Weather API", "Telegram Bot", "Linux"], accent: "pink", visual: "weather" },
  { number: "06", title: "계약종별 전력 사용 패턴 분석과 이상지역의 향후 전력 수요 예측", category: "DATA MINING · TEAM PROJECT · 3학년 1학기", summary: "계약종별 전력 사용 패턴을 분석하고 이상지역의 향후 전력 수요를 예측한 데이터 마이닝 팀 프로젝트입니다.", details: ["프로젝트 주제 우선 등록", "담당 역할 추후 업데이트 예정", "분석 과정 추후 업데이트 예정", "성과 및 결과 추후 업데이트 예정"], tech: ["Data Mining", "Team Project"], accent: "orange", visual: "metro" },
  { number: "07", title: "전기차 충전소 인프라 분석", category: "DATA VISUALIZATION · TEAM PROJECT · 3학년 1학기", summary: "전기차 충전소 인프라를 분석하고 지역 간 접근성과 보급률을 비교해 시각화한 팀 프로젝트입니다.", details: ["지역 간 충전소 접근성 비교", "지역별 인프라 보급률 비교", "세부 데이터 및 지표 추후 업데이트 예정", "담당 역할 추후 업데이트 예정"], tech: ["Data Visualization", "EV Infrastructure"], accent: "blue", visual: "crosswalk" },
  { number: "08", title: "도로의 구조적 특성이 시간 가치 비용에 미치는 영향 분석", category: "SMART CITY · TEAM PROJECT · 3학년 2학기", summary: "도로의 구조적 특성과 시간 가치 비용의 관계를 분석한 스마트시티 팀 프로젝트입니다.", details: ["프로젝트 주제 우선 등록", "사용 데이터 추후 업데이트 예정", "분석 방법 추후 업데이트 예정", "담당 역할 및 결과 추후 업데이트 예정"], tech: ["Smart City", "Urban Data"], accent: "violet", visual: "ocean" },
  { number: "09", title: "유전체 언어모델의 변이 민감도 개선 및 성능평가", category: "ARTIFICIAL INTELLIGENCE · TEAM PROJECT · 3학년 2학기", summary: "유전체 언어모델의 변이 민감도를 개선하고 성능을 평가한 인공지능 팀 프로젝트입니다.", details: ["프로젝트 주제 우선 등록", "모델 구성 추후 업데이트 예정", "평가 지표 추후 업데이트 예정", "담당 역할 및 결과 추후 업데이트 예정"], tech: ["AI", "Genomic Language Model"], accent: "lime", visual: "crowd" },
];

const timeline = [
  { year: "2학년 1학기", title: "영상처리", body: "횡단보도 검출 개인 프로젝트" },
  { year: "2학년 2학기", title: "머신러닝 · 이미지 분석", body: "지하철 통행량 예측 장려상 · YOLO 군중 경고 시스템" },
  { year: "3학년 1학기", title: "오픈 데이터 분석 · 데이터 마이닝 · 데이터 시각화", body: "전력 사용 패턴 및 수요 예측 · 전기차 충전소 인프라 분석" },
  { year: "3학년 2학기", title: "프로그램 호환 · 스마트시티 · 인공지능", body: "날씨 자동 알림 · 도로 구조와 시간 가치 비용 분석 · 유전체 언어모델 성능평가" },
  { year: "4학년 1학기", title: "파이썬 응용 · 딥러닝 응용", body: "해양쓰레기 유입 위험도 예측 공모전" },
];

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.75, delay, ease: [0.25, 0.1, 0.25, 1] }}>{children}</motion.div>;
}

function Magnet({ children }: { children: React.ReactNode }) {
  const magnetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = magnetRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const reset = () => {
      element.style.transition = "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)";
      element.style.transform = "translate3d(0, 0, 0)";
    };
    const followPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return reset();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = element.parentElement?.getBoundingClientRect() ?? element.getBoundingClientRect();
        const outsideX = Math.max(rect.left - event.clientX, 0, event.clientX - rect.right);
        const outsideY = Math.max(rect.top - event.clientY, 0, event.clientY - rect.bottom);
        if (Math.hypot(outsideX, outsideY) > 150) return reset();

        const x = Math.max(-14, Math.min(14, (event.clientX - (rect.left + rect.width / 2)) / 3));
        const y = Math.max(-9, Math.min(9, (event.clientY - (rect.top + rect.height / 2)) / 3));
        element.style.transition = "transform 0.28s ease-out";
        element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };

    window.addEventListener("pointermove", followPointer, { passive: true });
    window.addEventListener("blur", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", followPointer);
      window.removeEventListener("blur", reset);
    };
  }, []);

  return <div className="magnet-portrait" ref={magnetRef}>{children}</div>;
}

function DataPortrait() {
  return <div className="data-portrait">
    <motion.div className="portrait-motion" initial={{ opacity: 0, scale: 0.92, y: 48 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}>
      <Magnet>
        <img className="profile-character" src="./profile-3d-cutout.png" alt="포트폴리오 3D 캐릭터 프로필" />
      </Magnet>
      <div className="portrait-caption"><span>DATA ANALYST</span><small>ANALYZE · MODEL · BUILD</small></div>
    </motion.div>
  </div>;
}

function ProjectVisual({ type }: { type: string }) {
  if (type === "metro") return <div className="project-visual metro-visual" aria-hidden="true"><div className="metro-line" />{[0,1,2,3,4].map(item => <i key={item} style={{ left: `${10 + item * 20}%` }} />)}<div className="chart-bars">{[38,62,48,78,58,88,72,95,66,82].map((h,i) => <span key={i} style={{ height: `${h}%` }} />)}</div></div>;
  if (type === "crosswalk") return <div className="project-visual crosswalk-visual" aria-hidden="true">{[0,1,2,3,4,5].map(item => <i key={item} />)}<span className="scan-line" /></div>;
  if (type === "crowd") return <div className="project-visual crowd-visual" aria-hidden="true">{Array.from({ length: 19 }, (_,i) => <i key={i} className={i > 13 ? "alert-person" : ""} />)}<strong>19 DETECTED</strong></div>;
  if (type === "weather") return <div className="project-visual weather-visual" aria-hidden="true"><span className="sun" /><div className="cloud cloud-one" /><div className="cloud cloud-two" /><strong>SEOUL<br />24°</strong><small>BOT MESSAGE SENT ✓</small></div>;
  return <div className="project-visual ocean-visual" aria-hidden="true"><div className="map-grid" />{[12,24,42,58,74,86].map((left,i) => <i key={left} style={{ left: `${left}%`, top: `${30 + (i % 3) * 18}%` }} />)}<div className="risk-label">RISK MAP / 2008—2023</div></div>;
}

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0.55, 1], [1, 0.94]);
  return <div ref={ref} className="project-shell"><motion.article className={`project-card accent-${project.accent}`} style={{ scale, top: `${88 + index * 5}px` }}>
    <div className="project-card-top"><span className="project-number">{project.number}</span><div><p className="eyebrow">{project.category}</p><h3>{project.title}</h3></div><span className="case-label">CASE STUDY</span></div>
    <div className="project-card-body"><ProjectVisual type={project.visual} /><div className="project-copy"><p>{project.summary}</p><ul>{project.details.map(detail => <li key={detail}><ArrowUpRight size={15} /> {detail}</li>)}</ul><div className="tech-list">{project.tech.map(item => <span key={item}>{item}</span>)}</div></div></div>
  </motion.article></div>;
}

export default function Home() {
  return <main>
    <section className="hero" id="top">
      <motion.nav initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} aria-label="주요 메뉴">
        <a href="#about">ABOUT</a><a href="#skills">SKILLS</a><a href="#projects">PROJECTS</a><a href="#contact">CONTACT</a>
      </motion.nav>
      <motion.div className="hero-title-wrap" initial={{ opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}><p className="hero-kicker">BIG DATA APPLICATION · PORTFOLIO 2026</p><h1 className="gradient-heading">HI, I&apos;M<br />JAESEONG</h1></motion.div>
      <DataPortrait />
      <div className="hero-bottom">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>데이터를 정리하고 분석해<br />실제 문제를 해결하는<br />빅데이터 응용학과 4학년</motion.p>
        <motion.a className="primary-button" href="#projects" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}>프로젝트 보기 <ArrowDownRight size={18} /></motion.a>
      </div><span className="hero-index">09 PROJECTS / 01 AWARD</span>
    </section>

    <section className="ticker" aria-label="핵심 기술"><motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }}>{Array.from({ length: 2 }).map((_,group) => <span key={group}>PYTHON <i>✦</i> MACHINE LEARNING <i>✦</i> COMPUTER VISION <i>✦</i> DATA STORYTELLING <i>✦</i> API AUTOMATION <i>✦</i></span>)}</motion.div></section>

    <section className="about section-dark" id="about">
      <FadeIn><p className="section-label">01 / ABOUT</p></FadeIn><FadeIn delay={0.1}><h2 className="gradient-heading section-title">ABOUT ME</h2></FadeIn>
      <div className="about-grid"><FadeIn className="about-statement"><p>복잡한 데이터를 <em>이해 가능한 흐름</em>으로 바꾸고, 분석을 <em>작동하는 결과물</em>로 연결합니다.</p></FadeIn>
        <FadeIn delay={0.15} className="about-detail"><span>현재</span><p>빅데이터 응용학과 4학년으로 데이터 전처리부터 머신러닝, 컴퓨터 비전, API 기반 서비스 구현까지 경험했습니다. 결과만 제시하기보다 문제를 정의하고 실패 원인을 기록하는 분석가를 지향합니다.</p><div className="metric-row"><div><strong>09</strong><small>PROJECTS</small></div><div><strong>05</strong><small>SEMESTERS</small></div><div><strong>01</strong><small>AWARD</small></div></div></FadeIn>
      </div>
    </section>

    <section className="skills light-section" id="skills">
      <FadeIn><p className="section-label dark-label">02 / SKILLS</p></FadeIn><FadeIn><h2 className="section-title dark-title">WHAT I USE</h2></FadeIn>
      <div className="skill-list">{skills.map((skill,index) => <FadeIn key={skill.number} delay={index * .08}><article className="skill-item"><span>{skill.number}</span><div><h3>{skill.title}</h3><p>{skill.description}</p></div><div className="skill-tags">{skill.tags.map(tag => <small key={tag}>{tag}</small>)}</div></article></FadeIn>)}</div>
    </section>

    <section className="projects section-dark" id="projects">
      <div className="projects-head"><FadeIn><p className="section-label">03 / SELECTED WORK</p></FadeIn><FadeIn><h2 className="gradient-heading section-title">PROJECTS</h2></FadeIn><FadeIn><p className="projects-intro">수집과 전처리에서 모델링, 해석, 서비스 연결까지 — 프로젝트마다 제가 해결한 과정을 담았습니다.</p></FadeIn></div>
      <div className="project-stack">{projects.map((project,index) => <ProjectCard key={project.number} project={project} index={index} />)}</div>
    </section>

    <section className="timeline light-section" id="education">
      <FadeIn><p className="section-label dark-label">04 / EDUCATION & TIMELINE</p></FadeIn><FadeIn><h2 className="section-title dark-title">LEARNING<br />BY DOING</h2></FadeIn>
      <div className="timeline-list">{timeline.map((item,index) => <FadeIn key={item.year} delay={index * .07}><article className={item.pending ? "pending" : ""}><span>{String(index + 1).padStart(2,"0")}</span><time>{item.year}</time><div><h3>{item.title}</h3><p>{item.body}</p></div>{index === 1 ? <Award aria-label="수상 경험" /> : <ArrowUpRight />}</article></FadeIn>)}</div>
    </section>

    <section className="contact section-dark" id="contact">
      <FadeIn><p className="section-label">05 / CONTACT</p></FadeIn><FadeIn><h2 className="gradient-heading">LET&apos;S TURN<br />DATA INTO<br /><em>IMPACT.</em></h2></FadeIn>
      <FadeIn delay={0.1} className="contact-bottom"><p>함께 해결하고 싶은 데이터 문제가 있다면 연락해 주세요.</p><div className="contact-links"><span><Mail size={20} /> 이메일 추가 예정</span><a href="https://github.com/jaeseong020624" target="_blank" rel="noreferrer"><Database size={20} /> github.com/jaeseong020624 <ArrowUpRight size={16} /></a></div></FadeIn>
      <footer><span>BIG DATA APPLICATION STUDENT</span><a href="#top">BACK TO TOP ↑</a><span>© 2026 PORTFOLIO</span></footer>
    </section>
  </main>;
}
