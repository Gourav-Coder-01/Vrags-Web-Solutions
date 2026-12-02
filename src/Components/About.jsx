import { useEffect, useRef, useState } from "react";
import { Link } from "react-scroll";
import { FaCheck } from "react-icons/fa";

const PILLS = [
  "Responsive Design",
  "SEO Optimized",
  "Fast Loading",
  "Secure & Reliable",
];

const PILLARS = [
  {
    title: "Who we are",
    description:
      "Vrags Web Solutions is a startup dedicated to building modern, reliable, and innovative web solutions tailored for success.",
  },
  {
    title: "Our mission",
    description:
      "To make digital transformation simple and impactful for startups and small businesses worldwide.",
  },
  {
    title: "Our values",
    description:
      "Creativity, transparency, and customer success guide everything we do. We aim to be your trusted digital partner.",
  },
];

const About = () => {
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
      id="about"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 18%, rgba(37, 99, 235, 0.22), rgba(10, 20, 48, 0.14) 45%, #000000 78%)",
      }}
      className="relative py-20 bg-black text-white scroll-mt-20 overflow-x-clip border-t border-blue-600/30"
    >
      <style>{`
        @keyframes aboutSlideUp {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes aboutGlowPulse {
          0%, 100% {
            opacity: 0.35;
            transform: scale(0.96);
          }
          50% {
            opacity: 0.65;
            transform: scale(1.04);
          }
        }
        .animate-about-up {
          animation: aboutSlideUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-about-glow {
          animation: aboutGlowPulse 5.5s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -top-10 left-1/4 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl animate-about-glow" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-about-glow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading matching image */}
        <div
          style={{ animationDelay: isVisible ? "0ms" : "0ms" }}
          className={`mb-10 ${isVisible ? "animate-about-up" : "opacity-0"}`}
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            About <span className="text-yellow-400">Vrags Web Solutions</span>
          </h2>
        </div>

        {/* 4 Checkmark Pill Cards matching image */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {PILLS.map((label, index) => (
            <div
              key={label}
              style={{
                animationDelay: isVisible ? `${(index + 1) * 90}ms` : "0ms",
              }}
              className={`group flex items-center gap-3.5 px-5 py-4 rounded-2xl bg-gradient-to-br from-blue-950/80 via-zinc-950 to-black border border-blue-500/30 hover:border-yellow-400/80 hover:shadow-lg hover:shadow-yellow-400/10 transition-all duration-300 transform hover:-translate-y-1 ${
                isVisible ? "animate-about-up" : "opacity-0"
              }`}
            >
              <span className="shrink-0 w-7 h-7 rounded-full bg-yellow-400 text-black flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                <FaCheck className="text-xs" />
              </span>
              <span className="text-sm sm:text-base font-bold text-white group-hover:text-yellow-400 transition-colors duration-300">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* 3 Pillar Cards matching image */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {PILLARS.map((pillar, index) => (
            <div
              key={pillar.title}
              style={{
                animationDelay: isVisible ? `${(index + 5) * 110}ms` : "0ms",
              }}
              className={`group rounded-2xl bg-gradient-to-br from-blue-950/80 via-zinc-950 to-black border border-blue-500/30 hover:border-yellow-400/80 hover:shadow-xl hover:shadow-yellow-400/10 p-6 sm:p-7 transition-all duration-300 transform hover:-translate-y-1.5 ${
                isVisible ? "animate-about-up" : "opacity-0"
              }`}
            >
              <h3 className="text-lg sm:text-xl font-bold text-yellow-400 mb-3">
                {pillar.title}
              </h3>
              <p className="text-white/85 text-sm sm:text-base leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Statement matching image */}
        <div
          style={{
            animationDelay: isVisible ? "820ms" : "0ms",
          }}
          className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2 ${
            isVisible ? "animate-about-up" : "opacity-0"
          }`}
        >
          <p className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Ready to grow online?{" "}
            <span className="text-yellow-400">
              Let’s build your vision together.
            </span>
          </p>

          <Link
            to="contact"
            smooth={true}
            duration={500}
            offset={-80}
            className="w-fit px-6 py-3 rounded-xl bg-yellow-400 text-black font-extrabold text-sm shadow-lg shadow-yellow-400/20 hover:bg-yellow-300 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
          >
            Get Free Quote
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;