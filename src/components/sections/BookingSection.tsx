"use client";

import { motion } from "framer-motion";
import { CalendarDays, Church, GraduationCap, MapPin, Phone, Send } from "lucide-react";

export function BookingSection() {
  return (
    <section id="booking" className="border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="text-sm font-semibold tracking-wide text-[#D4AF37]">
              Ministry Booking
            </div>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Invite RESTODRAM to your school or church
            </h2>
            <p className="mt-4 text-pretty text-base leading-7 text-white/70">
              Share your event details and our team will contact you promptly to
              plan a spirit-filled ministration.
            </p>

            <div className="mt-6 space-y-3 text-sm text-white/75">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                <CalendarDays className="mt-0.5 h-4 w-4 text-[#D4AF37]" />
                <span>Fast response for confirmed dates and outreach plans.</span>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#D4AF37]" />
                <span>Available for village, school, and city-wide missions.</span>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                <Phone className="mt-0.5 h-4 w-4 text-[#D4AF37]" />
                <span>Direct follow-up for logistics and ministry goals.</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.06 }}
            className="rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur lg:col-span-7 illuminator-glow sm:p-8"
          >
            <form className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm text-white/75">Organization Name</span>
                <input
                  type="text"
                  placeholder="e.g. Grace High School"
                  className="rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#D4AF37]/50 focus:outline-none"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm text-white/75">Contact Person</span>
                <input
                  type="text"
                  placeholder="Full name"
                  className="rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#D4AF37]/50 focus:outline-none"
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm text-white/75">Email Address</span>
                <input
                  type="email"
                  placeholder="name@email.com"
                  className="rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#D4AF37]/50 focus:outline-none"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm text-white/75">Phone Number</span>
                <input
                  type="tel"
                  placeholder="+234..."
                  className="rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#D4AF37]/50 focus:outline-none"
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm text-white/75">Organization Type</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white/80 hover:bg-white/5"
                  >
                    <GraduationCap className="h-4 w-4 text-[#D4AF37]" />
                    School
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white/80 hover:bg-white/5"
                  >
                    <Church className="h-4 w-4 text-[#D4AF37]" />
                    Church
                  </button>
                </div>
              </label>
              <label className="grid gap-2">
                <span className="text-sm text-white/75">Preferred Date</span>
                <input
                  type="date"
                  className="rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-white focus:border-[#D4AF37]/50 focus:outline-none"
                />
              </label>

              <label className="grid gap-2 sm:col-span-2">
                <span className="text-sm text-white/75">Event Location</span>
                <input
                  type="text"
                  placeholder="City, State, Country"
                  className="rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#D4AF37]/50 focus:outline-none"
                />
              </label>

              <label className="grid gap-2 sm:col-span-2">
                <span className="text-sm text-white/75">Ministry Brief</span>
                <textarea
                  rows={5}
                  placeholder="Tell us about your audience, event goals, and expected attendance..."
                  className="resize-none rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#D4AF37]/50 focus:outline-none"
                />
              </label>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-black transition hover:brightness-110"
                >
                  Submit Booking Request
                  <Send className="h-4 w-4" />
                </button>
                <p className="mt-3 text-center text-xs text-white/55">
                  Next step: connect this form to Supabase `booking_requests`.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

