import { create } from 'zustand';
import type { Visit, VisitState, VisitorDraft } from '../types';
import { seedVisits } from './mockVisitorData';

export { hosts } from './mockVisitorData';

interface VisitorStore {
  visits: Visit[];
  draft: VisitorDraft;
  step: number;

  setDraft: (patch: Partial<VisitorDraft>) => void;
  setStep: (step: number) => void;
  resetDraft: () => void;
  submitVisit: () => void;
  transition: (id: string, nextState: VisitState) => boolean;
}

const initialWizardState = {
  draft: {
    name: '',
    contact: '',
    purpose: '',
    hostEmployee: '',
  },
  step: 1,
} satisfies Pick<VisitorStore, 'draft' | 'step'>;

const allowedTransitions: Record<VisitState, VisitState[]> = {
  PENDING: ['APPROVED', 'DENIED'],
  APPROVED: ['CHECKED_IN'],
  DENIED: [],
  CHECKED_IN: ['CHECKED_OUT'],
  CHECKED_OUT: [],
};

export const useVisitorStore = create<VisitorStore>()((set, get) => ({
  visits: seedVisits,
  ...initialWizardState,

  setDraft: patch =>
    set(({ draft }) => ({
      draft: { ...draft, ...patch },
    })),

  setStep: step => set({ step }),

  resetDraft: () => set(initialWizardState),

  submitVisit: () =>
    set(({ draft, visits }) => {
      const nextVisitNumber = Math.max(
        3301,
        ...visits.map(visit => Number(visit.id.replace('V-', '')) + 1),
      );
      const newVisit: Visit = {
        id: `V-${nextVisitNumber}`,
        visitor: {
          name: draft.name.trim(),
          contact: draft.contact.trim(),
        },
        purpose: draft.purpose,
        hostEmployee: draft.hostEmployee,
        state: 'PENDING',
        createdAt: new Date().toISOString(),
      };

      return {
        visits: [newVisit, ...visits],
        ...initialWizardState,
      };
    }),

  transition: (id, nextState) => {
    const visit = get().visits.find(visit => visit.id === id);
    if (!visit || !allowedTransitions[visit.state].includes(nextState)) {
      return false;
    }

    set(({ visits }) => ({
      visits: visits.map(visit =>
        visit.id === id ? { ...visit, state: nextState } : visit,
      ),
    }));
    return true;
  },
}));
