import Link from "next/link";
import type { ReactNode } from "react";
import { ContactFormCard } from "@/components/ContactFormCard";
import {
  ArrowDownIcon,
  ArrowOutwardIcon,
  CodeIcon,
  DatabaseIcon,
  DevicesIcon,
  MailIcon,
  MovieEditIcon,
  PersonIcon,
  PlusIcon,
  RocketIcon,
  TrophyIcon,
} from "@/components/Icons";
import { Navbar } from "@/components/Navbar";

interface SkillCategory {
  title: string;
  icon: ReactNode;
  items: readonly string[];
}

const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    title: "Web & Frontend",
    icon: <CodeIcon size={22} className="text-primary" />,
    items: ["HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Backend & Database",
    icon: <DatabaseIcon size={22} className="text-primary" />,
    items: ["Node.js", "MySQL"],
  },
  {
    title: "Mobile & Alur Kerja",
    icon: <DevicesIcon size={22} className="text-primary" />,
    items: [
      "Mobile Apps",
      "Git & GitHub",
      "VS Code",
      "Canva",
      "AI-Assisted Coding",
    ],
  },
  {
    title: "Kreatif & Multimedia",
    icon: <MovieEditIcon size={22} className="text-primary" />,
    items: ["Desain Grafis", "Video Editing", "Script Writing"],
  },
];

const IDN_CANTEEN_TAGS = [
  { label: "Web App", bgClass: "bg-surface-tint-blue" },
  { label: "UI/UX", bgClass: "bg-surface-tint-yellow" },
  { label: "System Flow", bgClass: "bg-surface-alt" },
] as const;

const ACHIEVEMENTS = [
  {
    number: "01",
    description:
      "Medali Emas / Perak Olimpiade Bahasa Inggris — KPSI / UI (2026)",
    featured: true,
  },
  {
    number: "02",
    description:
      "Membangun dan mempublikasikan proyek web & demo interaktif di GitHub dan Vercel",
    featured: false,
  },
] as const;

const SOCIAL_LINKS = [
  {
    label: "rfryu.y@gmail.com",
    href: "mailto:rfryu.y@gmail.com",
    isEmail: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/ryth-png/",
    isEmail: false,
  },
  {
    label: "@ryu.kidal",
    href: "https://instagram.com/ryu.kidal",
    isEmail: false,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ryu-fauzan-yusuf-710684433/",
    isEmail: false,
  },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col dot-grid-bg">
      {/* 1. Navbar (Sticky) */}
      <Navbar />

      <main className="flex-1">
        {/* 2. Hero Section (Split Layout: Teks Kiri, Foto Kanan) */}
        <section className="py-16 md:py-24 border-b-2 border-outline">
          <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Teks Kiri */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Halo, saya{" "}
                <span className="neo-highlight inline-block bg-accent text-on-accent border-2 border-outline rounded-sm px-3 py-0.5 mx-0.5">
                  Ryu Fauzan Yusuf
                </span>
                . Membangun web &amp; aplikasi yang cepat, rapi, dan bermanfaat.
              </h1>

              {/* Tanpa sub-headline sesuai spesifikasi desain */}
              <div className="flex flex-wrap items-center gap-gutter-md">
                <a
                  href="#proyek"
                  className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-accent text-on-accent border-2 border-outline rounded px-gutter-lg py-3.5 font-label text-label-lg"
                >
                  <span>Lihat Proyek</span>
                  <ArrowDownIcon size={20} />
                </a>

                <a
                  href="#kontak"
                  className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary border-2 border-outline rounded px-gutter-lg py-3.5 font-label text-label-lg"
                >
                  <span>Hubungi Saya</span>
                </a>
              </div>
            </div>

            {/* Sisi Kanan: Foto Profil Rasio 4:5 */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm pr-3 pb-3">
                {/* Dekorasi kotak kuning bergeser di belakang */}
                <div
                  className="absolute inset-0 translate-x-3 translate-y-3 bg-accent border-2 border-outline rounded-md"
                  aria-hidden="true"
                />

                {/*
                  Ganti placeholder di bawah dengan next/image setelah menambahkan file ke public/profile.jpg:
                  1. Import Image from "next/image" di atas file ini.
                  2. Ganti isi <div className="relative photo-frame ..."> dengan:
                     <Image
                       src="/profile.jpg"
                       alt="Ryu Fauzan Yusuf"
                       fill
                       sizes="(max-width: 1024px) 100vw, 384px"
                       className="object-cover"
                       priority
                     />
                */}
                <div className="relative photo-frame w-full overflow-hidden bg-surface-alt border-2 border-outline rounded-md neo-card-lg flex flex-col items-center justify-center gap-gutter-md p-gutter-lg text-center">
                  <div className="w-20 h-20 bg-primary text-on-primary border-2 border-outline rounded-full flex items-center justify-center neo-card-sm">
                    <PersonIcon size={40} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-mono-sm text-on-surface">
                      public/profile.jpg
                    </span>
                    <span className="font-body text-body-sm text-on-surface-muted">
                      Foto Profil (Rasio 4:5)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. About Me (#tentang) */}
        <section
          id="tentang"
          className="py-section dot-grid-alt border-b-2 border-outline"
        >
          <div className="max-w-6xl mx-auto px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-4">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  <span className="inline-block border-b-4 border-primary pb-1">
                    Tentang Saya
                  </span>
                </h2>
              </div>

              <div className="lg:col-span-8">
                <article className="neo-card-lg bg-surface border-2 border-outline rounded-md p-gutter-xl">
                  <p className="font-body text-body-lg text-on-surface text-pretty">
                    Saya{" "}
                    <strong className="font-bold">Ryu Fauzan Yusuf</strong>,
                    pelajar Rekayasa Perangkat Lunak di SMK IDN Bogor yang fokus
                    mengembangkan aplikasi web dan mobile. Saya terbiasa
                    mengombinasikan alur pengembangan modern—termasuk bantuan
                    AI—dengan ketelitian di sisi antarmuka maupun logika
                    aplikasi. Di luar coding, saya juga rutin mengerjakan
                    desain grafis, video editing, dan penulisan naskah.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Skills & Tech Stack (#keahlian) */}
        <section
          id="keahlian"
          className="py-section dot-grid-bg border-b-2 border-outline"
        >
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              <span className="inline-block border-b-4 border-accent pb-1">
                Keahlian &amp; Tools
              </span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {SKILL_CATEGORIES.map((category) => (
                <article
                  key={category.title}
                  className="neo-card-sm bg-surface border-2 border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full"
                >
                  <header className="flex items-center gap-gutter-sm pb-gutter-sm border-b-2 border-outline">
                    {category.icon}
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {category.title}
                    </h3>
                  </header>
                  <div className="flex flex-wrap gap-gutter-sm">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="bg-surface-alt text-on-surface border-2 border-outline rounded-sm px-2.5 py-1 font-mono text-mono-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Projects (#proyek) */}
        <section
          id="proyek"
          className="py-section dot-grid-alt border-b-2 border-outline"
        >
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              <span className="inline-block border-b-4 border-primary pb-1">
                Proyek Pilihan
              </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
              {/* Proyek 1: IDN Canteen */}
              <article className="neo-card-lg bg-surface border-2 border-outline rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    {IDN_CANTEEN_TAGS.map((tag) => (
                      <span
                        key={tag.label}
                        className={`inline-flex items-center ${tag.bgClass} text-on-surface border-2 border-outline rounded-sm px-2.5 py-1 font-mono text-mono-sm`}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-headline text-headline-md text-on-surface">
                    IDN Canteen
                  </h3>

                  <p className="font-body text-body-md text-on-surface-muted text-pretty">
                    IDN Canteen bukan sekadar website katalog makanan, melainkan
                    sebuah <em>Digital School Canteen Ordering System</em> yang
                    mengintegrasikan katalog produk, keranjang belanja,
                    pembayaran, dan pengambilan pesanan dalam satu platform.
                  </p>
                </div>

                <footer className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                  <a
                    href="https://idn-canteen.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-accent text-on-accent border-2 border-outline rounded px-gutter-lg py-2.5 font-label text-label-md"
                  >
                    <span>Live Demo</span>
                    <ArrowOutwardIcon size={18} />
                  </a>

                  <a
                    href="https://github.com/ryth-png/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-surface text-on-surface border-2 border-outline rounded px-gutter-lg py-2.5 font-label text-label-md"
                  >
                    <span>GitHub</span>
                    <CodeIcon size={18} />
                  </a>

                  <Link
                    href="/proyek/idn-canteen"
                    className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary border-2 border-outline rounded px-gutter-lg py-2.5 font-label text-label-md"
                  >
                    <span>Lihat Detail</span>
                  </Link>
                </footer>
              </article>

              {/* Slot Proyek 2: Placeholder Dashed Border */}
              <div className="bg-surface border-2 border-dashed border-outline rounded-md p-gutter-xl flex flex-col items-center justify-center gap-gutter-md text-center min-h-64 h-full">
                <div className="w-12 h-12 bg-surface-alt border-2 border-dashed border-outline rounded-full flex items-center justify-center">
                  <PlusIcon size={24} className="text-on-surface-muted" />
                </div>
                <span className="font-mono text-mono-lg text-on-surface-muted tracking-wider">
                  PROYEK BERIKUTNYA
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Achievements */}
        <section className="py-section dot-grid-bg">
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              <span className="inline-block border-b-4 border-accent pb-1">
                Pencapaian
              </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
              {ACHIEVEMENTS.map((item) => (
                <article
                  key={item.number}
                  className={`neo-card-lg border-2 border-outline rounded-md p-gutter-xl flex flex-col gap-gutter-md h-full ${
                    item.featured
                      ? "bg-accent text-on-accent"
                      : "bg-surface text-on-surface"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center justify-center text-on-surface border-2 border-outline rounded-sm px-3 py-1 font-mono text-mono-lg ${
                        item.featured ? "bg-surface" : "bg-surface-tint-blue"
                      }`}
                    >
                      {item.number}
                    </span>
                    {item.featured ? (
                      <TrophyIcon size={28} />
                    ) : (
                      <RocketIcon size={28} className="text-primary" />
                    )}
                  </div>
                  <p
                    className={`font-headline text-headline-sm text-pretty ${
                      item.featured ? "text-on-accent" : "text-on-surface"
                    }`}
                  >
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 7. Contact & Footer (#kontak) */}
      <footer
        id="kontak"
        className="bg-primary text-on-primary border-t-2 border-outline"
      >
        <div className="max-w-6xl mx-auto px-page-margin py-16 md:py-20 flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left: Contact Info & Links */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">
                  Mari Terhubung
                </h2>
                <p className="font-body text-body-lg text-on-primary text-pretty">
                  Punya ide proyek, butuh bantuan bangun web atau aplikasi, atau
                  mau diskusi? Kirim pesan lewat tautan di bawah.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.isEmail ? undefined : "_blank"}
                    rel={link.isEmail ? undefined : "noopener noreferrer"}
                    className={`neo-btn inline-flex items-center justify-center gap-gutter-sm border-2 border-outline rounded px-gutter-lg py-3 font-label text-label-md ${
                      link.isEmail
                        ? "bg-accent text-on-accent"
                        : "bg-surface text-on-surface"
                    }`}
                  >
                    {link.isEmail && <MailIcon size={18} />}
                    <span>{link.label}</span>
                    {!link.isEmail && <ArrowOutwardIcon size={18} />}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Interactive Contact Form Card */}
            <div className="lg:col-span-7">
              <ContactFormCard />
            </div>
          </div>

          <div className="pt-gutter-lg border-t-2 border-outline flex flex-wrap items-center justify-between gap-gutter-md">
            <p className="font-mono text-mono-sm text-on-primary">
              © 2026 Ryu Fauzan Yusuf.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
