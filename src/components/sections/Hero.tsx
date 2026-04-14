"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden pt-28">
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25"
        aria-hidden="true"
      >
        <Image
          src="/restodram-logo.png"
          alt=""
          width={820}
          height={820}
          className="h-auto w-[85vw] max-w-[760px] object-contain"
          priority
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(900px 420px at 20% 18%, rgba(212,175,55,0.22), transparent 55%), radial-gradient(800px 420px at 78% 22%, rgba(212,175,55,0.16), transparent 55%), linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.92) 55%, #000 100%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-black/40 px-4 py-2 text-sm text-white/80 backdrop-blur illuminator-ring"
            >
              <Sparkles className="h-4 w-4 text-[#D4AF37]" />
              <span className="font-medium text-white/90">
                Bringing Light to a dark generation
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.06 }}
              className="mt-6 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              RESTORATION DRAMA MINISTRY
              <span className="block text-[#D4AF37] [text-shadow:0_0_24px_rgba(212,175,55,0.22)]">
                (RESTODRAM INT&apos;L)
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.12 }}
              className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-white/75"
            >
              Spirit-filled movies, street drama skits, and outreach missions that
              turn hearts to Christ—through the Word, Drama, and Outreach.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.18 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#film-hub"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-black transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/70"
              >
                <Play className="h-4 w-4" />
                Watch the Film Hub
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-black/40 px-5 py-3 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60 illuminator-ring"
              >
                Invite us to minister
                <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.25 }}
              className="mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3"
            >
              {[
                { label: "Spirit-filled Movies", value: "Cinematic" },
                { label: "Street Drama Skits", value: "Evangelism" },
                { label: "Outreach Missions", value: "Impact" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-black/40 px-4 py-4 backdrop-blur illuminator-ring"
                >
                  <div className="text-sm font-semibold text-white">
                    {item.value}
                  </div>
                  <div className="mt-1 text-sm text-white/60">{item.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.05 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur illuminator-glow"
            >
              <div
                className="absolute -inset-24 opacity-60"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(380px 260px at 30% 20%, rgba(212,175,55,0.24), transparent 60%), radial-gradient(380px 260px at 70% 80%, rgba(212,175,55,0.16), transparent 60%)",
                }}
              />

              <div className="relative">
                <div className="text-sm font-semibold tracking-wide text-[#D4AF37]">
                  Mission Statement
                </div>
                <p className="mt-3 text-pretty text-lg leading-8 text-white/85">
                  “Bringing Light to a dark generation through Word, Drama, and
                  Outreach.”
                </p>
                <div className="mt-6 h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent" />
                <div className="mt-6 space-y-3 text-sm text-white/70">
                  <div className="flex items-start gap-3">
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_18px_rgba(212,175,55,0.4)]" />
                    <span>
                      A premium, story-driven ministry brand built for screens,
                      stages, and streets.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_18px_rgba(212,175,55,0.4)]" />
                    <span>
                      Designed for conversion: film discovery, outreach
                      highlights, and fast booking.
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

