"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminGate } from "@/components/admin/AdminGate";
import { AdminShell } from "@/components/admin/AdminShell";
import { supabase } from "@/lib/supabase";
import { Search } from "lucide-react";

type Booking = {
  id: string;
  organization_name: string;
  contact_person: string;
  email: string | null;
  phone: string | null;
  organization_type: "school" | "church" | "other";
  preferred_date: string | null;
  event_location: string | null;
  status: "new" | "contacted" | "scheduled" | "closed";
  created_at: string;
};

const statusOrder: Record<Booking["status"], number> = {
  new: 0,
  contacted: 1,
  scheduled: 2,
  closed: 3,
};

export default function AdminBookingsPage() {
  const [rows, setRows] = useState<Booking[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from("booking_requests")
      .select(
        "id,organization_name,contact_person,email,phone,organization_type,preferred_date,event_location,status,created_at",
      )
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setRows([]);
      setLoading(false);
      return;
    }
    setRows((data ?? []) as Booking[]);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = !q
      ? rows
      : rows.filter((r) => {
          return (
            r.organization_name.toLowerCase().includes(q) ||
            r.contact_person.toLowerCase().includes(q) ||
            (r.event_location ?? "").toLowerCase().includes(q) ||
            r.status.toLowerCase().includes(q)
          );
        });
    return [...base].sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
  }, [query, rows]);

  return (
    <AdminGate>
      <AdminShell
        title="Booking Requests"
        subtitle="Inbound leads from the Book Us form."
      >
        <div className="rounded-3xl border border-white/10 bg-black/40 p-5 backdrop-blur illuminator-ring">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search requests..."
                className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-white/40 focus:border-[#D4AF37]/50 focus:outline-none"
              />
            </label>
            <div className="text-xs text-white/55">
              {loading ? "Loading…" : `${filtered.length} requests`}
            </div>
          </div>

          {error ? (
            <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {error}
            </div>
          ) : null}

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[980px] border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left text-xs font-semibold text-white/55">
                  <th className="px-3 py-2">Organization</th>
                  <th className="px-3 py-2">Contact</th>
                  <th className="px-3 py-2">Type</th>
                  <th className="px-3 py-2">Location</th>
                  <th className="px-3 py-2">Preferred date</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Received</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td className="px-3 py-4 text-sm text-white/60" colSpan={7}>
                      Loading…
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td className="px-3 py-4 text-sm text-white/60" colSpan={7}>
                      No booking requests yet.
                    </td>
                  </tr>
                ) : (
                  filtered.map((r) => (
                    <tr
                      key={r.id}
                      className="rounded-2xl border border-white/10 bg-black/30 text-sm text-white/85"
                    >
                      <td className="px-3 py-3 font-semibold text-white">
                        {r.organization_name}
                      </td>
                      <td className="px-3 py-3 text-white/70">
                        <div>{r.contact_person}</div>
                        <div className="text-xs text-white/55">
                          {r.email ?? "—"} · {r.phone ?? "—"}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-white/70">
                        {r.organization_type}
                      </td>
                      <td className="px-3 py-3 text-white/70">
                        {r.event_location ?? "—"}
                      </td>
                      <td className="px-3 py-3 text-white/60">
                        {r.preferred_date
                          ? new Date(r.preferred_date).toLocaleDateString()
                          : "—"}
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                            r.status === "new"
                              ? "border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]"
                              : "border-white/15 bg-white/5 text-white/60"
                          }`}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-white/60">
                        {new Date(r.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 text-xs text-white/45">
            Next: add status update + internal notes for follow-up workflow.
          </div>
        </div>
      </AdminShell>
    </AdminGate>
  );
}

