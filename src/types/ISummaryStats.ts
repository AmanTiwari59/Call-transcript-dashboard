export interface IOutcomeBreakdown {
  outcome: string;
  count: number;
  percentage: number;
}

export interface ISummaryStats {
  totalCalls: number;
  averageDuration: number;
  outcomeBreakdown: Record<string, number>;
  outcomePercentages: Record<string, number>;
}
