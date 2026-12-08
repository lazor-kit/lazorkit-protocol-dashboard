import { Activity, Coins, LockKeyhole, Wallet, WalletCards, WalletMinimal } from 'lucide-react';
import type { DashboardPayload, Lamports } from '../types/dashboard';
import {
  kpiDelta,
  kpisFor,
  previousLabel,
  scopeForVersion,
  stateSummary,
} from '../app/selectors';
import { exactLamports, formatInteger, formatLamports, formatPercent, formatUtc, ratio, toBigInt } from '../lib/format';
import { KpiCard } from './KpiCard';

function Balance({ lamports }: { lamports: Lamports | bigint }) {
  const [amount, unit] = formatLamports(lamports).split(' ');
  return <>{amount} <span className="kpiUnit">{unit}</span></>;
}

export function OverviewKpis({ payload }: { payload: DashboardPayload }) {
  const entry = kpisFor(payload, scopeForVersion(payload.cluster, '1'));

  if (!entry) {
    return (
      <section className="panel" aria-labelledby="overview-heading">
        <p className="emptyLine">No figures for this selection.</p>
      </section>
    );
  }
  const { current, previous } = entry;
  const deltaLabel = payload.window === 'all' ? 'All history' : previous ? previousLabel(payload.window) : undefined;
  const successRate = ratio(current.txsOk, current.txs);
  const protocolErrorRate = ratio(current.failByClass.lazorkit ?? 0, current.txs);
  const passkeyShare = ratio(current.walletsCreatedPasskey, current.walletsCreated);
  const fees = toBigInt(current.feeLamports);
  const averageFee = current.feeEvents > 0 ? fees / BigInt(current.feeEvents) : null;

  return (
    <section className="kpiGrid" aria-labelledby="overview-heading">
      <KpiCard
        label="Transactions"
        icon={Activity}
        color="violet"
        value={formatInteger(current.txs)}
        delta={kpiDelta(current.txs, previous?.txs)}
        deltaLabel={deltaLabel}
        sub={
          <>
            Success {formatPercent(successRate)} · protocol errors {formatPercent(protocolErrorRate)}
          </>
        }
      />
      <KpiCard
        label="Active wallets"
        icon={Wallet}
        color="blue"
        value={formatInteger(current.activeWallets)}
        delta={kpiDelta(current.activeWallets, previous?.activeWallets)}
        deltaLabel={deltaLabel}
        sub="Wallets with a successful action"
      />
      <KpiCard
        label="Wallets created"
        icon={WalletMinimal}
        color="teal"
        value={formatInteger(current.walletsCreated)}
        delta={kpiDelta(current.walletsCreated, previous?.walletsCreated)}
        deltaLabel={deltaLabel}
        sub={<>Passkey share {formatPercent(passkeyShare)}</>}
      />
      <KpiCard
        label="Protocol fees"
        icon={Coins}
        color="amber"
        value={<Balance lamports={current.feeLamports} />}
        title={exactLamports(current.feeLamports)}
        delta={kpiDelta(Number(fees), previous ? Number(toBigInt(previous.feeLamports)) : null)}
        deltaLabel={deltaLabel}
        sub={
          <>
            {formatInteger(current.feeEvents)} fee payments
            {averageFee !== null ? <> · avg {formatLamports(averageFee)}</> : null}
          </>
        }
      />
    </section>
  );
}

export function ChainSnapshot({ payload, now }: { payload: DashboardPayload; now: number }) {
  const state = stateSummary(payload, '1');
  return (
    <section className="dashboardSection" aria-labelledby="snapshot-title">
      <div className="sectionHeading">
        <h2 className="sectionTitle" id="snapshot-title">On-chain snapshot</h2>
        {state.fetchedAt ? <span className="sectionContext">{formatUtc(state.fetchedAt, now)}</span> : null}
      </div>
      <div className="kpiGrid snapshotGrid">
        <KpiCard
          label="Wallets on chain"
          icon={WalletCards}
          color="blue"
          value={state.programs > 0 ? formatInteger(state.wallets) : '–'}
          sub={state.slot ? <>Wallet accounts at slot {formatInteger(state.slot)}</> : 'No snapshot yet'}
        />
        <KpiCard
          label="SOL in vaults"
          icon={LockKeyhole}
          color="violet"
          value={state.programs > 0 ? <Balance lamports={state.vaultLamports} /> : '–'}
          title={exactLamports(state.vaultLamports)}
          sub={state.programs > 0 ? `${formatInteger(state.fundedVaults)} funded wallet vaults · SOL only` : 'No snapshot yet'}
        />
      </div>
    </section>
  );
}
