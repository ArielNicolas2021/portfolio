import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { name: "PROJECTS", href: "#projects" },
  { name: "EXPERTISE", href: "#about" },
  { name: "PROCESS", href: "#process" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cierra el menú móvil automáticamente si se agranda la ventana a desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isSolid = scrolled || mobileOpen;

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isSolid
          ? "bg-bg-primary/95 backdrop-blur-md border-b border-border-subtle py-3.5 sm:py-4"
          : "bg-transparent py-5 sm:py-7"
      }`}
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4 text-[10px] sm:text-[11px] tracking-widest uppercase font-medium">
        {/* Left: Brand / Role */}
        <a
          href="#"
          onClick={() => setMobileOpen(false)}
          className="group flex flex-col leading-tight min-w-0"
        >
          <span
            translate="no"
            className="notranslate text-text-primary group-hover:text-accent-bright transition-colors truncate"
          >
            FULL-STACK DEVELOPER
          </span>
          <span
            translate="no"
            className="notranslate text-text-muted text-[9px] sm:text-[10px] truncate"
          >
            JAVA · SPRING BOOT · REACT
          </span>
        </a>

        {/* Center: Navigation Links (Desktop lg+) */}
        <ul className="hidden lg:flex items-center gap-8 text-text-secondary">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="relative py-1 hover:text-text-primary transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-accent-bright hover:after:w-full after:transition-all after:duration-300"
              >
                <span>{link.name}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Freelance CTA + Star Icon (Desktop lg+) */}
        <div className="hidden lg:flex items-center gap-6 shrink-0">
          <a
            href="#contact"
            className="group flex items-center gap-2 text-text-primary hover:text-accent-bright transition-colors"
          >
            <span>AVAILABLE FOR FREELANCE</span>
            <svg
              aria-hidden="true"
              className="w-3.5 h-3.5 text-accent-bright group-hover:rotate-90 transition-transform duration-300 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          </a>
        </div>

        {/* Right Controls for Mobile & Tablet (< 1024px) */}
        <div className="flex lg:hidden items-center gap-3 shrink-0">
          {/* Pill compacta de estado en tablet/móvil */}
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 border border-border-subtle bg-bg-surface/80 text-[10px] text-text-primary hover:border-accent-bright transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-bright animate-pulse" />
            <span>FREELANCE</span>
          </a>

          {/* Hamburger / Close Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="text-text-primary p-2 border border-border-subtle bg-bg-surface hover:border-accent-bright transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <svg
                className="w-5 h-5 text-accent-bright"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 8h16M4 16h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-bg-primary/98 backdrop-blur-xl border-b border-border-subtle"
          >
            <div className="px-5 sm:px-8 py-6 space-y-2 text-xs tracking-widest uppercase">
              {navLinks.map((link, idx) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3 border-b border-border-subtle/50 text-text-secondary hover:text-text-primary transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span
                      translate="no"
                      className="notranslate font-display text-base text-accent-bright"
                    >
                      0{idx + 1}
                    </span>
                    <span>{link.name}</span>
                  </div>
                  <span translate="no" className="notranslate text-text-muted">
                    →
                  </span>
                </a>
              ))}

              <div className="pt-4">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full flex items-center justify-between px-4 py-3.5 bg-accent-primary/20 border border-accent-bright text-text-primary font-semibold"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent-bright animate-pulse" />
                    <span>AVAILABLE FOR FREELANCE</span>
                  </span>
                  <span
                    translate="no"
                    className="notranslate text-accent-bright"
                  >
                    ✦
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
