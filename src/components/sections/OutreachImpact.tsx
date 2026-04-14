"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Camera,
  Cross,
  MapPin,
  School,
  Users,
} from "lucide-react";

type OutreachType = "Village Outreaches" | "Secondary School Missions" | "Street Crusades";

type OutreachLog = {
  id: string;
  location: string;
  type: OutreachType;
  soulsWon: number;
  date: string; // ISO
  galleryCount: number;
  lat: number;
  lng: number;
};

const typeMeta: Record<
  OutreachType,
  { icon: typeof MapPin; accent: string; glow: string }
> = {
  "Village Outreaches": {
    icon: MapPin,
    accent: "#D4AF37",
    glow: "shadow-[0_0_22px_rgba(212,175,55,0.22)]",
  },
  "Secondary School Missions": {
    icon: School,
    accent: "#D4AF37",
    glow: "shadow-[0_0_22px_rgba(212,175,55,0.22)]",
  },
  "Street Crusades": {
    icon: Cross,
    accent: "#D4AF37",
    glow: "shadow-[0_0_22px_rgba(212,175,55,0.22)]",
  },
};

const sampleLogs: OutreachLog[] = [
  {
    id: "log-1",
    location: "Akure, Nigeria",
    type: "Street Crusades",
    soulsWon: 212,
    date: "2026-02-12",
    galleryCount: 18,
    lat: 7.2526,
    lng: 5.1931,
  },
  {
    id: "log-2",
    location: "Owo (Community Square)",
    type: "Village Outreaches",
    soulsWon: 97,
    date: "2026-01-28",
    galleryCount: 12,
    lat: 7.1962,
    lng: 5.5868,
  },
  {
    id: "log-3",
    location: "Secondary School Mission — Ibadan",
    type: "Secondary School Missions",
    soulsWon: 154,
    date: "2025-12-05",
    galleryCount: 24,
    lat: 7.3775,
    lng: 3.947,
  },
];

const filters: Array<OutreachType | "All"> = [
  "All",
  "Village Outreaches",
  "Secondary School Missions",
  "Street Crusades",
];

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

export function OutreachImpact() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const logs = useMemo(() => {
    return sampleLogs
      .filter((l) => (active === "All" ? true : l.type === active))
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [active]);

  const totals = useMemo(() => {
    const souls = logs.reduce((acc, l) => acc + l.soulsWon, 0);
    const events = logs.length;
    const media = logs.reduce((acc, l) => acc + l.galleryCount, 0);
    return { souls, events, media };
  }, [logs]);

  return (
    <section id="outreach" className="border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-sm font-semibold tracking-wide text-[#D4AF37]">
            Outreach Impact Tracker
          </div>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            From villages to campuses to street crusades
          </h2>
          <p className="mt-4 text-pretty text-base leading-7 text-white/70">
            A living record of where the light went—locations, outcomes, and
            testimony moments. (Supabase-powered logs come next.)
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="inline-flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  active === f
                    ? "border-[#D4AF37]/40 bg-[#D4AF37] text-black"
                    : "border-white/15 bg-black/30 text-white/75 hover:bg-white/5 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Souls Won", value: totals.souls, icon: Users },
              { label: "Outreaches", value: totals.events, icon: MapPin },
              { label: "Gallery", value: totals.media, icon: Camera },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-black/40 px-4 py-4 backdrop-blur illuminator-ring"
                >
                  <div className="flex items-center gap-2 text-xs text-white/60">
                    <Icon className="h-4 w-4 text-[#D4AF37]" />
                    <span>{s.label}</span>
                  </div>
                  <div className="mt-2 text-xl font-semibold text-white">
                    {s.value.toLocaleString()}
                    <span className="text-[#D4AF37]">+</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Map panel */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur lg:col-span-7 illuminator-glow"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <div className="text-sm font-semibold text-white">
                  Outreach Map
                </div>
                <div className="mt-1 text-sm text-white/60">
                  Pins show recent logs (visual placeholder).
                </div>
              </div>
              <div className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-semibold text-[#D4AF37]">
                Live map next
              </div>
            </div>

            <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
              <div
                className="absolute inset-0 opacity-70"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(420px 260px at 25% 25%, rgba(212,175,55,0.18), transparent 60%), radial-gradient(520px 320px at 80% 70%, rgba(212,175,55,0.12), transparent 60%), linear-gradient(to bottom, rgba(255,255,255,0.06), transparent)",
                }}
              />
              <div
                className="absolute inset-0 opacity-60"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />

              {/* Pins (simple normalized positioning) */}
              {logs.map((l) => {
                const meta = typeMeta[l.type];
                const Icon = meta.icon;
                const left = 22 + ((l.lng - 3.5) / (5.9 - 3.5)) * 56; // rough normalize for demo
                const top = 22 + ((7.5 - l.lat) / (7.5 - 7.1)) * 56; // rough normalize for demo
                return (
                  <div
                    key={l.id}
                    className="absolute"
                    style={{
                      left: `${Math.max(6, Math.min(94, left))}%`,
                      top: `${Math.max(8, Math.min(90, top))}%`,
                      transform: "translate(-50%, -70%)",
                    }}
                  >
                    <div
                      className={`relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/70 px-3 py-2 text-xs text-white/85 backdrop-blur ${meta.glow}`}
                    >
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#D4AF37]">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="hidden sm:inline">{l.location}</span>
                      <span className="text-[#D4AF37]">{l.soulsWon}+</span>
                      <span
                        className="absolute left-1/2 top-full -translate-x-1/2"
                        aria-hidden="true"
                      >
                        <span className="block h-2 w-2 rotate-45 border-b border-r border-white/15 bg-black/70" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 text-xs text-white/55">
              When Supabase is connected, this becomes a true geo map (with
              clustering + filters).
            </div>
          </motion.div>

          {/* Logs */}
          <div className="lg:col-span-5">
            <div className="grid gap-4">
              {logs.map((l, idx) => {
                const meta = typeMeta[l.type];
                const Icon = meta.icon;
                return (
                  <motion.div
                    key={l.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{
                      duration: 0.6,
                      ease: "easeOut",
                      delay: idx * 0.04,
                    }}
                    className="rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur illuminator-ring"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 text-[#D4AF37]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span>{l.location}</span>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                          <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 font-semibold text-[#D4AF37]">
                            {l.type}
                          </span>
                          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-white/70">
                            <Calendar className="h-3.5 w-3.5 text-white/55" />
                            {formatDate(l.date)}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-white/60">Souls won</div>
                        <div className="mt-1 text-2xl font-semibold text-white">
                          {l.soulsWon.toLocaleString()}
                          <span className="text-[#D4AF37]">+</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                        <div className="flex items-center gap-2 text-xs text-white/60">
                          <Camera className="h-4 w-4 text-[#D4AF37]" />
                          <span>Gallery</span>
                        </div>
                        <div className="mt-2 text-sm font-semibold text-white">
                          {l.galleryCount} photos
                        </div>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                        <div className="flex items-center gap-2 text-xs text-white/60">
                          <Users className="h-4 w-4 text-[#D4AF37]" />
                          <span>Follow-up</span>
                        </div>
                        <div className="mt-2 text-sm font-semibold text-white">
                          Discipleship teams engaged
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

