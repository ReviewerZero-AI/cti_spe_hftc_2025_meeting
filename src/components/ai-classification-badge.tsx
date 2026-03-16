import { Bot, Layers, UserCheck } from "lucide-react";
import type { AIClassification } from "@/lib/spe-types";

interface AIClassificationBadgeProps {
  classification: AIClassification;
  showLabel?: boolean;
}

const CONFIG: Record<
  AIClassification,
  { icon: typeof UserCheck; label: string; className: string }
> = {
  human: {
    icon: UserCheck,
    label: "Human Written",
    className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  },
  ai: {
    icon: Bot,
    label: "AI Assisted",
    className: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
  },
  mixed: {
    icon: Layers,
    label: "Mixed",
    className: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  },
};

export function AIClassificationBadge({
  classification,
  showLabel = false,
}: AIClassificationBadgeProps) {
  const { icon: Icon, label, className } = CONFIG[classification];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${className}`}
      title={label}
      aria-label={label}
    >
      <Icon className="h-3 w-3" aria-hidden />
      {showLabel && label}
    </span>
  );
}
