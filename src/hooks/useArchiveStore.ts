import { useCallback, useEffect, useState } from 'react';
import { archiveDb } from '../storage/archiveDb';
import type { BookmarkItem, ReadingRecord, UserNote } from '../types/archive';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function useArchiveStore() {
  const [notes, setNotes] = useState<UserNote[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [reading, setReading] = useState<ReadingRecord[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('ar1957_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [ready, setReady] = useState(false);

  const refreshAll = useCallback(async () => {
    const [n, b, r] = await Promise.all([
      archiveDb.listNotes(),
      archiveDb.listBookmarks(),
      archiveDb.listReading()
    ]);
    setNotes(n);
    setBookmarks(b);
    setReading(r);
    setReady(true);
  }, []);

  useEffect(() => {
    void refreshAll();
  }, [refreshAll]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('ar1957_theme', theme);
    } catch {
      // ignore
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#121211' : '#F4F0E6');
    }
  }, [theme]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    const handleInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('beforeinstallprompt', handleInstall);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleInstall);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const isBookmarked = useCallback(
    (targetType: BookmarkItem['targetType'], targetId: string) =>
      bookmarks.some((b) => b.id === `${targetType}:${targetId}`),
    [bookmarks]
  );

  const toggleBookmark = useCallback(
    async (item: Omit<BookmarkItem, 'id' | 'savedAt' | 'folder'> & { folder?: string }) => {
      const id = `${item.targetType}:${item.targetId}`;
      const exists = bookmarks.some((b) => b.id === id);
      if (exists) {
        await archiveDb.removeBookmark(id);
      } else {
        await archiveDb.saveBookmark({
          id,
          targetType: item.targetType,
          targetId: item.targetId,
          title: item.title,
          subtitle: item.subtitle,
          folder: item.folder ?? '默认研究夹',
          savedAt: Date.now()
        });
      }
      setBookmarks(await archiveDb.listBookmarks());
    },
    [bookmarks]
  );

  const recordVisit = useCallback(
    async (
      targetType: ReadingRecord['targetType'],
      targetId: string,
      title: string,
      subtitle: string
    ) => {
      const id = `${targetType}:${targetId}`;
      const existing = reading.find((r) => r.id === id);
      await archiveDb.saveReading({
        id,
        targetType,
        targetId,
        title,
        subtitle,
        completed: existing?.completed ?? false,
        progress: existing?.completed ? 100 : Math.max(existing?.progress ?? 35, 35),
        lastVisitedAt: Date.now()
      });
      setReading(await archiveDb.listReading());
    },
    [reading]
  );

  const toggleCompleted = useCallback(
    async (
      targetType: ReadingRecord['targetType'],
      targetId: string,
      title: string,
      subtitle: string
    ) => {
      const id = `${targetType}:${targetId}`;
      const existing = reading.find((r) => r.id === id);
      const nextCompleted = !(existing?.completed ?? false);
      await archiveDb.saveReading({
        id,
        targetType,
        targetId,
        title,
        subtitle,
        completed: nextCompleted,
        progress: nextCompleted ? 100 : 40,
        lastVisitedAt: Date.now()
      });
      setReading(await archiveDb.listReading());
    },
    [reading]
  );

  const addNote = useCallback(
    async (note: Omit<UserNote, 'id' | 'createdAt' | 'updatedAt'>) => {
      const now = Date.now();
      await archiveDb.saveNote({
        ...note,
        id: `note-${now}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: now,
        updatedAt: now
      });
      setNotes(await archiveDb.listNotes());
    },
    []
  );

  const deleteNote = useCallback(async (id: string) => {
    await archiveDb.deleteNote(id);
    setNotes(await archiveDb.listNotes());
  }, []);

  const exportStudyData = useCallback(async () => {
    const payload = await archiveDb.exportAll();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `anti-rightist-1957-study-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const importStudyData = useCallback(
    async (jsonText: string) => {
      const parsed = JSON.parse(jsonText);
      await archiveDb.importAll(parsed);
      await refreshAll();
    },
    [refreshAll]
  );

  const triggerInstall = useCallback(async () => {
    if (!installPrompt) return false;
    await installPrompt.prompt();
    const result = await installPrompt.userChoice;
    setInstallPrompt(null);
    return result.outcome === 'accepted';
  }, [installPrompt]);

  return {
    ready,
    notes,
    bookmarks,
    reading,
    theme,
    isOnline,
    canInstall: Boolean(installPrompt),
    toggleTheme,
    isBookmarked,
    toggleBookmark,
    recordVisit,
    toggleCompleted,
    addNote,
    deleteNote,
    exportStudyData,
    importStudyData,
    triggerInstall
  };
}

export type ArchiveStore = ReturnType<typeof useArchiveStore>;
