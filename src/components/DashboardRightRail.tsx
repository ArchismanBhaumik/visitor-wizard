import { ArrowRight, MoreHorizontal, Plus, ShieldCheck } from 'lucide-react';
import { FlowStep } from './FlowStep';

export function DashboardRightRail({ onRegister }: { onRegister: () => void }) {
  return (
    <aside className="right-rail">
      <div className="quick-panel panel">
        <div className="quick-title">
          <div>
            <div className="section-kicker">QUICK ACTION</div>
            <h3>Register a visitor</h3>
          </div>
          <div className="quick-icon">
            <Plus size={18} />
          </div>
        </div>
        <p>Start a new visitor registration in just a few steps.</p>
        <button className="quick-cta" onClick={onRegister}>
          New registration <ArrowRight size={16} />
        </button>
        <div className="quick-meta">
          <span>
            <ShieldCheck size={14} /> Secure & simple
          </span>
          <span>~2 min</span>
        </div>
      </div>
      <div className="flow-panel panel">
        <div className="flow-heading">
          <div>
            <div className="section-kicker">VISIT LIFECYCLE</div>
            <h3>Approval workflow</h3>
          </div>
          <button className="tiny-more">
            <MoreHorizontal size={18} />
          </button>
        </div>
        <div className="flow-list">
          <FlowStep
            number="01"
            title="Pending"
            desc="Awaiting host approval"
            color="amber"
          />
          <div className="flow-connector" />
          <FlowStep
            number="02"
            title="Approved"
            desc="Ready for arrival"
            color="green"
          />
          <div className="flow-connector" />
          <FlowStep
            number="03"
            title="Checked in"
            desc="Visitor is on-site"
            color="blue"
          />
          <div className="flow-connector" />
          <FlowStep
            number="04"
            title="Checked out"
            desc="Visit completed"
            color="gray"
          />
        </div>
        <div className="workflow-note">
          <ShieldCheck size={15} />
          <span>Only valid status transitions are allowed.</span>
        </div>
      </div>
      <div className="tip-card">
        <div className="tip-spark">✳</div>
        <div>
          <strong>Did you know?</strong>
          <p>
            Hosts can approve or reject visitor requests directly from this
            board.
          </p>
        </div>
      </div>
    </aside>
  );
}
