"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    supabase.auth.getSession().then(({ data }) => {
      if (cancelled) return;
      if (data.session) router.replace("/admin");
    });
    return () => {
      cancelled = true;
    };
  }, [router]);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    router.replace("/admin");
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-md items-center px-4">
        <div className="w-full rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur illuminator-glow sm:p-8">
          <div className="text-sm font-semibold tracking-wide text-[#D4AF37]">
            Admin Access
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white">
            Sign in to RESTODRAM Dashboard
          </h1>
          <p className="mt-2 text-sm leading-6 text-white/65">
            Only admins can manage films, outreaches, and booking requests.
          </p>

          <form onSubmit={signIn} className="mt-6 grid gap-4">
            <label className="grid gap-2">
              <span className="text-sm text-white/75">Email</span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                autoComplete="email"
                className="rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#D4AF37]/50 focus:outline-none"
                placeholder="admin@email.com"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm text-white/75">Password</span>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                required
                autoComplete="current-password"
                className="rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#D4AF37]/50 focus:outline-none"
                placeholder="••••••••"
              />
            </label>

            {error ? (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-xl bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="mt-6 text-xs text-white/50">
            Tip: after you sign up, set your role to <b>admin</b> in{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5">profiles</code>.
          </div>
        </div>
      </div>
    </div>
  );
}

