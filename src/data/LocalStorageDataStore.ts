import { emptyAppData, type AppData } from '../types/models';
import type { DataStore } from './DataStore';

const STORAGE_KEY = 'bakewise.app-data.v1';
function isAppData(value: unknown): value is AppData {
  if (!value || typeof value !== 'object') return false;
  const data = value as Partial<AppData>;
  return data.schemaVersion === 1 && Array.isArray(data.ingredients) && Array.isArray(data.recipes) && Array.isArray(data.products) && Array.isArray(data.customers) && Array.isArray(data.orders) && !!data.settings;
}
export class LocalStorageDataStore implements DataStore {
  load(): AppData {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return emptyAppData();
      const parsed: unknown = JSON.parse(stored);
      return isAppData(parsed) ? parsed : emptyAppData();
    } catch { return emptyAppData(); }
  }
  save(data: AppData): void { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
  clear(): void { localStorage.removeItem(STORAGE_KEY); }
}
