import { AlertCircle, AlertTriangle, Info } from "lucide-react";

type Priority = "high" | "medium" | "low";

interface PriorityBadgeProps {
  priority: string;
  showLabel?: boolean;
}

const CONFIG: Record<
  Priority,
  { icon: typeof AlertCircle; label: string; className: string }
> = {
  high: {
    icon: AlertCircle,
    label: "Must address",
    className: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
  },
  medium: {
    icon: AlertTriangle,
    label: "Consider revising",
    className: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  },
  low: {
    icon: Info,
    label: "Optional",
    className: "bg-slate-100 text-slate-700 dark:bg-slate-700/50 dark:text-slate-300",
  },
};

function normalizePriority(priority: string): Priority {
  const p = priority.toLowerCase();
  if (p === "high") return "high";
  if (p === "medium") return "medium";
  return "low";
}

export function PriorityBadge({ priority, showLabel = true }: PriorityBadgeProps) {
  const key = normalizePriority(priority);
  const { icon: Icon, label, className } = CONFIG[key];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${className}`}
      title={`Priority: ${label}`}
      aria-label={`Priority: ${label}`}
    >
      <Icon className="h-3 w-3" aria-hidden />
      {showLabel && label}
    </span>
  );
}
