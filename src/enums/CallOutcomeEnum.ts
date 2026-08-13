export const CallOutcomeEnum = {
  QUALIFIED: 'qualified',
  CALLBACK: 'callback',
  REJECTED: 'rejected',
  NO_ANSWER: 'no_answer'
} as const;

export type CallOutcomeEnumType = typeof CallOutcomeEnum[keyof typeof CallOutcomeEnum];
