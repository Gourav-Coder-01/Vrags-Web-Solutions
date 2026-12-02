import { useEffect, useRef, useState } from "react";
import { Link } from "react-scroll";
import { GrSecure } from "react-icons/gr";
import { IoReloadOutline } from "react-icons/io5";
import { TbSeo } from "react-icons/tb";
import { TiTick } from "react-icons/ti";
import { HiArrowRight } from "react-icons/hi";

const FEATURES = [
  {
    title: "Responsive Design",
    description: "Adapts cleanly across phones, tablets, and desktops.",
    icon: TiTick,
    iconBg: "bg-yellow-400 text-black border-yellow-300",
    iconSize: "text-3xl p-2",
    extraClass: "",
  },
  {
    title: "SEO Optimized",
    description: "Clean structure and metadata built for search visibility.",
    icon: TbSeo,
    iconBg: "bg-blue-600 text-white border-blue-400/50",
    iconSize: "text-3xl p-2.5",
    extraClass: "",
  },
  {
    title: "Fast Loading",
    description: "Lightweight components and snappy performance.",
    icon: IoReloadOutline,
    iconBg: "bg-yellow-400 text-black border-yellow-300",
    iconSize: "text-3xl p-2.5",
    extraClass: "animate-slow-spin",
  },
  {
    title: "Secure & Reliable",
    description: "Safe practices, dependable uptime, and steady care.",
    icon: GrSecure,
    iconBg: "bg-blue-600 text-white border-blue-400/50",
    iconSize: "text-3xl p-2.5",
    extraClass: "",
  },
];

const ABOUT_POINTS = [
  {
    label: "Who We Are",
    text: "Vrags Web Solutions is a startup dedicated to building modern, reliable, and innovative web solutions tailored for success.",
  },
  {
    label: "Our Mission",
    text: "To make digital transformation simple and impactful for startups and small businesses worldwide.",
  },
  {
    label: "Our Values",
    text: "Creativity, transparency, and customer success guide everything we do. We aim to be your trusted digital partner.",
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
        @keyframes aboutFadeUp {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes slowSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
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
          animation: aboutFadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-slow-spin {
          animation: slowSpin 7s linear infinite;
        }
        .animate-about-glow {
          animation: aboutGlowPulse 5.5s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle Ambient Blue & Yellow Glows */}
      <div className="pointer-events-none absolute -top-10 left-1/4 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl animate-about-glow" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-about-glow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-r from-transparent to-yellow-400 rounded-full" />
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            About <span className="text-yellow-400">Us</span>
          </h2>
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-l from-transparent to-yellow-400 rounded-full" />
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {FEATURES.map(
            ({ title, description, icon: Icon, iconBg, iconSize, extraClass }, index) => (
              <div
                key={title}
                style={{
                  animationDelay: isVisible ? `${index * 110}ms` : "0ms",
                }}
                className={`group flex items-start gap-4 p-5 rounded-2xl bg-gradient-to-br from-blue-950/80 via-zinc-950 to-black border border-blue-500/30 hover:border-yellow-400/80 hover:shadow-xl hover:shadow-yellow-400/10 transition-all duration-300 transform hover:-translate-y-1.5 ${
                  isVisible ? "animate-about-up" : "opacity-0"
                }`}
              >
                <div
                  className={`shrink-0 ${iconBg} ${iconSize} rounded-xl border shadow-md group-hover:scale-110 transition-transform duration-300 flex items-center justify-center`}
                >
                  <Icon className={extraClass} />
                </div>

                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-yellow-400 transition-colors duration-300 mb-1">
                    {title}
                  </h3>
                  <p className="text-white/75 text-xs sm:text-sm leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            )
          )}
        </div>

        {/* Content Box / Paragraphs */}
        <div
          style={{
            animationDelay: isVisible ? "380ms" : "0ms",
          }}
          className={`max-w-4xl mx-auto bg-gradient-to-br from-blue-950/85 via-zinc-950 to-black border border-blue-500/35 hover:border-yellow-400/40 p-6 sm:p-10 rounded-3xl shadow-2xl space-y-6 transition-colors duration-300 ${
            isVisible ? "animate-about-up" : "opacity-0"
          }`}
        >
          <div className="space-y-5">
            {ABOUT_POINTS.map(({ label, text }) => (
              <div
                key={label}
                className="pl-4 border-l-2 border-yellow-400/50 hover:border-yellow-400 transition-colors duration-300"
              >
                <p className="text-white/90 text-base sm:text-lg leading-relaxed">
                  <strong className="text-yellow-400 font-bold block sm:inline text-lg sm:text-xl mb-1 sm:mb-0 sm:mr-2">
                    {label}:
                  </strong>
                  {text}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-yellow-400/25 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-yellow-400 text-lg sm:text-2xl font-bold tracking-wide text-center sm:text-left">
              Ready to grow online? Let’s build your vision together.
            </p>

            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-80}
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 bg-yellow-400 text-black font-extrabold text-sm rounded-xl shadow-lg shadow-yellow-400/20 hover:bg-yellow-300 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              <span>Let’s Talk</span>
              <HiArrowRight className="text-base" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;