import React, { createContext, useReducer, useEffect, useMemo, useCallback } from 'react';
import type { IDashboardContextValue } from '../types/IDashboardContext';
import type { IFilterState } from '../types/IFilterState';
import type { SortFieldEnumType } from '../enums/SortFieldEnum';
import { dashboardReducer, initialDashboardState, initialFiltersState } from './DashboardReducer';
import { fetchCallRecords } from '../services/callService';
import { filterCalls, sortCalls, calculateSummaryStats } from '../services/filterService';
import { getInitialFiltersFromUrl, useUrlFilters } from '../hooks/useUrlFilters';

export const DashboardContext = createContext<IDashboardContextValue | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(dashboardReducer, initialDashboardState, (initial) => {
    const filtersFromUrl = getInitialFiltersFromUrl(initialFiltersState);
    return {
      ...initial,
      filters: filtersFromUrl
    };
  });

  useUrlFilters(state.filters);

  const loadCalls = useCallback(async () => {
    dispatch({ type: 'FETCH_START' });
    try {
      const data = await fetchCallRecords();
      dispatch({ type: 'FETCH_SUCCESS', payload: data });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to fetch call records';
      dispatch({ type: 'FETCH_ERROR', payload: msg });
    }
  }, []);

  useEffect(() => {
    loadCalls();
  }, [loadCalls]);

  const filteredCalls = useMemo(() => {
    const filtered = filterCalls(state.allCalls, state.filters);
    return sortCalls(filtered, state.filters.sortBy, state.filters.sortOrder);
  }, [state.allCalls, state.filters]);

  const stats = useMemo(() => {
    return calculateSummaryStats(filteredCalls);
  }, [filteredCalls]);

  const totalFilteredCount = filteredCalls.length;
  const totalPages = Math.max(1, Math.ceil(totalFilteredCount / state.filters.pageSize));

  const paginatedCalls = useMemo(() => {
    const startIndex = (state.filters.page - 1) * state.filters.pageSize;
    return filteredCalls.slice(startIndex, startIndex + state.filters.pageSize);
  }, [filteredCalls, state.filters.page, state.filters.pageSize]);

  const selectedCall = useMemo(() => {
    if (!state.selectedCallId) return null;
    return state.allCalls.find((c) => c.id === state.selectedCallId) || null;
  }, [state.allCalls, state.selectedCallId]);

  const setFilter = useCallback(<K extends keyof IFilterState>(key: K, value: IFilterState[K]) => {
    dispatch({ type: 'SET_FILTERS', payload: { [key]: value } });
  }, []);

  const resetAllFilters = useCallback(() => {
    dispatch({ type: 'RESET_FILTERS' });
  }, []);

  const handleSort = useCallback((field: SortFieldEnumType) => {
    dispatch({ type: 'SET_SORT', payload: { field } });
  }, []);

  const setSelectedCallId = useCallback((id: string | null) => {
    dispatch({ type: 'SET_SELECTED_CALL', payload: id });
  }, []);

  const contextValue: IDashboardContextValue = {
    state,
    filteredCalls,
    paginatedCalls,
    totalPages,
    totalFilteredCount,
    stats,
    selectedCall,
    dispatch,
    setFilter,
    resetAllFilters,
    handleSort,
    setSelectedCallId,
    reloadCalls: loadCalls
  };

  return (
    <DashboardContext.Provider value={contextValue}>
      {children}
    </DashboardContext.Provider>
  );
};
