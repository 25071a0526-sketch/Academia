import { CalendarDays, Pencil, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { PriorityBadge } from "./PriorityBadge";
import type { Task } from "@/lib/tasks";

export function TaskItem({ task, onToggle, onEdit, onDelete }: {
  task: Task; onToggle: () => void; onEdit: () => void; onDelete: () => void;
}) {
  const overdue = !task.completed && task.due_date !== null && task.due_date < new Date().toISOString().slice(0, 10);
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-2xl border bg-card p-4 transition-shadow hover:shadow-elegant">
      <Checkbox className="mt-1" checked={task.completed} onCheckedChange={onToggle} aria-label={`Mark "${task.title}" as ${task.completed ? "not completed" : "completed"}`} />
      <div className="min-w-0">
        <p className={`truncate font-semibold ${task.completed ? "text-muted-foreground line-through" : ""}`}>{task.title}</p>
        {task.description && <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">{task.description}</p>}
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-secondary px-2 py-0.5 font-medium text-secondary-foreground">{task.category}</span>
          <PriorityBadge priority={task.priority} />
          {task.due_date && (
            <span className={`inline-flex items-center gap-1 ${overdue ? "font-semibold text-destructive" : "text-muted-foreground"}`}>
              <CalendarDays className="size-3" />{overdue ? "Overdue · " : ""}{task.due_date}
            </span>
          )}
        </div>
      </div>
      <div className="flex shrink-0 gap-1">
        <Button size="icon" variant="ghost" onClick={onEdit} aria-label={`Edit ${task.title}`}><Pencil className="size-4" /></Button>
        <Button size="icon" variant="ghost" onClick={onDelete} aria-label={`Delete ${task.title}`}><Trash2 className="size-4 text-destructive" /></Button>
      </div>
    </li>
  );
}
