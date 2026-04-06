"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    title: "Oto Çekici Hizmeti",
    description:
      "Platformlu ve kancalı çekicilerimizle aracınızı istediğiniz noktaya güvenle taşıyoruz. Otomatik ve düz vites tüm araç tiplerinde uzman kadromuzla hizmet veriyoruz.",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 5v4h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Yol Yardım & Kurtarma",
    description:
      "Aracınız yolda mı kaldı? Akü takviyesi, lastik değişimi, yakıt ikmali ve yerinde arıza müdahalesi ile en kısa sürede yardımınıza koşuyoruz.",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: "Otopark & Araç Muhafaza",
    description:
      "Kazalı veya arızalı aracınız için güvenli otopark hizmeti sunuyoruz. Kapalı ve açık otopark alanlarımızda aracınız sigortalı olarak muhafaza edilir.",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
];

export default function Services() {
  useScrollReveal();

  return (
    <section
      id="hizmetler"
      className="py-28 lg:py-36 bg-[var(--color-surface)]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 reveal">
          <span className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium">
            Hizmetlerimiz
          </span>
          <h2 className="font-[var(--font-heading)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-[var(--color-text)] mt-4">
            Profesyonel Çözümler
          </h2>
          <p className="text-[var(--color-text-muted)] mt-4">
            Ankara genelinde sunduğumuz kapsamlı araç kurtarma ve yol yardım
            hizmetlerimiz
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${i + 1} group relative bg-white border border-neutral-200 rounded-2xl p-8 lg:p-10 hover:-translate-y-2 hover:shadow-2xl hover:border-[var(--color-accent)]/50 transition-all duration-300 cursor-default overflow-hidden`}
            >
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-dark)] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

              <div className="w-16 h-16 rounded-2xl bg-[var(--color-accent)]/10 flex items-center justify-center text-[var(--color-accent)] mb-6 group-hover:bg-[var(--color-accent)] group-hover:text-white group-hover:shadow-lg group-hover:shadow-[var(--color-accent)]/25 transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="font-semibold text-lg text-[var(--color-text)] mb-3 group-hover:text-[var(--color-accent)] transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-[var(--color-text-muted)] text-base leading-relaxed">
                {service.description}
              </p>

              {/* Subtle bottom arrow indicator on hover */}
              <div className="mt-6 flex items-center gap-2 text-[var(--color-accent)] text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <span>Detaylı Bilgi</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 reveal">
          <p className="text-[var(--color-text-muted)] mb-6">
            Detaylı bilgi ve fiyat teklifi için bizi arayın
          </p>
          <a
            href="tel:+905551669494"
            className="inline-flex items-center gap-3 bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:bg-[var(--color-accent-dark)] hover:scale-[1.03] hover:shadow-2xl transition-all duration-300"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            0555 166 94 94
          </a>
        </div>
      </div>
    </section>
  );
}
