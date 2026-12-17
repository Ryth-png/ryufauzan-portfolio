"use client";

import { useState } from "react";
import { buildMailtoHref } from "./ContactModal";
import { CheckIcon, EditSquareIcon, SendIcon } from "./Icons";

const QUICK_TOPICS = [
  "Proyek Web",
  "Aplikasi Mobile",
  "Desain & Multimedia",
  "Diskusi Umum",
] as const;

const MAX_MESSAGE_LENGTH = 500;

export function ContactFormCard() {
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleTopicSelect = (topic: string) => {
    setSelectedTopic(topic);
    setSubject(topic);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.href = buildMailtoHref({ name, email, subject, message });
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setSelectedTopic("");
  };

  const handleReset = () => {
    setSubmitted(false);
  };

  return (
    <div className="neo-card-lg bg-surface text-on-surface border-2 border-outline rounded-md overflow-hidden">
      <div className="bg-accent text-on-accent border-b-2 border-outline px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <EditSquareIcon size={20} />
          <h3 className="font-headline text-headline-sm text-on-accent">
            Kirim Pesan Langsung
          </h3>
        </div>
        <span className="bg-surface text-on-surface border-2 border-outline rounded-sm px-2.5 py-0.5 font-mono text-mono-sm">
          Fast Reply
        </span>
      </div>

      {!submitted ? (
        <form
          onSubmit={handleSubmit}
          className="p-gutter-lg flex flex-col gap-gutter-md"
        >
          {/* Quick Topic Chips */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface">
              Topik Cepat
            </span>
            <div
              className="flex flex-wrap gap-gutter-sm"
              role="group"
              aria-label="Pilih topik pesan"
            >
              {QUICK_TOPICS.map((topic) => {
                const isSelected = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleTopicSelect(topic)}
                    className={`neo-btn border-2 border-outline rounded-sm px-3 py-1 font-mono text-mono-sm cursor-pointer ${
                      isSelected
                        ? "bg-accent text-on-accent"
                        : "bg-surface-alt text-on-surface"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="inline-name"
                className="font-label text-label-md text-on-surface"
              >
                Nama Lengkap
              </label>
              <input
                id="inline-name"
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
                htmlFor="inline-email"
                className="font-label text-label-md text-on-surface"
              >
                Email
              </label>
              <input
                id="inline-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full bg-surface-alt text-on-surface border-2 border-outline rounded px-3 py-2.5 font-body text-body-md placeholder:text-on-surface-muted focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-outline"
              />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="inline-subject"
              className="font-label text-label-md text-on-surface"
            >
              Subjek
            </label>
            <input
              id="inline-subject"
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
            <div className="flex items-center justify-between gap-gutter-sm">
              <label
                htmlFor="inline-message"
                className="font-label text-label-md text-on-surface"
              >
                Pesan
              </label>
              <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">
                {message.length} / {MAX_MESSAGE_LENGTH}
              </span>
            </div>
            <textarea
              id="inline-message"
              name="message"
              rows={4}
              maxLength={MAX_MESSAGE_LENGTH}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ceritakan ide atau kebutuhan Anda..."
              className="w-full bg-surface-alt text-on-surface border-2 border-outline rounded px-3 py-2.5 font-body text-body-md placeholder:text-on-surface-muted focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-outline resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-gutter-md pt-gutter-xs">
            <button
              type="submit"
              className="neo-btn inline-flex items-center justify-center gap-gutter-sm bg-accent text-on-accent border-2 border-outline rounded px-gutter-lg py-3 font-label text-label-md cursor-pointer"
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
          <p className="font-body text-body-md text-on-surface-muted text-pretty max-w-md">
            Terima kasih sudah menghubungi. Aplikasi email Anda dibuka untuk
            mengirim pesan ke{" "}
            <span className="font-mono font-bold text-on-surface">
              rfryu.y@gmail.com
            </span>
            .
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="neo-btn inline-flex items-center justify-center bg-primary text-on-primary border-2 border-outline rounded px-gutter-lg py-2.5 font-label text-label-md cursor-pointer mt-gutter-xs"
          >
            Kirim Pesan Lagi
          </button>
        </div>
      )}
    </div>
  );
}
