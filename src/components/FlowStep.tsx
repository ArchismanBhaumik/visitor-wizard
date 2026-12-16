import { CheckCircle2 } from 'lucide-react';

export function FlowStep({
  number,
  title,
  desc,
  color,
}: {
  number: string;
  title: string;
  desc: string;
  color: string;
}) {
  return (
    <div className="flow-step">
      <div className={`flow-number ${color}`}>{number}</div>
      <div>
        <strong>{title}</strong>
        <span>{desc}</span>
      </div>
      <CheckCircle2 size={15} className="flow-check" />
    </div>
  );
}
