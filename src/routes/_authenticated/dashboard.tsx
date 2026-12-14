import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { AlertTriangle, CheckCircle2, Clock, ListTodo, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { StatCard } from "@/components/tasks/StatCard";
import { TaskItem } from "@/components/tasks/TaskItem";
import { TaskFormDialog } from "@/components/tasks/TaskFormDialog";
import { CATEGORIES, PRIORITIES, computeStats, createTask, deleteTask, profileQuery, tasksQuery, updateTask, type Task, type TaskInput } from "@/lib/tasks";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — StudyFlow" },
      { name: "description", content: "Your tasks, progress and deadlines." },
      { property: "og:title", content: "Dashboard — StudyFlow" },
      { property: "og:description", content: "Your tasks, progress and deadlines." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const qc = useQueryClient();
  const { data: tasks, isPending, error, refetch } = useQuery(tasksQuery);
  const { data: profile } = useQuery(profileQuery);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [toDelete, setToDelete] = useState<Task | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [priority, setPriority] = useState("all");

  const invalidate = () => qc.invalidateQueries({ queryKey: tasksQuery.queryKey });
  const onErr = (e: Error) => toast.error(e.message || "Something went wrong");

  const save = useMutation({
    mutationFn: (input: TaskInput) => (editing ? updateTask(editing.id, input) : createTask(input)),
    onSuccess: () => { toast.success(editing ? "Task updated" : "Task added"); setFormOpen(false); invalidate(); },
    onError: onErr,
  });
  const toggle = useMutation({
    mutationFn: (t: Task) => updateTask(t.id, { completed: !t.completed }),
    onMutate: async (t) => {
      await qc.cancelQueries({ queryKey: tasksQuery.queryKey });
      qc.setQueryData<Task[]>(tasksQuery.queryKey, (old) => old?.map((x) => (x.id === t.id ? { ...x, completed: !x.completed } : x)));
    },
    onError: onErr,
    onSettled: invalidate,
  });
  const remove = useMutation({
    mutationFn: (t: Task) => deleteTask(t.id),
    onSuccess: () => { toast.success("Task deleted"); setToDelete(null); invalidate(); },
    onError: onErr,
  });

  const stats = computeStats(tasks ?? []);
  const filtered = useMemo(() => (tasks ?? []).filter((t) =>
    (status === "all" || (status === "done") === t.completed) &&
    (category === "all" || t.category === category) &&
    (priority === "all" || t.priority === priority) &&
    t.title.toLowerCase().includes(search.toLowerCase())), [tasks, status, category, priority, search]);

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">Welcome back</p>
          <h1 className="truncate text-2xl font-bold tracking-tight sm:text-3xl">{profile?.name ?? "Student"}</h1>
        </div>
        <Button className="bg-gradient-primary shadow-elegant" onClick={() => { setEditing(null); setFormOpen(true); }}><Plus className="size-4" />New task</Button>
      </div>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total tasks" value={stats.total} icon={ListTodo} tone="bg-primary/10 text-primary" />
        <StatCard label="Completed" value={stats.completed} icon={CheckCircle2} tone="bg-success/15 text-success" />
        <StatCard label="Pending" value={stats.pending} icon={Clock} tone="bg-warning/20 text-foreground" />
        <StatCard label="Overdue" value={stats.overdue} icon={AlertTriangle} tone="bg-destructive/10 text-destructive" />
      </section>

      <section className="rounded-2xl border bg-card p-5">
        <div className="flex items-center justify-between text-sm"><span className="font-medium">Overall progress</span><span className="font-semibold text-primary">{stats.rate}%</span></div>
        <Progress value={stats.rate} className="mt-3" />
      </section>

      <section className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto_auto]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search tasks…" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search tasks" />
          </div>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger aria-label="Filter by status" className="sm:w-36"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">All status</SelectItem><SelectItem value="pending">Pending</SelectItem><SelectItem value="done">Completed</SelectItem></SelectContent>
          </Select>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger aria-label="Filter by category" className="sm:w-40"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">All categories</SelectItem>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
          </Select>
          <Select value={priority} onValueChange={setPriority}>
            <SelectTrigger aria-label="Filter by priority" className="sm:w-36"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="all">All priorities</SelectItem>{PRIORITIES.map((p) => <SelectItem key={p} value={p} className="capitalize">{p}</SelectItem>)}</SelectContent>
          </Select>
        </div>

        {isPending ? (
          <div className="space-y-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-24 rounded-2xl" />)}</div>
        ) : error ? (
          <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6 text-center">
            <p className="font-medium text-destructive">Couldn't load your tasks.</p>
            <Button variant="outline" className="mt-3" onClick={() => refetch()}>Try again</Button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed p-10 text-center">
            <ListTodo className="mx-auto size-8 text-muted-foreground" />
            <p className="mt-3 font-medium">{tasks.length === 0 ? "No tasks yet" : "No tasks match your filters"}</p>
            {tasks.length === 0 && <p className="text-sm text-muted-foreground">Add your first task to get started.</p>}
          </div>
        ) : (
          <ul className="space-y-3">
            {filtered.map((t) => (
              <TaskItem key={t.id} task={t} onToggle={() => toggle.mutate(t)} onEdit={() => { setEditing(t); setFormOpen(true); }} onDelete={() => setToDelete(t)} />
            ))}
          </ul>
        )}
      </section>

      <TaskFormDialog open={formOpen} onOpenChange={setFormOpen} task={editing} onSubmit={(i) => save.mutate(i)} saving={save.isPending} />
      <AlertDialog open={toDelete !== null} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this task?</AlertDialogTitle>
            <AlertDialogDescription>"{toDelete?.title}" will be permanently removed.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={(e) => { e.preventDefault(); if (toDelete) remove.mutate(toDelete); }} disabled={remove.isPending}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
