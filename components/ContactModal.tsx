"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CloseIcon, MailIcon, SendIcon } from "./Icons";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CONTACT_EMAIL = "rfryu.y@gmail.com";

/**
 * Builds a pre-filled mailto URI from contact form fields so visitors on a
 * static Vercel deployment can immediately launch their email client.
 */
export function buildMailtoHref(fields: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  const subject = encodeURIComponent(fields.subject.trim());
  const body = encodeURIComponent(
    `Halo Ryu,\n\nNama: ${fields.name.trim()}\nEmail: ${fields.email.trim()}\n\n${fields.message.trim()}`
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    setSubmitted(false);
    const frame = requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const mailtoHref = buildMailtoHref({ name, email, subject, message });
    window.location.href = mailtoHref;
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-on-surface/60"
    >
      <div className="neo-card-lg bg-surface text-on-surface border-2 border-outline rounded-md w-full max-w-lg overflow-hidden">
        {/* Modal Header */}
        <header className="bg-accent text-on-accent border-b-2 border-outline px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <MailIcon size={20} />
            <h2
              id="contact-modal-title"
              className="font-headline text-headline-sm text-on-accent"
            >
              Kirim Pesan
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal kontak"
            className="neo-btn inline-flex items-center justify-center bg-surface text-on-surface border-2 border-outline rounded p-1.5 cursor-pointer"
          >
            <CloseIcon size={20} />
          </button>
        </header>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="modal-contact-name"
                className="font-label text-label-md text-on-surface"
              >
                Nama Lengkap
              </label>
              <input
                ref={nameInputRef}
                id="modal-contact-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama Anda"
                className="w-full bg-surface-alt text-on-surface border-2 border-outline rounded px-3 py-2.5 font-body text-body-md placeholder:text-on-surface-muted focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-outline"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="modal-contact-email"
                className="font-label text-label-md text-on-surface"
              >
                Email
              </label>
              <input
                id="modal-contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full bg-surface-alt text-on-surface border-2 border-outline rounded px-3 py-2.5 font-body text-body-md placeholder:text-on-surface-muted focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-outline"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="modal-contact-subject"
                className="font-label text-label-md text-on-surface"
              >
                Subjek
              </label>
              <input
                id="modal-contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Kolaborasi proyek atau diskusi"
                className="w-full bg-surface-alt text-on-surface border-2 border-outline rounded px-3 py-2.5 font-body text-body-md placeholder:text-on-surface-muted focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-outline"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="modal-contact-message"
                className="font-label text-label-md text-on-surface"
              >
                Pesan
              </label>
              <textarea
                id="modal-contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ceritakan ide atau kebutuhan Anda..."
                className="w-full bg-surface-alt text-on-surface border-2 border-outline rounded px-3 py-2.5 font-body text-body-md placeholder:text-on-surface-muted focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-outline resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={onClose}
                className="neo-btn inline-flex items-center justify-center bg-surface text-on-surface border-2 border-outline rounded px-gutter-lg py-2.5 font-label text-label-md cursor-pointer"
              >
                Batal
              </button>

              <button
                type="submit"
                className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-accent text-on-accent border-2 border-outline rounded px-gutter-lg py-2.5 font-label text-label-md cursor-pointer"
              >
                <span>Kirim Pesan</span>
                <SendIcon size={18} />
              </button>
            </div>
          </form>
        ) : (
          <div className="p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
            <div className="w-14 h-14 bg-accent text-on-accent border-2 border-outline rounded-full flex items-center justify-center neo-card-sm">
              <CheckIcon size={28} />
            </div>
            <h3 className="font-headline text-headline-md text-on-surface">
              Pesan Siap Dikirim!
            </h3>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Aplikasi email Anda dibuka untuk mengirim pesan ke{" "}
              <span className="font-mono font-bold text-on-surface">
                {CONTACT_EMAIL}
              </span>
              . Terima kasih sudah menghubungi!
            </p>
            <button
              type="button"
              onClick={onClose}
              className="neo-btn inline-flex items-center justify-center bg-primary text-on-primary border-2 border-outline rounded px-gutter-lg py-2.5 font-label text-label-md cursor-pointer mt-gutter-xs"
            >
              Tutup
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
