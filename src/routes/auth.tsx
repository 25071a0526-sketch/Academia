import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { GraduationCap, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — StudyFlow" },
      { name: "description", content: "Sign in or create your StudyFlow student account." },
      { property: "og:title", content: "Sign in — StudyFlow" },
      { property: "og:description", content: "Sign in or create your StudyFlow student account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function signIn(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setLoading(true); setError("");
    const { error } = await supabase.auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
    setLoading(false);
    if (error) return setError(error.message);
    navigate({ to: "/dashboard" });
  }

  async function signUp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const password = String(f.get("password"));
    if (password.length < 6) return setError("Password must be at least 6 characters");
    setLoading(true); setError(""); setNotice("");
    const { data, error } = await supabase.auth.signUp({
      email: String(f.get("email")), password,
      options: { emailRedirectTo: window.location.origin, data: { full_name: String(f.get("name")).trim() } },
    });
    setLoading(false);
    if (error) return setError(error.message);
    if (data.session) navigate({ to: "/dashboard" });
    else setNotice("Check your email to confirm your account, then sign in.");
  }

  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2 text-xl font-bold"><GraduationCap className="size-7 text-primary" />StudyFlow</Link>
        <div className="rounded-2xl border bg-card p-6 shadow-elegant">
          <Tabs defaultValue="login" onValueChange={() => { setError(""); setNotice(""); }}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>
            {error && <p role="alert" className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
            {notice && <p className="mt-4 rounded-lg bg-success/10 p-3 text-sm text-success">{notice}</p>}
            <TabsContent value="login">
              <form onSubmit={signIn} className="mt-4 space-y-4">
                <div className="space-y-1.5"><Label htmlFor="li-email">Email</Label><Input id="li-email" name="email" type="email" required /></div>
                <div className="space-y-1.5"><Label htmlFor="li-pw">Password</Label><Input id="li-pw" name="password" type="password" required /></div>
                <Button className="w-full" disabled={loading}>{loading && <Loader2 className="size-4 animate-spin" />}Sign in</Button>
              </form>
            </TabsContent>
            <TabsContent value="register">
              <form onSubmit={signUp} className="mt-4 space-y-4">
                <div className="space-y-1.5"><Label htmlFor="re-name">Full name</Label><Input id="re-name" name="name" required maxLength={100} /></div>
                <div className="space-y-1.5"><Label htmlFor="re-email">Email</Label><Input id="re-email" name="email" type="email" required /></div>
                <div className="space-y-1.5"><Label htmlFor="re-pw">Password</Label><Input id="re-pw" name="password" type="password" required /></div>
                <Button className="w-full" disabled={loading}>{loading && <Loader2 className="size-4 animate-spin" />}Create account</Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
