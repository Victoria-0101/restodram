"use client";
import { useState } from "react";

interface CinemaPlayerProps {
  youtubeId: string;
  artwork: string;
  title: string;
}

export default function CinemaPlayer({ youtubeId, artwork, title }: CinemaPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Extract ID from full URL if needed
  const getID = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : youtubeId;
  };

  const id = getID(youtubeId);

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden group border border-white/10 bg-zinc-900">
      {!isPlaying ? (
        <div 
          className="absolute inset-0 cursor-pointer transition-transform duration-500 hover:scale-105"
          onClick={() => setIsPlaying(true)}
        >
          <img src={artwork} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center shadow-2xl">
              <svg className="w-8 h-8 text-black fill-current" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>
      ) : (
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        ></iframe>
      )}
    </div>
  );
}