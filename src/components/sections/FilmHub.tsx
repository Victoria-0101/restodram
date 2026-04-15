"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Play, Search, X } from "lucide-react";

type FilmType = "Spirit-filled Movies" | "Drama"  | "Outreach";

type FilmItem = {
  id: string;
  title: string;
  type: FilmType;
  category: string;
  duration: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
};
const films: FilmItem[] = [
    {
      id: "dinah-full-movie",
      title: "DINAH — A Practical and Biblical Life Analysis",
      type: "Spirit-filled Movies",
      category: "Salvation",
      duration: "1h 5m",
      description: "A cinematic redemption story exploring the battle between integrity and worldly influence. After a tragic choice, a young girl finds a new beginning through faith.",
      videoUrl: "https://www.youtube.com/watch?v=H9kG5BGFYq0",
      thumbnail: "https://i.ytimg.com/vi/H9kG5BGFYq0/maxresdefault.jpg"
    },
    {
      id: "edge-effort-that-bleeds",
      title: "EDGE (Effort That Bleeds)",
      type: "Spirit-filled Movies",
      category: "Wisdom & Preparation",
      duration: "3:41",
      description: "A powerful message on why sharpened wisdom saves more time than blunt strength. Retreat is not defeat; it is preparation.",
      videoUrl: "https://www.youtube.com/watch?v=FAcPjmqcWac",
      thumbnail: "https://i.ytimg.com/vi/FAcPjmqcWac/maxresdefault.jpg"
    },
    {
      id: "my-light-restodram",
      title: "MY LIGHT",
      type: "Spirit-filled Movies",
      category: "Spiritual Growth",
      duration: "5:12",
      description: "A profound message on the danger of living outside the Word of God. Alignment with the Word keeps your light burning in a dark world.",
      videoUrl: "https://www.youtube.com/watch?v=lH6rg5KKeTU",
      thumbnail: "https://i.ytimg.com/vi/lH6rg5KKeTU/maxresdefault.jpg"
    },
    {
      id: "outreach-secondary-school",
      title: "Secondary School Outreach",
      type: "Outreach",
      category: "Youth Empowerment",
      duration: "1:43",
      description: "Helping the youth realize their identity in Christ. When you know who you are, you know the kind of friends to keep. Decision decides destiny.",
      videoUrl: "https://www.youtube.com/watch?v=KZ76bzMMM1k",
      thumbnail: "https://i.ytimg.com/vi/KZ76bzMMM1k/maxresdefault.jpg"
    },
    {
      id: "soul-reviving-stage-drama",
      title: "Soul Reviving Stage Drama",
      type: "Drama",
      category: "Spiritual Warfare",
      duration: "15:01",
      description: "A powerful theatrical performance using high-impact acting to convey a message of spiritual revival and divine alignment.",
      videoUrl: "https://www.youtube.com/watch?v=XQAhPdwZIJI",
      thumbnail: "https://i.ytimg.com/vi/XQAhPdwZIJI/maxresdefault.jpg"
    },
    {
      id: "dinah-trailer",
      title: "DINAH (Official Trailer)",
      type: "Drama",
      category: "Drama / Family",
      duration: "0:57",
      description: "A compelling story about choice and identity. 'I will never allow the ugly marriage of my parents to ruin the beauty of my destiny.'",
      videoUrl: "https://www.youtube.com/watch?v=6uPKYietZWc",
      thumbnail: "https://i.ytimg.com/vi/6uPKYietZWc/maxresdefault.jpg"
    }
  ];

const tabs: Array<FilmType | "All"> = [
  "All",
  "Spirit-filled Movies",
  "Drama",
  "Outreach",
];

// Helper to check if URL is YouTube
const isYouTube = (url: string) => url.includes("youtube.com") || url.includes("youtu.be");

// Helper to convert standard YouTube URL to Embed URL
const getYouTubeEmbedUrl = (url: string) => {
  let videoId = "";
  if (url.includes("youtu.be/")) {
    videoId = url.split("youtu.be/")[1]?.split("?")[0];
  } else if (url.includes("watch?v=")) {
    videoId = url.split("v=")[1]?.split("&")[0];
  }
  return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
};

export function FilmHub() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<FilmType | "All">("All");
  const [selectedFilm, setSelectedFilm] = useState< | null>(null);

  const visibleFilms = useMemo(() => {
    return films.filter((film) => {
      const tabMatch = activeTab === "All" || film.type === activeTab;
      const q = query.trim().toLowerCase();
      const searchMatch =
        q.length === 0 ||
        film.title.toLowerCase().includes(q) ||
        film.category.toLowerCase().includes(q) ||
        film.description.toLowerCase().includes(q);
      return tabMatch && searchMatch;
    });
  }, [activeTab, query]);

  return (
    <section id="film-hub" className="border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-sm font-semibold tracking-wide text-[#D4AF37]">
            Cinematic Film Hub
          </div>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          A premium streaming portal for gospel drama
          </h2>
          <p className="mt-4 text-pretty text-base leading-7 text-white/70">
            Browse categories, search content, and preview through an immersive player modal.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex rounded-xl border border-white/10 bg-white/5 p-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-3 py-2 text-sm transition ${
                  activeTab === tab
                    ? "bg-[#D4AF37] text-black"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <label className="relative block w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, category, keyword..."
              className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-white/40 focus:border-[#D4AF37]/50 focus:outline-none"
            />
          </label>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {visibleFilms.map((film, idx) => (
            <motion.button
              key={film.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              onClick={() => setSelectedFilm(film)}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-black/40 text-left backdrop-blur transition hover:border-[#D4AF37]/30"
            >
              <div className="relative h-44 w-full overflow-hidden">
              <div
  className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
  style={{ 
    backgroundImage: `url(${film.thumbnail || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop'})` 
  }}
/>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                <div className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/50 px-2 py-1 text-xs text-white/85">
                  {film.type}
                </div>
                <div className="absolute right-3 top-3 rounded-full bg-[#D4AF37] px-2 py-1 text-xs font-semibold text-black">
                  {film.duration}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-black/50 text-[#D4AF37]">
                    <Play className="ml-0.5 h-5 w-5" />
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-base font-semibold text-white">{film.title}</h3>
                <p className="mt-1 text-sm text-[#D4AF37]">{film.category}</p>
                <p className="mt-2 line-clamp-2 text-sm text-white/65">
                  {film.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {visibleFilms.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-white/20 bg-black/30 p-8 text-center text-white/65">
            No films matched your search. Try another keyword.
          </div>
        ) : null}
      </div>

      {selectedFilm ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_0_36px_rgba(212,175,55,0.2)]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div>
                <div className="text-sm font-semibold text-white">{selectedFilm.title}</div>
                <div className="text-xs text-[#D4AF37]">{selectedFilm.type}</div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFilm(null)}
                className="rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            {/* CONDITIONAL RENDER FOR YOUTUBE VS MP4 */}
            <div className="bg-black p-3">
              {isYouTube(selectedFilm.videoUrl) ? (
                <iframe
                  className="aspect-video w-full rounded-xl border border-white/10 bg-black"
                  src={getYouTubeEmbedUrl(selectedFilm.videoUrl)}
                  title={selectedFilm.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              ) : (
                <video
                  key={selectedFilm.id}
                  controls
                  autoPlay
                  className="aspect-video w-full rounded-xl border border-white/10 bg-black"
                >
                  <source src={selectedFilm.videoUrl} type="video/mp4" />
                </video>
              )}
            </div>

          </div>
        </div>
      ) : null}
    </section>
  );
}