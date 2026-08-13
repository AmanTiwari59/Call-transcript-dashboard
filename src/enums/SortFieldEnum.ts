export const SortFieldEnum = {
  AGENT: 'agent',
  DURATION: 'duration',
  TIMESTAMP: 'timestamp',
  OUTCOME: 'outcome',
  SENTIMENT: 'sentiment'
} as const;

export type SortFieldEnumType = typeof SortFieldEnum[keyof typeof SortFieldEnum];
