"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      // 1. Send Email via Formspree
      const response = await fetch("https://formspree.io/f/xzdyddab", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setIsSuccess(true);

        // 2. Prepare WhatsApp Data
        const name = formData.get("name");
        const purpose = formData.get("purpose");
        const message = formData.get("message");

        const whatsappText = `*New Restodram Inquiry*%0A%0A*Name:* ${name}%0A*Purpose:* ${purpose}%0A*Message:* ${message}`;
        const whatsappUrl = `https://wa.me/2347030838269?text=${whatsappText}`;

        // 3. Success Feedback & Redirect
        setTimeout(() => {
          window.open(whatsappUrl, "_blank");
          form.reset();
          setIsSuccess(false);
          setIsSubmitting(false);
        }, 2000);
      }
    } catch (error) {
      console.error("Submission error", error);
      setIsSubmitting(false);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="relative border-t border-white/10 py-24 bg-black overflow-hidden">
      {/* Visual background glow */}
      <div className="absolute inset-0 z-0 opacity-20" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Text & Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Get in Touch</h2>
            <p className="mt-4 text-lg text-white/70">
              Partner with us, share a testimony, or invite the ministry to your city. We are ready to bring the Light
              together.
            </p>

            <div className="mt-10 space-y-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-white/50 uppercase tracking-widest font-semibold">Call / WhatsApp</p>
                  <a href="tel:+2347030838269" className="text-white hover:text-[#D4AF37] transition text-lg">
                    07030838269
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-white/50 uppercase tracking-widest font-semibold">Email</p>
                  <a href="mailto:restodram@gmail.com" className="text-white hover:text-[#D4AF37] transition text-lg">
                    restodram@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-white/50 uppercase tracking-widest font-semibold">Location</p>
                  <p className="text-white text-lg">Osun, Nigeria</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <input
                  name="name"
                  required
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-white/10 bg-black/40 p-4 text-white focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition"
                />
                <input
                  name="email"
                  required
                  type="email"
                  placeholder="Email"
                  className="w-full rounded-xl border border-white/10 bg-black/40 p-4 text-white focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition"
                />
              </div>
              <select
                name="purpose"
                required
                className="w-full rounded-xl border border-white/10 bg-black/40 p-4 text-white/70 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition appearance-none"
              >
                <option value="">Select Purpose</option>
                <option value="Ministration/Booking">Ministration/Booking</option>
                <option value="Testimony">Testimony</option>
                <option value="Counseling/Prayer">Counseling/Prayer</option>
              </select>
              <textarea
                name="message"
                required
                placeholder="How can we help you?"
                rows={4}
                className="w-full rounded-xl border border-white/10 bg-black/40 p-4 text-white focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition resize-none"
              ></textarea>
              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] py-4 font-bold text-black transition hover:brightness-110 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSuccess ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    Sent! Opening WhatsApp...
                  </>
                ) : isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}