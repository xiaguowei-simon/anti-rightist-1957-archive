import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  FileText,
  GitBranch,
  PenLine,
  Search,
  Users
} from 'lucide-react';
import { PEOPLE_DOSSIERS } from '../data/people';
import { RELATION_EDGES, RELATION_NODES } from '../data/relations';
import { HISTORICAL_DOCUMENTS } from '../data/documents';
import type { ArchiveStore } from '../hooks/useArchiveStore';
import type { RelationType } from '../types/archive';

export type PeopleSubTab = 'dossiers' | 'relations';

interface PeopleViewProps {
  subTab: PeopleSubTab;
  activePersonId: string | null;
  store: ArchiveStore;
  onChangeSubTab: (tab: PeopleSubTab) => void;
  onOpenPerson: (personId: string | null) => void;
  onOpenDocument: (docId: string) => void;
}

const RELATION_TYPES: ('全部' | RelationType)[] = [
  '全部',
  '政治工作关系',
  '民主党派关系',
  '同事关系',
  '历史事件关联',
  '政策执行关系',
  '师生关系'
];

export function PeopleView({
  subTab,
  activePersonId,
  store,
  onChangeSubTab,
  onOpenPerson,
  onOpenDocument
}: PeopleViewProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('全部');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('zhang-bojun');
  const [relationFilter, setRelationFilter] = useState<'全部' | RelationType>('全部');
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [isQuestion, setIsQuestion] = useState(false);

  const activePerson = activePersonId
    ? PEOPLE_DOSSIERS.find((p) => p.id === activePersonId) ?? null
    : null;

  useEffect(() => {
    if (activePerson) {
      void store.recordVisit(
        'person',
        activePerson.id,
        `人物档案 · ${activePerson.name}`,
        activePerson.roleIn1957
      );
      window.scrollTo({ top: 0 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePersonId]);

  if (activePerson) {
    const bookmarked = store.isBookmarked('person', activePerson.id);
    const personNotes = store.notes.filter(
      (n) => n.targetType === 'person' && n.targetId === activePerson.id
    );
    const relatedEdges = RELATION_EDGES.filter(
      (e) => e.from === activePerson.id || e.to === activePerson.id
    );

    const handleSaveNote = async () => {
      if (!noteText.trim()) return;
      await store.addNote({
        targetType: 'person',
        targetId: activePerson.id,
        targetTitle: `人物档案 · ${activePerson.name}`,
        content: noteText.trim(),
        isQuestion,
        folder: isQuestion ? '研究疑问' : '人物笔记'
      });
      setNoteText('');
      setIsQuestion(false);
    };

    return (
      <article className="reader-container">
        <div className="reader-top-actions">
          <button type="button" className="btn-secondary pressable" onClick={() => onOpenPerson(null)}>
            <ArrowLeft size={16} /> 返回人物列表
          </button>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="btn-secondary pressable"
              onClick={() =>
                void store.toggleBookmark({
                  targetType: 'person',
                  targetId: activePerson.id,
                  title: `人物档案 · ${activePerson.name}`,
                  subtitle: activePerson.roleIn1957
                })
              }
            >
              {bookmarked ? (
                <>
                  <BookmarkCheck size={16} style={{ color: 'var(--accent-crimson)' }} /> 已收藏
                </>
              ) : (
                <>
                  <Bookmark size={16} /> 收藏档案
                </>
              )}
            </button>
            <button
              type="button"
              className="btn-secondary pressable"
              onClick={() => setNoteOpen((v) => !v)}
            >
              <PenLine size={16} /> 记笔记 ({personNotes.length})
            </button>
          </div>
        </div>

        {noteOpen && (
          <section
            style={{
              marginBottom: 20,
              padding: 16,
              background: 'var(--bg-sheet)',
              border: '1px solid var(--hairline-strong)',
              borderRadius: 'var(--radius-inner)'
            }}
          >
            <div className="serif" style={{ fontWeight: 700, marginBottom: 8 }}>
              记录关于「{activePerson.name}」的研究笔记
            </div>
            <textarea
              rows={3}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="输入人物生平考证笔记或延伸疑问…"
              style={{ width: '100%', padding: 10, marginBottom: 10 }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5 }}>
                <input
                  type="checkbox"
                  checked={isQuestion}
                  onChange={(e) => setIsQuestion(e.target.checked)}
                  style={{ width: 16, height: 16 }}
                />
                标为研究疑问
              </label>
              <button type="button" className="btn-primary pressable" onClick={() => void handleSaveNote()}>
                保存笔记
              </button>
            </div>
            {personNotes.length > 0 && (
              <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--hairline)', display: 'grid', gap: 6 }}>
                {personNotes.map((n) => (
                  <div key={n.id} style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                    {n.isQuestion && <span className="tag-badge crimson" style={{ marginRight: 6 }}>疑问</span>}
                    {n.content}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <header className="reader-header">
          <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            {activePerson.portrait && (
              <div
                style={{
                  width: 112,
                  flexShrink: 0,
                  border: '1px solid var(--hairline-strong)',
                  background: 'var(--bg-sheet)',
                  padding: 4
                }}
              >
                <img
                  src={activePerson.portrait.src}
                  alt={`${activePerson.name}档案肖像`}
                  style={{ width: '100%', height: 138, objectFit: 'cover', filter: 'grayscale(100%) contrast(1.06)' }}
                />
              </div>
            )}
            <div style={{ flex: 1, minWidth: 220 }}>
              <div className="reader-kicker">
                <span>卷 04 · 人物专题档案</span>
                <span>·</span>
                <span>{activePerson.category}</span>
              </div>
              <h1 className="reader-title" style={{ marginBottom: 4 }}>
                {activePerson.name}{' '}
                <span className="tabular" style={{ fontSize: 18, fontWeight: 400, color: 'var(--ink-muted)' }}>
                  （{activePerson.lifespan}）
                </span>
              </h1>
              <p style={{ margin: '0 0 10px', fontSize: 14.5, color: 'var(--accent-crimson)', fontWeight: 600 }}>
                1957年职务/身份：{activePerson.roleIn1957}
              </p>
              <span className="tag-badge crimson">历史复查结论：{activePerson.rehabilitationStatus}</span>
            </div>
          </div>

          {activePerson.portrait && (
            <div style={{ marginTop: 12, fontSize: 12, color: 'var(--ink-muted)' }}>
              影像档案：{activePerson.portrait.caption}（{activePerson.portrait.year} ｜ {activePerson.portrait.source} ｜ {activePerson.portrait.license}）
            </div>
          )}
        </header>

        {activePerson.unverifiedWarning && (
          <div className="warning-banner" role="note">
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, color: 'var(--accent-crimson)', marginBottom: 6 }}>
              <AlertTriangle size={16} /> 严谨史料边界提示
            </div>
            {activePerson.unverifiedWarning}
          </div>
        )}

        <div className="dossier-section">
          <h3>一、个人生平概述</h3>
          <p>{activePerson.biography}</p>
        </div>
        <div className="dossier-section">
          <h3>二、家庭与教育背景</h3>
          <p>{activePerson.familyAndEducation}</p>
        </div>
        <div className="dossier-section">
          <h3>三、主要思想与政治观点</h3>
          <p>{activePerson.ideasAndViews}</p>
        </div>
        <div className="dossier-section">
          <h3>四、1957年前的经历</h3>
          <p>{activePerson.pre1957Experience}</p>
        </div>
        <div className="dossier-section">
          <h3>五、参与整风与反右运动的具体经过</h3>
          <p>{activePerson.eventsIn1957}</p>
        </div>
        <div className="dossier-section">
          <h3>六、受到批判或划为右派的原因</h3>
          <p>{activePerson.reasonsForCriticism}</p>
        </div>
        <div className="dossier-section">
          <h3>七、被处理后的生活与命运经历</h3>
          <p>{activePerson.postDesignationLife}</p>
        </div>
        <div className="dossier-section">
          <h3>八、改正、平反及后续经历</h3>
          <p>{activePerson.rehabilitationAndAfter}</p>
        </div>
        <div className="dossier-section">
          <h3>九、历史评价与相关争议</h3>
          <p>{activePerson.historicalEvaluation}</p>
        </div>

        {relatedEdges.length > 0 && (
          <div className="dossier-section">
            <h3>关联历史人物网络（史料佐证）</h3>
            <div style={{ display: 'grid', gap: 10 }}>
              {relatedEdges.map((edge) => {
                const otherId = edge.from === activePerson.id ? edge.to : edge.from;
                const otherNode = RELATION_NODES.find((n) => n.id === otherId);
                if (!otherNode) return null;
                return (
                  <div key={edge.id} style={{ padding: 12, background: 'var(--bg-subtle)', borderRadius: 6, fontSize: 13.5 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                      <strong>
                        {otherNode.name}（{edge.label}）
                      </strong>
                      <span className="tag-badge crimson">{edge.type}</span>
                    </div>
                    <div style={{ color: 'var(--ink-secondary)', lineHeight: 1.6 }}>{edge.evidence}</div>
                    {otherNode.personDossierId && (
                      <button
                        type="button"
                        className="chip-btn pressable"
                        style={{ marginTop: 8, minHeight: 34 }}
                        onClick={() => onOpenPerson(otherNode.personDossierId!)}
                      >
                        打开 {otherNode.name} 档案
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activePerson.keyDocuments.length > 0 && (
          <div className="dossier-section">
            <h3>关联原始历史文献</h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {activePerson.keyDocuments.map((docId) => {
                const doc = HISTORICAL_DOCUMENTS.find((d) => d.id === docId);
                if (!doc) return null;
                return (
                  <button
                    key={docId}
                    type="button"
                    className="chip-btn pressable"
                    onClick={() => onOpenDocument(docId)}
                  >
                    <FileText size={14} /> {doc.title}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <section className="section-block">
          <div className="section-header">
            <h2 className="section-title">十、原始文献与参考资料</h2>
          </div>
          <ol className="ref-list">
            {activePerson.references.map((ref) => (
              <li key={ref.id}>
                <span className="tag-badge" style={{ marginRight: 8 }}>
                  {ref.layer}
                </span>
                {ref.citation}
              </li>
            ))}
          </ol>
        </section>
      </article>
    );
  }

  const categories = ['全部', '民主党派领袖', '新闻与知识界', '青年学生', '学者与科学家', '作家与诗人', '普通知识分子群体'];
  const filteredPeople = PEOPLE_DOSSIERS.filter((p) => {
    const matchCat = category === '全部' || p.category === category;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.roleIn1957.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const selectedNode = RELATION_NODES.find((n) => n.id === selectedNodeId) ?? RELATION_NODES[0];
  const visibleEdges =
    relationFilter === '全部'
      ? RELATION_EDGES
      : RELATION_EDGES.filter((e) => e.type === relationFilter);
  const selectedNodeEdges = visibleEdges.filter(
    (e) => e.from === selectedNode.id || e.to === selectedNode.id
  );

  return (
    <div>
      <nav className="subnav-bar" aria-label="人物与关系图谱切换">
        <button
          type="button"
          className={`chip-btn pressable ${subTab === 'dossiers' ? 'active' : ''}`}
          onClick={() => onChangeSubTab('dossiers')}
        >
          <Users size={15} /> 卷 04 · 人物档案（10组）
        </button>
        <button
          type="button"
          className={`chip-btn pressable ${subTab === 'relations' ? 'active' : ''}`}
          onClick={() => onChangeSubTab('relations')}
        >
          <GitBranch size={15} /> 卷 05 · 人物关系图谱
        </button>
      </nav>

      {subTab === 'dossiers' && (
        <section className="section-block">
          <div className="section-header">
            <h1 className="section-title">核心历史人物与普通群体档案</h1>
            <span className="tabular" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
              共 {filteredPeople.length} 份卷宗
            </span>
          </div>

          <div className="search-bar">
            <Search size={17} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索人物姓名、职务或关键词（如储安平、党天下、北大荒…）"
              aria-label="搜索人物档案"
            />
          </div>

          <div className="subnav-bar" style={{ paddingTop: 0, borderBottom: 'none' }}>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip-btn pressable ${category === c ? 'active' : ''}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="people-grid">
            {filteredPeople.map((p) => (
              <button
                key={p.id}
                type="button"
                className="person-card pressable"
                onClick={() => onOpenPerson(p.id)}
              >
                <div className="person-thumb">
                  {p.portrait ? (
                    <img src={p.portrait.src} alt={`${p.name}历史肖像`} loading="lazy" />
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
                  <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span className="tag-badge">{p.category}</span>
                    <span className="tag-badge crimson">{p.rehabilitationStatus}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {subTab === 'relations' && (
        <section className="section-block">
          <div className="section-header">
            <h1 className="section-title">卷 05 · 重点人物关系图谱</h1>
            <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>每条连线均有可靠史料佐证</span>
          </div>
          <p style={{ marginTop: 0, fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
            点击图谱中任意人物节点，即可查看与其存在明确公开档案佐证的政治工作、民主党派、同事、政策执行或历史事件关联；点击“打开人物档案”可直达完整十节传记卷宗。本图谱严禁凭空臆造私人关系。
          </p>

          <div className="subnav-bar" style={{ paddingTop: 0, borderBottom: 'none' }}>
            {RELATION_TYPES.map((rt) => (
              <button
                key={rt}
                type="button"
                className={`chip-btn pressable ${relationFilter === rt ? 'active' : ''}`}
                onClick={() => setRelationFilter(rt)}
              >
                {rt}
              </button>
            ))}
          </div>

          <div className="viz-frame">
            <div className="viz-svg-scroll">
              <svg
                viewBox="0 0 1000 580"
                className="viz-svg"
                role="img"
                aria-label="1957年反右运动重点人物史料关系图谱"
              >
                <rect x="0" y="0" width="1000" height="580" fill="var(--bg-subtle)" />
                {/* Subtle layer divider bands */}
                <line x1="30" y1="255" x2="970" y2="255" stroke="var(--hairline)" strokeDasharray="5 5" />
                <text x="36" y="34" fontSize="12" fill="var(--ink-muted)">中共中央决策与宣传执行层</text>
                <text x="36" y="280" fontSize="12" fill="var(--ink-muted)">民主党派、新闻界、高校青年与文艺科学界核心人物</text>

                {/* Edges */}
                {visibleEdges.map((edge) => {
                  const n1 = RELATION_NODES.find((n) => n.id === edge.from);
                  const n2 = RELATION_NODES.find((n) => n.id === edge.to);
                  if (!n1 || !n2) return null;
                  const isHighlighted = edge.from === selectedNode.id || edge.to === selectedNode.id;
                  return (
                    <line
                      key={edge.id}
                      x1={n1.x}
                      y1={n1.y}
                      x2={n2.x}
                      y2={n2.y}
                      stroke={isHighlighted ? 'var(--accent-crimson)' : 'var(--hairline-strong)'}
                      strokeWidth={isHighlighted ? 2.4 : 1.2}
                      strokeDasharray={edge.type === '历史事件关联' ? '5 4' : undefined}
                      opacity={isHighlighted ? 1 : 0.6}
                    />
                  );
                })}

                {/* Nodes */}
                {RELATION_NODES.map((node) => {
                  const isSelected = node.id === selectedNode.id;
                  const isConnected = selectedNodeEdges.some(
                    (e) => e.from === node.id || e.to === node.id
                  );
                  const isLeader = node.group === '中共领导层';
                  return (
                    <g
                      key={node.id}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelectedNodeId(node.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`选择人物节点：${node.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelectedNodeId(node.id);
                      }}
                    >
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isSelected ? 28 : 22}
                        fill={
                          isSelected
                            ? 'var(--accent-crimson)'
                            : isLeader
                              ? 'var(--ink-primary)'
                              : 'var(--bg-sheet)'
                        }
                        stroke={
                          isSelected || isConnected ? 'var(--accent-crimson)' : 'var(--ink-primary)'
                        }
                        strokeWidth={isSelected ? 3 : 1.8}
                      />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="700"
                        fill={isSelected || isLeader ? '#FAF7F0' : 'var(--ink-primary)'}
                      >
                        {node.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Selected Node Evidence Panel */}
          <div
            style={{
              padding: 18,
              background: 'var(--bg-sheet)',
              border: '1px solid var(--hairline-strong)',
              borderRadius: 'var(--radius-inner)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
              <div>
                <span className="tag-badge" style={{ marginRight: 8 }}>
                  {selectedNode.group}
                </span>
                <strong className="serif" style={{ fontSize: 20 }}>
                  {selectedNode.name}
                </strong>
              </div>
              {selectedNode.personDossierId && (
                <button
                  type="button"
                  className="btn-primary pressable"
                  onClick={() => onOpenPerson(selectedNode.personDossierId!)}
                >
                  打开完整人物档案
                </button>
              )}
            </div>
            <div style={{ fontSize: 13.5, color: 'var(--accent-crimson)', fontWeight: 600, marginBottom: 8 }}>
              {selectedNode.role}
            </div>
            <p style={{ margin: '0 0 14px', fontSize: 14.5, lineHeight: 1.72 }}>{selectedNode.briefNote}</p>

            <h3 className="serif" style={{ margin: '0 0 10px', fontSize: 16 }}>
              当前筛选下的史料关联（{selectedNodeEdges.length} 条）
            </h3>
            {selectedNodeEdges.length === 0 ? (
              <p style={{ fontSize: 13.5, color: 'var(--ink-muted)' }}>
                该节点在当前关系类型下暂无直接连线，请切换“全部”查看全部史料关系。
              </p>
            ) : (
              <div style={{ display: 'grid', gap: 10 }}>
                {selectedNodeEdges.map((edge) => {
                  const otherId = edge.from === selectedNode.id ? edge.to : edge.from;
                  const other = RELATION_NODES.find((n) => n.id === otherId);
                  return (
                    <div key={edge.id} style={{ padding: 12, background: 'var(--bg-subtle)', borderRadius: 6, fontSize: 13.5 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                        <strong>
                          {selectedNode.name} ↔ {other?.name}：{edge.label}
                        </strong>
                        <span className="tag-badge crimson">
                          {edge.type} · {edge.year}
                        </span>
                      </div>
                      <div style={{ color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                        史料依据：{edge.evidence}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
