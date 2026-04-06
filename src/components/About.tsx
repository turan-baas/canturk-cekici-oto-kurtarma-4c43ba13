"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  useScrollReveal();

  return (
    <section id="hakkimizda" className="py-28 lg:py-36 bg-[var(--color-bg)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text */}
          <div className="lg:col-span-3 reveal">
            <span className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium">
              Hakkımızda
            </span>
            <h2 className="font-[var(--font-heading)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-[var(--color-text)] mt-4 mb-8">
              Ankara Sincan&apos;ın Güvenilir
              <br />
              Çekici Hizmeti
            </h2>
            <p className="text-[var(--color-text-muted)] mb-6 leading-relaxed">
              Cantürk Çekici Oto Kurtarma olarak, Sincan&apos;ın Akşemsettin
              Mahallesi&apos;nden tüm Ankara&apos;ya uzanan köklü bir hizmet
              anlayışıyla yola çıktık. Yılların verdiği tecrübe ve müşteri
              memnuniyeti odaklı yaklaşımımızla, aracınız yolda kaldığında ilk
              arayacağınız numara olmaktan gurur duyuyoruz.
            </p>
            <p className="text-[var(--color-text-muted)] mb-6 leading-relaxed">
              Gece gündüz demeden, 7/24 hizmet veren ekibimiz en kısa sürede
              yanınıza ulaşır. Platformlu çekici, kurtarıcı ve yol yardım
              araçlarımızla her türlü arıza ve kaza durumunda profesyonel destek
              sağlıyoruz. Aracınızın güvenliği bizim önceliğimizdir.
            </p>
            <p className="text-[var(--color-text-muted)] leading-relaxed">
              Bosna Caddesi üzerindeki merkezimizden Ankara&apos;nın her
              noktasına hızlı ve güvenli ulaşım sağlıyoruz. Uygun fiyat
              politikamız ve şeffaf çalışma anlayışımızla müşterilerimizin
              güvenini kazandık.
            </p>
          </div>

          {/* Decorative element */}
          <div className="lg:col-span-2 reveal reveal-delay-1">
            <div className="relative flex items-center justify-center">
              {/* Abstract composition */}
              <div className="relative w-72 h-80 mx-auto">
                {/* Background shape */}
                <div className="absolute inset-0 bg-[var(--color-surface)] rounded-3xl" />

                {/* Accent circle */}
                <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-[var(--color-accent)]/15 float" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full border-2 border-[var(--color-accent)]/20 float-reverse" />

                {/* Rating display */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  {/* Google icon */}
                  <svg width="28" height="28" viewBox="0 0 24 24" className="mb-3">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>

                  <span className="font-[var(--font-heading)] text-[4.5rem] font-bold text-[var(--color-primary)] leading-none">
                    4.0
                  </span>
                  <div className="flex gap-1 mt-3 mb-2">
                    {[1, 2, 3, 4].map((i) => (
                      <svg
                        key={i}
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="#FBBC05"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#FBBC05"
                      strokeWidth="1.5"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                  <span className="text-[var(--color-text-muted)] text-sm">
                    4.0 / 5 — Google Reviews
                  </span>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Cantürk+Çekici+Sincan+Ankara"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--color-accent)] text-xs mt-1 hover:underline"
                  >
                    Google değerlendirmelerini gör
                  </a>

                  {/* Divider */}
                  <div className="w-12 h-[1px] bg-[var(--color-text-muted)]/30 my-4" />

                  <span className="text-[var(--color-accent)] text-[0.8rem] font-semibold uppercase tracking-[0.15em]">
                    7/24 Hizmet
                  </span>
                  <span className="text-[var(--color-text-muted)] text-sm mt-1">
                    Sincan / Ankara
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
