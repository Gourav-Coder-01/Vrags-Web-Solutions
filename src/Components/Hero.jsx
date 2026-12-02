import { useState } from "react";
import { Link } from "react-scroll";
import {
  FaDesktop,
  FaTabletAlt,
  FaMobileAlt,
  FaPlay,
  FaPause,
  FaLaptopCode,
} from "react-icons/fa";

const DEVICE_MODES = [
  { id: "desktop", label: "Desktop", icon: FaDesktop, widthClass: "w-full" },
  { id: "tablet", label: "Tablet", icon: FaTabletAlt, widthClass: "max-w-[380px]" },
  { id: "mobile", label: "Mobile", icon: FaMobileAlt, widthClass: "max-w-[235px]" },
];

const Hero = () => {
  const [device, setDevice] = useState("desktop");
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section
      id="home"
      className="relative min-h-screen bg-gradient-to-br from-black via-blue-950 to-black flex items-center justify-center px-4 sm:px-8 lg:px-16 pt-28 pb-16 overflow-x-clip border-b border-blue-600/30"
    >
      {/* Keyframes for smooth ambient & UI motion without extra libraries */}
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes heroPulseGlow {
          0%, 100% { opacity: 0.45; transform: scale(0.96); }
          50% { opacity: 0.8; transform: scale(1.04); }
        }
        @keyframes barSweep {
          0%, 100% { width: 45%; }
          50% { width: 92%; }
        }
        .animate-hero-float {
          animation: heroFloat 4.5s ease-in-out infinite;
        }
        .animate-hero-glow {
          animation: heroPulseGlow 5s ease-in-out infinite;
        }
        .animate-bar-sweep {
          animation: barSweep 3.2s ease-in-out infinite;
        }
      `}</style>

      {/* Ambient Background Orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-hero-glow" />
      <div className="pointer-events-none absolute bottom-10 right-10 w-80 h-80 bg-yellow-400/15 rounded-full blur-3xl animate-hero-float" />

      <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14 relative z-10">
        {/* Left Side: Content */}
        <div className="w-full lg:w-1/2 text-center lg:text-left text-white space-y-6">
          {/* Animated Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-blue-950/90 text-yellow-400 border border-yellow-400/40 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase shadow-md">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-ping" />
            <span>Responsive Web Engineering</span>
          </div>

          {/* Heading */}
          <h1 className="font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-tight text-white">
            Modern Websites <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-yellow-300 to-white">
              That Grow Your Business
            </span>
          </h1>

          {/* Body Text */}
          <p className="text-base sm:text-lg lg:text-xl text-white/85 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
            Fluid layouts, fast load speeds, and interactive interfaces that
            adapt effortlessly across every screen size—from mobile phones to
            widescreen monitors.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-80}
              className="w-full sm:w-auto text-center px-7 py-3.5 bg-yellow-400 text-black font-extrabold text-sm sm:text-base rounded-xl shadow-lg shadow-yellow-400/20 hover:bg-yellow-300 hover:shadow-yellow-400/35 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              Get Free Quote
            </Link>

            <Link
              to="portfolio"
              smooth={true}
              duration={500}
              offset={-80}
              className="w-full sm:w-auto text-center px-7 py-3.5 bg-blue-950/80 border border-blue-500/50 text-white font-bold text-sm sm:text-base rounded-xl backdrop-blur-sm hover:bg-blue-900 hover:border-yellow-400 hover:text-yellow-400 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              View Portfolio
            </Link>
          </div>
        </div>

        {/* Right Side: Animated Responsive Showcase */}
        <div className="w-full lg:w-1/2 flex flex-col items-center">
          <div className="relative w-full max-w-xl">
            {/* Glow Behind Showcase */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blue-600/30 to-yellow-400/20 rounded-3xl blur-3xl -z-10 animate-hero-glow" />

            <div className="bg-black/85 border border-blue-500/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md space-y-4">
              {/* Top Header & Device Breakpoint Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-blue-500/25">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-yellow-400 text-black text-xs font-bold">
                  <FaLaptopCode />
                  <span>Live Demo</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {DEVICE_MODES.map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setDevice(id)}
                      title={label}
                      aria-label={`Preview ${label} view`}
                      className={`p-2 rounded-lg border text-xs transition-all cursor-pointer ${
                        device === id
                          ? "bg-blue-600 border-yellow-400 text-yellow-400"
                          : "bg-blue-950/50 border-blue-500/30 text-white/75 hover:text-white"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Animated Multi-Device Viewport */}
              <div className="min-h-[300px] sm:min-h-[330px] flex flex-col items-center justify-center py-2">
                <div
                  className={`${
                    DEVICE_MODES.find((d) => d.id === device)?.widthClass
                  } mx-auto transition-all duration-500 ease-out rounded-2xl border-2 border-blue-500/40 bg-gradient-to-b from-blue-950/90 to-zinc-950 p-4 shadow-xl ${
                    isPlaying ? "animate-hero-float" : ""
                  }`}
                >
                  {/* Browser / Device Top Bar */}
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-yellow-400">
                      {device} • 100% Fluid
                    </span>
                  </div>

                  {/* Simulated Responsive Page Layout */}
                  <div className="space-y-3">
                    <div className="h-3 w-28 bg-yellow-400/90 rounded-full" />
                    <div className="h-2.5 w-full bg-white/20 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r from-yellow-400 to-blue-400 rounded-full ${
                          isPlaying ? "animate-bar-sweep" : "w-3/4"
                        }`}
                      />
                    </div>

                    <div
                      className={`grid gap-2.5 pt-1 ${
                        device === "mobile"
                          ? "grid-cols-1"
                          : device === "tablet"
                          ? "grid-cols-2"
                          : "grid-cols-3"
                      }`}
                    >
                      <div className="h-20 rounded-xl bg-blue-600/25 border border-yellow-400/40 p-2.5 flex flex-col justify-between">
                        <span className="w-6 h-2 rounded bg-yellow-400" />
                        <span className="w-full h-2 rounded bg-white/25" />
                      </div>
                      <div className="h-20 rounded-xl bg-blue-600/20 border border-blue-400/30 p-2.5 flex flex-col justify-between">
                        <span className="w-8 h-2 rounded bg-blue-300" />
                        <span className="w-4/5 h-2 rounded bg-white/20" />
                      </div>
                      {device === "desktop" && (
                        <div className="h-20 rounded-xl bg-yellow-400/15 border border-yellow-400/30 p-2.5 flex flex-col justify-between">
                          <span className="w-7 h-2 rounded bg-yellow-300" />
                          <span className="w-3/4 h-2 rounded bg-white/20" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-yellow-400 hover:text-yellow-300 transition-colors cursor-pointer"
                >
                  {isPlaying ? <FaPause /> : <FaPlay />}
                  <span>{isPlaying ? "Pause Motion" : "Play Motion"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;