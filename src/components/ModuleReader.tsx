import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  FileText,
  PenLine,
  Users
} from 'lucide-react';
import { getEssayModuleById } from '../data/allModules';
import { SOCIAL_GROUPS_10 } from '../data/modulesPart2';
import { PEOPLE_DOSSIERS } from '../data/people';
import { HISTORICAL_DOCUMENTS } from '../data/documents';
import type { ArchiveStore } from '../hooks/useArchiveStore';

interface ModuleReaderProps {
  moduleId: string;
  store: ArchiveStore;
  onBack: () => void;
  onOpenPerson: (personId: string) => void;
  onOpenDocument: (docId: string) => void;
}

export function ModuleReader({
  moduleId,
  store,
  onBack,
  onOpenPerson,
  onOpenDocument
}: ModuleReaderProps) {
  const mod = getEssayModuleById(moduleId);
  const [selectedGroupId, setSelectedGroupId] = useState(SOCIAL_GROUPS_10[0].id);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteContent, setNoteContent] = useState('');
  const [isQuestion, setIsQuestion] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState('');

  useEffect(() => {
    if (mod) {
      void store.recordVisit('module', mod.id, `卷${mod.number} · ${mod.title}`, mod.subtitle);
    }
    window.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId]);

  if (!mod) {
    return (
      <div className="reader-container">
        <button type="button" className="btn-secondary pressable" onClick={onBack}>
          <ArrowLeft size={16} /> 返回列表
        </button>
        <p style={{ marginTop: 20 }}>未找到对应研究章节。</p>
      </div>
    );
  }

  const bookmarked = store.isBookmarked('module', mod.id);
  const readRecord = store.reading.find((r) => r.id === `module:${mod.id}`);
  const isCompleted = Boolean(readRecord?.completed);
  const moduleNotes = store.notes.filter((n) => n.targetType === 'module' && n.targetId === mod.id);
  const activeSocialGroup = SOCIAL_GROUPS_10.find((g) => g.id === selectedGroupId) ?? SOCIAL_GROUPS_10[0];

  const handleSaveNote = async () => {
    const trimmed = noteContent.trim();
    if (!trimmed) return;
    await store.addNote({
      targetType: 'module',
      targetId: mod.id,
      targetTitle: `卷${mod.number} · ${mod.title}`,
      content: trimmed,
      isQuestion,
      folder: isQuestion ? '研究疑问' : '章节笔记'
    });
    setNoteContent('');
    setIsQuestion(false);
    setSavedFeedback('已存入本地 IndexedDB 研究笔记');
    setTimeout(() => setSavedFeedback(''), 2500);
  };

  return (
    <article className="reader-container">
      <div className="reader-top-actions">
        <button type="button" className="btn-secondary pressable" onClick={onBack}>
          <ArrowLeft size={16} /> 返回目录
        </button>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-secondary pressable"
            onClick={() =>
              void store.toggleCompleted('module', mod.id, `卷${mod.number} · ${mod.title}`, mod.subtitle)
            }
          >
            {isCompleted ? (
              <>
                <CheckCircle2 size={16} style={{ color: 'var(--accent-crimson)' }} /> 已读完
              </>
            ) : (
              <>
                <Circle size={16} /> 标记已读
              </>
            )}
          </button>
          <button
            type="button"
            className="btn-secondary pressable"
            onClick={() =>
              void store.toggleBookmark({
                targetType: 'module',
                targetId: mod.id,
                title: `卷${mod.number} · ${mod.title}`,
                subtitle: mod.subtitle
              })
            }
          >
            {bookmarked ? (
              <>
                <BookmarkCheck size={16} style={{ color: 'var(--accent-crimson)' }} /> 已收藏
              </>
            ) : (
              <>
                <Bookmark size={16} /> 收藏
              </>
            )}
          </button>
          <button
            type="button"
            className="btn-secondary pressable"
            onClick={() => setNoteOpen((v) => !v)}
          >
            <PenLine size={16} /> 记笔记 ({moduleNotes.length})
          </button>
        </div>
      </div>

      {noteOpen && (
        <section
          style={{
            marginBottom: 22,
            padding: 16,
            background: 'var(--bg-sheet)',
            border: '1px solid var(--hairline-strong)',
            borderRadius: 'var(--radius-inner)'
          }}
        >
          <div className="serif" style={{ fontWeight: 700, marginBottom: 8 }}>
            添加本章研究笔记 / 疑问（本地离线保存）
          </div>
          <textarea
            rows={3}
            value={noteContent}
            onChange={(e) => setNoteContent(e.target.value)}
            placeholder="记录您对本章史料、时间节点或史学观点的思考与疑问…"
            style={{ width: '100%', padding: 10, resize: 'vertical', marginBottom: 10 }}
          />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={isQuestion}
                onChange={(e) => setIsQuestion(e.target.checked)}
                style={{ width: 16, height: 16 }}
              />
              标记为「待查证研究疑问」
            </label>
            <button type="button" className="btn-primary pressable" onClick={() => void handleSaveNote()}>
              保存笔记
            </button>
          </div>
          {savedFeedback && (
            <div style={{ marginTop: 8, fontSize: 13, color: 'var(--accent-crimson)' }}>{savedFeedback}</div>
          )}
          {moduleNotes.length > 0 && (
            <div style={{ marginTop: 14, borderTop: '1px solid var(--hairline)', paddingTop: 10, display: 'grid', gap: 8 }}>
              {moduleNotes.map((n) => (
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
        <div className="reader-kicker">
          <span className="tabular">研究专卷 · 第 {mod.number} 卷</span>
          <span>·</span>
          <span className="tabular">{mod.period}</span>
          <span>·</span>
          <span className="tabular">深度阅读约 {mod.readingMinutes} 分钟</span>
        </div>
        <h1 className="reader-title">{mod.title}</h1>
        <p className="reader-subtitle">{mod.subtitle}</p>
        <div className="core-question-box">
          <strong>核心问题：</strong>
          {mod.coreQuestion}
        </div>
      </header>

      <p style={{ fontSize: 16, lineHeight: 1.84, marginBottom: 22, color: 'var(--ink-secondary)' }}>
        {mod.leadSummary}
      </p>

      {mod.media && (
        <figure className="archival-figure">
          <img src={mod.media.src} alt={mod.media.caption} />
          <figcaption className="archival-figcaption">
            {mod.media.caption}
            <span className="archival-figcaption-meta">
              拍摄年份：{mod.media.year} ｜ 来源：{mod.media.source} ｜ 许可：{mod.media.license}
            </span>
          </figcaption>
        </figure>
      )}

      {mod.subsections.map((sub) => (
        <section key={sub.id} className="essay-subsection">
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
            <span className="tabular" style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-crimson)' }}>
              {sub.indexLabel}
            </span>
            {sub.period && (
              <span className="tabular" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                {sub.period}
              </span>
            )}
          </div>
          <h2>{sub.title}</h2>

          {sub.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}

          {sub.keyInsight && (
            <div className="core-question-box" style={{ marginTop: 14 }}>
              <strong>史料要点：</strong>
              {sub.keyInsight}
            </div>
          )}

          {sub.quotes &&
            sub.quotes.map((q, idx) => (
              <blockquote key={idx} className="essay-quote">
                <p>{q.text}</p>
                <footer>
                  —— {q.speaker}（{q.date}），出处：{q.source}
                  {q.verificationNote ? `。注：${q.verificationNote}` : ''}
                </footer>
              </blockquote>
            ))}

          {sub.sourceDistinction && (
            <div className="source-layers-box">
              <div className="source-layer-item">
                <strong>【1957年原始材料】</strong>
                {sub.sourceDistinction.fact1957}
              </div>
              {sub.sourceDistinction.post1978Official && (
                <div className="source-layer-item">
                  <strong>【1978年后官方文件】</strong>
                  {sub.sourceDistinction.post1978Official}
                </div>
              )}
              <div className="source-layer-item">
                <strong>【当代学术研究】</strong>
                {sub.sourceDistinction.scholarship}
              </div>
            </div>
          )}

          {((sub.relatedDocIds && sub.relatedDocIds.length > 0) ||
            (sub.relatedPersonIds && sub.relatedPersonIds.length > 0)) && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
              {sub.relatedDocIds?.map((docId) => {
                const doc = HISTORICAL_DOCUMENTS.find((d) => d.id === docId);
                if (!doc) return null;
                return (
                  <button
                    key={docId}
                    type="button"
                    className="chip-btn pressable"
                    onClick={() => onOpenDocument(docId)}
                  >
                    <FileText size={14} /> 查阅文献：{doc.title.slice(0, 16)}…
                  </button>
                );
              })}
              {sub.relatedPersonIds?.map((pid) => {
                const person = PEOPLE_DOSSIERS.find((p) => p.id === pid);
                if (!person) return null;
                return (
                  <button
                    key={pid}
                    type="button"
                    className="chip-btn pressable"
                    onClick={() => onOpenPerson(pid)}
                  >
                    <Users size={14} /> 人物档案：{person.name}
                  </button>
                );
              })}
            </div>
          )}
        </section>
      ))}

      {/* Module 06 Dedicated 10-Social-Groups Interactive Study */}
      {mod.id === 'mod-06-social-life' && (
        <section className="section-block" aria-label="十类受影响群体详考">
          <div className="section-header">
            <h2 className="section-title">十类社会群体受影响详考</h2>
            <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>点选群体查阅具体处境与出处</span>
          </div>
          <div className="subnav-bar" style={{ paddingTop: 4 }}>
            {SOCIAL_GROUPS_10.map((g) => (
              <button
                key={g.id}
                type="button"
                className={`chip-btn pressable ${g.id === activeSocialGroup.id ? 'active' : ''}`}
                onClick={() => setSelectedGroupId(g.id)}
              >
                <span className="tabular">{g.index}</span> {g.groupName}
              </button>
            ))}
          </div>

          <div
            style={{
              padding: 18,
              background: 'var(--bg-sheet)',
              border: '1px solid var(--hairline-strong)',
              borderRadius: 'var(--radius-inner)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 12 }}>
              <span className="tabular" style={{ color: 'var(--accent-crimson)', fontWeight: 700, fontSize: 15 }}>
                群体 {activeSocialGroup.index}
              </span>
              <h3 className="serif" style={{ margin: 0, fontSize: 20 }}>
                {activeSocialGroup.groupName}
              </h3>
            </div>
            <p style={{ marginTop: 0, lineHeight: 1.8 }}>{activeSocialGroup.impactSummary}</p>

            <div className="dossier-section">
              <h3>工作安排与劳动改造地点</h3>
              <p>{activeSocialGroup.workAndLabor}</p>
            </div>
            <div className="dossier-section">
              <h3>工资、住房与社会待遇变化</h3>
              <p>{activeSocialGroup.livelihoodAndWages}</p>
            </div>
            <div className="dossier-section">
              <h3>婚姻、家庭成员与子女教育就业</h3>
              <p>{activeSocialGroup.familyAndChildren}</p>
            </div>
            <div className="dossier-section">
              <h3>不同地区的实际执行差异</h3>
              <p>{activeSocialGroup.regionalVariation}</p>
            </div>
            <div style={{ padding: 14, background: 'var(--bg-subtle)', borderLeft: '3px solid var(--accent-crimson)' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-crimson)', marginBottom: 4 }}>
                有明确出处的口述与回忆录线索 · {activeSocialGroup.documentedMemoir.title}
              </div>
              <p style={{ margin: '0 0 6px', fontSize: 14.5, lineHeight: 1.7 }}>
                {activeSocialGroup.documentedMemoir.excerpt}
              </p>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                作者/整理：{activeSocialGroup.documentedMemoir.author} ｜ 来源：{activeSocialGroup.documentedMemoir.source}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Chapter References */}
      <section className="section-block" aria-label="本章参考资料">
        <div className="section-header">
          <h2 className="section-title">本章参考资料与史料层级</h2>
        </div>
        <ol className="ref-list">
          {mod.references.map((ref) => (
            <li key={ref.id}>
              <span className="tag-badge" style={{ marginRight: 8 }}>
                {ref.layer}
              </span>
              {ref.citation}
              {ref.url && (
                <>
                  {' '}
                  <a href={ref.url} target="_blank" rel="noopener noreferrer">
                    [公开检索链接]
                  </a>
                </>
              )}
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
