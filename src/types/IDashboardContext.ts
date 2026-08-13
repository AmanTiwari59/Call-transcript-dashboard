import React from 'react';
import type { ICallRecord } from './ICallRecord';
import type { IFilterState } from './IFilterState';
import type { ISummaryStats } from './ISummaryStats';
import type { SortFieldEnumType } from '../enums/SortFieldEnum';
import type { SortOrderEnumType } from '../enums/SortOrderEnum';

export interface IDashboardState {
  allCalls: ICallRecord[];
  isLoading: boolean;
  error: string | null;
  filters: IFilterState;
  selectedCallId: string | null;
  availableAgents: string[];
  maxRecordDuration: number;
}

export type DashboardAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: ICallRecord[] }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'SET_FILTERS'; payload: Partial<IFilterState> }
  | { type: 'RESET_FILTERS' }
  | { type: 'SET_SORT'; payload: { field: SortFieldEnumType; order?: SortOrderEnumType } }
  | { type: 'SET_PAGE'; payload: number }
  | { type: 'SET_PAGE_SIZE'; payload: number }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_SELECTED_CALL'; payload: string | null };

export interface IDashboardContextValue {
  state: IDashboardState;
  filteredCalls: ICallRecord[];
  paginatedCalls: ICallRecord[];
  totalPages: number;
  totalFilteredCount: number;
  stats: ISummaryStats;
  selectedCall: ICallRecord | null;
  dispatch: React.Dispatch<DashboardAction>;
  setFilter: <K extends keyof IFilterState>(key: K, value: IFilterState[K]) => void;
  resetAllFilters: () => void;
  handleSort: (field: SortFieldEnumType) => void;
  setSelectedCallId: (id: string | null) => void;
  reloadCalls: () => void;
}
