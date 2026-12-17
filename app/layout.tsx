import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ryu Fauzan Yusuf (Ryufauzan_) — Portofolio Personal",
  description:
    "Portofolio personal Ryu Fauzan Yusuf, pelajar Rekayasa Perangkat Lunak di SMK IDN Bogor yang fokus pada pengembangan web, aplikasi mobile, serta keahlian kreatif dan multimedia.",
  keywords: [
    "Ryu Fauzan Yusuf",
    "Ryufauzan_",
    "Portofolio",
    "SMK IDN Bogor",
    "Rekayasa Perangkat Lunak",
    "Web Developer",
    "IDN Canteen",
  ],
  authors: [{ name: "Ryu Fauzan Yusuf" }],
  openGraph: {
    title: "Ryu Fauzan Yusuf (Ryufauzan_) — Portofolio Personal",
    description:
      "Membangun web & aplikasi yang cepat, rapi, dan bermanfaat. Pelajar Rekayasa Perangkat Lunak di SMK IDN Bogor.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`scroll-smooth ${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-accent selection:text-on-accent">
        {children}
      </body>
    </html>
  );
}
