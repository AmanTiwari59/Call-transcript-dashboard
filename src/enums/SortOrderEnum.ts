export const SortOrderEnum = {
  ASC: 'asc',
  DESC: 'desc'
} as const;

export type SortOrderEnumType = typeof SortOrderEnum[keyof typeof SortOrderEnum];
