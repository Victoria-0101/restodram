"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminGate } from "@/components/admin/AdminGate";
import { AdminShell } from "@/components/admin/AdminShell";
import { supabase } from "@/lib/supabase";
import { Clapperboard, Map, MessageSquare, Sparkles } from "lucide-react";

type FilmRow = { id: string };
type OutreachRow = { id: string; souls_won: number };
type BookingRow = { id: string; status: string };

export default function AdminOverviewPage() {
  const [loading, setLoading] = useState(true);
  const [filmsCount, setFilmsCount] = useState<number>(0);
  const [outreachCount, setOutreachCount] = useState<number>(0);
  const [soulsWonTotal, setSoulsWonTotal] = useState<number>(0);
  const [bookingsNewCount, setBookingsNewCount] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);

      const [filmsRes, outreachRes, bookingsRes] = await Promise.all([
        supabase.from("films").select("id"),
        supabase.from("outreach_logs").select("id, souls_won"),
        supabase.from("booking_requests").select("id, status"),
      ]);

      if (cancelled) return;

      const films = (filmsRes.data ?? []) as FilmRow[];
      const outreach = (outreachRes.data ?? []) as OutreachRow[];
      const bookings = (bookingsRes.data ?? []) as BookingRow[];

      setFilmsCount(films.length);
      setOutreachCount(outreach.length);
      setSoulsWonTotal(outreach.reduce((acc, r) => acc + (r.souls_won ?? 0), 0));
      setBookingsNewCount(bookings.filter((b) => b.status === "new").length);
      setLoading(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const cards = useMemo(
    () => [
      { label: "Films", value: filmsCount, icon: Clapperboard },
      { label: "Outreach Logs", value: outreachCount, icon: Map },
      { label: "Souls Won (total)", value: soulsWonTotal, icon: Sparkles },
      { label: "New Booking Requests", value: bookingsNewCount, icon: MessageSquare },
    ],
    [filmsCount, outreachCount, soulsWonTotal, bookingsNewCount],
  );

  return (
    <AdminGate>
      <AdminShell
        title="Overview"
        subtitle="Quick snapshot of your ministry content and leads."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.label}
                className="rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur illuminator-glow"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div className="text-sm font-semibold text-white/70">
                      {c.label}
                    </div>
                    <div className="mt-2 text-3xl font-semibold tracking-tight text-white">
                      {loading ? "—" : c.value.toLocaleString()}
                      <span className="text-[#D4AF37]">+</span>
                    </div>
                  </div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 text-[#D4AF37]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-4 text-sm text-white/60">
                  {loading ? "Loading…" : "Updated from Supabase."}
                </div>
              </div>
            );
          })}
        </div>
      </AdminShell>
    </AdminGate>
  );
}

