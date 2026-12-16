import { hosts } from '../store/useVisitorStore';
import type { VisitState } from '../types';

export const stateMeta: Record<VisitState, { label: string; cls: string }> = {
  PENDING: { label: 'Pending', cls: 'pending' },
  APPROVED: { label: 'Approved', cls: 'approved' },
  DENIED: { label: 'Denied', cls: 'denied' },
  CHECKED_IN: { label: 'On premises', cls: 'checked-in' },
  CHECKED_OUT: { label: 'Checked out', cls: 'checked-out' },
};
export const hostName = (id: string) =>
  hosts.find(h => h.id === id)?.name ?? id;
