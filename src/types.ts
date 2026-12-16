export type VisitState = 'PENDING' | 'APPROVED' | 'DENIED' | 'CHECKED_IN' | 'CHECKED_OUT';
export interface Host { id: string; name: string }
export interface Visit { id: string; visitor: { name: string; contact: string }; purpose: string; hostEmployee: string; state: VisitState; createdAt: string }
export interface VisitorDraft { name: string; contact: string; purpose: string; hostEmployee: string }
