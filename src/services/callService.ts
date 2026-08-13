import type { ICallRecord } from '../types/ICallRecord';

export async function fetchCallRecords(): Promise<ICallRecord[]> {
  try {
    const response = await fetch('/data/calls.json');
    if (!response.ok) {
      throw new Error(`Failed to load call records: ${response.statusText}`);
    }
    const data = await response.json();
    return data as ICallRecord[];
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred while fetching calls.';
    console.error('callService fetch error:', errorMessage);
    throw new Error(errorMessage);
  }
}
