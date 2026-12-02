import { useEffect, useRef, useState } from "react";
import forever from "../assets/forever.png";
import Restaurant from "../assets/Restaurant.png";
import Salon from "../assets/Salon.png";

const PROJECTS = [
  {
    title: "Forever E-Commerce Platform",
    description:
      "A modern, responsive e-commerce web application with a seamless shopping experience.",
    image: forever,
    link: "https://frontend-pearl-one-55.vercel.app/",
    tag: "E-Commerce",
    badgeColor: "bg-yellow-400 text-black border-yellow-300",
  },
  {
    title: "Restaurant",
    description:
      "Discover a delightful dining experience with delicious food, fresh ingredients, and exceptional flavors. Enjoy a warm ambiance, friendly service, and unforgettable moments with every bite.",
    image: Restaurant,
    link: "https://restaurant-iota-taupe.vercel.app/",
    tag: "Restaurant-booking",
    badgeColor: "bg-blue-950/90 text-yellow-400 border-yellow-400/50",
  },
  {
    title: "Salon",
    description:
      "Experience beauty, style, and self-care at its finest. From trendy haircuts to relaxing spa treatments, we offer premium salon services to help you look confident, feel refreshed, and shine every day.",
    image: Salon,
    link: "https://salon-gold-two.vercel.app/",
    tag: "Salon-web",
    badgeColor: "bg-blue-950/90 text-blue-200 border-blue-400/50",
  },
];

const Portfolio = () => {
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
      id="portfolio"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 18%, rgba(37, 99, 235, 0.22), rgba(10, 20, 48, 0.14) 45%, #000000 78%)",
      }}
      className="relative py-20 bg-black text-white scroll-mt-20 overflow-x-clip border-t border-blue-600/30"
    >
      <style>{`
        @keyframes portfolioCardEnter {
          from {
            opacity: 0;
            transform: translateY(28px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes shineSweep {
          0% {
            transform: translateX(-140%) skewX(-20deg);
          }
          100% {
            transform: translateX(240%) skewX(-20deg);
          }
        }
        .animate-portfolio-card {
          animation: portfolioCardEnter 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .group:hover .animate-shine-sweep {
          animation: shineSweep 0.85s ease-out forwards;
        }
      `}</style>

      {/* Subtle Corner Accents */}
      <div className="pointer-events-none absolute -top-10 left-1/4 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-r from-transparent to-yellow-400 rounded-full" />
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-center">
            Our <span className="text-yellow-400">Portfolio</span>
          </h2>
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-l from-transparent to-yellow-400 rounded-full" />
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PROJECTS.map((project, index) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                animationDelay: isVisible ? `${index * 140}ms` : "0ms",
              }}
              className={`group relative bg-gradient-to-br from-blue-950/80 via-zinc-950 to-black border border-blue-500/30 rounded-2xl overflow-hidden shadow-xl hover:border-yellow-400/80 hover:shadow-2xl hover:shadow-yellow-400/10 transition-all duration-300 transform hover:-translate-y-2 flex flex-col justify-between ${
                isVisible ? "animate-portfolio-card" : "opacity-0"
              }`}
            >
              {/* Image Container with Shine Sweep & Zoom */}
              <div className="relative overflow-hidden bg-black aspect-video flex items-center justify-center border-b border-blue-500/20">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />

                {/* Diagonal Light Sweep on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[140%] animate-shine-sweep"
                />

                {/* Overlay Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide border backdrop-blur-md shadow-md ${project.badgeColor}`}
                  >
                    {project.tag}
                  </span>
                </div>
              </div>

              {/* Content Details */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors duration-300 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* View Live Link Indicator */}
                <div className="pt-4 border-t border-blue-500/20 flex items-center text-yellow-400 text-sm font-bold group-hover:text-yellow-300 transition-colors">
                  <span>Live Preview</span>
                  <svg
                    className="w-4 h-4 ml-2 transform group-hover:translate-x-1.5 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;