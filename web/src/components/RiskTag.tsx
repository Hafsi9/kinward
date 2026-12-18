import type { Risk } from '../data/types';

const labels: Record<Risk, string> = {
  steady: 'Steady',
  watch: 'Watch',
  atrisk: 'At risk',
  danger: 'Danger',
  new: 'New',
};

// The coloured tag used everywhere for risk level.
export function RiskTag({ risk }: { risk: Risk }) {
  return <span className={`tag tag-${risk}`}>{labels[risk]}</span>;
}

export const riskLabel = (r: Risk) => labels[r];
