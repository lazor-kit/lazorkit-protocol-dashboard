import { Clock3 } from 'lucide-react';
import { useMemo } from 'react';
import type { DashboardPayload } from '../types/dashboard';
import { chartRows, kpisFor, scopeForVersion, type BinSize } from '../app/selectors';
import { formatInteger, formatLamports } from '../lib/format';
import { ChartPanel } from './ChartPanel';

const PER: Record<BinSize, string> = { hour: 'Per hour', day: 'Per day', week: 'Per week', month: 'Per month' };

export function ActivityCharts({ payload }: { payload: DashboardPayload }) {
  const version = '1';
  const txs = useMemo(() => chartRows(payload, 'txs', version), [payload, version]);
  const created = useMemo(() => chartRows(payload, 'walletsCreated', version), [payload, version]);
  const active = useMemo(() => chartRows(payload, 'activeWallets', version), [payload, version]);
  const fees = useMemo(() => chartRows(payload, 'fees', version), [payload, version]);
  const kpis = kpisFor(payload, scopeForVersion(payload.cluster, version))?.current;
  const sum = (rows: typeof txs.rows, key: 'total' | 'failed') => rows.reduce((total, row) => total + row[key], 0);

  return (
    <section className="dashboardSection" aria-labelledby="charts-title">
      <div className="sectionHeading">
        <h2 className="sectionTitle" id="charts-title">Activity over time</h2>
        <span className="sectionContext"><Clock3 size={14} aria-hidden="true" /> All times UTC</span>
      </div>
      <div className="chartsGrid">
        <ChartPanel
          title="Transactions"
          subtitle={PER[txs.size]}
          color="violet"
          rows={txs.rows}
          size={txs.size}
          kind="count"
          showFailed
          summary={`${formatInteger(kpis?.txs ?? sum(txs.rows, 'total'))} total · ${formatInteger(kpis?.txsFailed ?? sum(txs.rows, 'failed'))} failed`}
        />
        <ChartPanel
          title="Active wallets"
          subtitle={`Unique wallets ${PER[active.size].toLowerCase()}`}
          color="blue"
          rows={active.rows}
          size={active.size}
          kind="count"
          variant={payload.window === 'all' ? 'line' : 'bar'}
          summary={`${formatInteger(kpis?.activeWallets ?? 0)} unique in period`}
        />
        <ChartPanel
          title="Wallets created"
          subtitle={PER[created.size]}
          color="teal"
          rows={created.rows}
          size={created.size}
          kind="count"
          summary={`${formatInteger(kpis?.walletsCreated ?? sum(created.rows, 'total'))} created`}
        />
        <ChartPanel
          title="Protocol fees"
          subtitle={`SOL paid to the treasury · ${PER[fees.size].toLowerCase()}`}
          color="amber"
          rows={fees.rows}
          size={fees.size}
          kind="lamports"
          summary={formatLamports(kpis?.feeLamports ?? '0')}
        />
      </div>
    </section>
  );
}
