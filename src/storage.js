// Dual-layer persistent storage (localStorage + IndexedDB + Storage Persistence API)
// v2: Supports multiple independent family member profiles + automatic v1 migration.

const LS_KEY = 'calisthenics_monthly_app_v1';
const IDB_NAME = 'calisthenics_monthly_db';
const IDB_STORE = 'kv';
const IDB_KEY = 'app_store_v1';

export function normalizeStore(raw) {
  if (!raw || typeof raw !== 'object') {
    return {
      version: 2,
      activeProfileId: null,
      profiles: {},
      theme: 'system',
      updatedAt: 0,
      legacyMonths: null,
      legacyIntensity: 'auto'
    };
  }

  // Already v2
  if (raw.profiles && typeof raw.profiles === 'object') {
    const ids = Object.keys(raw.profiles);
    const active = raw.activeProfileId && raw.profiles[raw.activeProfileId]
      ? raw.activeProfileId
      : (ids[0] || null);
    return {
      version: 2,
      activeProfileId: active,
      profiles: raw.profiles,
      theme: raw.theme || 'system',
      updatedAt: raw.updatedAt || 0,
      legacyMonths: raw.legacyMonths || null,
      legacyIntensity: raw.legacyIntensity || 'auto'
    };
  }

  // Legacy v1 store detected (had top-level months without profiles)
  const hasLegacyData = raw.months && Object.keys(raw.months).some((mk) => {
    const m = raw.months[mk];
    const hasDays = m && m.completedDays && Object.values(m.completedDays).some(Boolean);
    const hasSteps = m && m.checkedSteps && Object.keys(m.checkedSteps).length > 0;
    return hasDays || hasSteps;
  });

  return {
    version: 2,
    activeProfileId: null,
    profiles: {},
    theme: raw.theme || 'system',
    updatedAt: raw.updatedAt || 0,
    legacyMonths: hasLegacyData ? raw.months : null,
    legacyIntensity: raw.intensity || 'auto'
  };
}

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
      return normalizeStore(JSON.parse(raw));
    }
  } catch (_) {}
  return normalizeStore(null);
}

export async function loadFromIndexedDb() {
  try {
    const db = await openDb();
    const res = await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
    return res ? normalizeStore(res) : null;
  } catch (_) {
    return null;
  }
}

export function saveDual(data) {
  const payload = {
    version: 2,
    activeProfileId: data.activeProfileId || null,
    profiles: data.profiles || {},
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

export async function clearAllStorage() {
  try {
    localStorage.removeItem(LS_KEY);
  } catch (_) {}
  try {
    const db = await openDb();
    await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch (_) {}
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
