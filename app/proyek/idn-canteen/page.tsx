import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowBackIcon,
  ArrowOutwardIcon,
  CodeIcon,
  DesignServicesIcon,
  MailIcon,
  PaymentsIcon,
  RestaurantMenuIcon,
  ShoppingCartIcon,
  TakeoutDiningIcon,
  TerminalIcon,
} from "@/components/Icons";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "IDN Canteen — Detail Proyek | Ryufauzan_",
  description:
    "Detail proyek IDN Canteen: Digital School Canteen Ordering System yang mengintegrasikan katalog produk, keranjang belanja, pembayaran, dan pengambilan pesanan.",
};

const SYSTEM_STAGES = [
  {
    number: "01",
    title: "Katalog Produk",
    description:
      "Menampilkan daftar menu makanan dan minuman kantin sekolah dengan struktur yang rapi dan mudah dipilih.",
    icon: <RestaurantMenuIcon size={22} className="text-primary" />,
    featured: false,
  },
  {
    number: "02",
    title: "Keranjang Belanja",
    description:
      "Mengelola item pilihan, jumlah pesanan, serta ringkasan total belanja sebelum masuk ke tahap transaksi.",
    icon: <ShoppingCartIcon size={22} className="text-primary" />,
    featured: false,
  },
  {
    number: "03",
    title: "Pembayaran",
    description:
      "Menyederhanakan proses konfirmasi pembayaran dalam satu alur yang jelas untuk mengurangi antrean.",
    icon: <PaymentsIcon size={22} className="text-primary" />,
    featured: false,
  },
  {
    number: "04",
    title: "Pengambilan Pesanan",
    description:
      "Memastikan pesanan yang telah dibayar terhubung hingga tahap pengambilan di kantin secara tertib.",
    icon: <TakeoutDiningIcon size={22} className="text-on-accent" />,
    featured: true,
  },
] as const;

const TECH_GROUPS = [
  {
    title: "Web & Frontend",
    icon: <CodeIcon size={22} className="text-primary" />,
    items: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "UI/UX & System Flow",
    icon: <DesignServicesIcon size={22} className="text-primary" />,
    items: ["User Flow", "Responsive UI", "Cart & Checkout"],
  },
  {
    title: "Alur Kerja & Deployment",
    icon: <TerminalIcon size={22} className="text-primary" />,
    items: ["Git & GitHub", "VS Code", "AI-Assisted Coding", "Vercel"],
  },
] as const;

export default function IdnCanteenDetailPage() {
  return (
    <div className="min-h-screen flex flex-col dot-grid-bg">
      <Navbar baseHref="/" activeNav="proyek" />

      <main className="flex-1">
        {/* Project Header & Overview */}
        <section className="py-12 md:py-20 border-b-2 border-outline">
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div>
              <Link
                href="/#proyek"
                className="neo-btn inline-flex items-center gap-gutter-sm bg-surface text-on-surface border-2 border-outline rounded px-gutter-md py-2 font-label text-label-md"
              >
                <ArrowBackIcon size={18} />
                <span>Kembali ke Portofolio</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              {/* Left: Project Info */}
              <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="inline-flex items-center bg-surface-tint-blue text-on-surface border-2 border-outline rounded-sm px-2.5 py-1 font-mono text-mono-sm">
                    Web App
                  </span>
                  <span className="inline-flex items-center bg-surface-tint-yellow text-on-surface border-2 border-outline rounded-sm px-2.5 py-1 font-mono text-mono-sm">
                    UI/UX
                  </span>
                  <span className="inline-flex items-center bg-surface-alt text-on-surface border-2 border-outline rounded-sm px-2.5 py-1 font-mono text-mono-sm">
                    System Flow
                  </span>
                </div>

                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                  IDN Canteen
                </h1>

                <p className="font-body text-body-lg text-on-surface-muted text-pretty max-w-prose">
                  IDN Canteen bukan sekadar website katalog makanan, melainkan
                  sebuah <em>Digital School Canteen Ordering System</em> yang
                  mengintegrasikan katalog produk, keranjang belanja,
                  pembayaran, dan pengambilan pesanan dalam satu platform.
                </p>

                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a
                    href="https://idn-canteen.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-accent text-on-accent border-2 border-outline rounded px-gutter-lg py-3 font-label text-label-lg"
                  >
                    <span>Live Demo</span>
                    <ArrowOutwardIcon size={20} />
                  </a>

                  <a
                    href="https://github.com/ryth-png/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-surface text-on-surface border-2 border-outline rounded px-gutter-lg py-3 font-label text-label-lg"
                  >
                    <span>GitHub</span>
                    <CodeIcon size={20} />
                  </a>
                </div>
              </div>

              {/* Right: Neo-Brutalist Browser Preview Card */}
              <div className="lg:col-span-5">
                <div className="neo-card-lg bg-surface border-2 border-outline rounded-md overflow-hidden">
                  <div className="bg-primary text-on-primary border-b-2 border-outline px-gutter-md py-3 flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-3 h-3 bg-accent border-2 border-outline rounded-full inline-block" />
                      <span className="w-3 h-3 bg-surface border-2 border-outline rounded-full inline-block" />
                      <span className="w-3 h-3 bg-surface border-2 border-outline rounded-full inline-block" />
                    </div>
                    <span className="font-mono text-mono-sm text-on-primary">
                      idn-canteen.vercel.app
                    </span>
                  </div>

                  <div className="p-gutter-lg bg-surface-alt flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between border-b-2 border-outline pb-gutter-sm">
                      <span className="font-headline text-headline-sm text-on-surface">
                        Alur Pemesanan
                      </span>
                      <span className="bg-accent text-on-accent border-2 border-outline rounded-sm px-2 py-0.5 font-mono text-mono-sm">
                        4 Tahap
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-gutter-sm">
                      <div className="bg-surface border-2 border-outline rounded p-3 flex flex-col gap-1">
                        <RestaurantMenuIcon size={20} className="text-primary" />
                        <span className="font-label text-label-md text-on-surface">
                          Katalog Produk
                        </span>
                      </div>
                      <div className="bg-surface border-2 border-outline rounded p-3 flex flex-col gap-1">
                        <ShoppingCartIcon size={20} className="text-primary" />
                        <span className="font-label text-label-md text-on-surface">
                          Keranjang Belanja
                        </span>
                      </div>
                      <div className="bg-surface border-2 border-outline rounded p-3 flex flex-col gap-1">
                        <PaymentsIcon size={20} className="text-primary" />
                        <span className="font-label text-label-md text-on-surface">
                          Pembayaran
                        </span>
                      </div>
                      <div className="bg-accent border-2 border-outline rounded p-3 flex flex-col gap-1">
                        <TakeoutDiningIcon size={20} className="text-on-accent" />
                        <span className="font-label text-label-md text-on-accent">
                          Ambil Pesanan
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* System Flow Breakdown (4 Stages) */}
        <section className="py-section dot-grid-alt border-b-2 border-outline">
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              <span className="inline-block border-b-4 border-primary pb-1">
                Alur Sistem Terintegrasi
              </span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {SYSTEM_STAGES.map((stage) => (
                <article
                  key={stage.number}
                  className={`neo-card-sm border-2 border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full ${
                    stage.featured
                      ? "bg-accent text-on-accent"
                      : "bg-surface text-on-surface"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-on-surface border-2 border-outline rounded-sm px-2.5 py-0.5 font-mono text-mono-sm ${
                        stage.featured ? "bg-surface" : "bg-surface-tint-blue"
                      }`}
                    >
                      {stage.number}
                    </span>
                    {stage.icon}
                  </div>
                  <h3
                    className={`font-headline text-headline-sm ${
                      stage.featured ? "text-on-accent" : "text-on-surface"
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p
                    className={`font-body text-body-sm text-pretty ${
                      stage.featured
                        ? "text-on-accent"
                        : "text-on-surface-muted"
                    }`}
                  >
                    {stage.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Project Highlights & Context */}
        <section className="py-section dot-grid-bg">
          <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
            <article className="neo-card-lg bg-surface border-2 border-outline rounded-md p-gutter-xl flex flex-col gap-gutter-md h-full">
              <h2 className="font-headline text-headline-md text-on-surface">
                Fokus Antarmuka &amp; Logika
              </h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Proyek ini dibangun dengan perhatian pada kejelasan alur
                pengguna mulai dari memilih menu hingga pengambilan pesanan agar
                siswa dapat bertransaksi cepat tanpa mengantre ribet.
              </p>
            </article>

            <article className="neo-card-lg bg-surface border-2 border-outline rounded-md p-gutter-xl flex flex-col gap-gutter-md h-full">
              <h2 className="font-headline text-headline-md text-on-surface">
                Detail Proyek
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-mono-sm text-on-surface-muted">
                    Pengembang
                  </dt>
                  <dd className="font-label text-label-md text-on-surface">
                    Ryu Fauzan Yusuf
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-mono-sm text-on-surface-muted">
                    Kategori
                  </dt>
                  <dd className="font-label text-label-md text-on-surface">
                    Digital School Canteen
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-mono-sm text-on-surface-muted">
                    Platform
                  </dt>
                  <dd className="font-label text-label-md text-on-surface">
                    Web App (Vercel)
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-mono-sm text-on-surface-muted">
                    Fokus
                  </dt>
                  <dd className="font-label text-label-md text-on-surface">
                    UI/UX &amp; System Flow
                  </dd>
                </div>
              </dl>
            </article>
          </div>
        </section>

        {/* Skills & Expertise Applied */}
        <section className="py-section dot-grid-alt border-t-2 border-outline">
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              <span className="inline-block border-b-4 border-accent pb-1">
                Keahlian &amp; Teknologi
              </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {TECH_GROUPS.map((group) => (
                <article
                  key={group.title}
                  className="neo-card-sm bg-surface border-2 border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full"
                >
                  <header className="flex flex-col items-start gap-gutter-xs pb-gutter-sm border-b-2 border-outline">
                    {group.icon}
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {group.title}
                    </h3>
                  </header>
                  <div className="flex flex-wrap gap-gutter-sm">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="bg-surface-alt text-on-surface border-2 border-outline rounded-sm px-2.5 py-1 font-mono text-mono-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Contact & Footer (#kontak) */}
      <footer
        id="kontak"
        className="bg-primary text-on-primary border-t-2 border-outline"
      >
        <div className="max-w-6xl mx-auto px-page-margin py-16 md:py-20 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">
              Mari Terhubung
            </h2>
            <p className="font-body text-body-lg text-on-primary text-pretty">
              Punya ide proyek, butuh bantuan bangun web atau aplikasi, atau mau
              diskusi? Kirim pesan lewat tautan di bawah.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="mailto:rfryu.y@gmail.com"
              className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-accent text-on-accent border-2 border-outline rounded px-gutter-lg py-3 font-label text-label-md"
            >
              <MailIcon size={18} />
              <span>rfryu.y@gmail.com</span>
            </a>

            <a
              href="https://github.com/ryth-png/"
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-surface text-on-surface border-2 border-outline rounded px-gutter-lg py-3 font-label text-label-md"
            >
              <span>GitHub</span>
              <ArrowOutwardIcon size={18} />
            </a>

            <a
              href="https://instagram.com/ryu.kidal"
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-surface text-on-surface border-2 border-outline rounded px-gutter-lg py-3 font-label text-label-md"
            >
              <span>@ryu.kidal</span>
              <ArrowOutwardIcon size={18} />
            </a>

            <a
              href="https://www.linkedin.com/in/ryu-fauzan-yusuf-710684433/"
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-surface text-on-surface border-2 border-outline rounded px-gutter-lg py-3 font-label text-label-md"
            >
              <span>LinkedIn</span>
              <ArrowOutwardIcon size={18} />
            </a>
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
