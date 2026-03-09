import { BugStatus } from './bug-status';

export type BugBase = {
    id: number;
    title: string;
    severity: string;
};

export type BugKanbanItem = BugBase & {
    status: BugStatus;
    blocking: boolean;
};

export type BugDetails = BugKanbanItem & {
    description: string;
    createdAt: Date;
    updatedAt: Date;
};
