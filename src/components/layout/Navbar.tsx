import Image from "next/image";
import Link from "next/link";
import { Film, Flame, MapPin, Sparkles } from "lucide-react";

const nav = [
  { href: "#film-hub", label: "Film Hub", icon: Film },
  { href: "#outreach", label: "Outreach", icon: MapPin },
  { href: "#impact", label: "Impact", icon: Sparkles },
  { href: "#booking", label: "Book Us", icon: Flame },
] as const;

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-4 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl illuminator-ring">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-xl px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 illuminator-glow sm:h-11 sm:w-11">
                <Image
                  src="/restodram-logo.png"
                  alt="RESTODRAM logo"
                  width={44}
                  height={44}
                  className="h-full w-full object-cover"
                  priority
                />
              </span>
              <span className="text-sm font-semibold tracking-wide text-white">
                RESTODRAM INT&apos;L
              </span>
              <span className="hidden text-sm text-white/60 sm:inline">
                The Illuminator
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {nav.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/80 transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60"
                  >
                    <Icon className="h-4 w-4 text-[#D4AF37]" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <a
              href="#booking"
              className="inline-flex items-center justify-center rounded-xl bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/70"
            >
              Request a Ministration
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

