import type { BookmarkItem, ReadingRecord, UserNote } from '../types/archive';

const DB_NAME = 'anti_rightist_1957_archive_db';
const DB_VERSION = 1;

const STORE_NOTES = 'notes';
const STORE_BOOKMARKS = 'bookmarks';
const STORE_READING = 'reading';

function openArchiveDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NOTES)) {
        db.createObjectStore(STORE_NOTES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_BOOKMARKS)) {
        db.createObjectStore(STORE_BOOKMARKS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_READING)) {
        db.createObjectStore(STORE_READING, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Failed to open IndexedDB'));
  });
}

async function getAllFromStore<T>(storeName: string): Promise<T[]> {
  try {
    const db = await openArchiveDb();
    return await new Promise<T[]>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as T[]) ?? []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function putToStore<T>(storeName: string, value: T): Promise<void> {
  const db = await openArchiveDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(value);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function deleteFromStore(storeName: string, key: string): Promise<void> {
  const db = await openArchiveDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export const archiveDb = {
  async listNotes(): Promise<UserNote[]> {
    const list = await getAllFromStore<UserNote>(STORE_NOTES);
    return list.sort((a, b) => b.updatedAt - a.updatedAt);
  },
  async saveNote(note: UserNote): Promise<void> {
    await putToStore(STORE_NOTES, note);
  },
  async deleteNote(id: string): Promise<void> {
    await deleteFromStore(STORE_NOTES, id);
  },

  async listBookmarks(): Promise<BookmarkItem[]> {
    const list = await getAllFromStore<BookmarkItem>(STORE_BOOKMARKS);
    return list.sort((a, b) => b.savedAt - a.savedAt);
  },
  async saveBookmark(item: BookmarkItem): Promise<void> {
    await putToStore(STORE_BOOKMARKS, item);
  },
  async removeBookmark(id: string): Promise<void> {
    await deleteFromStore(STORE_BOOKMARKS, id);
  },

  async listReading(): Promise<ReadingRecord[]> {
    const list = await getAllFromStore<ReadingRecord>(STORE_READING);
    return list.sort((a, b) => b.lastVisitedAt - a.lastVisitedAt);
  },
  async saveReading(record: ReadingRecord): Promise<void> {
    await putToStore(STORE_READING, record);
  },

  async exportAll(): Promise<{
    exportedAt: string;
    app: string;
    notes: UserNote[];
    bookmarks: BookmarkItem[];
    reading: ReadingRecord[];
  }> {
    const [notes, bookmarks, reading] = await Promise.all([
      this.listNotes(),
      this.listBookmarks(),
      this.listReading()
    ]);
    return {
      exportedAt: new Date().toISOString(),
      app: 'anti-rightist-1957-archive',
      notes,
      bookmarks,
      reading
    };
  },

  async importAll(payload: {
    notes?: UserNote[];
    bookmarks?: BookmarkItem[];
    reading?: ReadingRecord[];
  }): Promise<void> {
    if (Array.isArray(payload.notes)) {
      for (const n of payload.notes) {
        if (n && typeof n.id === 'string' && typeof n.content === 'string') {
          await putToStore(STORE_NOTES, n);
        }
      }
    }
    if (Array.isArray(payload.bookmarks)) {
      for (const b of payload.bookmarks) {
        if (b && typeof b.id === 'string' && typeof b.title === 'string') {
          await putToStore(STORE_BOOKMARKS, b);
        }
      }
    }
    if (Array.isArray(payload.reading)) {
      for (const r of payload.reading) {
        if (r && typeof r.id === 'string' && typeof r.title === 'string') {
          await putToStore(STORE_READING, r);
        }
      }
    }
  }
};
