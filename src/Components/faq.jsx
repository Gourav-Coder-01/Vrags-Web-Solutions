import { useEffect, useRef, useState } from "react";

const FAQS = [
  {
    question: "How long does a website take?",
    answer:
      "Most standard business websites take between 1 to 2 weeks to complete, depending on the scope and features required.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Our pricing is custom-tailored to your startup or business budget. We offer affordable packages starting from basic landing pages to full e-commerce platforms.",
  },
  {
    question: "Will it be mobile responsive?",
    answer:
      "Yes! Every website we build is 100% responsive and optimized to look and function perfectly across mobile phones, tablets, and desktops.",
  },
  {
    question: "Do you provide SEO?",
    answer:
      "Absolutely. All our websites are built with on-page SEO best practices, clean semantics, and fast loading speeds to help you rank higher on search engines.",
  },
];

const FAQ = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);
  const [phone, setPhone] = useState("");
  const [result, setResult] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const toggleFAQ = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // Allow only numeric digits up to 10 characters
  const handlePhoneChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(digitsOnly);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult({ type: "", text: "" });

    const formData = new FormData(event.target);
    const name = formData.get("name")?.trim();
    const email = formData.get("email")?.trim();
    const message = formData.get("message")?.trim();

    if (!name || !email || !message) {
      setResult({
        type: "error",
        text: "Please fill out all required fields.",
      });
      return;
    }

    if (phone.length !== 10) {
      setResult({
        type: "error",
        text: "Please enter a valid 10-digit phone number.",
      });
      return;
    }

    setIsSubmitting(true);
    setResult({ type: "info", text: "Sending..." });

    formData.set("name", name);
    formData.set("email", email);
    formData.set("phone", phone);
    formData.set("message", message);
    formData.append("access_key", "9136a1a3-4c6d-40e2-9383-7e293c385790");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult({
          type: "success",
          text: "Success! Your message has been sent.",
        });
        event.target.reset();
        setPhone("");
      } else {
        setResult({
          type: "error",
          text: data.message || "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      setResult({
        type: "error",
        text: "Network error. Please check your connection.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 18%, rgba(37, 99, 235, 0.22), rgba(10, 20, 48, 0.14) 45%, #000000 78%)",
      }}
      className="relative py-20 bg-black text-white scroll-mt-20 overflow-x-clip border-t border-blue-600/30"
    >
      <style>{`
        @keyframes faqSectionUp {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes faqGlowPulse {
          0%, 100% {
            opacity: 0.35;
            transform: scale(0.96);
          }
          50% {
            opacity: 0.65;
            transform: scale(1.04);
          }
        }
        @keyframes statusFadeIn {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* Subtle Ambient Glows */}
      <div
        style={{ animation: "faqGlowPulse 5.5s ease-in-out infinite" }}
        className="pointer-events-none absolute -top-10 left-1/4 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl"
      />
      <div
        style={{ animation: "faqGlowPulse 5.5s ease-in-out infinite" }}
        className="pointer-events-none absolute bottom-0 right-1/4 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          style={{
            animation: isVisible
              ? "faqSectionUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0ms both"
              : "none",
          }}
          className={`flex items-center justify-center gap-4 mb-16 ${
            isVisible ? "" : "opacity-0"
          }`}
        >
          <div className="h-0.5 w-12 sm:w-24 bg-linear-to-r from-transparent to-yellow-400 rounded-full" />
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-center">
            Got Questions? <span className="text-yellow-400">Let's Connect</span>
          </h2>
          <div className="h-0.5 w-12 sm:w-24 bg-linear-to-l from-transparent to-yellow-400 rounded-full" />
        </div>

        {/* Main Grid: FAQ & Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* FAQ Accordion Section */}
          <div
            style={{
              animation: isVisible
                ? "faqSectionUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) 120ms both"
                : "none",
            }}
            className={`space-y-6 ${isVisible ? "" : "opacity-0"}`}
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Frequently Asked Questions
              </h3>
              <p className="text-white/75 text-sm">
                Quick answers to common questions about our web development
                services.
              </p>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={faq.question}
                    style={{
                      animation: isVisible
                        ? `faqSectionUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${
                            180 + index * 80
                          }ms both`
                        : "none",
                    }}
                    className={`bg-linear-to-br from-blue-950/75 via-zinc-950 to-black border rounded-2xl overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? "border-yellow-400/75 shadow-lg shadow-yellow-400/10"
                        : "border-blue-500/30 hover:border-yellow-400/50"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-white hover:text-yellow-400 transition-colors duration-300 focus:outline-none cursor-pointer group"
                    >
                      <span>{faq.question}</span>
                      <svg
                        className={`w-5 h-5 shrink-0 transform transition-transform duration-300 ease-out text-yellow-400 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    {/* Smooth Grid-Row Accordion Transition */}
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5 text-white/85 text-sm sm:text-base border-t border-blue-500/20 pt-3 leading-relaxed">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Professional Contact Form */}
          <div
            style={{
              animation: isVisible
                ? "faqSectionUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) 220ms both"
                : "none",
            }}
            className={`bg-linear-to-br from-blue-950/80 via-zinc-950 to-black border border-blue-500/35 hover:border-yellow-400/40 p-6 sm:p-8 rounded-3xl shadow-2xl transition-colors duration-300 relative ${
              isVisible ? "" : "opacity-0"
            }`}
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-white mb-1">
                Get Free <span className="text-yellow-400">Quote</span>
              </h3>
              <p className="text-white/75 text-sm">
                Fill out the form below and we'll get back to you within 24
                hours.
              </p>
            </div>

            <form onSubmit={onSubmit} className="space-y-4" noValidate>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-blue-300 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Gourav Kumar"
                  className="w-full bg-blue-950/35 border border-blue-500/30 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/25 transition-all duration-300 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-blue-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="gourav@example.com"
                  className="w-full bg-blue-950/35 border border-blue-500/30 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/25 transition-all duration-300 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-blue-300 mb-1.5">
                  Phone Number (10 Digits)
                </label>
                <input
                  type="tel"
                  name="phone"
                  inputMode="numeric"
                  value={phone}
                  onChange={handlePhoneChange}
                  placeholder="9876543210"
                  maxLength={10}
                  className="w-full bg-blue-950/35 border border-blue-500/30 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/25 transition-all duration-300 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-blue-300 mb-1.5">
                  Project Details
                </label>
                <textarea
                  name="message"
                  placeholder="Tell us about your business and goals..."
                  rows="4"
                  className="w-full bg-blue-950/35 border border-blue-500/30 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/25 transition-all duration-300 text-sm resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-yellow-400 text-black font-extrabold py-3.5 rounded-xl hover:bg-yellow-300 hover:-translate-y-0.5 shadow-lg shadow-yellow-400/20 transition-all duration-300 transform active:scale-95 cursor-pointer disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>

              {/* Smooth Status Message Display */}
              {result.text && (
                <p
                  style={{
                    animation:
                      "statusFadeIn 0.25s cubic-bezier(0.22, 1, 0.36, 1) both",
                  }}
                  className={`text-center text-sm font-semibold mt-3 ${
                    result.type === "success"
                      ? "text-yellow-400"
                      : result.type === "error"
                      ? "text-red-400"
                      : "text-blue-300"
                  }`}
                >
                  {result.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;