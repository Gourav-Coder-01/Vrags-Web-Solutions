import { useEffect, useRef, useState } from "react";

const TESTIMONIALS = [
  {
    name: "Sumit Sharma",
    role: "SV Papers",
    text: "Vrags Solutions gave our business a modern online presence. The site is fast, responsive, and easy to manage.",
    rating: 5,
  },
  {
    name: "Sumit Bhama",
    role: "Bhama Enterprises",
    text: "Even as a new company, they delivered professional results. I’m excited to continue working with them.",
    rating: 4,
  },
  {
    name: "Pankaj Jain",
    role: "Jaina Enterprises",
    text: "Our website redesign boosted client engagement. Vrags Solutions truly understands what businesses need online.",
    rating: 5,
  },
];

const Testimonials = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 18%, rgba(37, 99, 235, 0.22), rgba(10, 20, 48, 0.14) 45%, #000000 78%)",
      }}
      className="relative py-20 bg-black text-white scroll-mt-20 overflow-x-clip border-t border-blue-600/30"
    >
      <style>{`
        @keyframes testimonialCardUp {
          from {
            opacity: 0;
            transform: translateY(28px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes testimonialGlow {
          0%, 100% {
            opacity: 0.4;
            transform: scale(0.96);
          }
          50% {
            opacity: 0.75;
            transform: scale(1.04);
          }
        }
        .animate-testimonial-card {
          animation: testimonialCardUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-testimonial-glow {
          animation: testimonialGlow 5s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle Ambient Blue & Yellow Glows */}
      <div className="pointer-events-none absolute -top-10 left-1/4 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl animate-testimonial-glow" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-testimonial-glow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-r from-transparent to-yellow-400 rounded-full" />
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-center">
            Client <span className="text-yellow-400">Testimonials</span>
          </h2>
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-l from-transparent to-yellow-400 rounded-full" />
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {TESTIMONIALS.map((t, index) => (
            <div
              key={t.name}
              style={{
                animationDelay: isVisible ? `${index * 140}ms` : "0ms",
              }}
              className={`relative bg-gradient-to-br from-blue-950/80 via-zinc-950 to-black border border-blue-500/30 p-8 rounded-2xl shadow-xl hover:border-yellow-400/80 hover:shadow-2xl hover:shadow-yellow-400/10 transition-all duration-300 transform hover:-translate-y-2 flex flex-col justify-between group ${
                isVisible ? "animate-testimonial-card" : "opacity-0"
              }`}
            >
              <div>
                {/* Decorative Quote Icon */}
                <div
                  aria-hidden="true"
                  className="text-yellow-400/10 group-hover:text-yellow-400/25 text-6xl font-serif leading-none absolute top-4 right-6 select-none pointer-events-none transition-colors duration-300"
                >
                  “
                </div>

                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span
                      key={i}
                      style={{ transitionDelay: `${i * 50}ms` }}
                      className="text-yellow-400 text-lg transform group-hover:scale-110 transition-transform duration-200"
                    >
                      ★
                    </span>
                  ))}
                  {Array.from({ length: 5 - t.rating }).map((_, i) => (
                    <span key={i} className="text-white/20 text-lg">
                      ★
                    </span>
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-white/85 text-sm sm:text-base italic leading-relaxed mb-6">
                  "{t.text}"
                </p>
              </div>

              {/* Client Info */}
              <div className="pt-4 border-t border-blue-500/20 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white text-base group-hover:text-yellow-400 transition-colors duration-300">
                    {t.name}
                  </h3>
                  <span className="text-xs sm:text-sm text-blue-300 font-medium">
                    {t.role}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-full bg-yellow-400/15 border border-yellow-400/40 flex items-center justify-center text-yellow-400 font-extrabold text-sm group-hover:bg-yellow-400 group-hover:text-black transition-all duration-300">
                  {t.name.charAt(0)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;