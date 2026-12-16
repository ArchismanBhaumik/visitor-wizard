import { BadgeCheck, Clock3, DoorOpen, Users } from 'lucide-react';
import { StatCard } from './StatCard';

interface VisitorStatsProps {
  total: number;
  pending: number;
  onPremises: number;
  approved: number;
}

export function VisitorStats({
  total,
  pending,
  onPremises,
  approved,
}: VisitorStatsProps) {
  return (
    <section className="stats-grid">
      <StatCard
        title="Total visitors today"
        value={total.toString().padStart(2, '0')}
        change="Across all visit types"
        icon={<Users size={18} />}
        tone="violet"
        foot="Today's activity"
      />
      <StatCard
        title="Awaiting approval"
        value={pending.toString().padStart(2, '0')}
        change="Needs host response"
        icon={<Clock3 size={18} />}
        tone="amber"
        foot="Pending requests"
      />
      <StatCard
        title="Currently on-site"
        value={onPremises.toString().padStart(2, '0')}
        change="Visitors checked in"
        icon={<DoorOpen size={18} />}
        tone="blue"
        foot="Live occupancy"
      />
      <StatCard
        title="Approved visits"
        value={approved.toString().padStart(2, '0')}
        change="Ready for check-in"
        icon={<BadgeCheck size={18} />}
        tone="green"
        foot="Host approved"
      />
    </section>
  );
}
