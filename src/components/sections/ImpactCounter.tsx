"use client";

import { useEffect, useMemo, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Globe2, HeartHandshake, Target, Users } from "lucide-react";

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 120, damping: 18, mass: 0.8 });
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);

  useEffect(() => {
    return spring.on("change", (latest) => {
      if (!ref.current) return;
      ref.current.textContent = Math.round(latest).toLocaleString();
    });
  }, [spring]);

  return <span ref={ref}>0</span>;
}

export function ImpactCounter(props?: {
  soulsWon?: number;
  communitiesReached?: number;
}) {
  const soulsWon = props?.soulsWon ?? 12840;
  const communitiesReached = props?.communitiesReached ?? 74;
  const outreachesCompleted = 326;
  const followUpDisciples = 1870;

  const items = useMemo(
    () => [
      {
        label: "Souls Won",
        value: soulsWon,
        icon: Users,
      },
      {
        label: "Communities Reached",
        value: communitiesReached,
        icon: Globe2,
      },
      {
        label: "Outreaches Completed",
        value: outreachesCompleted,
        icon: Target,
      },
      {
        label: "Follow-up Disciples",
        value: followUpDisciples,
        icon: HeartHandshake,
      },
    ],
    [communitiesReached, soulsWon],
  );

  return (
    <section id="impact" className="relative border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-sm font-semibold tracking-wide text-[#D4AF37]">
            Evangelism Analytics
          </div>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Real-time glimpse of Kingdom impact
          </h2>
          <p className="mt-4 text-pretty text-base leading-7 text-white/70">
            From first contact to discipleship follow-up, these numbers represent
            transformed lives across communities.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {items.map((it, idx) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 0.7, ease: "easeOut", delay: idx * 0.06 }}
                className="rounded-3xl border border-white/10 bg-black/40 p-7 backdrop-blur illuminator-glow"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div className="text-sm font-semibold text-white/70">
                      {it.label}
                    </div>
                    <div className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                      <AnimatedNumber value={it.value} />
                      <span className="text-[#D4AF37]">+</span>
                    </div>
                  </div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/25 bg-[#D4AF37]/10 text-[#D4AF37]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-5 text-sm leading-7 text-white/70">
                  Updated as outreach logs and testimonies are recorded.
                </div>
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#D4AF37]"
                    style={{
                      width: `${Math.min(100, 40 + idx * 15)}%`,
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

