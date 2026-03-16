import { ShieldAlert, ShieldCheck } from "lucide-react";

interface PlagiarismBadgeProps {
  detected: boolean;
  percentPlagiarized?: number;
  showLabel?: boolean;
}

export function PlagiarismBadge({
  detected,
  percentPlagiarized = 0,
  showLabel = true,
}: PlagiarismBadgeProps) {
  if (detected) {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-xs font-medium text-rose-800 dark:bg-rose-900/40 dark:text-rose-300"
        title={`Plagiarism detected: ${percentPlagiarized}%`}
        aria-label={`Plagiarism detected: ${percentPlagiarized}%`}
      >
        <ShieldAlert className="h-3 w-3" aria-hidden />
        {showLabel && "Detected"}
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
      title="No plagiarism detected"
      aria-label="No plagiarism detected"
    >
      <ShieldCheck className="h-3 w-3" aria-hidden />
      {showLabel && "Clear"}
    </span>
  );
}
