import { useEffect, useRef, useState } from "react";
import { scroller } from "react-scroll";
import { AiOutlineClose } from "react-icons/ai";
import { TiTick } from "react-icons/ti";
import Cards from "./Cards";

const SERVICES_LIST = [
  {
    header: "Business Website",
    color: "bg-yellow-400 text-black border-yellow-300",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Modern & Responsive",
    text2:
      "Responsive websites that adapt to any device and help you connect with clients.",
    timeline: "1–2 Weeks",
    idealFor: "Local businesses, service providers, and growing companies",
    deliverables: [
      "Custom mobile-first responsive layout",
      "Service showcase, about & FAQ sections",
      "Validated contact form & WhatsApp quick-connect",
      "On-page SEO setup & deployment",
    ],
  },
  {
    header: "Landing Pages",
    color: "bg-blue-950/90 text-yellow-400 border-yellow-400/45",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "High Impact Design",
    text2:
      "Focused pages built to capture attention and drive conversions with clean layouts.",
    timeline: "3–5 Days",
    idealFor: "Ad campaigns, product launches, and lead-generation offers",
    deliverables: [
      "Conversion-focused hero & value proposition",
      "Clear call-to-action flow & trust proof",
      "Fast load speeds & smooth section navigation",
      "Responsive layout across mobile & desktop",
    ],
  },
  {
    header: "E-Commerce",
    color: "bg-yellow-400 text-black border-yellow-300",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "High Conversion",
    text2:
      "Custom online stores designed to boost sales, streamline shopping, and grow your business.",
    timeline: "2–4 Weeks",
    idealFor: "Retailers, D2C brands, and stores selling products online",
    deliverables: [
      "Catalog, product cards & category browsing",
      "Smooth cart & checkout user experience",
      "Mobile-friendly shopping & filter views",
      "Performance & SEO readiness",
    ],
  },
  {
    header: "Website Redesign",
    color: "bg-blue-950/90 text-blue-200 border-blue-400/45",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Improve & Refresh",
    text2:
      "Revamp your existing site with modern design, faster performance, and better client engagement.",
    timeline: "1–2 Weeks",
    idealFor: "Outdated sites needing a modern UI, better UX, and faster speeds",
    deliverables: [
      "Visual refresh with modern UI & typography",
      "Improved mobile responsiveness & spacing",
      "Faster asset loading & cleaner structure",
      "Updated inquiry & conversion touchpoints",
    ],
  },
];

const Services = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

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

  // Close modal on Escape key and lock background scroll while open
  useEffect(() => {
    if (!selectedService) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedService(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedService]);

  const handleGetQuote = () => {
    setSelectedService(null);
    setTimeout(() => {
      scroller.scrollTo("contact", {
        smooth: true,
        duration: 500,
        offset: -80,
      });
    }, 120);
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 18%, rgba(37, 99, 235, 0.22), rgba(10, 20, 48, 0.14) 45%, #000000 78%)",
      }}
      className="relative py-20 bg-black text-white scroll-mt-20 overflow-x-clip border-t border-blue-600/30"
    >
      <style>{`
        @keyframes serviceCardUp {
          from {
            opacity: 0;
            transform: translateY(28px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes serviceGlowPulse {
          0%, 100% {
            opacity: 0.35;
            transform: scale(0.96);
          }
          50% {
            opacity: 0.65;
            transform: scale(1.04);
          }
        }
        @keyframes modalPopIn {
          from {
            opacity: 0;
            transform: translateY(16px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-service-card {
          animation: serviceCardUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-service-glow {
          animation: serviceGlowPulse 5.5s ease-in-out infinite;
        }
        .animate-modal-in {
          animation: modalPopIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Subtle Corner Accents */}
      <div className="pointer-events-none absolute -top-10 left-1/4 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl animate-service-glow" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-service-glow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-r from-transparent to-yellow-400 rounded-full" />
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Our <span className="text-yellow-400">Services</span>
          </h2>
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-l from-transparent to-yellow-400 rounded-full" />
        </div>

        {/* Cards Grid with Staggered Entrance */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 items-stretch">
          {SERVICES_LIST.map((service, index) => (
            <div
              key={service.header}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedService(service)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedService(service);
                }
              }}
              style={{
                animationDelay: isVisible ? `${index * 120}ms` : "0ms",
              }}
              className={`flex cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded-2xl ${
                isVisible ? "animate-service-card" : "opacity-0"
              }`}
            >
              <Cards
                header={service.header}
                color={service.color}
                borderColor={service.borderColor}
                text1={service.text1}
                text2={service.text2}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Service Details Popup Modal */}
      {selectedService && (
        <div
          onClick={() => setSelectedService(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-gradient-to-br from-blue-950 via-zinc-950 to-black border border-yellow-400/50 p-6 sm:p-8 shadow-2xl text-white animate-modal-in space-y-6"
          >
            {/* Header & Close Button */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold border mb-2 ${selectedService.color}`}
                >
                  {selectedService.text1}
                </span>
                <h3
                  id="service-modal-title"
                  className="text-2xl sm:text-3xl font-extrabold text-white"
                >
                  {selectedService.header}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close popup"
                className="p-2 rounded-xl bg-blue-950/80 border border-blue-500/30 text-white/80 hover:text-yellow-400 hover:border-yellow-400 transition-colors cursor-pointer"
              >
                <AiOutlineClose className="text-xl" />
              </button>
            </div>

            {/* Summary */}
            <p className="text-white/85 text-sm sm:text-base leading-relaxed">
              {selectedService.text2}
            </p>

            {/* Quick Info Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-black/50 border border-blue-500/25 rounded-2xl p-4">
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-yellow-400 font-bold">
                  Estimated Timeline
                </span>
                <span className="text-sm font-semibold text-white">
                  {selectedService.timeline}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-yellow-400 font-bold">
                  Best For
                </span>
                <span className="text-sm font-semibold text-white">
                  {selectedService.idealFor}
                </span>
              </div>
            </div>

            {/* Deliverables */}
            <div className="space-y-2.5">
              <h4 className="text-sm font-bold uppercase tracking-wider text-yellow-400">
                What’s Included
              </h4>
              <ul className="space-y-2">
                {selectedService.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-white/90"
                  >
                    <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-yellow-400/15 border border-yellow-400/40 text-yellow-400 flex items-center justify-center">
                      <TiTick className="text-base" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-blue-950/80 border border-blue-500/40 text-white text-sm font-semibold hover:border-yellow-400 hover:text-yellow-400 transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleGetQuote}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-yellow-400 text-black text-sm font-extrabold shadow-lg shadow-yellow-400/20 hover:bg-yellow-300 transition-all cursor-pointer"
              >
                Request Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;