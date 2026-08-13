import { useEffect, useCallback } from 'react';
import type { IFilterState } from '../types/IFilterState';
import { SortFieldEnum, type SortFieldEnumType } from '../enums/SortFieldEnum';
import { SortOrderEnum, type SortOrderEnumType } from '../enums/SortOrderEnum';

export function getInitialFiltersFromUrl(defaultFilters: IFilterState): IFilterState {
  if (typeof window === 'undefined') return defaultFilters;

  const params = new URLSearchParams(window.location.search);
  const search = params.get('search') ?? defaultFilters.searchQuery;
  const agentsParam = params.get('agents');
  const outcomesParam = params.get('outcomes');
  const startDate = params.get('startDate') ?? defaultFilters.startDate;
  const endDate = params.get('endDate') ?? defaultFilters.endDate;
  const minDurationParam = params.get('minDuration');
  const maxDurationParam = params.get('maxDuration');
  const sortByParam = params.get('sortBy');
  const sortOrderParam = params.get('sortOrder');
  const pageParam = params.get('page');
  const pageSizeParam = params.get('pageSize');

  const agents = agentsParam ? agentsParam.split(',').filter(Boolean) : defaultFilters.agents;
  const outcomes = outcomesParam ? outcomesParam.split(',').filter(Boolean) : defaultFilters.outcomes;
  const minDuration = minDurationParam !== null ? parseInt(minDurationParam, 10) : defaultFilters.minDuration;
  const maxDuration = maxDurationParam !== null ? parseInt(maxDurationParam, 10) : defaultFilters.maxDuration;
  const page = pageParam ? parseInt(pageParam, 10) : defaultFilters.page;
  const pageSize = pageSizeParam ? parseInt(pageSizeParam, 10) : defaultFilters.pageSize;

  const sortByValues = Object.values(SortFieldEnum) as string[];
  const sortBy = sortByValues.includes(sortByParam || '')
    ? (sortByParam as SortFieldEnumType)
    : defaultFilters.sortBy;

  const sortOrderValues = Object.values(SortOrderEnum) as string[];
  const sortOrder = sortOrderValues.includes(sortOrderParam || '')
    ? (sortOrderParam as SortOrderEnumType)
    : defaultFilters.sortOrder;

  return {
    searchQuery: search,
    agents,
    outcomes,
    startDate,
    endDate,
    minDuration: isNaN(minDuration as number) ? null : minDuration,
    maxDuration: isNaN(maxDuration as number) ? null : maxDuration,
    sortBy,
    sortOrder,
    page: isNaN(page) ? 1 : page,
    pageSize: isNaN(pageSize) ? 10 : pageSize
  };
}

export function useUrlFilters(filters: IFilterState) {
  const syncFiltersToUrl = useCallback((currentFilters: IFilterState) => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams();

    if (currentFilters.searchQuery) {
      params.set('search', currentFilters.searchQuery);
    }
    if (currentFilters.agents.length > 0) {
      params.set('agents', currentFilters.agents.join(','));
    }
    if (currentFilters.outcomes.length > 0) {
      params.set('outcomes', currentFilters.outcomes.join(','));
    }
    if (currentFilters.startDate) {
      params.set('startDate', currentFilters.startDate);
    }
    if (currentFilters.endDate) {
      params.set('endDate', currentFilters.endDate);
    }
    if (currentFilters.minDuration !== null) {
      params.set('minDuration', currentFilters.minDuration.toString());
    }
    if (currentFilters.maxDuration !== null) {
      params.set('maxDuration', currentFilters.maxDuration.toString());
    }
    if (currentFilters.sortBy !== SortFieldEnum.TIMESTAMP) {
      params.set('sortBy', currentFilters.sortBy);
    }
    if (currentFilters.sortOrder !== SortOrderEnum.DESC) {
      params.set('sortOrder', currentFilters.sortOrder);
    }
    if (currentFilters.page > 1) {
      params.set('page', currentFilters.page.toString());
    }
    if (currentFilters.pageSize !== 10) {
      params.set('pageSize', currentFilters.pageSize.toString());
    }

    const newSearch = params.toString();
    const newUrl = `${window.location.pathname}${newSearch ? `?${newSearch}` : ''}`;
    
    window.history.replaceState({ ...window.history.state }, '', newUrl);
  }, []);

  useEffect(() => {
    syncFiltersToUrl(filters);
  }, [filters, syncFiltersToUrl]);
}
