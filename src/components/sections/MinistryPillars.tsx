"use client";

import { motion } from "framer-motion";
import { BookOpen, Drama, Globe2 } from "lucide-react";

const pillars = [
  {
    title: "Word",
    icon: BookOpen,
    description:
      "Christ-centered, Scripture-rooted storytelling that points hearts back to truth.",
  },
  {
    title: "Drama",
    icon: Drama,
    description:
      "Cinematic drama and spirit-filled movies crafted with excellence for real transformation.",
  },
  {
    title: "Outreach",
    icon: Globe2,
    description:
      "Village outreaches, school missions, and street crusades—bringing light where it’s needed most.",
  },
] as const;

export function MinistryPillars() {
  return (
    <section className="relative py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(700px 280px at 50% 0%, rgba(212,175,55,0.16), transparent 60%), radial-gradient(700px 280px at 15% 60%, rgba(212,175,55,0.10), transparent 60%), radial-gradient(700px 280px at 85% 60%, rgba(212,175,55,0.10), transparent 60%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="text-sm font-semibold tracking-wide text-[#D4AF37]">
            Ministry Pillars
          </div>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Restoration Drama Ministry is built on three pillars
          </h2>
          <p className="mt-4 text-pretty text-base leading-7 text-white/70">
            We combine the Word with cinematic drama and hands-on outreach—so the
            message lands with clarity, beauty, and power.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, ease: "easeOut", delay: idx * 0.06 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-7 backdrop-blur illuminator-ring"
              >
                <div
                  className="absolute -inset-16 opacity-0 transition duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(340px 240px at 35% 25%, rgba(212,175,55,0.22), transparent 60%), radial-gradient(340px 240px at 70% 90%, rgba(212,175,55,0.12), transparent 60%)",
                  }}
                />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 text-[#D4AF37] illuminator-glow">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/70">
                    {p.description}
                  </p>
                  <div className="mt-6 h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent" />
                  <div className="mt-5 text-sm font-semibold text-[#D4AF37]">
                    Learn more soon
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

