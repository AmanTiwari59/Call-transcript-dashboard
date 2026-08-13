import type { IDashboardState, DashboardAction } from '../types/IDashboardContext';
import { SortFieldEnum } from '../enums/SortFieldEnum';
import { SortOrderEnum, type SortOrderEnumType } from '../enums/SortOrderEnum';
import type { IFilterState } from '../types/IFilterState';

export const initialFiltersState: IFilterState = {
  searchQuery: '',
  agents: [],
  outcomes: [],
  startDate: '',
  endDate: '',
  minDuration: null,
  maxDuration: null,
  sortBy: SortFieldEnum.TIMESTAMP,
  sortOrder: SortOrderEnum.DESC,
  page: 1,
  pageSize: 10
};

export const initialDashboardState: IDashboardState = {
  allCalls: [],
  isLoading: true,
  error: null,
  filters: initialFiltersState,
  selectedCallId: null,
  availableAgents: [],
  maxRecordDuration: 1000
};

export function dashboardReducer(
  state: IDashboardState,
  action: DashboardAction
): IDashboardState {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, isLoading: true, error: null };
    case 'FETCH_SUCCESS': {
      const calls = action.payload;
      const agents = Array.from(new Set(calls.map((c) => c.agent))).sort();
      const maxDuration = Math.max(...calls.map((c) => c.duration), 1000);
      return {
        ...state,
        allCalls: calls,
        isLoading: false,
        error: null,
        availableAgents: agents,
        maxRecordDuration: maxDuration
      };
    }
    case 'FETCH_ERROR':
      return { ...state, isLoading: false, error: action.payload };
    case 'SET_FILTERS':
      return {
        ...state,
        filters: {
          ...state.filters,
          ...action.payload,
          page: action.payload.page !== undefined ? action.payload.page : 1
        }
      };
    case 'RESET_FILTERS':
      return {
        ...state,
        filters: {
          ...initialFiltersState,
          pageSize: state.filters.pageSize
        }
      };
    case 'SET_SORT': {
      const { field, order } = action.payload;
      const currentSortBy = state.filters.sortBy;
      const currentSortOrder = state.filters.sortOrder;

      let newOrder: SortOrderEnumType | undefined = order;
      if (!newOrder) {
        if (currentSortBy === field) {
          newOrder = currentSortOrder === SortOrderEnum.ASC ? SortOrderEnum.DESC : SortOrderEnum.ASC;
        } else {
          newOrder = SortOrderEnum.DESC;
        }
      }

      return {
        ...state,
        filters: {
          ...state.filters,
          sortBy: field,
          sortOrder: newOrder,
          page: 1
        }
      };
    }
    case 'SET_PAGE':
      return {
        ...state,
        filters: {
          ...state.filters,
          page: action.payload
        }
      };
    case 'SET_PAGE_SIZE':
      return {
        ...state,
        filters: {
          ...state.filters,
          pageSize: action.payload,
          page: 1
        }
      };
    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        filters: {
          ...state.filters,
          searchQuery: action.payload,
          page: 1
        }
      };
    case 'SET_SELECTED_CALL':
      return {
        ...state,
        selectedCallId: action.payload
      };
    default:
      return state;
  }
}
