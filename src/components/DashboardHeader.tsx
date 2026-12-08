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
    <>
      <header className="dashboardHero">
        <div className="heroArt" aria-hidden="true">
          <div className="heroOrbit">
            <div className="heroMark">
              <img src="/brand/mark-dark.svg" alt="" className="brandLogoDark" width={92} height={92} />
              <img src="/brand/mark-light.svg" alt="" className="brandLogoLight" width={92} height={92} />
            </div>
          </div>
        </div>
        <div className="heroContent">
          <p className="heroContext">Solana <span aria-hidden="true">/</span> Protocol v1</p>
          <h1>Protocol Dashboard</h1>
          <p className="dashboardIntro">Explore wallet activity, transactions, and fees for LazorKit on Solana.</p>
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
      </header>
      <div className="overviewToolbar">
        <h2 id="overview-heading" className="sectionTitle">Overview</h2>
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
      </div>
    </>
  );
}
