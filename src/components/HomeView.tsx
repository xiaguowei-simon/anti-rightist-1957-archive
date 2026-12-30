import {
  ArrowRight,
  BookOpen,
  Clock,
  FileText,
  GitBranch,
  History,
  MapPin,
  BarChart3,
  CheckCircle2
} from 'lucide-react';
import { ALL_TWELVE_MODULES_INDEX } from '../data/allModules';
import { HISTORICAL_DOCUMENTS } from '../data/documents';
import { PEOPLE_DOSSIERS } from '../data/people';
import { TIMELINE_EVENTS } from '../data/timelineAndMap';
import type { ArchiveStore } from '../hooks/useArchiveStore';

export interface HomeNavHandlers {
  onOpenModule: (moduleId: string) => void;
  onOpenEventsSub: (sub: 'chapters' | 'timeline' | 'map' | 'data' | 'perspectives') => void;
  onOpenPerson: (personId: string) => void;
  onOpenPeopleSub: (sub: 'dossiers' | 'relations') => void;
  onOpenDocument: (docId: string) => void;
  onOpenDocumentsSub: (sub: 'archive' | 'books') => void;
}

interface HomeViewProps {
  store: ArchiveStore;
  nav: HomeNavHandlers;
}

export function HomeView({ store, nav }: HomeViewProps) {
  const keyPeople = PEOPLE_DOSSIERS.slice(0, 6);
  const keyDocs = HISTORICAL_DOCUMENTS.filter((d) =>
    ['doc-1957-rectification-directive', 'doc-1957-why-is-this', 'doc-1957-contradictions', 'doc-1978-no55'].includes(d.id)
  );
  const turningTimeline = TIMELINE_EVENTS.filter((e) => e.isTurningPoint).slice(0, 5);
  const completedIds = new Set(store.reading.filter((r) => r.completed).map((r) => r.targetId));

  const handleModuleRowClick = (item: (typeof ALL_TWELVE_MODULES_INDEX)[number]) => {
    if (item.target === 'module-reader' && item.moduleId) {
      nav.onOpenModule(item.moduleId);
    } else if (item.target === 'people') {
      nav.onOpenPeopleSub('dossiers');
    } else if (item.target === 'relations') {
      nav.onOpenPeopleSub('relations');
    } else if (item.target === 'data') {
      nav.onOpenEventsSub('data');
    } else if (item.target === 'documents') {
      nav.onOpenDocumentsSub('archive');
    } else if (item.target === 'perspectives') {
      nav.onOpenEventsSub('perspectives');
    } else if (item.target === 'books') {
      nav.onOpenDocumentsSub('books');
    }
  };

  return (
    <div>
      {/* Signature Hero Cover */}
      <section className="hero-cover" aria-label="专题封面">
        <img
          className="hero-bg-img"
          src="./media/cover-pku-1950s.jpg"
          alt="1950年代北京大学红楼历史档案照片"
        />
        <div className="hero-scrim" />
        <div className="hero-content">
          <div className="hero-masthead">
            <span className="hero-stamp">历史研究专档</span>
            <span className="tabular">编研跨度：1956 — 1981 · 核心聚焦 1957—1959</span>
          </div>

          <div className="hero-title-block">
            <h1 className="hero-title">反右运动</h1>
            <p className="hero-subtitle">1957—1959：中国知识分子的命运与时代转折</p>
            <p className="hero-lead">
              从 1956 年“百花齐放、百家争鸣”与中共八大出发，循着原始档案、报刊社论、人物命运与社会生活细节，系统理解一场深刻改写中国当代史的政治运动及其二十余年后的“错划改正”。
            </p>
          </div>

          <div>
            <div className="hero-meta-bar">
              <div>
                <div className="hero-metric-val">12 卷</div>
                <div className="hero-metric-label">核心研究专题模块</div>
              </div>
              <div>
                <div className="hero-metric-val">552,973</div>
                <div className="hero-metric-label">官方在册右派口径</div>
              </div>
              <div>
                <div className="hero-metric-val">99.98%</div>
                <div className="hero-metric-label">1978年后改正比例</div>
              </div>
            </div>
            <div className="hero-caption" style={{ marginTop: 12 }}>
              <span>背景影像：1950年代北京大学红楼（Public Domain · Wikimedia Commons）</span>
              <span>纯前端离线馆藏 · 严分史实与评价</span>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Reading (if any) */}
      {store.reading.length > 0 && (
        <section className="section-block" aria-label="最近阅读">
          <div className="section-header">
            <h2 className="section-title">最近阅读</h2>
            <span className="tabular" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
              已留存 {store.reading.length} 条本地轨迹
            </span>
          </div>
          <div className="ledger-list">
            {store.reading.slice(0, 3).map((rec) => (
              <button
                key={rec.id}
                type="button"
                className="ledger-row pressable"
                onClick={() => {
                  if (rec.targetType === 'module') nav.onOpenModule(rec.targetId);
                  else if (rec.targetType === 'person') nav.onOpenPerson(rec.targetId);
                  else nav.onOpenDocument(rec.targetId);
                }}
              >
                <Clock size={18} style={{ color: 'var(--accent-crimson)', marginTop: 3, flexShrink: 0 }} />
                <div className="ledger-body">
                  <div className="ledger-title-row">
                    <span className="ledger-title">{rec.title}</span>
                    <span className="tag-badge crimson">
                      {rec.completed ? '已读完' : '继续阅读'}
                    </span>
                  </div>
                  <p className="ledger-desc">{rec.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Special Interactive Tools */}
      <section className="section-block" aria-label="专题研究工具">
        <div className="section-header">
          <h2 className="section-title">专题导读与交互工具</h2>
          <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>多维度交叉检索</span>
        </div>
        <div className="portal-grid">
          <button
            type="button"
            className="portal-item pressable"
            onClick={() => nav.onOpenEventsSub('timeline')}
          >
            <History size={20} strokeWidth={1.7} className="portal-icon" />
            <span className="portal-name">纵向时间轴</span>
            <span className="portal-desc">1956—1981 二十处关键转折与文件节点</span>
          </button>
          <button
            type="button"
            className="portal-item pressable"
            onClick={() => nav.onOpenPeopleSub('relations')}
          >
            <GitBranch size={20} strokeWidth={1.7} className="portal-icon" />
            <span className="portal-name">人物关系图谱</span>
            <span className="portal-desc">13 位核心人物史料佐证交互网络</span>
          </button>
          <button
            type="button"
            className="portal-item pressable"
            onClick={() => nav.onOpenEventsSub('map')}
          >
            <MapPin size={20} strokeWidth={1.7} className="portal-icon" />
            <span className="portal-name">历史地理图志</span>
            <span className="portal-desc">北京、上海、武汉、北大荒、夹边沟等九地</span>
          </button>
          <button
            type="button"
            className="portal-item pressable"
            onClick={() => nav.onOpenEventsSub('data')}
          >
            <BarChart3 size={20} strokeWidth={1.7} className="portal-icon" />
            <span className="portal-name">统计与口径对照</span>
            <span className="portal-desc">六条标准、官方 55 万与学术估算并列核验</span>
          </button>
        </div>
      </section>

      {/* Complete 12-Module Panorama Guide */}
      <section className="section-block" aria-label="十二核心研究模块">
        <div className="section-header">
          <h2 className="section-title">核心研究章节（全十二卷总目）</h2>
          <button
            type="button"
            className="section-more pressable"
            onClick={() => nav.onOpenModule('mod-01-background')}
          >
            从卷一开读 <ArrowRight size={15} />
          </button>
        </div>
        <div className="ledger-list">
          {ALL_TWELVE_MODULES_INDEX.map((mod) => {
            const done = mod.moduleId ? completedIds.has(mod.moduleId) : false;
            return (
              <button
                key={mod.id}
                type="button"
                className="ledger-row pressable"
                onClick={() => handleModuleRowClick(mod)}
              >
                <span className="ledger-num">{mod.number}</span>
                <div className="ledger-body">
                  <div className="ledger-title-row">
                    <span className="ledger-title">
                      {mod.title}
                      {done && (
                        <CheckCircle2
                          size={14}
                          style={{
                            display: 'inline',
                            marginLeft: 6,
                            verticalAlign: '-2px',
                            color: 'var(--accent-crimson)'
                          }}
                        />
                      )}
                    </span>
                    <span className="ledger-period">{mod.period}</span>
                  </div>
                  <p className="ledger-desc">{mod.summary}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Turning-point Mini Timeline */}
      <section className="section-block" aria-label="重大历史转折">
        <div className="section-header">
          <h2 className="section-title">关键政策转折节点</h2>
          <button
            type="button"
            className="section-more pressable"
            onClick={() => nav.onOpenEventsSub('timeline')}
          >
            完整时间轴 <ArrowRight size={15} />
          </button>
        </div>
        <div className="timeline-list">
          {turningTimeline.map((ev) => (
            <div key={ev.id} className="timeline-item turning">
              <span className="timeline-dot" />
              <button
                type="button"
                className="timeline-card pressable"
                style={{ width: '100%', textAlign: 'left' }}
                onClick={() => nav.onOpenModule(ev.moduleId)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                  <span className="tabular" style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-crimson)' }}>
                    {ev.date}
                  </span>
                  <span className="tag-badge">{ev.phase}</span>
                </div>
                <div className="serif" style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>
                  {ev.title}
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                  {ev.summary}
                </p>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Key Historical Figures */}
      <section className="section-block" aria-label="重点人物档案">
        <div className="section-header">
          <h2 className="section-title">重点人物档案</h2>
          <button
            type="button"
            className="section-more pressable"
            onClick={() => nav.onOpenPeopleSub('dossiers')}
          >
            全部十组档案 <ArrowRight size={15} />
          </button>
        </div>
        <div className="people-grid">
          {keyPeople.map((p) => (
            <button
              key={p.id}
              type="button"
              className="person-card pressable"
              onClick={() => nav.onOpenPerson(p.id)}
            >
              <div className="person-thumb">
                {p.portrait ? (
                  <img src={p.portrait.src} alt={`${p.name}历史档案照片`} loading="lazy" />
                ) : (
                  <span>{p.name.slice(0, 1)}</span>
                )}
              </div>
              <div className="person-info">
                <div className="person-name-row">
                  <span className="person-name">{p.name}</span>
                  <span className="person-life">{p.lifespan}</span>
                </div>
                <div className="person-role">{p.roleIn1957}</div>
                <p className="person-summary">{p.summary}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Key Primary Documents */}
      <section className="section-block" aria-label="重要历史文献">
        <div className="section-header">
          <h2 className="section-title">重要历史文献</h2>
          <button
            type="button"
            className="section-more pressable"
            onClick={() => nav.onOpenDocumentsSub('archive')}
          >
            进入文献馆 <ArrowRight size={15} />
          </button>
        </div>
        <div className="ledger-list">
          {keyDocs.map((doc) => (
            <button
              key={doc.id}
              type="button"
              className="ledger-row pressable"
              onClick={() => nav.onOpenDocument(doc.id)}
            >
              <FileText size={18} style={{ color: 'var(--accent-crimson)', marginTop: 3, flexShrink: 0 }} />
              <div className="ledger-body">
                <div className="ledger-title-row">
                  <span className="ledger-title">{doc.title}</span>
                  <span className="ledger-period">{doc.date}</span>
                </div>
                <p className="ledger-desc">
                  {doc.authorOrAgency} · {doc.originalSource}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Methodology Footnote */}
      <section
        style={{
          padding: '16px 18px',
          background: 'var(--bg-subtle)',
          borderTop: '2px solid var(--ink-primary)',
          fontSize: 13,
          color: 'var(--ink-secondary)',
          lineHeight: 1.7
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, color: 'var(--ink-primary)', marginBottom: 4 }}>
          <BookOpen size={15} /> 编研体例与史料声明
        </div>
        本馆所有文章、人物生平、统计口径与文献摘录均严格区分“1957 年原始材料”“1978 年后官方文件”“当事人回忆与口述”和“当代学术研究”四层来源；凡存在口径差异或尚未证实的推测（如储安平 1966 年失踪后的具体下落、夹边沟及广义受处分人数估算），一律明确标注证据边界，绝不伪造原始文献、历史影像或确定数字。
      </section>
    </div>
  );
}
