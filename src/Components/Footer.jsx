import {
  FaGithub,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import { Link } from "react-scroll";
import logo from "../assets/logo.png";

const FOOTER_LINKS = [
  { to: "home", label: "Home" },
  { to: "about", label: "About" },
  { to: "services", label: "Services" },
  { to: "portfolio", label: "Portfolio" },
  { to: "contact", label: "Contact" },
];

const SOCIAL_LINKS = [
  {
    name: "WhatsApp",
    href: "https://wa.me/917210734600?text=Hello%20Vrags%20Web%20Solutions,%20I%20want%20to%20discuss%20a%20project.",
    icon: FaWhatsapp,
    hoverClass:
      "hover:bg-yellow-400 hover:text-black hover:border-yellow-400",
  },
  {
    name: "GitHub",
    href: "https://github.com/gourav-coder-01",
    icon: FaGithub,
    hoverClass: "hover:bg-blue-600 hover:text-white hover:border-blue-500",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: FaLinkedin,
    hoverClass: "hover:bg-blue-600 hover:text-white hover:border-blue-500",
  },
  {
    name: "Twitter",
    href: "https://twitter.com",
    icon: FaTwitter,
    hoverClass: "hover:bg-blue-600 hover:text-white hover:border-blue-500",
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: FaFacebook,
    hoverClass: "hover:bg-blue-600 hover:text-white hover:border-blue-500",
  },
];

const Footer = () => {
  return (
    <footer className="bg-black border-t border-blue-600/35 text-white">
      {/* Top Main Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          {/* Column 1: Logo & Brief Tagline */}
          <div className="flex flex-col items-center md:items-start space-y-3">
            <a href="/" className="inline-block">
              <img
                src={logo}
                alt="Vrags Web Solutions Logo"
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </a>
            <p className="text-white/75 text-sm max-w-sm leading-relaxed">
              Empowering startups and businesses with modern, fast, and
              responsive web solutions tailored for growth.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="flex flex-col items-center">
            <h4 className="text-lg font-bold text-white mb-4 tracking-wide border-b-2 border-yellow-400 pb-1">
              Quick Links
            </h4>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/85 font-semibold">
              {FOOTER_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    className="hover:text-yellow-400 transition-colors cursor-pointer"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Social & WhatsApp Links */}
          <div className="flex flex-col items-center md:items-end space-y-4">
            <h4 className="text-lg font-bold text-white tracking-wide border-b-2 border-yellow-400 pb-1">
              Connect With Us
            </h4>
            <div className="flex flex-wrap justify-center gap-3">
              {SOCIAL_LINKS.map(({ name, href, icon: Icon, hoverClass }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className={`w-10 h-10 rounded-xl bg-blue-950/60 border border-blue-500/30 flex items-center justify-center text-yellow-400 transition-all duration-300 transform hover:-translate-y-1 ${hoverClass}`}
                >
                  <Icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-blue-950/40 border-t border-blue-500/25 py-4 text-center text-xs sm:text-sm text-white/75">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-yellow-400 font-semibold">
              Vrags Web Solutions
            </span>
            . All rights reserved.
          </p>
          <p className="text-white/60">
            Designed & Developed for digital excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;