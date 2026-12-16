import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { DashboardHeading } from './components/DashboardHeading';
import { DashboardRightRail } from './components/DashboardRightRail';
import { VisitorActivity } from './components/VisitorActivity';
import { VisitorStats } from './components/VisitorStats';
import { WizardModal } from './components/WizardModal';
import { stateMeta } from './lib/visitDisplay';
import { useVisitorStore } from './store/useVisitorStore';
import type { Visit, VisitState } from './types';

function App() {
  const { visits, setStep, submitVisit, transition } = useVisitorStore();
  const [hostSearch, setHostSearch] = useState('');
  const [toast, setToast] = useState('');
  const [showWizard, setShowWizard] = useState(false);
  const pending = visits.filter(v => v.state === 'PENDING').length;
  const onPremises = visits.filter(v => v.state === 'CHECKED_IN').length;
  const approved = visits.filter(v => v.state === 'APPROVED').length;

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2600);
  };
  const changeState = (visit: Visit, next: VisitState) => {
    if (transition(visit.id, next))
      notify(`${visit.visitor.name} · ${stateMeta[next].label.toLowerCase()}`);
  };
  const finishRegistration = () => {
    submitVisit();
    setShowWizard(false);
    notify('Visitor registered successfully');
  };

  const openRegistration = () => {
    setShowWizard(true);
    setStep(1);
  };

  return (
    <div className="app-shell">
      <main className="main-content">
        <div className="page-wrap">
          <DashboardHeading />
          <VisitorStats
            total={visits.length}
            pending={pending}
            onPremises={onPremises}
            approved={approved}
          />
          <section className="content-grid">
            <VisitorActivity
              visits={visits}
              pending={pending}
              onPremises={onPremises}
              onTransition={changeState}
            />
            <DashboardRightRail onRegister={openRegistration} />
          </section>
          <footer className="footer">
            <span>© 2026 VisitorOS</span>
            <span>
              <span className="footer-dot" /> All systems operational
            </span>
            <span>Made for better workplace experiences</span>
          </footer>
        </div>
      </main>
      {showWizard && (
        <WizardModal
          onClose={() => setShowWizard(false)}
          onSuccess={finishRegistration}
          hostSearch={hostSearch}
          setHostSearch={setHostSearch}
        />
      )}
      {toast && (
        <div className="toast">
          <CheckCircle2 size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
