// Dual-layer persistent storage (localStorage + IndexedDB + Storage Persistence API)
// Protects monthly workout progress against iOS Safari cache/localStorage eviction.

const LS_KEY = 'calisthenics_monthly_app_v1';
const IDB_NAME = 'calisthenics_monthly_db';
const IDB_STORE = 'kv';
const IDB_KEY = 'app_store_v1';

function openDb() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB unsupported'));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export function loadLocalSync() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          months: parsed.months || {},
          intensity: parsed.intensity || 'auto',
          theme: parsed.theme || 'system',
          updatedAt: parsed.updatedAt || 0
        };
      }
    }
  } catch (_) {}
  return { months: {}, intensity: 'auto', theme: 'system', updatedAt: 0 };
}

export async function loadFromIndexedDb() {
  try {
    const db = await openDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (_) {
    return null;
  }
}

export function saveDual(data) {
  const payload = {
    months: data.months || {},
    intensity: data.intensity || 'auto',
    theme: data.theme || 'system',
    updatedAt: Date.now()
  };

  try {
    localStorage.setItem(LS_KEY, JSON.stringify(payload));
  } catch (_) {}

  openDb()
    .then((db) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(payload, IDB_KEY);
    })
    .catch(() => {});

  return payload.updatedAt;
}

export async function requestPersistentStorage() {
  try {
    if (navigator.storage && navigator.storage.persist) {
      const already = navigator.storage.persisted ? await navigator.storage.persisted() : false;
      if (already) return true;
      return await navigator.storage.persist();
    }
  } catch (_) {}
  return false;
}
