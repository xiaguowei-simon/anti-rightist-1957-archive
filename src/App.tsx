import { useEffect, useState } from 'react';
import {
  BookMarked,
  FileText,
  History,
  Home,
  Moon,
  Search,
  Sun,
  Users
} from 'lucide-react';
import { useArchiveStore } from './hooks/useArchiveStore';
import { HomeView } from './components/HomeView';
import { EventsView, type EventsSubTab } from './components/EventsView';
import { PeopleView, type PeopleSubTab } from './components/PeopleView';
import { DocumentsView, type DocumentsSubTab } from './components/DocumentsView';
import { MyStudyView } from './components/MyStudyView';
import { GlobalSearchModal } from './components/GlobalSearchModal';

type RootTab = 'home' | 'events' | 'people' | 'documents' | 'study';

export function App() {
  const store = useArchiveStore();
  const [rootTab, setRootTab] = useState<RootTab>('home');
  const [eventsSub, setEventsSub] = useState<EventsSubTab>('chapters');
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [peopleSub, setPeopleSub] = useState<PeopleSubTab>('dossiers');
  const [activePersonId, setActivePersonId] = useState<string | null>(null);
  const [docsSub, setDocsSub] = useState<DocumentsSubTab>('archive');
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [rootTab, eventsSub, activeModuleId, peopleSub, activePersonId, docsSub, activeDocId]);

  const openModule = (moduleId: string) => {
    setRootTab('events');
    if (moduleId === 'mod-07-data') {
      setEventsSub('data');
      setActiveModuleId(null);
    } else {
      setEventsSub('chapters');
      setActiveModuleId(moduleId);
    }
    window.scrollTo({ top: 0 });
  };

  const openEventsSub = (sub: EventsSubTab) => {
    setRootTab('events');
    setEventsSub(sub);
    setActiveModuleId(null);
    window.scrollTo({ top: 0 });
  };

  const openPerson = (personId: string) => {
    setRootTab('people');
    setPeopleSub('dossiers');
    setActivePersonId(personId);
    window.scrollTo({ top: 0 });
  };

  const openPeopleSub = (sub: PeopleSubTab) => {
    setRootTab('people');
    setPeopleSub(sub);
    setActivePersonId(null);
    window.scrollTo({ top: 0 });
  };

  const openDocument = (docId: string) => {
    setRootTab('documents');
    setDocsSub('archive');
    setActiveDocId(docId);
    window.scrollTo({ top: 0 });
  };

  const openDocumentsSub = (sub: DocumentsSubTab) => {
    setRootTab('documents');
    setDocsSub(sub);
    setActiveDocId(null);
    window.scrollTo({ top: 0 });
  };

  const switchRootTab = (tab: RootTab) => {
    setRootTab(tab);
    if (tab === 'home') {
      window.scrollTo({ top: 0 });
    } else if (tab === 'events') {
      setActiveModuleId(null);
    } else if (tab === 'people') {
      setActivePersonId(null);
    } else if (tab === 'documents') {
      setActiveDocId(null);
    }
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="app-shell">
      {/* Top Archival Bar */}
      <header className="top-bar">
        <div className="top-bar-inner">
          <button
            type="button"
            className="brand-mark pressable"
            onClick={() => switchRootTab('home')}
            aria-label="返回研究馆首页"
          >
            <span className="brand-seal" aria-hidden="true">
              史档
            </span>
            <span className="brand-text-wrap">
              <span className="brand-title">中国反右运动历史深度研究馆</span>
              <span className="brand-sub">1957—1959 专题数字博物馆</span>
            </span>
          </button>

          <div className="top-actions">
            <button
              type="button"
              className="icon-btn pressable"
              onClick={() => setSearchOpen(true)}
              aria-label="打开全馆史料检索"
              title="全馆检索"
            >
              <Search size={19} strokeWidth={1.7} />
            </button>
            <button
              type="button"
              className="icon-btn pressable"
              onClick={store.toggleTheme}
              aria-label={store.theme === 'dark' ? '切换浅色纸本模式' : '切换夜间暗室阅读模式'}
              title={store.theme === 'dark' ? '纸本浅色' : '夜间暗室'}
            >
              {store.theme === 'dark' ? (
                <Sun size={19} strokeWidth={1.7} />
              ) : (
                <Moon size={19} strokeWidth={1.7} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {rootTab === 'home' && (
          <HomeView
            store={store}
            nav={{
              onOpenModule: openModule,
              onOpenEventsSub: openEventsSub,
              onOpenPerson: openPerson,
              onOpenPeopleSub: openPeopleSub,
              onOpenDocument: openDocument,
              onOpenDocumentsSub: openDocumentsSub
            }}
          />
        )}

        {rootTab === 'events' && (
          <EventsView
            subTab={eventsSub}
            activeModuleId={activeModuleId}
            store={store}
            onChangeSubTab={(t) => {
              setEventsSub(t);
              setActiveModuleId(null);
            }}
            onOpenModule={(id) => setActiveModuleId(id)}
            onOpenPerson={openPerson}
            onOpenDocument={openDocument}
          />
        )}

        {rootTab === 'people' && (
          <PeopleView
            subTab={peopleSub}
            activePersonId={activePersonId}
            store={store}
            onChangeSubTab={(t) => {
              setPeopleSub(t);
              setActivePersonId(null);
            }}
            onOpenPerson={(id) => setActivePersonId(id)}
            onOpenDocument={openDocument}
          />
        )}

        {rootTab === 'documents' && (
          <DocumentsView
            subTab={docsSub}
            activeDocId={activeDocId}
            store={store}
            onChangeSubTab={(t) => {
              setDocsSub(t);
              setActiveDocId(null);
            }}
            onOpenDocument={(id) => setActiveDocId(id)}
            onOpenModule={openModule}
            onOpenPerson={openPerson}
          />
        )}

        {rootTab === 'study' && (
          <MyStudyView
            store={store}
            onOpenModule={openModule}
            onOpenPerson={openPerson}
            onOpenDocument={openDocument}
          />
        )}
      </main>

      {/* Bottom 5-Tab Navigation Dock */}
      <nav className="bottom-nav" aria-label="主导航栏">
        <div className="bottom-nav-inner">
          <button
            type="button"
            className={`nav-item pressable ${rootTab === 'home' ? 'active' : ''}`}
            onClick={() => switchRootTab('home')}
            aria-current={rootTab === 'home' ? 'page' : undefined}
          >
            <Home size={20} strokeWidth={rootTab === 'home' ? 2 : 1.6} />
            <span>首页</span>
          </button>
          <button
            type="button"
            className={`nav-item pressable ${rootTab === 'events' ? 'active' : ''}`}
            onClick={() => switchRootTab('events')}
            aria-current={rootTab === 'events' ? 'page' : undefined}
          >
            <History size={20} strokeWidth={rootTab === 'events' ? 2 : 1.6} />
            <span>历史事件</span>
          </button>
          <button
            type="button"
            className={`nav-item pressable ${rootTab === 'people' ? 'active' : ''}`}
            onClick={() => switchRootTab('people')}
            aria-current={rootTab === 'people' ? 'page' : undefined}
          >
            <Users size={20} strokeWidth={rootTab === 'people' ? 2 : 1.6} />
            <span>人物档案</span>
          </button>
          <button
            type="button"
            className={`nav-item pressable ${rootTab === 'documents' ? 'active' : ''}`}
            onClick={() => switchRootTab('documents')}
            aria-current={rootTab === 'documents' ? 'page' : undefined}
          >
            <FileText size={20} strokeWidth={rootTab === 'documents' ? 2 : 1.6} />
            <span>文献档案</span>
          </button>
          <button
            type="button"
            className={`nav-item pressable ${rootTab === 'study' ? 'active' : ''}`}
            onClick={() => switchRootTab('study')}
            aria-current={rootTab === 'study' ? 'page' : undefined}
          >
            <BookMarked size={20} strokeWidth={rootTab === 'study' ? 2 : 1.6} />
            <span>我的研究</span>
          </button>
        </div>
      </nav>

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenModule={openModule}
        onOpenPerson={openPerson}
        onOpenDocument={openDocument}
        onOpenTimeline={() => openEventsSub('timeline')}
        onOpenMap={() => openEventsSub('map')}
        onOpenBooks={() => openDocumentsSub('books')}
      />
    </div>
  );
}

export default App;
