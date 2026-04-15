import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RESTODRAM INT'L",
    short_name: "RESTODRAM",
    description: "Bringing Light to a dark generation through Word, Drama, and Outreach.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#D4AF37", // Changed to your Gold accent for the mobile task switcher
    icons: [
      {
        src: "/restodram-logo.png", // Unified with your main logo file
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/restodram-logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable", // Critical for Android icons to look good
      },
    ],
  };
}