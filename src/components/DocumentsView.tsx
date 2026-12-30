import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookMarked,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  FileText,
  PenLine,
  Search
} from 'lucide-react';
import { HISTORICAL_DOCUMENTS } from '../data/documents';
import { READING_BIBLIOGRAPHY } from '../data/perspectivesAndBooks';
import type { ArchiveStore } from '../hooks/useArchiveStore';

export type DocumentsSubTab = 'archive' | 'books';

interface DocumentsViewProps {
  subTab: DocumentsSubTab;
  activeDocId: string | null;
  store: ArchiveStore;
  onChangeSubTab: (tab: DocumentsSubTab) => void;
  onOpenDocument: (docId: string | null) => void;
  onOpenModule: (moduleId: string) => void;
  onOpenPerson: (personId: string) => void;
}

export function DocumentsView({
  subTab,
  activeDocId,
  store,
  onChangeSubTab,
  onOpenDocument,
  onOpenModule,
  onOpenPerson
}: DocumentsViewProps) {
  const [docSearch, setDocSearch] = useState('');
  const [docCat, setDocCat] = useState('全部');
  const [readerTab, setReaderTab] = useState<'text' | 'context' | 'notes'>('text');
  const [noteText, setNoteText] = useState('');
  const [isQuestion, setIsQuestion] = useState(false);
  const [bookCat, setBookCat] = useState('全部');

  const activeDoc = activeDocId
    ? HISTORICAL_DOCUMENTS.find((d) => d.id === activeDocId) ?? null
    : null;

  useEffect(() => {
    if (activeDoc) {
      void store.recordVisit('document', activeDoc.id, activeDoc.title, `${activeDoc.date} · ${activeDoc.authorOrAgency}`);
      setReaderTab('text');
      window.scrollTo({ top: 0 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeDocId]);

  if (activeDoc) {
    const bookmarked = store.isBookmarked('document', activeDoc.id);
    const docNotes = store.notes.filter(
      (n) => n.targetType === 'document' && n.targetId === activeDoc.id
    );

    const handleSaveNote = async () => {
      if (!noteText.trim()) return;
      await store.addNote({
        targetType: 'document',
        targetId: activeDoc.id,
        targetTitle: `文献 · ${activeDoc.title}`,
        content: noteText.trim(),
        isQuestion,
        folder: isQuestion ? '研究疑问' : '文献批注'
      });
      setNoteText('');
      setIsQuestion(false);
    };

    return (
      <article className="reader-container">
        <div className="reader-top-actions">
          <button type="button" className="btn-secondary pressable" onClick={() => onOpenDocument(null)}>
            <ArrowLeft size={16} /> 返回文献档案馆
          </button>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="btn-secondary pressable"
              onClick={() =>
                void store.toggleBookmark({
                  targetType: 'document',
                  targetId: activeDoc.id,
                  title: activeDoc.title,
                  subtitle: `${activeDoc.date} · ${activeDoc.authorOrAgency}`
                })
              }
            >
              {bookmarked ? (
                <>
                  <BookmarkCheck size={16} style={{ color: 'var(--accent-crimson)' }} /> 已收藏
                </>
              ) : (
                <>
                  <Bookmark size={16} /> 收藏文献
                </>
              )}
            </button>
            <button
              type="button"
              className="btn-secondary pressable"
              onClick={() => setReaderTab('notes')}
            >
              <PenLine size={16} /> 文献批注 ({docNotes.length})
            </button>
          </div>
        </div>

        {/* Digital Archive Facsimile Masthead */}
        <header className="doc-facsimile-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
            <span className="doc-code">馆藏编号：{activeDoc.archiveCode}</span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span className="tag-badge crimson">{activeDoc.sourceLayer}</span>
              <span className="tag-badge">{activeDoc.textAvailability}</span>
            </div>
          </div>
          <h1 className="reader-title" style={{ fontSize: 'clamp(22px, 4.5vw, 30px)', marginBottom: 10 }}>
            {activeDoc.title}
          </h1>
          <div style={{ display: 'grid', gap: 4, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
            <div>
              <strong>作者 / 发布机构：</strong>
              {activeDoc.authorOrAgency}
            </div>
            <div>
              <strong>形成 / 发表时间：</strong>
              <span className="tabular">{activeDoc.date}</span>
            </div>
            <div>
              <strong>原始出处：</strong>
              {activeDoc.originalSource}
            </div>
          </div>
        </header>

        {/* Reader Mode Switcher */}
        <div className="subnav-bar" style={{ paddingTop: 0 }}>
          <button
            type="button"
            className={`chip-btn pressable ${readerTab === 'text' ? 'active' : ''}`}
            onClick={() => setReaderTab('text')}
          >
            原文摘录与要点
          </button>
          <button
            type="button"
            className={`chip-btn pressable ${readerTab === 'context' ? 'active' : ''}`}
            onClick={() => setReaderTab('context')}
          >
            历史背景与注释
          </button>
          <button
            type="button"
            className={`chip-btn pressable ${readerTab === 'notes' ? 'active' : ''}`}
            onClick={() => setReaderTab('notes')}
          >
            个人批注 ({docNotes.length})
          </button>
        </div>

        {readerTab === 'text' && (
          <div>
            {activeDoc.versionNote && (
              <div className="warning-banner">{activeDoc.versionNote}</div>
            )}

            {activeDoc.excerpts.map((ex, i) => (
              <section key={i} className="doc-excerpt-sheet">
                <h2 className="serif" style={{ margin: '0 0 10px', fontSize: 17, color: 'var(--accent-crimson)' }}>
                  {ex.heading}
                </h2>
                <p style={{ margin: '0 0 10px' }}>{ex.content}</p>
                {ex.annotation && (
                  <div
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: 13,
                      color: 'var(--ink-secondary)',
                      paddingTop: 10,
                      borderTop: '1px solid var(--hairline)'
                    }}
                  >
                    <strong>编研按语：</strong>
                    {ex.annotation}
                  </div>
                )}
              </section>
            ))}

            <div className="dossier-section">
              <h3>主要内容提要</h3>
              <ul className="ref-list" style={{ paddingLeft: 18 }}>
                {activeDoc.mainContent.map((pt, i) => (
                  <li key={i} style={{ color: 'var(--ink-primary)', fontSize: 15 }}>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
              <button
                type="button"
                className="btn-secondary pressable"
                onClick={() => onOpenModule(activeDoc.relatedModuleId)}
              >
                前往所属专题章节
              </button>
              {activeDoc.relatedPersonIds?.map((pid) => (
                <button
                  key={pid}
                  type="button"
                  className="btn-secondary pressable"
                  onClick={() => onOpenPerson(pid)}
                >
                  查看关联人物档案
                </button>
              ))}
            </div>
          </div>
        )}

        {readerTab === 'context' && (
          <div>
            <div className="dossier-section">
              <h3>文献形成背景</h3>
              <p>{activeDoc.background}</p>
            </div>
            <div className="dossier-section">
              <h3>历史意义与后续影响</h3>
              <p>{activeDoc.significance}</p>
            </div>
            <div className="dossier-section">
              <h3>术语与史实注释</h3>
              <div style={{ display: 'grid', gap: 10 }}>
                {activeDoc.annotations.map((ann, idx) => (
                  <div key={idx} style={{ padding: 12, background: 'var(--bg-subtle)', borderRadius: 6, fontSize: 14 }}>
                    <strong style={{ color: 'var(--accent-crimson)' }}>{ann.term}：</strong>
                    {ann.explanation}
                  </div>
                ))}
              </div>
            </div>
            <div className="dossier-section">
              <h3>外部权威检索与查阅渠道</h3>
              <div style={{ display: 'grid', gap: 8 }}>
                {activeDoc.externalLinks.map((lnk, idx) => (
                  <a
                    key={idx}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14.5 }}
                  >
                    <ExternalLink size={15} /> {lnk.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {readerTab === 'notes' && (
          <div>
            <div
              style={{
                padding: 16,
                background: 'var(--bg-sheet)',
                border: '1px solid var(--hairline-strong)',
                borderRadius: 'var(--radius-inner)',
                marginBottom: 16
              }}
            >
              <div className="serif" style={{ fontWeight: 700, marginBottom: 8 }}>
                添加本件文献的研读批注（保存于本地 IndexedDB）
              </div>
              <textarea
                rows={4}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="记下您对这份历史文献措辞、日期差异或历史背景的批注…"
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
                  标为待核查疑问
                </label>
                <button type="button" className="btn-primary pressable" onClick={() => void handleSaveNote()}>
                  保存文献批注
                </button>
              </div>
            </div>

            {docNotes.length === 0 ? (
              <p style={{ fontSize: 14, color: 'var(--ink-muted)' }}>暂未为本件文献添加批注。</p>
            ) : (
              <div style={{ display: 'grid', gap: 10 }}>
                {docNotes.map((n) => (
                  <div
                    key={n.id}
                    style={{
                      padding: 14,
                      background: 'var(--bg-sheet)',
                      border: '1px solid var(--hairline)',
                      borderRadius: 'var(--radius-inner)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span className="tag-badge crimson">{n.isQuestion ? '研究疑问' : '文献批注'}</span>
                      <span className="tabular" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                        {new Date(n.createdAt).toLocaleDateString('zh-CN')}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.7 }}>{n.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </article>
    );
  }

  const docCats = ['全部', '中共中央文件', '领袖讲话与文章', '报刊社论', '鸣放发言与文章', '改正与历史决议'];
  const filteredDocs = HISTORICAL_DOCUMENTS.filter((d) => {
    const matchCat = docCat === '全部' || d.category === docCat;
    const q = docSearch.trim().toLowerCase();
    const matchQ =
      !q ||
      d.title.toLowerCase().includes(q) ||
      d.authorOrAgency.toLowerCase().includes(q) ||
      d.background.toLowerCase().includes(q) ||
      d.date.includes(q);
    return matchCat && matchQ;
  });

  const bookCats = [
    '全部',
    '反右运动专题研究',
    '1950年代中国政治史',
    '中国知识分子史',
    '中国当代新闻史',
    '中国当代教育史',
    '人物传记与回忆录',
    '海外学术研究'
  ];
  const filteredBooks =
    bookCat === '全部'
      ? READING_BIBLIOGRAPHY
      : READING_BIBLIOGRAPHY.filter((b) => b.category === bookCat);

  return (
    <div>
      <nav className="subnav-bar" aria-label="文献馆与书目切换">
        <button
          type="button"
          className={`chip-btn pressable ${subTab === 'archive' ? 'active' : ''}`}
          onClick={() => onChangeSubTab('archive')}
        >
          <FileText size={15} /> 卷 08 · 重要历史文献档案馆
        </button>
        <button
          type="button"
          className={`chip-btn pressable ${subTab === 'books' ? 'active' : ''}`}
          onClick={() => onChangeSubTab('books')}
        >
          <BookMarked size={15} /> 卷 12 · 延伸阅读书目
        </button>
      </nav>

      {subTab === 'archive' && (
        <section className="section-block">
          <div className="section-header">
            <h1 className="section-title">重要历史文献档案馆</h1>
            <span className="tabular" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
              共收录 {filteredDocs.length} 件核心文献
            </span>
          </div>

          <div className="search-bar">
            <Search size={17} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
            <input
              type="search"
              value={docSearch}
              onChange={(e) => setDocSearch(e.target.value)}
              placeholder="搜索文献名、作者、年份（如：这是为什么、中发55号、储安平…）"
              aria-label="搜索历史文献"
            />
          </div>

          <div className="subnav-bar" style={{ paddingTop: 0, borderBottom: 'none' }}>
            {docCats.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip-btn pressable ${docCat === c ? 'active' : ''}`}
                onClick={() => setDocCat(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="ledger-list">
            {filteredDocs.map((doc) => (
              <button
                key={doc.id}
                type="button"
                className="ledger-row pressable"
                onClick={() => onOpenDocument(doc.id)}
              >
                <div style={{ minWidth: 68, flexShrink: 0 }}>
                  <div className="tabular" style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent-crimson)' }}>
                    {doc.year}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>{doc.category}</div>
                </div>
                <div className="ledger-body">
                  <div className="ledger-title-row">
                    <span className="ledger-title">{doc.title}</span>
                    <span className="tag-badge">{doc.textAvailability}</span>
                  </div>
                  <p className="ledger-desc">
                    {doc.authorOrAgency} · {doc.date} · {doc.originalSource}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {subTab === 'books' && (
        <section className="section-block">
          <div className="section-header">
            <h1 className="section-title">卷 12 · 历史参考资料与延伸阅读书目</h1>
            <span className="tabular" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
              精选 {filteredBooks.length} 部著作
            </span>
          </div>
          <p style={{ marginTop: 0, fontSize: 14, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
            严格遵循版权规范：版权受保护著作仅提供详尽书目信息、内容简介、推荐阅读章节与合法图书馆/目录检索链接，绝不提供盗版全文下载。
          </p>

          <div className="subnav-bar" style={{ paddingTop: 0, borderBottom: 'none' }}>
            {bookCats.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip-btn pressable ${bookCat === c ? 'active' : ''}`}
                onClick={() => setBookCat(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gap: 12 }}>
            {filteredBooks.map((book) => (
              <article
                key={book.id}
                style={{
                  padding: 16,
                  background: 'var(--bg-sheet)',
                  border: '1px solid var(--hairline)',
                  borderRadius: 'var(--radius-inner)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                  <h2 className="serif" style={{ margin: 0, fontSize: 17.5 }}>
                    《{book.title}》
                  </h2>
                  <span className="tag-badge crimson">{book.category}</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 8 }}>
                  作者：{book.author} ｜ 出版：{book.publisher}（{book.year}）
                </div>
                <p style={{ margin: '0 0 8px', fontSize: 14, lineHeight: 1.7 }}>{book.synopsis}</p>
                <div style={{ fontSize: 13, color: 'var(--ink-secondary)', marginBottom: 8 }}>
                  <strong>适合重点阅读：</strong>
                  {book.recommendedChapters}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, fontSize: 12.5, color: 'var(--ink-muted)' }}>
                  <span>{book.accessNote}</span>
                  <a
                    href={book.lookupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 500 }}
                  >
                    馆藏检索 <ExternalLink size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
