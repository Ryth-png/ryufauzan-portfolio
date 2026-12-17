"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ContactModal } from "./ContactModal";
import { ArrowForwardIcon, CloseIcon, MailIcon, MenuIcon } from "./Icons";

interface NavbarProps {
  /** Base prefix for section anchors: "" on home page, "/" on subpages */
  baseHref?: string;
  /** Optional active nav key to highlight on subpages */
  activeNav?: "tentang" | "keahlian" | "proyek" | "kontak";
}

const NAV_ITEMS = [
  { key: "tentang", label: "Tentang", hash: "#tentang" },
  { key: "keahlian", label: "Keahlian", hash: "#keahlian" },
  { key: "proyek", label: "Proyek", hash: "#proyek" },
  { key: "kontak", label: "Kontak", hash: "#kontak" },
] as const;

export function Navbar({ baseHref = "", activeNav }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [drawerOpen]);

  const openContactModal = () => {
    setDrawerOpen(false);
    setContactOpen(true);
  };

  const brandHref = baseHref || "/";

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface border-b-2 border-outline">
        <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
          {/* Brand / Logo (kiri) */}
          <Link
            href={brandHref}
            className="inline-flex items-center gap-1.5 font-mono text-mono-lg text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            <span>Ryufauzan_</span>
            <span
              role="status"
              aria-label="Tersedia"
              className="inline-block w-2.5 h-2.5 bg-accent border-2 border-outline rounded-full"
            />
          </Link>

          {/* Menu Navigasi (tengah) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-gutter-xl"
          >
            {NAV_ITEMS.map((item) => {
              const href =
                item.key === "kontak" && baseHref
                  ? item.hash
                  : `${baseHref}${item.hash}`;
              const isActive = activeNav === item.key;

              return (
                <Link
                  key={item.key}
                  href={href}
                  className={`font-label text-label-md transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-on-surface hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Tombol Aksi (kanan) & Toggle Mobile */}
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={openContactModal}
              className="neo-btn hidden sm:inline-flex items-center justify-center bg-accent text-on-accent border-2 border-outline rounded px-gutter-md py-2 font-label text-label-md cursor-pointer"
            >
              Hubungi Saya
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label="Buka menu navigasi"
              aria-expanded={drawerOpen}
              className="neo-btn md:hidden inline-flex items-center justify-center bg-surface text-on-surface border-2 border-outline rounded p-gutter-sm cursor-pointer"
            >
              <MenuIcon size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi mobile"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setDrawerOpen(false);
            }
          }}
          className="fixed inset-0 z-50 md:hidden flex justify-end bg-on-surface/60"
        >
          <aside className="w-80 max-w-full min-h-screen bg-surface text-on-surface border-l-2 border-outline flex flex-col justify-between p-gutter-lg">
            <div className="flex flex-col gap-gutter-xl">
              <div className="flex items-center justify-between pb-gutter-md border-b-2 border-outline">
                <Link
                  href={brandHref}
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center gap-1.5 font-mono text-mono-lg text-primary"
                >
                  <span>Ryufauzan_</span>
                  <span
                    role="status"
                    aria-label="Tersedia"
                    className="inline-block w-2.5 h-2.5 bg-accent border-2 border-outline rounded-full"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Tutup menu navigasi"
                  className="neo-btn inline-flex items-center justify-center bg-surface text-on-surface border-2 border-outline rounded p-1.5 cursor-pointer"
                >
                  <CloseIcon size={20} />
                </button>
              </div>

              <nav className="flex flex-col gap-gutter-sm" aria-label="Navigasi mobile">
                {NAV_ITEMS.map((item) => {
                  const href =
                    item.key === "kontak" && baseHref
                      ? item.hash
                      : `${baseHref}${item.hash}`;
                  const isActive = activeNav === item.key;

                  return (
                    <Link
                      key={item.key}
                      href={href}
                      onClick={() => setDrawerOpen(false)}
                      className={`neo-btn flex items-center justify-between text-on-surface border-2 border-outline rounded px-gutter-md py-3 font-label text-label-lg ${
                        isActive ? "bg-surface-tint-blue" : "bg-surface-alt"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowForwardIcon size={18} />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col gap-gutter-md pt-gutter-lg border-t-2 border-outline">
              <button
                type="button"
                onClick={openContactModal}
                className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-accent text-on-accent border-2 border-outline rounded px-gutter-md py-3 font-label text-label-lg w-full cursor-pointer"
              >
                <MailIcon size={20} />
                <span>Hubungi Saya</span>
              </button>
              <p className="font-mono text-mono-sm text-on-surface-muted text-center">
                © 2026 Ryu Fauzan Yusuf.
              </p>
            </div>
          </aside>
        </div>
      )}

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
