import { useEffect, useRef, useState } from "react";
import { GiDiscussion } from "react-icons/gi";
import { MdDesignServices, MdDeveloperMode } from "react-icons/md";
import { PiRocketLaunchThin } from "react-icons/pi";

const STEPS = [
  {
    id: "01",
    title: "Discussion",
    description:
      "Understanding your vision, business goals, and project requirements.",
    icon: GiDiscussion,
    iconBg: "bg-blue-600 text-white",
    badgeColor: "bg-blue-950/90 text-blue-300 border-blue-500/40",
    lineColor: "from-blue-500 to-yellow-400",
  },
  {
    id: "02",
    title: "Design",
    description:
      "Crafting wireframes and modern UI/UX concepts tailored to your brand.",
    icon: MdDesignServices,
    iconBg: "bg-yellow-400 text-black",
    badgeColor: "bg-yellow-400/15 text-yellow-300 border-yellow-400/40",
    lineColor: "from-yellow-400 to-blue-500",
  },
  {
    id: "03",
    title: "Development",
    description:
      "Building fast, responsive, and secure web solutions with clean code.",
    icon: MdDeveloperMode,
    iconBg: "bg-blue-600 text-white",
    badgeColor: "bg-blue-950/90 text-blue-300 border-blue-500/40",
    lineColor: "from-blue-500 to-yellow-400",
  },
  {
    id: "04",
    title: "Launch",
    description:
      "Testing, optimizing performance, and deploying your project live.",
    icon: PiRocketLaunchThin,
    iconBg: "bg-yellow-400 text-black",
    badgeColor: "bg-yellow-400/15 text-yellow-300 border-yellow-400/40",
    lineColor: "from-yellow-400 to-white",
  },
];

const Our_process = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Trigger staggered entrance animation when section enters viewport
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
      id="process"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 18%, rgba(37, 99, 235, 0.22), rgba(10, 20, 48, 0.14) 45%, #000000 78%)",
      }}
      className="relative py-20 bg-black text-white overflow-x-clip border-t border-blue-600/30"
    >
      <style>{`
        @keyframes processCardUp {
          from {
            opacity: 0;
            transform: translateY(28px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes flowPulse {
          0%, 100% {
            background-position: 0% 50%;
            opacity: 0.45;
          }
          50% {
            background-position: 100% 50%;
            opacity: 0.95;
          }
        }
        @keyframes iconBob {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }
        .animate-process-card {
          animation: processCardUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-flow-line {
          background-size: 200% 200%;
          animation: flowPulse 3.5s ease-in-out infinite;
        }
        .group:hover .animate-icon-bob {
          animation: iconBob 1.4s ease-in-out infinite;
        }
      `}</style>

      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -top-10 left-1/4 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-r from-transparent to-yellow-400 rounded-full" />
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-center">
            Our <span className="text-yellow-400">Process</span>
          </h2>
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-l from-transparent to-yellow-400 rounded-full" />
        </div>

        {/* Process Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Animated Desktop Connector Line Behind Cards */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-blue-500 via-yellow-400 to-blue-500 animate-flow-line z-0"
          />

          {STEPS.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.id}
                style={{
                  animationDelay: isVisible ? `${index * 130}ms` : "0ms",
                }}
                className={`relative z-10 group bg-gradient-to-br from-blue-950/80 via-zinc-950 to-black border border-blue-500/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-yellow-400/80 hover:shadow-2xl hover:shadow-yellow-400/10 transition-all duration-300 transform hover:-translate-y-2 ${
                  isVisible ? "animate-process-card" : "opacity-0"
                }`}
              >
                {/* Watermark Step Number in Background */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-5 text-5xl font-black text-white/[0.04] group-hover:text-yellow-400/10 transition-colors duration-300 select-none"
                >
                  {step.id}
                </span>

                {/* Step Number Tag & Icon */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`p-3.5 rounded-xl ${step.iconBg} shadow-lg text-3xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}
                    >
                      <IconComponent className="animate-icon-bob" />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider border ${step.badgeColor}`}
                    >
                      STEP {step.id}
                    </span>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors duration-300">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-white/80 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Decorative Line Accent */}
                <div
                  className={`mt-6 h-1 w-12 rounded-full bg-gradient-to-r ${step.lineColor} group-hover:w-full transition-all duration-500`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Our_process;