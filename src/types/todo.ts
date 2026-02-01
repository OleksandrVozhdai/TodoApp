export type TodoStatus = 'active' | 'completed' | 'removed' | 'all';


export const Status = {
    ALL: 'all',
    ACTIVE: 'active',
    COMPLETED: 'completed',
    REMOVED: 'removed',
} as const;