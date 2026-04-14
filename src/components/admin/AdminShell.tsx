"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Clapperboard,
  LayoutDashboard,
  LogOut,
  Map,
  MessageSquare,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/films", label: "Films", icon: Clapperboard },
  { href: "/admin/outreach", label: "Outreach Logs", icon: Map },
  { href: "/admin/bookings", label: "Booking Requests", icon: MessageSquare },
] as const;

export function AdminShell({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 py-6 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="sticky top-6 rounded-3xl border border-white/10 bg-black/40 p-4 backdrop-blur illuminator-ring">
              <div className="px-2 py-2">
                <div className="text-sm font-semibold text-white">
                  RESTODRAM Admin
                </div>
                <div className="mt-1 text-xs text-white/55">
                  Manage content & analytics
                </div>
              </div>

              <nav className="mt-3 grid gap-1">
                {nav.map((item) => {
                  const Icon = item.icon;
                  const active =
                    pathname === item.href ||
                    (item.href !== "/admin" && pathname?.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2 rounded-2xl px-3 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60",
                        active
                          ? "bg-[#D4AF37] text-black"
                          : "text-white/75 hover:bg-white/5 hover:text-white",
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-4 w-4",
                          active ? "text-black" : "text-[#D4AF37]",
                        )}
                      />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={signOut}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white/75 transition hover:bg-white/5 hover:text-white"
              >
                <LogOut className="h-4 w-4 text-[#D4AF37]" />
                Sign out
              </button>
            </div>
          </aside>

          <div className="lg:col-span-9">
            <header className="rounded-3xl border border-white/10 bg-black/40 px-5 py-5 backdrop-blur illuminator-glow sm:px-6">
              <div className="text-sm font-semibold tracking-wide text-[#D4AF37]">
                Dashboard
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-white">
                {title ?? "Overview"}
              </div>
              {subtitle ? (
                <div className="mt-1 text-sm text-white/60">{subtitle}</div>
              ) : null}
            </header>

            <div className="mt-6">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

