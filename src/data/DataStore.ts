import type { AppData } from '../types/models';

/** Storage boundary: UI code depends on this contract, not on a specific storage provider. */
export interface DataStore {
  load(): AppData;
  save(data: AppData): void;
  clear(): void;
}
