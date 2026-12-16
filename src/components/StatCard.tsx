import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function StatCard({
  title,
  value,
  change,
  icon,
  tone,
  foot,
}: {
  title: string;
  value: string;
  change: string;
  icon: ReactNode;
  tone: string;
  foot: string;
}) {
  return (
    <div className="stat-card panel">
      <div className="stat-top">
        <span>{title}</span>
        <div className={`stat-icon ${tone}`}>{icon}</div>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-change">
        <span className="change-dot" /> {change}
      </div>
      <div className="stat-bottom">
        <span>{foot}</span>
        <span className="stat-trend">
          <ArrowUpRight size={13} /> Today
        </span>
      </div>
    </div>
  );
}
