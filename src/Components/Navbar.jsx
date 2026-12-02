import { useEffect, useRef, useState } from "react";
import logo from "../assets/logo.png";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineClose } from "react-icons/ai";
import { Link } from "react-scroll";

const NAV_LINKS = [
  { to: "home", label: "Home" },
  { to: "about", label: "About" },
  { to: "services", label: "Services" },
  { to: "portfolio", label: "Portfolio" },
  { to: "contact", label: "Contact Us" },
];

const SCROLL_DURATION = 500;

const Navbar = () => {
  const [navOpen, setNavOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const scrollLockRef = useRef(null);
  const unlockTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    };
  }, []);

  const handleLinkClick = (to) => {
    setActiveLink(to);
    setNavOpen(false);
    scrollLockRef.current = to;

    if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    unlockTimerRef.current = setTimeout(() => {
      scrollLockRef.current = null;
    }, SCROLL_DURATION + 120);
  };

  const handleSetActive = (to) => {
    // Ignore intermediate sections while smoothly scrolling to a clicked target
    if (scrollLockRef.current && scrollLockRef.current !== to) {
      return;
    }
    if (scrollLockRef.current === to) {
      scrollLockRef.current = null;
    }
    setActiveLink(to);
  };

  return (
    <>
      <style>{`
        @keyframes navSlideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes mobileItemIn {
          from {
            opacity: 0;
            transform: translateX(-12px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-nav-enter {
          animation: navSlideDown 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-mobile-item {
          animation: mobileItemIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 animate-nav-enter ${
          scrolled
            ? "bg-black/95 backdrop-blur-lg border-b border-yellow-400/35 shadow-2xl shadow-blue-950/60"
            : "bg-black/80 backdrop-blur-md border-b border-blue-600/35 shadow-lg"
        }`}
      >
        <nav className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-8 py-3">
          {/* Logo with subtle hover scale */}
          <a
            href="/"
            className="flex items-center group focus:outline-none"
            aria-label="Home"
          >
            <img
              src={logo}
              alt="logo"
              className="h-14 sm:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation with Animated Underline Bar */}
          <ul className="hidden md:flex items-center space-x-8 text-base font-semibold tracking-wide">
            {NAV_LINKS.map(({ to, label }) => {
              const isActive = activeLink === to;
              return (
                <li key={to} className="relative">
                  <Link
                    to={to}
                    smooth={true}
                    duration={SCROLL_DURATION}
                    offset={-80}
                    spy={true}
                    onSetActive={() => handleSetActive(to)}
                    onClick={() => handleLinkClick(to)}
                    className={`group relative inline-block py-1.5 cursor-pointer transition-colors duration-300 ${
                      isActive
                        ? "text-yellow-400"
                        : "text-white hover:text-yellow-400"
                    }`}
                  >
                    <span>{label}</span>

                    {/* Animated Bottom Underline */}
                    <span
                      className={`pointer-events-none absolute left-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-yellow-400 via-yellow-300 to-blue-400 rounded-full transition-all duration-300 ease-out ${
                        isActive
                          ? "w-full opacity-100"
                          : "w-0 opacity-0 group-hover:w-full group-hover:opacity-80"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile Hamburger / Close Button with Smooth Rotation */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={() => setNavOpen(!navOpen)}
              className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-blue-950/70 border border-blue-500/35 text-yellow-400 hover:border-yellow-400 hover:text-yellow-300 focus:outline-none transition-all duration-300 cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={navOpen}
            >
              <span
                className={`absolute transition-all duration-300 ${
                  navOpen
                    ? "opacity-100 rotate-0 scale-100"
                    : "opacity-0 rotate-90 scale-75 pointer-events-none"
                }`}
              >
                <AiOutlineClose className="text-2xl" />
              </span>
              <span
                className={`absolute transition-all duration-300 ${
                  navOpen
                    ? "opacity-0 -rotate-90 scale-75 pointer-events-none"
                    : "opacity-100 rotate-0 scale-100"
                }`}
              >
                <RxHamburgerMenu className="text-2xl" />
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu with Staggered Slide-In */}
        {navOpen && (
          <div className="md:hidden bg-gradient-to-b from-blue-950 to-black border-t border-yellow-400/30 shadow-2xl px-6 py-5">
            <ul className="flex flex-col space-y-2.5 font-semibold text-base">
              {NAV_LINKS.map(({ to, label }, index) => {
                const isActive = activeLink === to;
                return (
                  <li
                    key={to}
                    style={{ animationDelay: `${index * 45}ms` }}
                    className="animate-mobile-item"
                  >
                    <Link
                      to={to}
                      smooth={true}
                      duration={SCROLL_DURATION}
                      offset={-80}
                      spy={true}
                      onSetActive={() => handleSetActive(to)}
                      onClick={() => handleLinkClick(to)}
                      className={`flex items-center justify-between py-2.5 px-4 rounded-xl cursor-pointer transition-all duration-300 ${
                        isActive
                          ? "bg-yellow-400/15 text-yellow-400 border-l-4 border-yellow-400 underline decoration-yellow-400 decoration-2 underline-offset-4"
                          : "text-white hover:bg-blue-900/50 hover:text-yellow-400 hover:translate-x-1"
                      }`}
                    >
                      <span>{label}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;