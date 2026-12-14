import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, GraduationCap, ListChecks, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StudyFlow — Student Task Manager" },
      { name: "description", content: "Organize homework, exams and projects with priorities, categories and progress stats." },
      { property: "og:title", content: "StudyFlow — Student Task Manager" },
      { property: "og:description", content: "Organize homework, exams and projects with priorities, categories and progress stats." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="flex items-center gap-2 text-lg font-bold"><GraduationCap className="size-6 text-primary" />StudyFlow</span>
        <Button asChild variant="ghost"><Link to="/auth">Sign in</Link></Button>
      </header>
      <main className="mx-auto max-w-6xl px-6 pb-20 pt-12 text-center sm:pt-24">
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
          Stay on top of every <span className="bg-gradient-primary bg-clip-text text-transparent">assignment</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">Track homework, exams and projects in one clean dashboard. Set priorities, sort by category, and watch your progress grow.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild size="lg" className="bg-gradient-primary shadow-elegant"><Link to="/auth">Get started free</Link></Button>
          <Button asChild size="lg" variant="outline"><Link to="/dashboard">Open dashboard</Link></Button>
        </div>
        <div className="mt-20 grid gap-4 text-left sm:grid-cols-3">
          {[
            { icon: ListChecks, t: "Organize tasks", d: "Categories and priorities keep your workload clear." },
            { icon: CheckCircle2, t: "Check things off", d: "Mark tasks done and see what's still pending." },
            { icon: BarChart3, t: "See your progress", d: "Live stats on completion and overdue work." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="rounded-2xl border bg-card p-6">
              <Icon className="size-6 text-primary" />
              <h3 className="mt-3 font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
