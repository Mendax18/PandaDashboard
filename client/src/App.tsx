import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  CircleHelp,
  Eye,
  Landmark,
  Menu,
  MoveUpRight,
  ShieldCheck,
  X,
} from "lucide-react";

type Language = "es" | "en" | "pt" | "zh" | "ja";
type Copy = {
  navOverview: string;
  navMethod: string;
  launch: string;
  eyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroBody: string;
  explore: string;
  scroll: string;
  visualLabel: string;
  visualTitle: string;
  visualNote: string;
  sectionEyebrow: string;
  sectionTitle: string;
  sectionBody: string;
  pillarDecision: string;
  pillarParticipation: string;
  pillarTreasury: string;
  learnMore: string;
  footerNote: string;
  back: string;
  dashboardEyebrow: string;
  dashboardTitle: string;
  dashboardBody: string;
  preview: string;
  previewBody: string;
  statDecisions: string;
  statParticipation: string;
  statTreasury: string;
  waiting: string;
  activityTitle: string;
  activityBody: string;
  chartNote: string;
  sourceTitle: string;
  sourceBody: string;
  sourceStatus: string;
  connectNote: string;
  methodology: string;
  methodologyBody: string;
};

const translations: Record<Language, Copy> = {
  es: {
    navOverview: "Visión",
    navMethod: "Metodología",
    launch: "Abrir observatorio",
    eyebrow: "OBSERVATORIO DE DECISIONES",
    heroTitle: "Capital con",
    heroAccent: "contexto.",
    heroBody:
      "Una lectura más clara de cómo se deciden, financian y construyen los proyectos de propiedad comunitaria.",
    explore: "Explorar el observatorio",
    scroll: "Desliza para descubrir",
    visualLabel: "MAPA DE SEÑALES",
    visualTitle: "Las decisiones dejan huella.",
    visualNote: "Interfaz de vista previa · fuentes por conectar",
    sectionEyebrow: "UNA MIRADA, TRES CAPAS",
    sectionTitle: "No solo qué pasó. También por qué importa.",
    sectionBody:
      "Pandata reúne señales de propuestas, participación y tesorería para dar contexto a cada lectura. Cada dato debe poder rastrearse hasta su fuente.",
    pillarDecision: "Decisiones",
    pillarParticipation: "Participación",
    pillarTreasury: "Tesorería",
    learnMore: "Conoce la metodología",
    footerNote:
      "Inteligencia de decisiones para proyectos de propiedad comunitaria.",
    back: "Volver al inicio",
    dashboardEyebrow: "PANDATA / OBSERVATORIO",
    dashboardTitle: "Sala de decisiones",
    dashboardBody:
      "Un espacio para entender cómo se coordinan las comunidades alrededor del capital.",
    preview: "VISTA PREVIA",
    previewBody:
      "Esta interfaz todavía no está conectada a fuentes de datos verificadas. No se muestran métricas reales.",
    statDecisions: "Decisiones",
    statParticipation: "Participación",
    statTreasury: "Tesorería",
    waiting: "Fuente por conectar",
    activityTitle: "Actividad de gobernanza",
    activityBody:
      "Aquí aparecerá la actividad diaria cuando haya una fuente validada.",
    chartNote: "Sin datos verificados",
    sourceTitle: "Fuentes y procedencia",
    sourceBody:
      "Cada indicador de Pandata debe incluir fuente, fecha de captura y método de cálculo. La conexión aún no está configurada.",
    sourceStatus: "Integración pendiente",
    connectNote:
      "La interfaz está lista; la integración de datos sigue pendiente.",
    methodology: "Metodología",
    methodologyBody:
      "Los datos solo se publican cuando pueden contrastarse con una fuente pública y reproducible. Los valores ausentes se muestran como tales; no se estiman.",
  },
  en: {
    navOverview: "Overview",
    navMethod: "Methodology",
    launch: "Open observatory",
    eyebrow: "DECISION OBSERVATORY",
    heroTitle: "Capital with",
    heroAccent: "context.",
    heroBody:
      "A clearer view of how community-owned projects make decisions, allocate capital, and grow.",
    explore: "Explore the observatory",
    scroll: "Scroll to discover",
    visualLabel: "SIGNAL MAP",
    visualTitle: "Decisions leave a trace.",
    visualNote: "Preview interface · data sources not connected",
    sectionEyebrow: "ONE VIEW, THREE LAYERS",
    sectionTitle: "Not only what happened. Why it matters.",
    sectionBody:
      "Pandata brings together signals from proposals, participation, and treasuries. Every insight should be traceable to its source.",
    pillarDecision: "Decisions",
    pillarParticipation: "Participation",
    pillarTreasury: "Treasury",
    learnMore: "Learn about methodology",
    footerNote: "Decision intelligence for community-owned projects.",
    back: "Back to home",
    dashboardEyebrow: "PANDATA / OBSERVATORY",
    dashboardTitle: "Decision room",
    dashboardBody: "Understand how communities coordinate around capital.",
    preview: "PREVIEW",
    previewBody:
      "This interface is not yet connected to verified data sources. No real metrics are displayed.",
    statDecisions: "Decisions",
    statParticipation: "Participation",
    statTreasury: "Treasury",
    waiting: "Source not connected",
    activityTitle: "Governance activity",
    activityBody:
      "Daily activity will appear here once a data source is validated.",
    chartNote: "No verified data",
    sourceTitle: "Sources and provenance",
    sourceBody:
      "Every Pandata metric must include its source, capture date, and calculation method. Data integration is not configured yet.",
    sourceStatus: "Integration pending",
    connectNote: "The interface is ready; data integration is still pending.",
    methodology: "Methodology",
    methodologyBody:
      "Data is published only when it can be checked against a public, reproducible source. Missing values are shown as missing, never estimated.",
  },
  pt: {
    navOverview: "Visão geral",
    navMethod: "Metodologia",
    launch: "Abrir observatório",
    eyebrow: "OBSERVATÓRIO DE DECISÕES",
    heroTitle: "Capital com",
    heroAccent: "contexto.",
    heroBody:
      "Uma visão mais clara de como projetos de propriedade comunitária decidem, alocam capital e crescem.",
    explore: "Explorar o observatório",
    scroll: "Role para descobrir",
    visualLabel: "MAPA DE SINAIS",
    visualTitle: "Decisões deixam rastros.",
    visualNote: "Interface de prévia · fontes não conectadas",
    sectionEyebrow: "UMA VISÃO, TRÊS CAMADAS",
    sectionTitle: "Não apenas o que aconteceu. Por que importa.",
    sectionBody:
      "A Pandata reúne sinais de propostas, participação e tesouraria. Cada informação deve ser rastreável até sua fonte.",
    pillarDecision: "Decisões",
    pillarParticipation: "Participação",
    pillarTreasury: "Tesouraria",
    learnMore: "Conheça a metodologia",
    footerNote:
      "Inteligência de decisões para projetos de propriedade comunitária.",
    back: "Voltar ao início",
    dashboardEyebrow: "PANDATA / OBSERVATÓRIO",
    dashboardTitle: "Sala de decisões",
    dashboardBody:
      "Entenda como as comunidades se coordenam em torno do capital.",
    preview: "PRÉVIA",
    previewBody:
      "Esta interface ainda não está conectada a fontes de dados verificadas. Nenhuma métrica real é exibida.",
    statDecisions: "Decisões",
    statParticipation: "Participação",
    statTreasury: "Tesouraria",
    waiting: "Fonte não conectada",
    activityTitle: "Atividade de governança",
    activityBody:
      "A atividade diária aparecerá aqui quando uma fonte for validada.",
    chartNote: "Sem dados verificados",
    sourceTitle: "Fontes e procedência",
    sourceBody:
      "Cada métrica da Pandata deve incluir fonte, data de captura e método de cálculo. A integração ainda não está configurada.",
    sourceStatus: "Integração pendente",
    connectNote:
      "A interface está pronta; a integração de dados está pendente.",
    methodology: "Metodologia",
    methodologyBody:
      "Os dados só são publicados quando podem ser verificados em uma fonte pública e reproduzível. Valores ausentes não são estimados.",
  },
  zh: {
    navOverview: "概览",
    navMethod: "方法",
    launch: "打开观察站",
    eyebrow: "决策观察站",
    heroTitle: "让资本拥有",
    heroAccent: "上下文。",
    heroBody: "清晰了解社区所有项目如何决策、配置资本并持续发展。",
    explore: "探索观察站",
    scroll: "向下探索",
    visualLabel: "信号地图",
    visualTitle: "决策会留下痕迹。",
    visualNote: "预览界面 · 数据源尚未连接",
    sectionEyebrow: "一个视角，三个层面",
    sectionTitle: "不仅了解发生了什么，也理解其意义。",
    sectionBody:
      "Pandata 汇集提案、参与度和资金库信号。每项洞察都应能追溯至其来源。",
    pillarDecision: "决策",
    pillarParticipation: "参与",
    pillarTreasury: "资金库",
    learnMore: "了解方法",
    footerNote: "为社区所有项目提供决策智能。",
    back: "返回首页",
    dashboardEyebrow: "PANDATA / 观察站",
    dashboardTitle: "决策室",
    dashboardBody: "了解社区如何围绕资本进行协作。",
    preview: "预览",
    previewBody: "此界面尚未连接经过验证的数据源，目前不显示真实指标。",
    statDecisions: "决策",
    statParticipation: "参与",
    statTreasury: "资金库",
    waiting: "等待连接数据源",
    activityTitle: "治理活动",
    activityBody: "验证数据源后，日常活动将在此显示。",
    chartNote: "暂无验证数据",
    sourceTitle: "数据来源与出处",
    sourceBody:
      "每项 Pandata 指标都必须注明来源、采集日期和计算方法。数据集成尚未配置。",
    sourceStatus: "等待集成",
    connectNote: "界面已就绪；数据集成仍在进行中。",
    methodology: "方法",
    methodologyBody:
      "只有可通过公开、可复现来源核验的数据才会发布。缺失值会如实显示，不会估算。",
  },
  ja: {
    navOverview: "概要",
    navMethod: "方法",
    launch: "オブザーバトリーを開く",
    eyebrow: "意思決定オブザーバトリー",
    heroTitle: "資本に",
    heroAccent: "文脈を。",
    heroBody:
      "コミュニティ所有プロジェクトの意思決定、資本配分、成長を明確に可視化します。",
    explore: "オブザーバトリーを見る",
    scroll: "スクロールして見る",
    visualLabel: "シグナルマップ",
    visualTitle: "意思決定は軌跡を残す。",
    visualNote: "プレビュー画面 · データソース未接続",
    sectionEyebrow: "一つの視点、三つのレイヤー",
    sectionTitle: "何が起きたかだけでなく、その意味も。",
    sectionBody:
      "Pandata は提案、参加状況、トレジャリーのシグナルを集約します。すべての分析は情報源まで追跡可能であるべきです。",
    pillarDecision: "意思決定",
    pillarParticipation: "参加状況",
    pillarTreasury: "トレジャリー",
    learnMore: "方法について",
    footerNote:
      "コミュニティ所有プロジェクトのための意思決定インテリジェンス。",
    back: "ホームに戻る",
    dashboardEyebrow: "PANDATA / オブザーバトリー",
    dashboardTitle: "意思決定ルーム",
    dashboardBody: "コミュニティが資本をめぐってどう連携するかを理解します。",
    preview: "プレビュー",
    previewBody:
      "この画面は検証済みデータソースに未接続です。実際の指標は表示していません。",
    statDecisions: "意思決定",
    statParticipation: "参加状況",
    statTreasury: "トレジャリー",
    waiting: "データソース未接続",
    activityTitle: "ガバナンス活動",
    activityBody: "データソースの検証後、日々の活動がここに表示されます。",
    chartNote: "検証済みデータなし",
    sourceTitle: "情報源と来歴",
    sourceBody:
      "Pandata のすべての指標には、情報源、取得日、計算方法が必要です。データ連携は未設定です。",
    sourceStatus: "連携待ち",
    connectNote: "画面は準備済みですが、データ連携は未完了です。",
    methodology: "方法",
    methodologyBody:
      "公開され再現可能な情報源で確認できるデータのみ公開します。欠損値は推定せず、そのまま表示します。",
  },
};

const languageNames: Record<Language, string> = {
  es: "ES",
  en: "EN",
  pt: "PT",
  zh: "中文",
  ja: "日本語",
};

const languageOptions = Object.keys(languageNames) as Language[];

function LanguageSelect({
  value,
  onChange,
}: {
  value: Language;
  onChange: (language: Language) => void;
}) {
  return (
    <label className="language-select">
      <span className="sr-only">Language</span>
      <select
        value={value}
        onChange={event => onChange(event.target.value as Language)}
      >
        {languageOptions.map(language => (
          <option value={language} key={language}>
            {languageNames[language]}
          </option>
        ))}
      </select>
      <ChevronDown size={13} aria-hidden="true" />
    </label>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={`brand${compact ? " brand--compact" : ""}`}
      href="/"
      aria-label="Pandata home"
    >
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="brand-name">PANDATA</span>
      {!compact && <span className="brand-divider" aria-hidden="true" />}
      {!compact && (
        <span className="brand-descriptor">DECISION INTELLIGENCE</span>
      )}
    </a>
  );
}

function Header({
  copy,
  language,
  setLanguage,
  dashboard = false,
}: {
  copy: Copy;
  language: Language;
  setLanguage: (language: Language) => void;
  dashboard?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand compact={dashboard} />
        {dashboard ? (
          <div className="header-right">
            <a className="text-link back-link" href="/">
              <ArrowDownRight size={15} aria-hidden="true" />
              {copy.back}
            </a>
            <LanguageSelect value={language} onChange={setLanguage} />
          </div>
        ) : (
          <>
            <button
              className="mobile-menu-button"
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <nav
              className={`main-nav${menuOpen ? " main-nav--open" : ""}`}
              aria-label="Main navigation"
            >
              <a href="#overview" onClick={() => setMenuOpen(false)}>
                {copy.navOverview}
              </a>
              <a href="#methodology" onClick={() => setMenuOpen(false)}>
                {copy.navMethod}
              </a>
              <LanguageSelect value={language} onChange={setLanguage} />
              <a className="button button--small button--light" href="/app">
                {copy.launch}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </nav>
          </>
        )}
      </div>
    </header>
  );
}

function SignalGraphic({ copy }: { copy: Copy }) {
  const nodes = [
    { x: 90, y: 205, r: 5, label: "01" },
    { x: 185, y: 167, r: 7, label: "02" },
    { x: 286, y: 193, r: 4, label: "03" },
    { x: 385, y: 119, r: 8, label: "04" },
    { x: 480, y: 142, r: 5, label: "05" },
    { x: 572, y: 78, r: 7, label: "06" },
    { x: 665, y: 102, r: 4, label: "07" },
  ];

  return (
    <div
      className="signal-card"
      aria-label="Illustrative signal map, no live data"
    >
      <div className="signal-card-top">
        <span className="overline">{copy.visualLabel}</span>
        <span className="signal-card-index">01 — 07</span>
      </div>
      <div className="signal-card-heading">
        <h2>{copy.visualTitle}</h2>
        <span className="signal-orbit" aria-hidden="true">
          <span />
        </span>
      </div>
      <svg
        className="signal-graphic"
        viewBox="0 0 760 270"
        role="img"
        aria-labelledby="signal-title"
      >
        <title id="signal-title">{copy.visualTitle}</title>
        <defs>
          <linearGradient id="signal-line" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#748176" stopOpacity=".2" />
            <stop offset="55%" stopColor="#9bff85" stopOpacity=".6" />
            <stop offset="100%" stopColor="#ff7047" stopOpacity=".9" />
          </linearGradient>
          <pattern
            id="signal-grid"
            width="38"
            height="38"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 38 0 L 0 0 0 38"
              fill="none"
              stroke="#ffffff"
              strokeOpacity=".07"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="760" height="270" fill="url(#signal-grid)" />
        {[57, 114, 171, 228].map(y => (
          <line
            key={y}
            x1="0"
            x2="760"
            y1={y}
            y2={y}
            className="chart-grid-line"
          />
        ))}
        <path
          d="M 90 205 C 130 205, 145 167, 185 167 S 245 193, 286 193 S 345 119, 385 119 S 440 142, 480 142 S 530 78, 572 78 S 628 102, 665 102"
          fill="none"
          stroke="url(#signal-line)"
          strokeWidth="2"
          strokeDasharray="6 8"
        />
        {nodes.map(node => (
          <g key={node.label}>
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r * 2.8}
              fill="#9bff85"
              opacity=".06"
            />
            <circle
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={node.label === "06" ? "#ff7047" : "#b9ffa8"}
            />
          </g>
        ))}
      </svg>
      <div className="signal-axis" aria-hidden="true">
        <span>DECISION</span>
        <span>PARTICIPATION</span>
        <span>TREASURY</span>
        <span>SIGNAL</span>
      </div>
      <p className="signal-card-note">
        <span className="status-dot" />
        {copy.visualNote}
      </p>
    </div>
  );
}

function Home({
  copy,
  language,
  setLanguage,
}: {
  copy: Copy;
  language: Language;
  setLanguage: (language: Language) => void;
}) {
  return (
    <>
      <Header copy={copy} language={language} setLanguage={setLanguage} />
      <main id="main-content">
        <section className="hero-section" id="overview">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-line" />
                {copy.eyebrow}
              </p>
              <h1>
                {copy.heroTitle}
                <br />
                <span>{copy.heroAccent}</span>
              </h1>
              <p className="hero-description">{copy.heroBody}</p>
              <div className="hero-actions">
                <a className="button button--primary" href="/app">
                  {copy.explore}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a className="scroll-cue" href="#methodology">
                  <span className="scroll-cue-mark" aria-hidden="true" />
                  {copy.scroll}
                </a>
              </div>
            </div>
            <div className="hero-aside" aria-hidden="true">
              <span className="hero-aside-index">P / 001</span>
              <div className="hero-aside-rule" />
              <span className="hero-aside-coordinates">
                37°46&apos;49.5&quot;N
                <br />
                122°25&apos;09.8&quot;W
              </span>
            </div>
          </div>
          <div className="hero-graphic-wrap">
            <SignalGraphic copy={copy} />
          </div>
          <div className="hero-footnote">
            <span>01</span>
            <span>AN OBSERVATORY FOR COLLECTIVE OWNERSHIP</span>
            <span>2026</span>
          </div>
        </section>

        <section className="manifesto-section" id="methodology">
          <div className="manifesto-intro">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              {copy.sectionEyebrow}
            </p>
            <h2>{copy.sectionTitle}</h2>
            <p>{copy.sectionBody}</p>
            <a className="text-link" href="/app">
              {copy.learnMore}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="pillar-list">
            <article className="pillar-item">
              <span className="pillar-index">01</span>
              <div className="pillar-icon">
                <Eye size={18} aria-hidden="true" />
              </div>
              <h3>{copy.pillarDecision}</h3>
              <span className="pillar-arrow">
                <MoveUpRight size={16} aria-hidden="true" />
              </span>
            </article>
            <article className="pillar-item">
              <span className="pillar-index">02</span>
              <div className="pillar-icon">
                <BarChart3 size={18} aria-hidden="true" />
              </div>
              <h3>{copy.pillarParticipation}</h3>
              <span className="pillar-arrow">
                <MoveUpRight size={16} aria-hidden="true" />
              </span>
            </article>
            <article className="pillar-item">
              <span className="pillar-index">03</span>
              <div className="pillar-icon">
                <Landmark size={18} aria-hidden="true" />
              </div>
              <h3>{copy.pillarTreasury}</h3>
              <span className="pillar-arrow">
                <MoveUpRight size={16} aria-hidden="true" />
              </span>
            </article>
          </div>
        </section>

        <section className="method-strip">
          <div className="method-strip-icon">
            <ShieldCheck size={18} aria-hidden="true" />
          </div>
          <p>{copy.methodologyBody}</p>
          <a href="/app#sources" aria-label={copy.methodology}>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </section>
      </main>
      <footer className="site-footer">
        <Brand compact />
        <p>{copy.footerNote}</p>
        <span>© PANDATA 2026</span>
      </footer>
    </>
  );
}

function EmptyChart({ label }: { label: string }) {
  return (
    <div className="empty-chart" aria-hidden="true">
      <div className="empty-chart-grid">
        {[0, 1, 2, 3].map(line => (
          <span key={line} />
        ))}
      </div>
      <div className="empty-chart-line">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="empty-chart-axis">
        <span>—</span>
        <span>—</span>
        <span>—</span>
        <span>—</span>
      </div>
      <div className="empty-chart-center">
        <span className="empty-chart-icon">
          <BarChart3 size={19} />
        </span>
        <span>{label}</span>
      </div>
    </div>
  );
}

function Dashboard({
  copy,
  language,
  setLanguage,
}: {
  copy: Copy;
  language: Language;
  setLanguage: (language: Language) => void;
}) {
  const cards = [
    { label: copy.statDecisions, icon: <Eye size={17} aria-hidden="true" /> },
    {
      label: copy.statParticipation,
      icon: <BarChart3 size={17} aria-hidden="true" />,
    },
    {
      label: copy.statTreasury,
      icon: <Landmark size={17} aria-hidden="true" />,
    },
  ];

  return (
    <>
      <Header
        copy={copy}
        language={language}
        setLanguage={setLanguage}
        dashboard
      />
      <main className="dashboard-main" id="main-content">
        <div className="dashboard-heading">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            {copy.dashboardEyebrow}
          </p>
          <h1>
            {copy.dashboardTitle}
            <span className="title-period">.</span>
          </h1>
          <p>{copy.dashboardBody}</p>
        </div>

        <section className="preview-notice" aria-live="polite">
          <div className="preview-notice-icon">
            <CircleHelp size={18} aria-hidden="true" />
          </div>
          <div>
            <p className="preview-notice-title">{copy.preview}</p>
            <p>{copy.previewBody}</p>
          </div>
          <span className="preview-badge">
            <span />
            {copy.sourceStatus}
          </span>
        </section>

        <section className="stat-grid" aria-label="Observatory metrics">
          {cards.map((card, index) => (
            <article className="stat-card" key={card.label}>
              <div className="stat-card-top">
                <span className="stat-icon">{card.icon}</span>
                <span className="stat-index">0{index + 1}</span>
              </div>
              <p className="stat-label">{card.label}</p>
              <div className="stat-value">—</div>
              <div className="stat-card-foot">
                <span className="status-dot status-dot--muted" />
                <span>{copy.waiting}</span>
              </div>
            </article>
          ))}
        </section>

        <div className="dashboard-grid">
          <section className="panel activity-panel">
            <div className="panel-heading">
              <div>
                <p className="overline">01 / GOVERNANCE</p>
                <h2>{copy.activityTitle}</h2>
                <p className="panel-subtitle">{copy.activityBody}</p>
              </div>
              <span className="panel-icon">
                <BarChart3 size={17} aria-hidden="true" />
              </span>
            </div>
            <EmptyChart label={copy.chartNote} />
            <div className="chart-footnote">
              <span className="chart-legend">
                <i /> {copy.chartNote}
              </span>
              <span>—</span>
            </div>
          </section>

          <section className="panel source-panel" id="sources">
            <div className="panel-heading">
              <div>
                <p className="overline">02 / EVIDENCE</p>
                <h2>{copy.sourceTitle}</h2>
              </div>
              <span className="panel-icon">
                <ShieldCheck size={17} aria-hidden="true" />
              </span>
            </div>
            <p className="source-description">{copy.sourceBody}</p>
            <div className="source-record">
              <div className="source-record-icon">
                <Landmark size={17} aria-hidden="true" />
              </div>
              <div className="source-record-copy">
                <strong>MetaDAO / Solana</strong>
                <span>{copy.waiting}</span>
              </div>
              <span
                className="source-record-status"
                aria-label={copy.sourceStatus}
              >
                <span />
              </span>
            </div>
            <div className="source-rule" />
            <div className="source-method">
              <ShieldCheck size={16} aria-hidden="true" />
              <p>{copy.methodologyBody}</p>
            </div>
          </section>
        </div>
        <p className="dashboard-bottom-note">
          <Check size={14} aria-hidden="true" />
          {copy.connectNote}
        </p>
      </main>
      <footer className="site-footer dashboard-footer">
        <Brand compact />
        <p>{copy.footerNote}</p>
        <span>© PANDATA 2026</span>
      </footer>
    </>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>("es");
  const copy = translations[language];
  const isDashboard = window.location.pathname.replace(/\/+$/, "") === "/app";

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div
        className={isDashboard ? "app-shell app-shell--dashboard" : "app-shell"}
      >
        {isDashboard ? (
          <Dashboard
            copy={copy}
            language={language}
            setLanguage={setLanguage}
          />
        ) : (
          <Home copy={copy} language={language} setLanguage={setLanguage} />
        )}
      </div>
    </>
  );
}
