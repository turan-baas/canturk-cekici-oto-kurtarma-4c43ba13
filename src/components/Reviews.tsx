"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    text: "Gece yarısı aracım arıza yaptı, 20 dakikada geldiler. Çok profesyonel ve ilgili bir ekip. Fiyat konusunda da gayet makul davrandılar. Kesinlikle tavsiye ederim.",
    name: "Mehmet Yılmaz",
    delay: "reveal-delay-1",
  },
  {
    text: "Kaza sonrası çok zor bir durumdaydık. Cantürk ekibi hemen geldi, hem bizi rahatlattı hem de aracımızı güvenle servise ulaştırdı. Teşekkürler!",
    name: "Ayşe Kara",
    delay: "reveal-delay-2",
  },
  {
    text: "Sincan'dan Kızılay'a çekici lazım oldu, diğer firmaların yarı fiyatına hallettiler. Platformlu çekicileri aracıma hiç zarar vermeden taşıdı. Harika hizmet.",
    name: "Emre Demir",
    delay: "reveal-delay-3",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="#E8A838"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  useScrollReveal();

  return (
    <section id="yorumlar" className="py-28 lg:py-36 bg-[var(--color-bg)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Rating header */}
        <div className="text-center mb-20 reveal">
          <span className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium">
            Müşteri Yorumları
          </span>
          <div className="mt-6 flex items-center justify-center gap-4">
            <span className="font-[var(--font-heading)] text-[4rem] md:text-[6rem] font-bold text-[var(--color-primary)] leading-none">
              4
            </span>
            <div className="text-left">
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4].map((i) => (
                  <svg
                    key={i}
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="#E8A838"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#E8A838"
                  strokeWidth="1.5"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <span className="text-[var(--color-text-muted)] text-sm">
                Google üzerinden
              </span>
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.name}
              className={`reveal ${review.delay} relative bg-white rounded-2xl shadow-sm p-8 lg:p-10`}
            >
              {/* Decorative quote */}
              <svg
                className="absolute top-6 right-6 opacity-[0.08]"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="var(--color-accent)"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>

              <p className="text-[var(--color-text)] italic leading-relaxed mb-6 relative z-10">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[var(--color-text)] text-sm">
                    {review.name}
                  </p>
                  <p className="text-[var(--color-text-muted)] text-xs mt-0.5">
                    Google Yorumu
                  </p>
                </div>
                <Stars />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
