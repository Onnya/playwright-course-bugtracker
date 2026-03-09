export const BUG_STATUSES = [
    'OPEN',
    'IN_PROGRESS',
    'READY_FOR_QA',
    'CLOSED',
] as const;

export type BugStatus = (typeof BUG_STATUSES)[number];
