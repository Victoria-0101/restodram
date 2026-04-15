import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "RESTODRAM INT'L | Bringing Light Through Cinema",
    template: "%s | RESTODRAM INT'L",
  },
  description: "A global drama ministry dedicated to restoring lives and spreading the gospel through cinematography, Word, and Outreach.",
  metadataBase: new URL("https://restodram.vercel.app"),
  keywords: ["Drama Ministry", "Gospel Films", "Christian Outreach", "Restodram", "The Illuminator"],
  authors: [{ name: "Restodram International" }],
  openGraph: {
    title: "RESTODRAM INT'L | The Illuminator",
    description: "Bringing Light to a dark generation through Word, Drama, and Outreach.",
    url: "https://restodram.vercel.app",
    siteName: "Restodram International",
    images: [
      {
        url: "/restodram-logo.png", // Ensure this is in your /public folder
        width: 1200,
        height: 630,
        alt: "Restodram International Ministry",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RESTODRAM INT'L",
    description: "Restoring lives through the power of gospel drama.",
    images: ["/restodram-logo.png"],
  },
  // This tells Next.js to use your manifest.ts file
  manifest: "/manifest.json", 
  icons: {
    icon: "/restodram-logo.png",
    apple: "/restodram-logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}