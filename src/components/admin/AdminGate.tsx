"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Profile = {
  id: string;
  role: "admin" | "editor" | "viewer";
};

export function AdminGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<
    | { status: "loading" }
    | { status: "allowed"; profile: Profile }
    | { status: "denied" }
  >({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    async function run() {
      const { data: sessionData } = await supabase.auth.getSession();
      const session = sessionData.session;
      if (!session) {
        router.replace("/admin/login");
        return;
      }

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("id, role")
        .eq("id", session.user.id)
        .single();

      if (cancelled) return;

      if (error || !profile) {
        setState({ status: "denied" });
        return;
      }

      if (profile.role !== "admin") {
        setState({ status: "denied" });
        return;
      }

      setState({ status: "allowed", profile });
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (state.status === "loading") {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur illuminator-ring">
          <div className="text-sm font-semibold text-[#D4AF37]">
            Checking access…
          </div>
          <div className="mt-2 text-sm text-white/70">
            Verifying your admin role.
          </div>
        </div>
      </div>
    );
  }

  if (state.status === "denied") {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur illuminator-ring">
          <div className="text-sm font-semibold text-[#D4AF37]">Access denied</div>
          <div className="mt-2 text-sm text-white/70">
            Your account is signed in, but it isn’t marked as an admin in{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5">profiles</code>.
          </div>
          <div className="mt-4 text-sm text-white/70">
            Set your role to <b>admin</b> in Supabase, then refresh this page.
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

