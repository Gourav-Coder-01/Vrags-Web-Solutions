import { useEffect, useRef, useState } from "react";
import { scroller } from "react-scroll";
import { AiOutlineClose } from "react-icons/ai";
import { TiTick } from "react-icons/ti";
import Cards from "./Cards";

const SERVICES_LIST = [
  {
    header: "Business websites",
    color: "bg-yellow-400 text-black border-yellow-300",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Web Presence",
    text2:
      "Responsive websites that adapt to any device and help you connect with clients.",
    timeline: "1–2 Weeks",
    idealFor: "Local businesses, service providers, and growing companies",
    deliverables: [
      "Custom mobile-first responsive layout",
      "Core pages for services, about & inquiries",
      "Fast load speeds & clean navigation",
      "SEO-friendly structure & launch support",
    ],
  },
  {
    header: "E-commerce stores",
    color: "bg-blue-950/90 text-yellow-400 border-yellow-400/45",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Online Sales",
    text2:
      "Custom online stores designed to boost sales, streamline shopping, and grow your business.",
    timeline: "2–4 Weeks",
    idealFor: "Retailers, D2C brands, and stores selling products online",
    deliverables: [
      "Product catalog, variants & category browsing",
      "Smooth cart & checkout experience",
      "Mobile-ready shopping & search flow",
      "Performance & conversion optimization",
    ],
  },
  {
    header: "Restaurant & café sites",
    color: "bg-yellow-400 text-black border-yellow-300",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Hospitality",
    text2:
      "Menus, table booking, galleries, maps and online ordering links that make people hungry.",
    timeline: "1–2 Weeks",
    idealFor: "Restaurants, cafés, bakeries, and food & beverage spots",
    deliverables: [
      "Interactive food & drink menu layout",
      "Table reservation & ordering link integration",
      "Photo gallery & location map embed",
      "Mobile-first guest experience",
    ],
  },
  {
    header: "Custom web apps",
    color: "bg-blue-950/90 text-blue-200 border-blue-400/45",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Tailored Systems",
    text2:
      "Dashboards, booking systems, portals and tools built around the way your business works.",
    timeline: "3–6 Weeks",
    idealFor: "Teams needing custom workflows, portals, or interactive tools",
    deliverables: [
      "Custom UI & workflow architecture",
      "Interactive state, forms & data views",
      "Role-ready views & responsive layout",
      "Testing & production deployment",
    ],
  },
  {
    header: "WordPress & CMS",
    color: "bg-yellow-400 text-black border-yellow-300",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Easy Editing",
    text2:
      "Sites you can edit yourself, with simple admin screens for pages, blogs and products.",
    timeline: "1–2 Weeks",
    idealFor: "Businesses wanting self-managed blogs, updates, or content",
    deliverables: [
      "Clean, manageable content blocks & pages",
      "Simple admin editing flow for your team",
      "Responsive layout & media optimization",
      "Handover walkthrough & setup",
    ],
  },
  {
    header: "Website redesign",
    color: "bg-blue-950/90 text-yellow-400 border-yellow-400/45",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Modern Refresh",
    text2:
      "Revamp your existing site with modern design, faster performance, and better client engagement.",
    timeline: "1–2 Weeks",
    idealFor: "Existing sites needing a stronger visual look and UX",
    deliverables: [
      "Updated visual hierarchy & typography",
      "Improved mobile & tablet responsiveness",
      "Faster page rendering & cleaner layout",
      "Clearer calls to action & inquiries",
    ],
  },
  {
    header: "UI/UX design",
    color: "bg-yellow-400 text-black border-yellow-300",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Interface & Flow",
    text2:
      "Clean layouts and easy navigation designed around how your customers actually browse.",
    timeline: "1–2 Weeks",
    idealFor: "New products, redesigns, and design systems",
    deliverables: [
      "Wireframes & interactive layout structure",
      "Consistent color, spacing & component rules",
      "Mobile & desktop screen prototypes",
      "Developer-ready design specs",
    ],
  },
  {
    header: "SEO & speed optimisation",
    color: "bg-blue-950/90 text-blue-200 border-blue-400/45",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Growth & Speed",
    text2:
      "Technical SEO, image optimisation and performance tuning to help you rank and load fast.",
    timeline: "4–7 Days",
    idealFor: "Sites aiming for better search visibility and faster loads",
    deliverables: [
      "Meta tags, headings & semantic structure",
      "Image compression & asset optimization",
      "Core Web Vitals & load speed tuning",
      "Search indexing & performance audit",
    ],
  },
  {
    header: "Hosting & maintenance",
    color: "bg-yellow-400 text-black border-yellow-300",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Ongoing Care",
    text2:
      "Domain, hosting, security updates, backups and quick fixes after your site goes live.",
    timeline: "Ongoing",
    idealFor: "Owners wanting reliable uptime and stress-free updates",
    deliverables: [
      "Deployment, domain & SSL configuration",
      "Regular updates, backups & uptime checks",
      "Bug fixes & minor content tweaks",
      "Priority technical support",
    ],
  },
  {
    header: "Landing pages",
    color: "bg-blue-950/90 text-yellow-400 border-yellow-400/45",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "High Conversion",
    text2:
      "Focused pages built to capture attention and drive conversions with clean layouts.",
    timeline: "3–5 Days",
    idealFor: "Ad campaigns, product launches, and lead offers",
    deliverables: [
      "High-contrast hero & clear value pitch",
      "Structured sections guiding user action",
      "Fast load time & form/CTA integration",
      "Responsive layout across screen sizes",
    ],
  },
  {
    header: "Portfolio websites",
    color: "bg-yellow-400 text-black border-yellow-300",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Showcase",
    text2:
      "Showcase your work, skills and story with a clean site for freelancers, creatives and professionals.",
    timeline: "5–10 Days",
    idealFor: "Freelancers, studios, creators, and consultants",
    deliverables: [
      "Project case studies & visual gallery",
      "About, skills & inquiry contact flow",
      "Smooth animations & fast media loading",
      "Mobile-first responsive presentation",
    ],
  },
  {
    header: "Booking & payments",
    color: "bg-blue-950/90 text-blue-200 border-blue-400/45",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Transactions",
    text2:
      "Appointment scheduling, online booking and secure payment integration for services and shops.",
    timeline: "1–3 Weeks",
    idealFor: "Service bookings, consultations, classes, and paid orders",
    deliverables: [
      "Booking/scheduling & checkout flow",
      "Payment gateway & confirmation setup",
      "Input validation & clear status feedback",
      "Mobile-friendly booking experience",
    ],
  },
  {
    header: "API & integrations",
    color: "bg-yellow-400 text-black border-yellow-300",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Connected Tools",
    text2:
      "Connect your site to CRMs, email tools, payment services, maps, chat and other third-party systems.",
    timeline: "1–2 Weeks",
    idealFor: "Businesses automating leads, notifications, or external tools",
    deliverables: [
      "Third-party API & webhook connections",
      "Lead capture, messaging & form routing",
      "Error handling & data sync checks",
      "Documentation & live verification",
    ],
  },
  {
    header: "Progressive web apps",
    color: "bg-blue-950/90 text-yellow-400 border-yellow-400/45",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "App-Like Web",
    text2:
      "App-like websites that load fast, work smoothly on phones and can be added to the home screen.",
    timeline: "2–4 Weeks",
    idealFor: "Mobile-heavy audiences wanting fast, installable web apps",
    deliverables: [
      "Web app manifest & home-screen icon setup",
      "Fast caching & smooth mobile navigation",
      "Responsive app-like UI components",
      "Cross-device browser testing",
    ],
  },
  {
    header: "Branding & graphics",
    color: "bg-yellow-400 text-black border-yellow-300",
    borderColor:
      "border-blue-500/30 hover:border-yellow-400 hover:shadow-yellow-400/15",
    text1: "Visual Identity",
    text2:
      "Logos, colour palettes and social media graphics so your website and brand look consistent.",
    timeline: "1–2 Weeks",
    idealFor: "New ventures and brands refreshing their visual identity",
    deliverables: [
      "Logo concepts & brand color system",
      "Typography & visual asset kit",
      "Social media & marketing graphics",
      "Consistent web & print-ready files",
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
      { threshold: 0.08 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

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
          "radial-gradient(circle at 50% 15%, rgba(37, 99, 235, 0.22), rgba(10, 20, 48, 0.14) 45%, #000000 78%)",
      }}
      className="relative py-20 bg-black text-white scroll-mt-20 overflow-x-clip border-t border-blue-600/30"
    >
      <style>{`
        @keyframes serviceCardUp {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.98);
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
      `}</style>

      {/* Subtle Corner Accents */}
      <div
        style={{ animation: "serviceGlowPulse 5.5s ease-in-out infinite" }}
        className="pointer-events-none absolute -top-10 left-1/4 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl"
      />
      <div
        style={{ animation: "serviceGlowPulse 5.5s ease-in-out infinite" }}
        className="pointer-events-none absolute bottom-0 right-1/4 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          style={{
            animation: isVisible
              ? "serviceCardUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0ms both"
              : "none",
          }}
          className={`max-w-2xl mb-12 ${isVisible ? "" : "opacity-0"}`}
        >
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4">
            Everything your business{" "}
            <span className="text-yellow-400">needs online</span>
          </h2>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed">
            From a simple one-page site to a full online store, we handle
            design, development and launch so you can focus on running your
            business.
          </p>
        </div>

        {/* Cards Grid with Uniform Row Heights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {SERVICES_LIST.map((service, index) => (
            <div
              key={service.header}
              role="button"
              tabIndex={0}
              onClickCapture={() => setSelectedService(service)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedService(service);
                }
              }}
              style={{
                animation: isVisible
                  ? `serviceCardUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${(index + 1) * 65}ms both`
                  : "none",
              }}
              className={`h-full flex cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded-2xl [&>*]:w-full [&>*]:h-full ${
                isVisible ? "" : "opacity-0"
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
            style={{
              animation:
                "modalPopIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) both",
            }}
            className="relative w-full max-w-lg rounded-3xl bg-linear-to-br from-blue-950 via-zinc-950 to-black border border-yellow-400/50 p-6 sm:p-8 shadow-2xl text-white space-y-6"
          >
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

            <p className="text-white/85 text-sm sm:text-base leading-relaxed">
              {selectedService.text2}
            </p>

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