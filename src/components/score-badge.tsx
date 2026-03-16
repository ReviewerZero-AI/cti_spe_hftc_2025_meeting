/**
 * Color-coded badge for fit scores.
 * Below 60: rose/red, 60–79: amber, 80+: green.
 */
interface ScoreBadgeProps {
  score: number;
  label?: string;
  max?: number;
}

function getScoreStyle(score: number): string {
  if (score < 60) {
    return "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300";
  }
  if (score < 80) {
    return "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300";
  }
  return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300";
}

export function ScoreBadge({ score, label, max = 100 }: ScoreBadgeProps) {
  const style = getScoreStyle(score);
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${style}`}
      title={label ? `${label}: ${score}/${max}` : `${score}/${max}`}
    >
      {score}
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}
