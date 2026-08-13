import type { CallOutcomeEnumType } from '../enums/CallOutcomeEnum';

export interface ICallRecord {
  id: string;
  agent: string;
  duration: number; // in seconds
  timestamp: string; // ISO date string
  outcome: CallOutcomeEnumType | string;
  sentiment: number; // -1.0 to 1.0
  transcript: string;
}
