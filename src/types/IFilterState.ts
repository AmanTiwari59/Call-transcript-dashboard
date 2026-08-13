import type { SortFieldEnumType } from '../enums/SortFieldEnum';
import type { SortOrderEnumType } from '../enums/SortOrderEnum';

export interface IFilterState {
  searchQuery: string;
  agents: string[];
  outcomes: string[];
  startDate: string;
  endDate: string;
  minDuration: number | null;
  maxDuration: number | null;
  sortBy: SortFieldEnumType;
  sortOrder: SortOrderEnumType;
  page: number;
  pageSize: number;
}
