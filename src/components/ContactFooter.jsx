import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import emailjs from "@emailjs/browser";

const contactItems = [
  {
    label: "ariel.nicolas.aguilar@gmail.com",
    href: "mailto:ariel.nicolas.aguilar@gmail.com",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    label: "github.com/ArielNicolas2021",
    href: "https://github.com/ArielNicolas2021",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
        />
      </svg>
    ),
  },
  {
    label: "linkedin.com/in/arielaguilar2021",
    href: "https://linkedin.com/in/arielaguilar2021",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
        />
      </svg>
    ),
  },
  {
    label: "Buenos Aires, Argentina (UTC-3)",
    href: null,
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
];

export const ContactFooter = () => {
  const editorialEase = [0.22, 1, 0.36, 1];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Full-Stack Web App",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // 'idle' | 'submitting' | 'success' | 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      project_type: formData.projectType,
      message: formData.message,
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      );

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        projectType: "Full-Stack Web App",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    }
  };

  return (
    <footer
      id="contact"
      className="relative w-full bg-bg-primary overflow-hidden"
    >
      {/* Resplandor ambiental sutil en la esquina inferior derecha */}
      <div className="absolute -bottom-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 bg-accent-primary/20 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* LEFT SIDE (5 cols): HEADLINE + DIRECT CONTACT LINKS */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="lg:col-span-5 min-w-0 px-5 sm:px-8 lg:px-12 py-12 sm:py-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border-subtle"
        >
          <div>
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: editorialEase },
                },
              }}
              className="inline-flex items-start gap-2"
            >
              <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl uppercase leading-[0.92] tracking-tight text-text-primary">
                <span>LET&apos;S WORK</span> <br /> <span>TOGETHER</span>
              </h2>
              <motion.svg
                aria-hidden="true"
                animate={{ rotate: [0, 90, 0] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent-bright mt-1 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
              </motion.svg>
            </motion.div>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: editorialEase },
                },
              }}
              className="mt-4 text-xs sm:text-sm text-text-secondary max-w-md lg:max-w-sm leading-relaxed"
            >
              <span>
                Have a project in mind or looking for a remote Java &amp; React
                engineer? Send me a message and I&apos;ll get back to you within
                24 hours.
              </span>
            </motion.p>
          </div>

          {/* Direct Contact Info List: 1 col (mobile) -> 2 cols (tablet) -> 1 col (desktop) */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: editorialEase },
              },
            }}
            className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {contactItems.map((item, idx) => {
              const content = (
                <motion.div
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                  className="group flex items-center gap-3.5 sm:gap-4 min-w-0"
                >
                  <div className="w-9 h-9 rounded-full bg-bg-surface border border-border-subtle group-hover:border-accent-bright group-hover:text-accent-bright flex items-center justify-center text-text-secondary transition-colors shrink-0">
                    {item.icon}
                  </div>
                  <span
                    translate="no"
                    className="notranslate text-xs sm:text-sm text-text-secondary group-hover:text-text-primary transition-colors break-all"
                  >
                    {item.label}
                  </span>
                </motion.div>
              );

              return (
                <div key={idx} className="min-w-0">
                  {item.href ? (
                    <a
                      href={item.href}
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                    >
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE (7 cols): INTERACTIVE CONTACT FORM */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: editorialEase }}
          className="lg:col-span-7 min-w-0 px-5 sm:px-8 lg:px-12 py-12 sm:py-16 flex flex-col justify-center relative z-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-7 sm:mb-8">
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-accent-bright">
              <span>START A CONVERSATION</span>
            </span>
            <span className="flex items-center gap-2 text-[9px] sm:text-[10px] tracking-widest uppercase text-text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-bright animate-pulse shrink-0" />
              <span>AVAILABLE FOR FREELANCE</span>
            </span>
          </div>

          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: editorialEase }}
                className="bg-bg-surface border border-accent-primary/60 p-6 sm:p-8 md:p-10 flex flex-col items-start justify-between min-h-[280px] sm:min-h-[320px]"
              >
                <div>
                  <div
                    translate="no"
                    className="notranslate w-10 h-10 rounded-full bg-accent-primary/20 border border-accent-bright flex items-center justify-center text-accent-bright mb-5"
                  >
                    ✓
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-text-primary">
                    <span>MESSAGE RECEIVED</span>
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-text-secondary max-w-md leading-relaxed">
                    <span>
                      Thank you for reaching out. I&apos;ve received your
                      project details and will reply to your inbox shortly.
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 text-[11px] font-semibold tracking-widest uppercase text-accent-bright hover:text-text-primary transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>SEND ANOTHER MESSAGE</span>
                  <span translate="no" className="notranslate">
                    →
                  </span>
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-5 sm:space-y-6"
              >
                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div className="min-w-0">
                    <label
                      htmlFor="name"
                      className="block text-[10px] tracking-widest uppercase text-text-secondary mb-2"
                    >
                      <span>YOUR NAME *</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-bg-surface border border-border-subtle focus:border-accent-bright px-3.5 sm:px-4 py-3 sm:py-3.5 text-base sm:text-sm text-text-primary placeholder:text-text-muted outline-none transition-colors"
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="email"
                      className="block text-[10px] tracking-widest uppercase text-text-secondary mb-2"
                    >
                      <span>YOUR EMAIL *</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className="w-full bg-bg-surface border border-border-subtle focus:border-accent-bright px-3.5 sm:px-4 py-3 sm:py-3.5 text-base sm:text-sm text-text-primary placeholder:text-text-muted outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Row 2: Project Scope Selector (2x2 on mobile, flex wrap on sm+) */}
                <div>
                  <span className="block text-[10px] tracking-widest uppercase text-text-secondary mb-2.5">
                    <span>WHAT CAN I HELP YOU WITH?</span>
                  </span>
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                    {[
                      "Full-Stack Web App",
                      "Backend & REST API",
                      "Frontend React UI",
                      "Remote Role / Contract",
                    ].map((option) => {
                      const active = formData.projectType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              projectType: option,
                            }))
                          }
                          className={`px-3 sm:px-3.5 py-2.5 sm:py-2 text-[9px] sm:text-[10px] tracking-wider sm:tracking-widest uppercase font-medium border text-center transition-all cursor-pointer ${
                            active
                              ? "bg-accent-primary border-accent-bright text-text-primary"
                              : "bg-bg-surface border-border-subtle text-text-secondary hover:border-text-muted hover:text-text-primary"
                          }`}
                        >
                          <span>{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Row 3: Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-[10px] tracking-widest uppercase text-text-secondary mb-2"
                  >
                    <span>PROJECT DETAILS *</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your timeline, goals, or tech stack requirements..."
                    className="w-full bg-bg-surface border border-border-subtle focus:border-accent-bright px-3.5 sm:px-4 py-3 sm:py-3.5 text-base sm:text-sm text-text-primary placeholder:text-text-muted outline-none transition-colors resize-none"
                  />
                </div>

                {/* Error Feedback */}
                {status === "error" && (
                  <p className="text-xs text-accent-bright">
                    <span>
                      Something went wrong. Please try again or email me
                      directly.
                    </span>
                  </p>
                )}

                {/* Submit Button */}
                <div className="pt-1 sm:pt-2 flex items-center justify-between">
                  <motion.button
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={status === "submitting"}
                    className="group inline-flex items-center gap-3.5 sm:gap-4 disabled:opacity-60 cursor-pointer"
                  >
                    <span
                      translate="no"
                      className="notranslate w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-accent-bright bg-accent-primary group-hover:bg-accent-bright flex items-center justify-center text-text-primary transition-all duration-300 shrink-0"
                    >
                      {status === "submitting" ? (
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <span className="group-hover:translate-x-0.5 transition-transform">
                          →
                        </span>
                      )}
                    </span>
                    <span className="text-xs font-semibold tracking-widest uppercase text-text-primary group-hover:text-accent-bright transition-colors">
                      <span>
                        {status === "submitting"
                          ? "SENDING MESSAGE..."
                          : "SEND MESSAGE"}
                      </span>
                    </span>
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-border-subtle px-5 sm:px-8 lg:px-12 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left text-[9px] sm:text-[10px] tracking-widest uppercase text-text-muted">
        <span translate="no" className="notranslate">
          © {new Date().getFullYear()} ARIEL AGUILAR. ALL RIGHTS RESERVED.
        </span>
        <span translate="no" className="notranslate">
          BUILT WITH REACT &amp; TAILWIND CSS
        </span>
      </div>
    </footer>
  );
};
