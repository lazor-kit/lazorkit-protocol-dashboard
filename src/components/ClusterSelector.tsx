import type { Cluster } from '../types/dashboard';

const CLUSTER_OPTIONS: Array<{ id: Cluster; label: string }> = [
  { id: 'mainnet', label: 'Mainnet' },
  { id: 'devnet', label: 'Devnet' },
];

export function ClusterSelector({ cluster, onChange }: { cluster: Cluster; onChange: (cluster: Cluster) => void }) {
  return (
    <fieldset className="segmented">
      <legend className="srOnly">Solana network</legend>
      {CLUSTER_OPTIONS.map((option) => (
        <label key={option.id}>
          <input
            className="srOnly"
            type="radio"
            name="cluster"
            value={option.id}
            checked={cluster === option.id}
            onChange={() => onChange(option.id)}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
