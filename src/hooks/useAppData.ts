import { useCallback, useEffect, useState } from 'react';
import type { AppData } from '../types/models';
import { LocalStorageDataStore } from '../data/LocalStorageDataStore';
const store = new LocalStorageDataStore();
export function useAppData() {
  const [data, setData] = useState<AppData>(() => store.load());
  const [storageError, setStorageError] = useState('');
  useEffect(() => {
    try { store.save(data); setStorageError(''); }
    catch { setStorageError('Your browser could not save this change. Check available storage and try again.'); }
  }, [data]);
  const update = useCallback((change: (current: AppData) => AppData) => setData(current => change(current)), []);
  return { data, update, storageError, replaceData: setData };
}
