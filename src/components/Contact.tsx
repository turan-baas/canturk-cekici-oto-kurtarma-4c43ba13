"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  useScrollReveal();

  return (
    <section
      id="iletisim"
      className="py-28 lg:py-36 bg-[var(--color-surface)]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 reveal">
          <span className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium">
            İletişim
          </span>
          <h2 className="font-[var(--font-heading)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-[var(--color-text)] mt-4">
            Bize Ulaşın
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left: Contact info + form */}
          <div className="reveal">
            {/* Contact details */}
            <div className="space-y-6 mb-12">
              {/* Phone */}
              <a
                href="tel:+905551669494"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-white transition-all duration-300">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Telefon
                  </p>
                  <p className="font-semibold text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors">
                    0555 166 94 94
                  </p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)]">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Adres
                  </p>
                  <p className="font-semibold text-[var(--color-text)]">
                    Akşemsettin, Bosna Cd. No:55
                    <br />
                    06930 Sincan/Ankara
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)]">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Çalışma Saatleri
                  </p>
                  <p className="font-semibold text-[var(--color-text)]">
                    7/24 Açık
                  </p>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-5"
            >
              <div>
                <input
                  type="text"
                  placeholder="Adınız Soyadınız"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] transition-all"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Telefon Numaranız"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] transition-all"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Mesajınız..."
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-8 py-4 rounded-full hover:bg-[var(--color-accent-dark)] hover:scale-[1.02] hover:shadow-xl transition-all duration-300"
              >
                Mesaj Gönder
              </button>
            </form>
          </div>

          {/* Right: Google Maps embed */}
          <div className="reveal reveal-delay-1">
            <div className="relative rounded-2xl overflow-hidden h-full min-h-[480px] border-2 border-[var(--color-accent)]/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.8!2d32.5583!3d39.97!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDU4JzEyLjAiTiAzMsKwMzMnMzAuMCJF!5e0!3m2!1str!2str!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "480px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cantürk Çekici - Akşemsettin, Bosna Cd. No:55, Sincan/Ankara"
                className="absolute inset-0 w-full h-full"
              />

              {/* Bottom info overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-6 pointer-events-none">
                <div className="pointer-events-auto">
                  <p className="text-white font-[var(--font-heading)] font-semibold text-lg">
                    CANTÜRK ÇEKİCİ
                  </p>
                  <p className="text-white/70 text-sm mt-1">
                    Akşemsettin, Bosna Cd. No:55, 06930 Sincan/Ankara
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Akşemsettin+Bosna+Cd+no+55+06930+Sincan+Ankara"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-3 text-[var(--color-accent)] text-sm font-medium hover:underline"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    Google Maps&apos;te Aç
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
