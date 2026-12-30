import { useRef, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Download,
  FolderOpen,
  HelpCircle,
  PenLine,
  Smartphone,
  Trash2,
  Upload,
  Wifi,
  WifiOff
} from 'lucide-react';
import { ESSAY_MODULES } from '../data/allModules';
import type { ArchiveStore } from '../hooks/useArchiveStore';

interface MyStudyViewProps {
  store: ArchiveStore;
  onOpenModule: (moduleId: string) => void;
  onOpenPerson: (personId: string) => void;
  onOpenDocument: (docId: string) => void;
}

export function MyStudyView({
  store,
  onOpenModule,
  onOpenPerson,
  onOpenDocument
}: MyStudyViewProps) {
  const [activeTab, setActiveTab] = useState<'notes' | 'bookmarks' | 'progress'>('notes');
  const [noteFilter, setNoteFilter] = useState<'all' | 'questions'>('all');
  const [newContent, setNewContent] = useState('');
  const [newFolder, setNewFolder] = useState('综合研究目录');
  const [newIsQuestion, setNewIsQuestion] = useState(false);
  const [importStatus, setImportStatus] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const completedEssayCount = ESSAY_MODULES.filter((m) =>
    store.reading.some((r) => r.id === `module:${m.id}` && r.completed)
  ).length;

  const filteredNotes =
    noteFilter === 'questions' ? store.notes.filter((n) => n.isQuestion) : store.notes;

  const handleAddGeneralNote = async () => {
    const trimmed = newContent.trim();
    if (!trimmed) return;
    await store.addNote({
      targetType: 'general',
      targetId: 'general',
      targetTitle: '自主研究笔记',
      content: trimmed,
      isQuestion: newIsQuestion,
      folder: newFolder.trim() || '综合研究目录'
    });
    setNewContent('');
    setNewIsQuestion(false);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await store.importStudyData(text);
      setImportStatus('已成功恢复本地研究笔记与收藏记录');
    } catch {
      setImportStatus('导入失败：请确认选择的是本馆导出的 JSON 备份文件');
    }
    e.target.value = '';
  };

  const handleOpenItem = (type: 'module' | 'person' | 'document', id: string) => {
    if (type === 'module') onOpenModule(id);
    else if (type === 'person') onOpenPerson(id);
    else onOpenDocument(id);
  };

  return (
    <div>
      <section className="section-block" style={{ marginTop: 14 }}>
        <div className="section-header">
          <h1 className="section-title">我的历史研究工作台</h1>
          <span className="status-pill">
            {store.isOnline ? (
              <>
                <Wifi size={13} /> 离线缓存就绪
              </>
            ) : (
              <>
                <WifiOff size={13} /> 当前离线阅读中
              </>
            )}
          </span>
        </div>

        {/* Summary Metrics (Restrained Archival Ledger Strip) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 10,
            marginBottom: 16
          }}
        >
          <div style={{ padding: 14, background: 'var(--bg-sheet)', border: '1px solid var(--hairline)', borderRadius: 'var(--radius-inner)' }}>
            <div className="tabular serif" style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent-crimson)' }}>
              {completedEssayCount} / {ESSAY_MODULES.length}
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>已读长文卷（全馆共12卷）</div>
          </div>
          <div style={{ padding: 14, background: 'var(--bg-sheet)', border: '1px solid var(--hairline)', borderRadius: 'var(--radius-inner)' }}>
            <div className="tabular serif" style={{ fontSize: 22, fontWeight: 700 }}>
              {store.bookmarks.length}
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>收藏档案条目</div>
          </div>
          <div style={{ padding: 14, background: 'var(--bg-sheet)', border: '1px solid var(--hairline)', borderRadius: 'var(--radius-inner)' }}>
            <div className="tabular serif" style={{ fontSize: 22, fontWeight: 700 }}>
              {store.notes.length}
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>笔记与研究疑问</div>
          </div>
        </div>

        {/* PWA Install & Backup Actions */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
          {store.canInstall && (
            <button type="button" className="btn-primary pressable" onClick={() => void store.triggerInstall()}>
              <Smartphone size={16} /> 安装到手机桌面（PWA）
            </button>
          )}
          <button type="button" className="btn-secondary pressable" onClick={() => void store.exportStudyData()}>
            <Download size={15} /> 导出本地研究备份 (JSON)
          </button>
          <button
            type="button"
            className="btn-secondary pressable"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={15} /> 恢复备份
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={(e) => void handleImportFile(e)}
          />
        </div>
        {importStatus && (
          <div style={{ fontSize: 13, color: 'var(--accent-crimson)', marginBottom: 12 }}>{importStatus}</div>
        )}

        <nav className="subnav-bar" aria-label="我的研究分类">
          <button
            type="button"
            className={`chip-btn pressable ${activeTab === 'notes' ? 'active' : ''}`}
            onClick={() => setActiveTab('notes')}
          >
            <PenLine size={15} /> 研究笔记与疑问 ({store.notes.length})
          </button>
          <button
            type="button"
            className={`chip-btn pressable ${activeTab === 'bookmarks' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookmarks')}
          >
            <Bookmark size={15} /> 收藏目录 ({store.bookmarks.length})
          </button>
          <button
            type="button"
            className={`chip-btn pressable ${activeTab === 'progress' ? 'active' : ''}`}
            onClick={() => setActiveTab('progress')}
          >
            <CheckCircle2 size={15} /> 阅读进度 ({store.reading.length})
          </button>
        </nav>

        {/* Tab 1: Notes & Questions */}
        {activeTab === 'notes' && (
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
                新建个人研究笔记 / 研究目录项
              </div>
              <input
                type="text"
                value={newFolder}
                onChange={(e) => setNewFolder(e.target.value)}
                placeholder="自定义研究目录名称（如：1957新闻史专题、高校鸣放疑问…）"
                style={{ width: '100%', padding: '8px 10px', marginBottom: 8 }}
              />
              <textarea
                rows={3}
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="记录您的历史研读笔记、待核实史料或跨章节对比观察（全部加密级保存于本地 IndexedDB，无须联网）…"
                style={{ width: '100%', padding: 10, marginBottom: 10 }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5 }}>
                  <input
                    type="checkbox"
                    checked={newIsQuestion}
                    onChange={(e) => setNewIsQuestion(e.target.checked)}
                    style={{ width: 16, height: 16 }}
                  />
                  标记为「研究疑问」
                </label>
                <button type="button" className="btn-primary pressable" onClick={() => void handleAddGeneralNote()}>
                  存入本地笔记库
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <button
                type="button"
                className={`chip-btn pressable ${noteFilter === 'all' ? 'active' : ''}`}
                onClick={() => setNoteFilter('all')}
              >
                全部笔记 ({store.notes.length})
              </button>
              <button
                type="button"
                className={`chip-btn pressable ${noteFilter === 'questions' ? 'active' : ''}`}
                onClick={() => setNoteFilter('questions')}
              >
                <HelpCircle size={14} /> 仅看研究疑问 ({store.notes.filter((n) => n.isQuestion).length})
              </button>
            </div>

            {filteredNotes.length === 0 ? (
              <div style={{ padding: 24, textAlign: 'center', color: 'var(--ink-muted)', background: 'var(--bg-sheet)', border: '1px solid var(--hairline)' }}>
                暂无符合条件的本地笔记。您可以在上方新建，或在阅读任意章节、人物与文献时随手批注。
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 10 }}>
                {filteredNotes.map((n) => (
                  <article
                    key={n.id}
                    style={{
                      padding: 14,
                      background: 'var(--bg-sheet)',
                      border: '1px solid var(--hairline)',
                      borderRadius: 'var(--radius-inner)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                        <span className="tag-badge">
                          <FolderOpen size={12} style={{ marginRight: 4 }} />
                          {n.folder}
                        </span>
                        {n.isQuestion && <span className="tag-badge crimson">研究疑问</span>}
                        <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{n.targetTitle}</span>
                      </div>
                      <button
                        type="button"
                        className="icon-btn pressable"
                        aria-label="删除笔记"
                        onClick={() => void store.deleteNote(n.id)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <p style={{ margin: '0 0 8px', fontSize: 14.5, lineHeight: 1.7 }}>{n.content}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: 'var(--ink-muted)' }}>
                      <span className="tabular">{new Date(n.createdAt).toLocaleString('zh-CN')}</span>
                      {n.targetType !== 'general' && (
                        <button
                          type="button"
                          style={{ color: 'var(--accent-crimson)', fontWeight: 500 }}
                          onClick={() => handleOpenItem(n.targetType as 'module' | 'person' | 'document', n.targetId)}
                        >
                          回看原文 →
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Bookmarks */}
        {activeTab === 'bookmarks' && (
          <div>
            {store.bookmarks.length === 0 ? (
              <div style={{ padding: 24, textAlign: 'center', color: 'var(--ink-muted)', background: 'var(--bg-sheet)', border: '1px solid var(--hairline)' }}>
                尚未收藏任何章节、人物或文献。在阅读页面点击“收藏”即可归入您的研究档案夹。
              </div>
            ) : (
              <div className="ledger-list">
                {store.bookmarks.map((b) => (
                  <div key={b.id} className="ledger-row" style={{ alignItems: 'center' }}>
                    <button
                      type="button"
                      className="ledger-body pressable"
                      style={{ textAlign: 'left', padding: '4px 0' }}
                      onClick={() => handleOpenItem(b.targetType, b.targetId)}
                    >
                      <div className="ledger-title-row">
                        <span className="ledger-title">{b.title}</span>
                        <span className="tag-badge">
                          {b.targetType === 'module' ? '章节' : b.targetType === 'person' ? '人物' : '文献'}
                        </span>
                      </div>
                      <p className="ledger-desc">{b.subtitle}</p>
                    </button>
                    <button
                      type="button"
                      className="icon-btn pressable"
                      aria-label="取消收藏"
                      onClick={() =>
                        void store.toggleBookmark({
                          targetType: b.targetType,
                          targetId: b.targetId,
                          title: b.title,
                          subtitle: b.subtitle
                        })
                      }
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Reading Progress */}
        {activeTab === 'progress' && (
          <div className="ledger-list">
            {ESSAY_MODULES.map((m) => {
              const rec = store.reading.find((r) => r.id === `module:${m.id}`);
              const done = Boolean(rec?.completed);
              return (
                <div key={m.id} className="ledger-row" style={{ alignItems: 'center' }}>
                  <span className="ledger-num">{m.number}</span>
                  <button
                    type="button"
                    className="ledger-body"
                    style={{ textAlign: 'left' }}
                    onClick={() => onOpenModule(m.id)}
                  >
                    <div className="ledger-title">{m.title}</div>
                    <div className="ledger-desc">
                      {done ? '已标记读完' : rec ? '已浏览阅读中' : '尚未开始'} · 约 {m.readingMinutes} 分钟
                    </div>
                  </button>
                  <button
                    type="button"
                    className={`chip-btn pressable ${done ? 'active' : ''}`}
                    style={{ minHeight: 36 }}
                    onClick={() =>
                      void store.toggleCompleted('module', m.id, `卷${m.number} · ${m.title}`, m.subtitle)
                    }
                  >
                    {done ? '已读完' : '标为已读'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
