import { describe, it, expect } from "vitest";
import { computeStats, type Task } from "@/lib/tasks";

const t = (completed: boolean, due_date: string | null): Task => ({
  id: Math.random().toString(), title: "x", description: "", category: "Homework",
  priority: "low", completed, due_date, created_at: "",
});

describe("computeStats", () => {
  it("counts completed, pending, overdue and rate", () => {
    const s = computeStats([t(true, null), t(false, "2020-01-01"), t(false, "2999-01-01"), t(true, "2020-01-01")], "2026-01-01");
    expect(s).toEqual({ total: 4, completed: 2, pending: 2, overdue: 1, rate: 50 });
  });
  it("is zero for no tasks", () => {
    expect(computeStats([]).rate).toBe(0);
  });
});
