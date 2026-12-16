import { ArrowDownLeft, ArrowUpRight, Check, X } from 'lucide-react';
import type { Visit, VisitState } from '../types';

export function VisitActions({
  visit,
  onTransition,
}: {
  visit: Visit;
  onTransition: (visit: Visit, next: VisitState) => void;
}) {
  return (
    <div className="row-actions">
      {visit.state === 'PENDING' && (
        <>
          <button
            className="action-approve"
            onClick={() => onTransition(visit, 'APPROVED')}
            title="Approve visitor"
          >
            <Check size={14} />
          </button>
          <button
            className="action-deny"
            onClick={() => onTransition(visit, 'DENIED')}
            title="Reject visitor"
          >
            <X size={14} />
          </button>
        </>
      )}
      {visit.state === 'APPROVED' && (
        <button
          className="action-checkin"
          onClick={() => onTransition(visit, 'CHECKED_IN')}
        >
          Check in <ArrowUpRight size={12} />
        </button>
      )}
      {visit.state === 'CHECKED_IN' && (
        <button
          className="action-checkout"
          onClick={() => onTransition(visit, 'CHECKED_OUT')}
        >
          Check out <ArrowDownLeft size={12} />
        </button>
      )}
      {(visit.state === 'DENIED' || visit.state === 'CHECKED_OUT') && (
        <span className="no-action">—</span>
      )}
    </div>
  );
}
