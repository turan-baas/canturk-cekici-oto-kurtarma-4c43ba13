"use client";

export default function Hero() {
  return (
    <section
      id="anasayfa"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-primary)]"
    >
      {/* Background composition */}
      <div className="absolute inset-0">
        {/* Gradient mesh */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, rgba(232,168,56,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(232,168,56,0.1) 0%, transparent 40%), radial-gradient(ellipse at 50% 80%, rgba(45,45,45,0.8) 0%, transparent 60%)",
          }}
        />

        {/* Dot grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />

        {/* Floating geometric shapes */}
        <div className="absolute top-[15%] left-[10%] w-72 h-72 rounded-full border border-[var(--color-accent)]/20 float" />
        <div className="absolute top-[20%] right-[15%] w-48 h-48 border border-white/10 rotate-45 float-reverse" />
        <div className="absolute bottom-[20%] left-[20%] w-32 h-32 bg-[var(--color-accent)]/10 rounded-full float-reverse" />
        <div className="absolute bottom-[15%] right-[10%] w-64 h-64 rounded-full border border-white/5 slow-spin" />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[var(--color-accent)]/5" />

        {/* Diagonal accent line */}
        <div
          className="absolute top-0 right-0 w-[1px] h-[140%] bg-gradient-to-b from-transparent via-[var(--color-accent)]/20 to-transparent origin-top-right -rotate-[25deg]"
        />
        <div
          className="absolute top-0 left-[30%] w-[1px] h-[140%] bg-gradient-to-b from-transparent via-white/5 to-transparent origin-top -rotate-[15deg]"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="mb-6">
          <span className="inline-block text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.25em] font-medium mb-4">
            7/24 Oto Çekici &amp; Yol Yardım
          </span>
        </div>

        <h1
          className="font-[var(--font-heading)] text-[2.75rem] md:text-[4rem] lg:text-[5rem] font-bold text-white leading-[1.05] tracking-[-0.04em] mb-8"
        >
          CANTÜRK ÇEKİCİ
          <br />
          <span className="text-[var(--color-accent)]">OTO KURTARMA</span>
        </h1>

        <p className="text-white/70 text-lg md:text-xl font-light max-w-xl mx-auto mb-12 leading-relaxed">
          Sincan ve tüm Ankara genelinde güvenilir, hızlı ve profesyonel araç
          çekici hizmeti. Her an yanınızdayız.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+905551669494"
            className="inline-flex items-center justify-center gap-3 bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:bg-[var(--color-accent-dark)] hover:scale-[1.03] hover:shadow-2xl transition-all duration-300"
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
            Hemen Ara
          </a>
          <a
            href="#hizmetler"
            className="inline-flex items-center justify-center border border-white/30 text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300"
          >
            Hizmetlerimiz
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/40 text-xs uppercase tracking-[0.2em]">
          Keşfet
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
