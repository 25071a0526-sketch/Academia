import type { Priority } from "@/lib/tasks";

const styles: Record<Priority, string> = {
  low: "bg-success/15 text-success",
  medium: "bg-warning/20 text-foreground",
  high: "bg-destructive/15 text-destructive",
};
export function PriorityBadge({ priority }: { priority: Priority }) {
  return <span className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${styles[priority]}`}>{priority}</span>;
}
