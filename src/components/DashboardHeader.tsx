import { RefreshCw } from 'lucide-react';
import type { Cluster, DashboardWindow, Freshness } from '../types/dashboard';
import { FRESHNESS_LABELS, FRESHNESS_TONES } from '../app/selectors';
import { formatUtc } from '../lib/format';
import { ClusterSelector } from './ClusterSelector';
import { TimeWindowSelector } from './TimeWindowSelector';
import { Pill } from './ui';

export function DashboardHeader({
  cluster,
  window,
  freshness,
  loading,
  now,
  onCluster,
  onWindow,
  onRefresh,
}: {
  cluster: Cluster;
  window: DashboardWindow;
  freshness: Freshness | null;
  loading: boolean;
  now: number;
  onCluster: (cluster: Cluster) => void;
  onWindow: (window: DashboardWindow) => void;
  onRefresh: () => void;
}) {
  return (
    <header className="dashboardHeader">
      <div>
        <h1>Protocol Dashboard</h1>
        <div className="dashboardMeta">
          <span>Solana · Protocol v1</span>
          <span className="headerDivider" aria-hidden="true" />
          <div className="freshnessLine" aria-live="polite">
            {freshness ? (
              <Pill tone={FRESHNESS_TONES[freshness.state]}>{FRESHNESS_LABELS[freshness.state]}</Pill>
            ) : (
              <Pill tone="neutral">{loading ? 'Checking data status' : 'Data unavailable'}</Pill>
            )}
            {freshness?.completeThrough ? (
              <span>Data through <strong>{formatUtc(freshness.completeThrough, now)}</strong></span>
            ) : null}
          </div>
        </div>
      </div>
      <div className="publicControls">
        <ClusterSelector cluster={cluster} onChange={onCluster} />
        <TimeWindowSelector window={window} onChange={onWindow} />
        <button
          className="iconButton"
          type="button"
          onClick={onRefresh}
          disabled={loading}
          aria-label="Refresh dashboard"
          title="Refresh dashboard"
        >
          <RefreshCw size={16} className={loading ? 'spin' : undefined} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
