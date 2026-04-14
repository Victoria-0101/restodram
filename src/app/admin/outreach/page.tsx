"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminGate } from "@/components/admin/AdminGate";
import { AdminShell } from "@/components/admin/AdminShell";
import { supabase } from "@/lib/supabase";
import { Plus, Search } from "lucide-react";

type Outreach = {
  id: string;
  location: string;
  type: "village_outreach" | "secondary_school_mission" | "street_crusade";
  souls_won: number;
  date: string;
  gallery_images: string[];
  created_at: string;
};

function typeLabel(t: Outreach["type"]) {
  if (t === "village_outreach") return "Village Outreach";
  if (t === "secondary_school_mission") return "Secondary School Mission";
  return "Street Crusade";
}

export default function AdminOutreachPage() {
  const [rows, setRows] = useState<Outreach[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from("outreach_logs")
      .select("id,location,type,souls_won,date,gallery_images,created_at")
      .order("date", { ascending: false });

    if (error) {
      setError(error.message);
      setRows([]);
      setLoading(false);
      return;
    }
    setRows((data ?? []) as Outreach[]);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => {
      return (
        r.location.toLowerCase().includes(q) ||
        typeLabel(r.type).toLowerCase().includes(q)
      );
    });
  }, [query, rows]);

  async function createSample() {
    setCreating(true);
    setError(null);
    const { error } = await supabase.from("outreach_logs").insert({
      location: "Sample Outreach Location",
      type: "street_crusade",
      souls_won: 45,
      date: new Date().toISOString().slice(0, 10),
      gallery_images: [],
      notes: "Edit this record in Supabase or extend this UI to edit here.",
    });
    if (error) setError(error.message);
    await load();
    setCreating(false);
  }

  return (
    <AdminGate>
      <AdminShell
        title="Outreach Logs"
        subtitle="Track locations, souls won, dates, and galleries."
      >
        <div className="rounded-3xl border border-white/10 bg-black/40 p-5 backdrop-blur illuminator-ring">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search outreaches..."
                className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-white/40 focus:border-[#D4AF37]/50 focus:outline-none"
              />
            </label>

            <button
              type="button"
              onClick={createSample}
              disabled={creating}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-black transition hover:brightness-110 disabled:opacity-70"
            >
              <Plus className="h-4 w-4" />
              {creating ? "Creating…" : "Add sample log"}
            </button>
          </div>

          {error ? (
            <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {error}
            </div>
          ) : null}

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[860px] border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left text-xs font-semibold text-white/55">
                  <th className="px-3 py-2">Location</th>
                  <th className="px-3 py-2">Type</th>
                  <th className="px-3 py-2">Souls Won</th>
                  <th className="px-3 py-2">Date</th>
                  <th className="px-3 py-2">Gallery</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td className="px-3 py-4 text-sm text-white/60" colSpan={5}>
                      Loading…
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td className="px-3 py-4 text-sm text-white/60" colSpan={5}>
                      No outreach logs yet.
                    </td>
                  </tr>
                ) : (
                  filtered.map((r) => (
                    <tr
                      key={r.id}
                      className="rounded-2xl border border-white/10 bg-black/30 text-sm text-white/85"
                    >
                      <td className="px-3 py-3 font-semibold text-white">
                        {r.location}
                      </td>
                      <td className="px-3 py-3 text-white/70">
                        {typeLabel(r.type)}
                      </td>
                      <td className="px-3 py-3">
                        {r.souls_won.toLocaleString()}
                        <span className="text-[#D4AF37]">+</span>
                      </td>
                      <td className="px-3 py-3 text-white/60">
                        {new Date(r.date).toLocaleDateString()}
                      </td>
                      <td className="px-3 py-3 text-white/70">
                        {r.gallery_images?.length ?? 0} items
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 text-xs text-white/45">
            Next: add gallery uploads to Storage + edit/delete actions.
          </div>
        </div>
      </AdminShell>
    </AdminGate>
  );
}

