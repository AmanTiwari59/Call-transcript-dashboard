import type { ICallRecord } from '../types/ICallRecord';
import type { IFilterState } from '../types/IFilterState';
import type { ISummaryStats } from '../types/ISummaryStats';
import { SortFieldEnum, type SortFieldEnumType } from '../enums/SortFieldEnum';
import { SortOrderEnum, type SortOrderEnumType } from '../enums/SortOrderEnum';
import { parseISO, startOfDay, endOfDay } from 'date-fns';

export function filterCalls(calls: ICallRecord[], filters: IFilterState): ICallRecord[] {
  return calls.filter((call) => {
    // 1. Agent Multi-select Filter
    if (filters.agents.length > 0 && !filters.agents.includes(call.agent)) {
      return false;
    }

    // 2. Outcome Multi-select Filter
    if (filters.outcomes.length > 0 && !filters.outcomes.includes(call.outcome)) {
      return false;
    }

    // 3. Duration Range Filter
    if (filters.minDuration !== null && call.duration < filters.minDuration) {
      return false;
    }
    if (filters.maxDuration !== null && call.duration > filters.maxDuration) {
      return false;
    }

    // 4. Date Range Filter
    if (filters.startDate || filters.endDate) {
      try {
        const callDate = parseISO(call.timestamp);
        if (filters.startDate) {
          const start = startOfDay(parseISO(filters.startDate));
          if (callDate < start) return false;
        }
        if (filters.endDate) {
          const end = endOfDay(parseISO(filters.endDate));
          if (callDate > end) return false;
        }
      } catch {
        // Ignore date parsing error
      }
    }

    // 5. Free-text Transcript Search
    if (filters.searchQuery && filters.searchQuery.trim() !== '') {
      const query = filters.searchQuery.toLowerCase().trim();
      const textMatch = call.transcript.toLowerCase().includes(query);
      const agentMatch = call.agent.toLowerCase().includes(query);
      const idMatch = call.id.toLowerCase().includes(query);
      if (!textMatch && !agentMatch && !idMatch) {
        return false;
      }
    }

    return true;
  });
}

export function sortCalls(
  calls: ICallRecord[],
  sortBy: SortFieldEnumType,
  sortOrder: SortOrderEnumType
): ICallRecord[] {
  const sorted = [...calls];
  const multiplier = sortOrder === SortOrderEnum.ASC ? 1 : -1;

  return sorted.sort((a, b) => {
    switch (sortBy) {
      case SortFieldEnum.AGENT:
        return a.agent.localeCompare(b.agent) * multiplier;
      case SortFieldEnum.DURATION:
        return (a.duration - b.duration) * multiplier;
      case SortFieldEnum.TIMESTAMP:
        return (new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()) * multiplier;
      case SortFieldEnum.OUTCOME:
        return a.outcome.localeCompare(b.outcome) * multiplier;
      case SortFieldEnum.SENTIMENT:
        return (a.sentiment - b.sentiment) * multiplier;
      default:
        return 0;
    }
  });
}

export function calculateSummaryStats(filteredCalls: ICallRecord[]): ISummaryStats {
  const totalCalls = filteredCalls.length;
  if (totalCalls === 0) {
    return {
      totalCalls: 0,
      averageDuration: 0,
      outcomeBreakdown: { qualified: 0, callback: 0, rejected: 0, no_answer: 0 },
      outcomePercentages: { qualified: 0, callback: 0, rejected: 0, no_answer: 0 }
    };
  }

  const totalDuration = filteredCalls.reduce((acc, curr) => acc + curr.duration, 0);
  const averageDuration = Math.round(totalDuration / totalCalls);

  const outcomeBreakdown: Record<string, number> = {
    qualified: 0,
    callback: 0,
    rejected: 0,
    no_answer: 0
  };

  filteredCalls.forEach((call) => {
    if (outcomeBreakdown[call.outcome] !== undefined) {
      outcomeBreakdown[call.outcome]++;
    } else {
      outcomeBreakdown[call.outcome] = 1;
    }
  });

  const outcomePercentages: Record<string, number> = {};
  Object.keys(outcomeBreakdown).forEach((key) => {
    outcomePercentages[key] = Math.round((outcomeBreakdown[key] / totalCalls) * 100);
  });

  return {
    totalCalls,
    averageDuration,
    outcomeBreakdown,
    outcomePercentages
  };
}
