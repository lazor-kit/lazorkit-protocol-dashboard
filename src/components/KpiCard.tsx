import type { ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from 'lucide-react';
import type { Delta } from '../app/selectors';

export function KpiCard({
  label,
  value,
  icon: Icon,
  color,
  title,
  delta,
  deltaLabel,
  sub,
}: {
  label: string;
  value: ReactNode;
  icon: LucideIcon;
  color: string;
  title?: string;
  delta?: Delta | null;
  deltaLabel?: string;
  sub?: ReactNode;
}) {
  const TrendIcon = delta?.direction === 'up' ? ArrowUpRight : delta?.direction === 'down' ? ArrowDownRight : null;
  return (
    <article className={`kpiCard metric-${color}`}>
      <div className="kpiHeading">
        <span className="metricIcon"><Icon size={17} aria-hidden="true" /></span>
        <span className="kpiLabel">{label}</span>
      </div>
      <strong className="kpiValue" title={title}>{value}</strong>
      {delta && delta.direction !== 'none' ? (
        <span className="kpiDelta">
          <span className={`trendValue trend-${delta.direction}`}>
            {TrendIcon ? <TrendIcon size={13} aria-hidden="true" /> : null}
            {delta.label}
          </span>
          {deltaLabel}
        </span>
      ) : deltaLabel ? (
        <span className="kpiDelta">{deltaLabel}</span>
      ) : null}
      {sub ? <span className="kpiSub">{sub}</span> : null}
    </article>
  );
}
