import { useEffect, useRef, useState } from "react";
import { TiTick } from "react-icons/ti";

const FEATURES = [
  {
    title: "Modern UI / UX",
    description:
      "Sleek, eye-catching designs tailored to engage your target audience.",
    accent: "yellow",
  },
  {
    title: "Mobile Friendly",
    description:
      "Fully responsive layouts that adapt seamlessly across all mobile and tablet screens.",
    accent: "blue",
  },
  {
    title: "SEO Ready",
    description:
      "Built with SEO best practices to help you rank higher on search engines.",
    accent: "yellow",
  },
  {
    title: "Fast Performance",
    description:
      "Optimized code and lightweight assets for lightning-fast load speeds.",
    accent: "blue",
  },
  {
    title: "Modern Frameworks",
    description:
      "Developed using cutting-edge technologies like React, Tailwind CSS, and Vite.",
    accent: "yellow",
  },
  {
    title: "Dedicated Support",
    description:
      "Reliable assistance to ensure your platform runs smoothly at all times.",
    accent: "blue",
  },
  {
    title: "Affordable Pricing",
    description:
      "Cost-effective digital solutions custom-built to fit startup and small business budgets.",
    accent: "yellow",
  },
  {
    title: "Secure & Reliable",
    description:
      "Robust security implementations to safeguard user data and maintain uptime.",
    accent: "blue",
  },
  {
    title: "24/7 Availability",
    description:
      "Round-the-clock monitoring and support whenever you need assistance.",
    accent: "yellow",
  },
];

const WhyChooseUs = () => {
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
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 18%, rgba(37, 99, 235, 0.22), rgba(10, 20, 48, 0.14) 45%, #000000 78%)",
      }}
      className="relative py-20 bg-black text-white scroll-mt-20 overflow-x-clip border-t border-blue-600/30"
    >
      <style>{`
        @keyframes whyCardEnter {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes whyGlowDrift {
          0%, 100% {
            opacity: 0.4;
            transform: scale(0.96);
          }
          50% {
            opacity: 0.75;
            transform: scale(1.05);
          }
        }
        .animate-why-card {
          animation: whyCardEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-why-glow {
          animation: whyGlowDrift 5s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle Ambient Blue & Yellow Glows */}
      <div className="pointer-events-none absolute -top-10 left-1/4 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl animate-why-glow" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-why-glow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-r from-transparent to-yellow-400 rounded-full" />
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-center">
            Why <span className="text-yellow-400">Choose Us?</span>
          </h2>
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-l from-transparent to-yellow-400 rounded-full" />
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {FEATURES.map((feature, index) => {
            const isYellow = feature.accent === "yellow";
            return (
              <div
                key={feature.title}
                style={{
                  animationDelay: isVisible ? `${index * 90}ms` : "0ms",
                }}
                className={`flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-blue-950/80 via-zinc-950 to-black border border-blue-500/30 shadow-xl hover:border-yellow-400/80 hover:shadow-2xl hover:shadow-yellow-400/10 transition-all duration-300 transform hover:-translate-y-1.5 group ${
                  isVisible ? "animate-why-card" : "opacity-0"
                }`}
              >
                {/* Check Icon Badge */}
                <div
                  className={`shrink-0 p-2.5 rounded-xl border transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                    isYellow
                      ? "bg-yellow-400/15 text-yellow-400 border-yellow-400/40 group-hover:bg-yellow-400 group-hover:text-black"
                      : "bg-blue-600/20 text-blue-300 border-blue-400/40 group-hover:bg-blue-500 group-hover:text-white"
                  }`}
                >
                  <TiTick className="text-2xl" />
                </div>

                {/* Text Details */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-yellow-400 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;