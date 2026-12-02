import { useState } from "react";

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
  const [openIndex, setOpenIndex] = useState(0);
  const [phone, setPhone] = useState("");
  const [result, setResult] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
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
      setResult({ type: "error", text: "Please fill out all required fields." });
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
      id="contact"
      className="py-20 bg-gradient-to-br from-blue-950 via-black to-blue-950 text-white scroll-mt-20 overflow-x-clip border-t border-blue-600/30 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-r from-transparent to-yellow-400 rounded-full" />
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-center">
            Got Questions? <span className="text-yellow-400">Let's Connect</span>
          </h2>
          <div className="h-0.5 w-12 sm:w-24 bg-gradient-to-l from-transparent to-yellow-400 rounded-full" />
        </div>

        {/* Main Grid: FAQ & Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* FAQ Accordion Section */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Frequently Asked Questions
              </h3>
              <p className="text-white/70 text-sm">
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
                    className={`bg-black/80 border rounded-2xl overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? "border-yellow-400/70 shadow-lg shadow-yellow-400/5"
                        : "border-blue-500/30 hover:border-blue-400/60"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between p-5 text-left font-semibold text-white hover:text-yellow-400 transition-colors focus:outline-none cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-yellow-400 text-lg">✔</span>
                        {faq.question}
                      </span>
                      <svg
                        className={`w-5 h-5 shrink-0 transform transition-transform duration-300 text-yellow-400 ${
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

                    {isOpen && (
                      <div className="px-5 pb-5 text-white/85 text-sm sm:text-base border-t border-blue-500/20 pt-3 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Professional Contact Form */}
          <div className="bg-black/90 border border-blue-500/35 p-6 sm:p-8 rounded-3xl shadow-2xl relative">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-white mb-1">
                Get Free <span className="text-yellow-400">Quote</span>
              </h3>
              <p className="text-white/70 text-sm">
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
                  className="w-full bg-blue-950/30 border border-blue-500/30 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all text-sm"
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
                  className="w-full bg-blue-950/30 border border-blue-500/30 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all text-sm"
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
                  className="w-full bg-blue-950/30 border border-blue-500/30 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all text-sm"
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
                  className="w-full bg-blue-950/30 border border-blue-500/30 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all text-sm resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-yellow-400 text-black font-extrabold py-3.5 rounded-xl hover:bg-yellow-300 shadow-lg shadow-yellow-400/20 transition-all duration-300 transform active:scale-95 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>

              {/* Status Message Display */}
              {result.text && (
                <p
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