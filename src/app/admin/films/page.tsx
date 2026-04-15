"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminGate } from "@/components/admin/AdminGate";
import { AdminShell } from "@/components/admin/AdminShell";
import { supabase } from "@/lib/supabase";
import { Plus, Search } from "lucide-react";

type Film = {
  id: string;
  title: string;
  type: "spirit_filled_movie" | "Drama" | "Outreach";
  category: string | null;
  video_url: string;
  thumbnail: string | null;
  is_published: boolean;
  created_at: string;
};

function typeLabel(t: Film["type"]) {
  return t === "spirit_filled_movie" ? "Spirit-filled Movie" : " Drama" : " Outreach" ;
}

export default function AdminFilmsPage() {
  const [rows, setRows] = useState<Film[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from("films")
      .select("id,title,type,category,video_url,thumbnail,is_published,created_at")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setRows([]);
      setLoading(false);
      return;
    }
    setRows((data ?? []) as Film[]);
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
        r.title.toLowerCase().includes(q) ||
        (r.category ?? "").toLowerCase().includes(q) ||
        typeLabel(r.type).toLowerCase().includes(q)
      );
    });
  }, [query, rows]);

  async function createSample() {
    setCreating(true);
    setError(null);
    const { error } = await supabase.from("films").insert({
      title: "New Film",
      type: "spirit_filled_movie",
      category: "Salvation",
      description: "Edit this in Supabase or extend this UI for full editing.",
      video_url: "https://www.w3schools.com/html/mov_bbb.mp4",
      thumbnail: "/restodram-logo.png",
      is_published: true,
    });
    if (error) setError(error.message);
    await load();
    setCreating(false);
  }

  return (
    <AdminGate>
      <AdminShell title="Films" subtitle="Create and publish Film Hub content.">
        <div className="rounded-3xl border border-white/10 bg-black/40 p-5 backdrop-blur illuminator-ring">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search films..."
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
              {creating ? "Creating…" : "Add sample film"}
            </button>
          </div>

          {error ? (
            <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {error}
            </div>
          ) : null}

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[780px] border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left text-xs font-semibold text-white/55">
                  <th className="px-3 py-2">Title</th>
                  <th className="px-3 py-2">Type</th>
                  <th className="px-3 py-2">Category</th>
                  <th className="px-3 py-2">Published</th>
                  <th className="px-3 py-2">Created</th>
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
                      No films yet.
                    </td>
                  </tr>
                ) : (
                  filtered.map((r) => (
                    <tr
                      key={r.id}
                      className="rounded-2xl border border-white/10 bg-black/30 text-sm text-white/85"
                    >
                      <td className="px-3 py-3 font-semibold text-white">
                        {r.title}
                      </td>
                      <td className="px-3 py-3 text-white/70">
                        {typeLabel(r.type)}
                      </td>
                      <td className="px-3 py-3 text-white/70">
                        {r.category ?? "—"}
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                            r.is_published
                              ? "border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]"
                              : "border-white/15 bg-white/5 text-white/60"
                          }`}
                        >
                          {r.is_published ? "Published" : "Hidden"}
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
            Next: add full create/edit forms + Storage uploads for video/thumbnail.
          </div>
        </div>
      </AdminShell>
    </AdminGate>
  );
}

