import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const CATEGORIES = ["Homework", "Exam", "Project", "Reading", "Personal"] as const;
export const PRIORITIES = ["low", "medium", "high"] as const;
export type Priority = (typeof PRIORITIES)[number];

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: Priority;
  completed: boolean;
  due_date: string | null;
  created_at: string;
}

export interface TaskInput {
  title: string;
  description: string;
  category: string;
  priority: Priority;
  due_date: string | null;
}

export const tasksQuery = queryOptions({
  queryKey: ["tasks"],
  queryFn: async (): Promise<Task[]> => {
    const { data, error } = await supabase
      .from("tasks")
      .select("id,title,description,category,priority,completed,due_date,created_at")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data as Task[];
  },
});

export const profileQuery = queryOptions({
  queryKey: ["profile"],
  queryFn: async () => {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) return null;
    const { data } = await supabase.from("profiles").select("full_name").eq("id", u.user.id).maybeSingle();
    return { name: data?.full_name || u.user.email || "Student", email: u.user.email ?? "" };
  },
});

export async function createTask(input: TaskInput) {
  const { error } = await supabase.from("tasks").insert(input);
  if (error) throw new Error(error.message);
}
export async function updateTask(id: string, patch: Partial<TaskInput> & { completed?: boolean }) {
  const { error } = await supabase.from("tasks").update(patch).eq("id", id);
  if (error) throw new Error(error.message);
}
export async function deleteTask(id: string) {
  const { error } = await supabase.from("tasks").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export function computeStats(tasks: Task[], today = new Date().toISOString().slice(0, 10)) {
  const completed = tasks.filter((t) => t.completed).length;
  const overdue = tasks.filter((t) => !t.completed && t.due_date !== null && t.due_date < today).length;
  return {
    total: tasks.length,
    completed,
    pending: tasks.length - completed,
    overdue,
    rate: tasks.length ? Math.round((completed / tasks.length) * 100) : 0,
  };
}
