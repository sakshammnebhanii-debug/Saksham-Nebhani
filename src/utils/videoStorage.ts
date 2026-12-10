// Native IndexedDB helper to persistently store and retrieve custom video and poster files locally in browser
const DB_NAME = 'cinematic_portfolio_db';
const VIDEO_STORE_NAME = 'stage_videos';
const POSTER_STORE_NAME = 'stage_posters';
const DB_VERSION = 2;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      return reject(new Error('IndexedDB not supported'));
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(VIDEO_STORE_NAME)) {
        db.createObjectStore(VIDEO_STORE_NAME);
      }
      if (!db.objectStoreNames.contains(POSTER_STORE_NAME)) {
        db.createObjectStore(POSTER_STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveStoredVideo(stageId: string, file: Blob): Promise<string> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(VIDEO_STORE_NAME, 'readwrite');
    const store = tx.objectStore(VIDEO_STORE_NAME);
    const putReq = store.put(file, stageId);
    putReq.onsuccess = () => {
      const url = URL.createObjectURL(file);
      resolve(url);
    };
    putReq.onerror = () => reject(putReq.error);
  });
}

export async function getStoredVideoUrl(stageId: string): Promise<string | null> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(VIDEO_STORE_NAME, 'readonly');
      const store = tx.objectStore(VIDEO_STORE_NAME);
      const getReq = store.get(stageId);
      getReq.onsuccess = () => {
        const result = getReq.result;
        if (result instanceof Blob) {
          resolve(URL.createObjectURL(result));
        } else {
          resolve(null);
        }
      };
      getReq.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function saveStoredPoster(stageId: string, file: Blob): Promise<string> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(POSTER_STORE_NAME, 'readwrite');
    const store = tx.objectStore(POSTER_STORE_NAME);
    const putReq = store.put(file, stageId);
    putReq.onsuccess = () => {
      const url = URL.createObjectURL(file);
      resolve(url);
    };
    putReq.onerror = () => reject(putReq.error);
  });
}

export async function getStoredPosterUrl(stageId: string): Promise<string | null> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(POSTER_STORE_NAME, 'readonly');
      const store = tx.objectStore(POSTER_STORE_NAME);
      const getReq = store.get(stageId);
      getReq.onsuccess = () => {
        const result = getReq.result;
        if (result instanceof Blob) {
          resolve(URL.createObjectURL(result));
        } else {
          resolve(null);
        }
      };
      getReq.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function getStoredPosterBlob(stageId: string): Promise<Blob | null> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(POSTER_STORE_NAME, 'readonly');
      const store = tx.objectStore(POSTER_STORE_NAME);
      const getReq = store.get(stageId);
      getReq.onsuccess = () => {
        const result = getReq.result;
        if (result instanceof Blob) {
          resolve(result);
        } else {
          resolve(null);
        }
      };
      getReq.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

