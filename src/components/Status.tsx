import { stateMeta } from '../lib/visitDisplay';
import type { VisitState } from '../types';

export function Status({ state }: { state: VisitState }) {
  return (
    <span className={`status-chip ${stateMeta[state].cls}`}>
      <i />
      {stateMeta[state].label}
    </span>
  );
}
