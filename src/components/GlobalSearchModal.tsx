import { useMemo, useState } from 'react';
import { BookOpen, FileText, History, MapPin, Search, Users, X } from 'lucide-react';
import { ESSAY_MODULES } from '../data/allModules';
import { PEOPLE_DOSSIERS } from '../data/people';
import { HISTORICAL_DOCUMENTS } from '../data/documents';
import { MAP_LOCATIONS, TIMELINE_EVENTS } from '../data/timelineAndMap';
import { READING_BIBLIOGRAPHY } from '../data/perspectivesAndBooks';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onOpenModule: (moduleId: string) => void;
  onOpenPerson: (personId: string) => void;
  onOpenDocument: (docId: string) => void;
  onOpenTimeline: () => void;
  onOpenMap: () => void;
  onOpenBooks: () => void;
}

interface SearchHit {
  id: string;
  kind: '章节' | '人物' | '文献' | '时间轴' | '地点' | '书目';
  title: string;
  snippet: string;
  action: () => void;
}

export function GlobalSearchModal({
  open,
  onClose,
  onOpenModule,
  onOpenPerson,
  onOpenDocument,
  onOpenTimeline,
  onOpenMap,
  onOpenBooks
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');

  const hits = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const out: SearchHit[] = [];

    for (const m of ESSAY_MODULES) {
      const hay = `${m.title} ${m.subtitle} ${m.leadSummary} ${m.subsections.map((s) => s.title + s.paragraphs.join('')).join('')}`.toLowerCase();
      if (hay.includes(q)) {
        out.push({
          id: `m-${m.id}`,
          kind: '章节',
          title: `卷${m.number} · ${m.title}`,
          snippet: m.leadSummary,
          action: () => {
            onOpenModule(m.id);
            onClose();
          }
        });
      }
    }
    for (const p of PEOPLE_DOSSIERS) {
      const hay = `${p.name} ${p.roleIn1957} ${p.summary} ${p.eventsIn1957} ${p.reasonsForCriticism}`.toLowerCase();
      if (hay.includes(q)) {
        out.push({
          id: `p-${p.id}`,
          kind: '人物',
          title: `${p.name}（${p.lifespan}）`,
          snippet: p.summary,
          action: () => {
            onOpenPerson(p.id);
            onClose();
          }
        });
      }
    }
    for (const d of HISTORICAL_DOCUMENTS) {
      const hay = `${d.title} ${d.authorOrAgency} ${d.date} ${d.background} ${d.mainContent.join('')}`.toLowerCase();
      if (hay.includes(q)) {
        out.push({
          id: `d-${d.id}`,
          kind: '文献',
          title: d.title,
          snippet: `${d.date} · ${d.originalSource}`,
          action: () => {
            onOpenDocument(d.id);
            onClose();
          }
        });
      }
    }
    for (const t of TIMELINE_EVENTS) {
      const hay = `${t.date} ${t.title} ${t.summary}`.toLowerCase();
      if (hay.includes(q)) {
        out.push({
          id: `t-${t.id}`,
          kind: '时间轴',
          title: `${t.date} · ${t.title}`,
          snippet: t.summary,
          action: () => {
            onOpenTimeline();
            onClose();
          }
        });
      }
    }
    for (const loc of MAP_LOCATIONS) {
      const hay = `${loc.name} ${loc.province} ${loc.summary} ${loc.localDetails.join('')}`.toLowerCase();
      if (hay.includes(q)) {
        out.push({
          id: `loc-${loc.id}`,
          kind: '地点',
          title: `${loc.name}（${loc.roleTag}）`,
          snippet: loc.summary,
          action: () => {
            onOpenMap();
            onClose();
          }
        });
      }
    }
    for (const b of READING_BIBLIOGRAPHY) {
      const hay = `${b.title} ${b.author} ${b.synopsis}`.toLowerCase();
      if (hay.includes(q)) {
        out.push({
          id: `b-${b.id}`,
          kind: '书目',
          title: `《${b.title}》— ${b.author}`,
          snippet: b.synopsis,
          action: () => {
            onOpenBooks();
            onClose();
          }
        });
      }
    }

    return out.slice(0, 30);
  }, [query, onClose, onOpenBooks, onOpenDocument, onOpenMap, onOpenModule, onOpenPerson, onOpenTimeline]);

  if (!open) return null;

  const iconFor = (kind: SearchHit['kind']) => {
    switch (kind) {
      case '人物':
        return <Users size={15} />;
      case '文献':
        return <FileText size={15} />;
      case '时间轴':
        return <History size={15} />;
      case '地点':
        return <MapPin size={15} />;
      default:
        return <BookOpen size={15} />;
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="全馆史料检索" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="serif" style={{ fontWeight: 700, fontSize: 17 }}>
            全馆史料检索
          </div>
          <button type="button" className="icon-btn pressable" onClick={onClose} aria-label="关闭搜索">
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">
          <div className="search-bar">
            <Search size={17} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="输入关键词：储安平、政治设计院、中发55号、夹边沟、552877…"
            />
            {query && (
              <button
                type="button"
                className="icon-btn pressable"
                style={{ minWidth: 34, minHeight: 34, color: 'var(--ink-secondary)' }}
                onClick={() => setQuery('')}
                aria-label="清空搜索词"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {!query.trim() ? (
            <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>
              <div style={{ marginBottom: 8 }}>推荐检索词：</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['党天下', '政治设计院', '这是为什么', '中发〔1978〕55号', '北大荒', '夹边沟', '林希翎', '费孝通'].map(
                  (kw) => (
                    <button
                      key={kw}
                      type="button"
                      className="chip-btn pressable"
                      onClick={() => setQuery(kw)}
                    >
                      {kw}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : hits.length === 0 ? (
            <p style={{ color: 'var(--ink-muted)', fontSize: 14 }}>未在馆藏史料中检索到“{query}”相关条目。</p>
          ) : (
            <div className="ledger-list">
              {hits.map((h) => (
                <button key={h.id} type="button" className="ledger-row pressable" onClick={h.action}>
                  <span style={{ color: 'var(--accent-crimson)', marginTop: 3 }}>{iconFor(h.kind)}</span>
                  <div className="ledger-body">
                    <div className="ledger-title-row">
                      <span className="ledger-title">{h.title}</span>
                      <span className="tag-badge crimson">{h.kind}</span>
                    </div>
                    <p className="ledger-desc" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {h.snippet}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
