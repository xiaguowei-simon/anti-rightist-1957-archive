import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  History,
  MapPin,
  Scale,
  FileText
} from 'lucide-react';
import { ESSAY_MODULES } from '../data/allModules';
import { MAP_LOCATIONS, TIMELINE_EVENTS } from '../data/timelineAndMap';
import {
  DATA_MODULE_SUMMARY,
  SIX_RIGHTIST_STANDARDS,
  SIX_TREATMENT_CATEGORIES,
  STAT_COMPARISONS
} from '../data/statistics';
import { HISTORIOGRAPHICAL_DEBATES, SOURCE_CATEGORIES_AF } from '../data/perspectivesAndBooks';
import { PEOPLE_DOSSIERS } from '../data/people';
import type { ArchiveStore } from '../hooks/useArchiveStore';
import { ModuleReader } from './ModuleReader';

export type EventsSubTab = 'chapters' | 'timeline' | 'map' | 'data' | 'perspectives';

interface EventsViewProps {
  subTab: EventsSubTab;
  activeModuleId: string | null;
  store: ArchiveStore;
  onChangeSubTab: (tab: EventsSubTab) => void;
  onOpenModule: (moduleId: string | null) => void;
  onOpenPerson: (personId: string) => void;
  onOpenDocument: (docId: string) => void;
}

export function EventsView({
  subTab,
  activeModuleId,
  store,
  onChangeSubTab,
  onOpenModule,
  onOpenPerson,
  onOpenDocument
}: EventsViewProps) {
  const [timelineYear, setTimelineYear] = useState<string>('全部');
  const [selectedCityId, setSelectedCityId] = useState<string>(MAP_LOCATIONS[0].id);
  const [statFilter, setStatFilter] = useState<string>('全部');

  if (activeModuleId) {
    return (
      <ModuleReader
        moduleId={activeModuleId}
        store={store}
        onBack={() => onOpenModule(null)}
        onOpenPerson={onOpenPerson}
        onOpenDocument={onOpenDocument}
      />
    );
  }

  const chapterModules = ESSAY_MODULES.filter((m) => m.id !== 'mod-07-data');
  const completedIds = new Set(store.reading.filter((r) => r.completed).map((r) => r.targetId));

  const years = ['全部', '1956', '1957', '1958', '1959', '1978', '1979', '1981'];
  const filteredTimeline =
    timelineYear === '全部'
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((e) => e.year === timelineYear);

  const selectedCity = MAP_LOCATIONS.find((c) => c.id === selectedCityId) ?? MAP_LOCATIONS[0];

  const statCategories = ['全部', '官方档案口径', '改正统计口径', '学者估算与广义口径', '分系统与高校案例'];
  const filteredStats =
    statFilter === '全部'
      ? STAT_COMPARISONS
      : STAT_COMPARISONS.filter((s) => s.category === statFilter);

  return (
    <div>
      <nav className="subnav-bar" aria-label="历史事件子栏目">
        <button
          type="button"
          className={`chip-btn pressable ${subTab === 'chapters' ? 'active' : ''}`}
          onClick={() => onChangeSubTab('chapters')}
        >
          <BookOpen size={15} /> 研究章节
        </button>
        <button
          type="button"
          className={`chip-btn pressable ${subTab === 'timeline' ? 'active' : ''}`}
          onClick={() => onChangeSubTab('timeline')}
        >
          <History size={15} /> 纵向时间轴
        </button>
        <button
          type="button"
          className={`chip-btn pressable ${subTab === 'map' ? 'active' : ''}`}
          onClick={() => onChangeSubTab('map')}
        >
          <MapPin size={15} /> 历史地图
        </button>
        <button
          type="button"
          className={`chip-btn pressable ${subTab === 'data' ? 'active' : ''}`}
          onClick={() => onChangeSubTab('data')}
        >
          <BarChart3 size={15} /> 分类与数据
        </button>
        <button
          type="button"
          className={`chip-btn pressable ${subTab === 'perspectives' ? 'active' : ''}`}
          onClick={() => onChangeSubTab('perspectives')}
        >
          <Scale size={15} /> 史料与观点对照
        </button>
      </nav>

      {/* SUBTAB 1: Core Essay Chapters */}
      {subTab === 'chapters' && (
        <section className="section-block">
          <div className="section-header">
            <h1 className="section-title">核心专题研究章节</h1>
            <span className="tabular" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
              共 {chapterModules.length} 卷深度长文
            </span>
          </div>
          <div className="ledger-list">
            {chapterModules.map((m) => (
              <button
                key={m.id}
                type="button"
                className="ledger-row pressable"
                onClick={() => onOpenModule(m.id)}
              >
                <span className="ledger-num">{m.number}</span>
                <div className="ledger-body">
                  <div className="ledger-title-row">
                    <span className="ledger-title">
                      {m.title}
                      {completedIds.has(m.id) && (
                        <CheckCircle2
                          size={15}
                          style={{
                            display: 'inline',
                            marginLeft: 6,
                            verticalAlign: '-2px',
                            color: 'var(--accent-crimson)'
                          }}
                        />
                      )}
                    </span>
                    <span className="ledger-period">
                      {m.period} · 约 {m.readingMinutes} 分钟
                    </span>
                  </div>
                  <p className="ledger-desc">{m.leadSummary}</p>
                  <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 10, fontSize: 12.5, color: 'var(--accent-crimson)' }}>
                    <span>包含 {m.subsections.length} 个深度子节与参考史料</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* SUBTAB 2: Longitudinal Vertical Timeline */}
      {subTab === 'timeline' && (
        <section className="section-block">
          <div className="section-header">
            <h1 className="section-title">纵向历史时间轴（1956—1981）</h1>
            <span className="tabular" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
              {filteredTimeline.length} 个史实节点
            </span>
          </div>
          <div className="subnav-bar" style={{ paddingTop: 0, borderBottom: 'none' }}>
            {years.map((y) => (
              <button
                key={y}
                type="button"
                className={`chip-btn pressable tabular ${timelineYear === y ? 'active' : ''}`}
                onClick={() => setTimelineYear(y)}
              >
                {y === '全部' ? '全部年份' : `${y}年`}
              </button>
            ))}
          </div>

          <div className="timeline-list">
            {filteredTimeline.map((ev) => (
              <div key={ev.id} className={`timeline-item ${ev.isTurningPoint ? 'turning' : ''}`}>
                <span className="timeline-dot" />
                <div className="timeline-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                    <span className="tabular" style={{ fontWeight: 700, fontSize: 14, color: 'var(--accent-crimson)' }}>
                      {ev.date}
                    </span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {ev.isTurningPoint && <span className="tag-badge crimson">关键转折</span>}
                      <span className="tag-badge">{ev.phase}</span>
                    </div>
                  </div>
                  <h2 className="serif" style={{ margin: '0 0 8px', fontSize: 18 }}>
                    {ev.title}
                  </h2>
                  <p style={{ margin: '0 0 8px', fontSize: 14.5, lineHeight: 1.72 }}>{ev.summary}</p>
                  <p style={{ margin: '0 0 8px', fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                    <strong>历史意义：</strong>
                    {ev.significance}
                  </p>
                  {ev.turningPointAnalysis && (
                    <div className="core-question-box" style={{ margin: '10px 0', fontSize: 13.5 }}>
                      <strong>转折辨析：</strong>
                      {ev.turningPointAnalysis}
                    </div>
                  )}
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 10 }}>
                    出处：{ev.source}
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn-secondary pressable"
                      style={{ minHeight: 38, fontSize: 13 }}
                      onClick={() => onOpenModule(ev.moduleId)}
                    >
                      进入对应研究章节 <ArrowRight size={14} />
                    </button>
                    {ev.relatedDocId && (
                      <button
                        type="button"
                        className="btn-secondary pressable"
                        style={{ minHeight: 38, fontSize: 13 }}
                        onClick={() => onOpenDocument(ev.relatedDocId!)}
                      >
                        <FileText size={14} /> 查阅关联文献
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SUBTAB 3: Historical China Map */}
      {subTab === 'map' && (
        <section className="section-block">
          <div className="section-header">
            <h1 className="section-title">反右运动历史地理图志</h1>
            <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>仅标注有明确史料记载地点</span>
          </div>
          <p style={{ marginTop: 0, fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
            点击地图红点或下方城市标签，查看北京、上海、武汉、广州、南京、川渝及东北北大荒、甘肃夹边沟、新疆石河子/伊犁的当地史料与执行特点。无确切地点证据之事件一律不作强行标注。
          </p>

          <div className="viz-frame">
            <div className="viz-svg-scroll">
              <svg
                viewBox="0 0 800 560"
                className="viz-svg"
                role="img"
                aria-label="1957—1959反右运动核心历史地点分布示意图"
              >
                <rect x="0" y="0" width="800" height="560" fill="var(--bg-subtle)" />
                {/* Subtle archival graticule */}
                {[120, 240, 360, 480, 600, 720].map((gx) => (
                  <line key={gx} x1={gx} y1="20" x2={gx} y2="540" stroke="var(--hairline)" strokeDasharray="3 4" />
                ))}
                {[100, 200, 300, 400, 500].map((gy) => (
                  <line key={gy} x1="20" y1={gy} x2="780" y2={gy} stroke="var(--hairline)" strokeDasharray="3 4" />
                ))}
                {/* Stylized historical outline of China (archival cartography) */}
                <path
                  d="M 110 190 L 180 120 L 295 140 L 385 165 L 495 135 L 585 88 L 695 72 L 735 128 L 685 190 L 630 228 L 620 272 L 668 320 L 662 390 L 620 462 L 548 506 L 468 518 L 395 485 L 332 456 L 240 422 L 138 362 L 82 280 Z"
                  fill="var(--bg-sheet)"
                  stroke="var(--hairline-strong)"
                  strokeWidth="1.8"
                />
                {/* Major rivers reference */}
                <path
                  d="M 275 305 Q 390 272 475 276 T 618 288"
                  fill="none"
                  stroke="var(--hairline-strong)"
                  strokeWidth="1.1"
                  strokeDasharray="4 3"
                />
                <path
                  d="M 245 375 Q 380 412 525 384 T 648 366"
                  fill="none"
                  stroke="var(--hairline-strong)"
                  strokeWidth="1.2"
                />

                {/* Migration / Dispatch lines from Beijing to labor camps */}
                {[
                  { x: 688, y: 120 },
                  { x: 332, y: 238 },
                  { x: 175, y: 198 }
                ].map((pt, i) => (
                  <line
                    key={i}
                    x1="565"
                    y1="235"
                    x2={pt.x}
                    y2={pt.y}
                    stroke="var(--accent-crimson)"
                    strokeWidth="1.1"
                    strokeDasharray="5 5"
                    opacity="0.45"
                  />
                ))}

                {/* Map Legend */}
                <g transform="translate(26, 488)">
                  <rect x="0" y="0" width="248" height="52" fill="var(--bg-sheet)" stroke="var(--hairline)" rx="4" />
                  <circle cx="16" cy="18" r="5" fill="var(--accent-crimson)" />
                  <text x="28" y="22" fontSize="11.5" fill="var(--ink-primary)">有明确史料记载的核心地点</text>
                  <line x1="10" y1="38" x2="26" y2="38" stroke="var(--accent-crimson)" strokeDasharray="4 3" />
                  <text x="32" y="42" fontSize="11" fill="var(--ink-secondary)">主要下放与劳教迁徙方向示意</text>
                </g>

                {MAP_LOCATIONS.map((loc) => {
                  const active = loc.id === selectedCity.id;
                  return (
                    <g
                      key={loc.id}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelectedCityId(loc.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`查看${loc.name}历史资料`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelectedCityId(loc.id);
                      }}
                    >
                      {active && (
                        <circle
                          cx={loc.x}
                          cy={loc.y}
                          r="16"
                          fill="var(--accent-crimson-soft)"
                          stroke="var(--accent-crimson)"
                          strokeWidth="1.2"
                        />
                      )}
                      <circle
                        cx={loc.x}
                        cy={loc.y}
                        r={active ? 7.5 : 5.5}
                        fill={active ? 'var(--accent-crimson)' : 'var(--ink-primary)'}
                        stroke="var(--bg-sheet)"
                        strokeWidth="2"
                      />
                      <text
                        x={loc.x + 11}
                        y={loc.y + 4}
                        fontSize={active ? '13.5' : '12'}
                        fontWeight={active ? '700' : '500'}
                        fill={active ? 'var(--accent-crimson)' : 'var(--ink-primary)'}
                      >
                        {loc.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* City Selector Chips for easy thumb tap on mobile */}
          <div className="subnav-bar" style={{ paddingTop: 0, borderBottom: 'none' }}>
            {MAP_LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                className={`chip-btn pressable ${loc.id === selectedCity.id ? 'active' : ''}`}
                onClick={() => setSelectedCityId(loc.id)}
              >
                {loc.name}
              </button>
            ))}
          </div>

          {/* Selected Location Dossier */}
          <div
            style={{
              padding: 18,
              background: 'var(--bg-sheet)',
              border: '1px solid var(--hairline-strong)',
              borderRadius: 'var(--radius-inner)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8 }}>
              <h2 className="serif" style={{ margin: 0, fontSize: 22 }}>
                {selectedCity.name} · {selectedCity.province}
              </h2>
              <span className="tag-badge crimson tabular">{selectedCity.period}</span>
            </div>
            <div style={{ fontSize: 13.5, color: 'var(--accent-crimson)', fontWeight: 600, margin: '6px 0 10px' }}>
              {selectedCity.roleTag}
            </div>
            <p style={{ margin: '0 0 14px', lineHeight: 1.78 }}>{selectedCity.summary}</p>
            <div style={{ display: 'grid', gap: 8, marginBottom: 14 }}>
              {selectedCity.localDetails.map((d, i) => (
                <div key={i} style={{ padding: '10px 12px', background: 'var(--bg-subtle)', borderRadius: 6, fontSize: 14, lineHeight: 1.68 }}>
                  {d}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
              {selectedCity.keyInstitutions.map((inst) => (
                <span key={inst} className="tag-badge">
                  {inst}
                </span>
              ))}
            </div>
            {selectedCity.relatedPersonIds.length > 0 && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                {selectedCity.relatedPersonIds.map((pid) => {
                  const p = PEOPLE_DOSSIERS.find((x) => x.id === pid);
                  if (!p) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      className="chip-btn pressable"
                      onClick={() => onOpenPerson(pid)}
                    >
                      关联人物：{p.name}
                    </button>
                  );
                })}
              </div>
            )}
            <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>史料出处：{selectedCity.source}</div>
          </div>
        </section>
      )}

      {/* SUBTAB 4: Module 07 Classification & Data Visualization */}
      {subTab === 'data' && (
        <section className="section-block">
          <div className="section-header">
            <h1 className="section-title">卷 07 · 右派分类与历史数据</h1>
            <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>每项数据必注口径与出处</span>
          </div>
          <div className="core-question-box" style={{ marginBottom: 20 }}>
            <strong>核心方法论：</strong>
            {DATA_MODULE_SUMMARY.coreQuestion}
          </div>

          {/* Data Comparison Bar Charts */}
          <h2 className="serif" style={{ fontSize: 19, marginBottom: 10 }}>
            一、不同统计口径与历史阶段人数并列对照
          </h2>
          <div className="subnav-bar" style={{ paddingTop: 0, borderBottom: 'none' }}>
            {statCategories.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip-btn pressable ${statFilter === c ? 'active' : ''}`}
                onClick={() => setStatFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gap: 12, marginBottom: 28 }}>
            {filteredStats.map((st) => {
              const pct = Math.max(2, Math.min(100, Math.round((st.numericValue / st.maxReference) * 100)));
              return (
                <div
                  key={st.id}
                  style={{
                    padding: 16,
                    background: 'var(--bg-sheet)',
                    border: '1px solid var(--hairline)',
                    borderRadius: 'var(--radius-inner)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                    <span className="serif" style={{ fontWeight: 700, fontSize: 16 }}>
                      {st.label}
                    </span>
                    <span className="tabular" style={{ fontWeight: 700, fontSize: 18, color: 'var(--accent-crimson)' }}>
                      {st.valueDisplay}
                    </span>
                  </div>
                  <div className="stat-bar-track" aria-hidden="true">
                    <div
                      className={`stat-bar-fill ${st.category === '官方档案口径' || st.category === '改正统计口径' ? 'crimson' : ''}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div style={{ display: 'grid', gap: 4, fontSize: 13, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                    <div>
                      <strong>统计口径：</strong>
                      {st.category} ｜ <strong>统计时点：</strong>
                      {st.statTime}
                    </div>
                    <div>
                      <strong>统计范围与定义：</strong>
                      {st.scope}（{st.definition}）
                    </div>
                    <div>
                      <strong>数据来源：</strong>
                      {st.source}
                    </div>
                    <div style={{ color: 'var(--ink-primary)' }}>
                      <strong>差异与辨析：</strong>
                      {st.note}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Discrepancy Methodology Essay */}
          <div className="essay-subsection">
            <h2>二、为何官方“55万”与学者广义估算存在差异？</h2>
            {DATA_MODULE_SUMMARY.subsections[0].paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Six Standards */}
          <h2 className="serif" style={{ fontSize: 19, margin: '24px 0 12px' }}>
            三、1957年10月15日中共中央《关于划分右派分子的标准》（六条要目）
          </h2>
          <div className="ledger-list" style={{ marginBottom: 24 }}>
            {SIX_RIGHTIST_STANDARDS.map((std) => (
              <div key={std.index} className="ledger-row">
                <span className="ledger-num" style={{ fontSize: 14, minWidth: 48 }}>
                  {std.index}
                </span>
                <div className="ledger-body">
                  <div className="ledger-title">{std.title}</div>
                  <p className="ledger-desc">{std.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Six Treatments */}
          <h2 className="serif" style={{ fontSize: 19, margin: '24px 0 12px' }}>
            四、1958年初右派分子六类组织处分等级
          </h2>
          <div className="ledger-list">
            {SIX_TREATMENT_CATEGORIES.map((tr) => (
              <div key={tr.level} className="ledger-row">
                <span className="tag-badge crimson" style={{ flexShrink: 0 }}>
                  {tr.level}
                </span>
                <div className="ledger-body">
                  <div className="ledger-title">{tr.name}</div>
                  <p className="ledger-desc">{tr.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SUBTAB 5: Module 11 Multi-Perspective Historiography */}
      {subTab === 'perspectives' && (
        <section className="section-block">
          <div className="section-header">
            <h1 className="section-title">卷 11 · 不同史料与历史观点对照</h1>
            <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>并列证据、辨明强弱</span>
          </div>

          <h2 className="serif" style={{ fontSize: 19, marginBottom: 12 }}>
            一、A—F 六类史料来源及其优势与局限
          </h2>
          <div className="two-col-grid" style={{ marginBottom: 28 }}>
            {SOURCE_CATEGORIES_AF.map((cat) => (
              <div
                key={cat.code}
                style={{
                  padding: 16,
                  background: 'var(--bg-sheet)',
                  border: '1px solid var(--hairline)',
                  borderRadius: 'var(--radius-inner)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span className="hero-stamp">资料 {cat.code}</span>
                  <h3 className="serif" style={{ margin: 0, fontSize: 16.5 }}>
                    {cat.title}
                  </h3>
                </div>
                <p style={{ margin: '0 0 8px', fontSize: 13.5, lineHeight: 1.65 }}>{cat.description}</p>
                <p style={{ margin: '0 0 6px', fontSize: 13, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                  <strong>史料优势：</strong>
                  {cat.strengths}
                </p>
                <p style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                  <strong>主要局限：</strong>
                  {cat.limitations}
                </p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {cat.examples.map((ex) => (
                    <span key={ex} className="tag-badge">
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <h2 className="serif" style={{ fontSize: 19, marginBottom: 14 }}>
            二、四大核心史学争议：观点、证据与可信度辨析
          </h2>
          <div style={{ display: 'grid', gap: 18 }}>
            {HISTORIOGRAPHICAL_DEBATES.map((db) => (
              <article
                key={db.id}
                style={{
                  padding: 18,
                  background: 'var(--bg-sheet)',
                  border: '1px solid var(--hairline-strong)',
                  borderRadius: 'var(--radius-inner)'
                }}
              >
                <h3 className="serif" style={{ margin: '0 0 8px', fontSize: 18 }}>
                  {db.topic}
                </h3>
                <p style={{ margin: '0 0 12px', fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                  {db.context}
                </p>
                <div className="core-question-box" style={{ marginBottom: 14, fontSize: 13.5 }}>
                  {db.evidenceAssessment}
                </div>
                <div style={{ display: 'grid', gap: 10 }}>
                  {db.perspectives.map((p, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: 14,
                        background: 'var(--bg-subtle)',
                        borderRadius: 6,
                        fontSize: 13.5,
                        lineHeight: 1.68
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                        <span className="tag-badge crimson">来源 {p.sourceCode}</span>
                        <strong style={{ fontSize: 14.5 }}>{p.stanceTitle}</strong>
                      </div>
                      <p style={{ margin: '0 0 6px' }}>{p.argument}</p>
                      <div style={{ color: 'var(--ink-secondary)' }}>
                        <strong>主要依据：</strong>
                        {p.evidence}
                      </div>
                      <div style={{ color: 'var(--ink-secondary)' }}>
                        <strong>局限性：</strong>
                        {p.limitation}
                      </div>
                      <div style={{ color: 'var(--accent-crimson)', marginTop: 4, fontWeight: 500 }}>
                        证据评价：{p.credibilityNote}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
