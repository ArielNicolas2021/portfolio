import { motion } from "motion/react";

const projects = [
  {
    id: "01",
    title: "GESTION DE GASTOS",
    category: "FULL-STACK · SPRING BOOT & REACT",
    image: "/gestion-de-gastos.png",
    link: "https://github.com/ArielNicolas2021/Grupo6-DDS",
  },
  {
    id: "02",
    title: "GESTION COMERCIAL",
    category: "FULL-STACK · SPRING BOOT & REACT",
    image: "/gestion-comercial.png",
    link: "https://github.com/ArielNicolas2021/entrega_final_26139_Ariel_Aguilar",
  },
  {
    id: "03",
    title: "ESTUDIO PERALTA",
    category: "FRONTEND · REACT & TAILWINDCSS",
    image: "/estudio-peralta.png",
    link: "https://estudioperalta.netlify.app/",
  },
];

export const SelectedProjects = () => {
  const editorialEase = [0.22, 1, 0.36, 1];

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.16,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 36 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease: editorialEase,
      },
    },
  };

  return (
    <section
      id="projects"
      className="w-full bg-bg-primary px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 border-b border-border-subtle overflow-hidden"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: editorialEase }}
        className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-10"
      >
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl tracking-wide uppercase text-text-primary">
          <span>SELECTED PROJECTS</span>
        </h2>

        <a
          href="https://github.com/ArielNicolas2021"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 sm:gap-3 text-[10px] sm:text-[11px] tracking-widest uppercase text-text-secondary hover:text-text-primary transition-colors self-start sm:self-auto"
        >
          <span>VIEW ALL PROJECTS</span>
          <span
            aria-hidden="true"
            translate="no"
            className="notranslate text-text-muted group-hover:text-accent-bright group-hover:translate-x-1.5 transition-all duration-300 shrink-0"
          >
            ⟶
          </span>
        </a>
      </motion.div>

      {/* Responsive Grid: 1 col (mobile) -> 2 cols (tablet) -> 3 cols (desktop) */}
      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-6 lg:gap-8"
      >
        {projects.map((project) => (
          <motion.a
            key={project.id}
            variants={cardVariants}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block min-w-0"
          >
            {/* Preview Image Container */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-surface border border-border-subtle group-hover:border-accent-primary/70 transition-colors duration-300 mb-3.5 sm:mb-4">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover object-top grayscale-0 sm:grayscale contrast-110 sm:group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/60 via-transparent to-transparent opacity-40 sm:opacity-80 group-hover:opacity-20 transition-opacity duration-500" />
            </div>

            {/* Project Footer: Number + Title/Category + Arrow */}
            <div className="flex items-center justify-between gap-3 pt-0.5 sm:pt-1">
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <span
                  translate="no"
                  className="notranslate font-display text-2xl sm:text-3xl lg:text-4xl text-accent-bright leading-none shrink-0"
                >
                  {project.id}
                </span>
                <div className="min-w-0">
                  <h3
                    translate="no"
                    className="notranslate text-xs sm:text-sm font-semibold tracking-wider uppercase text-text-primary group-hover:text-accent-bright transition-colors truncate"
                  >
                    {project.title}
                  </h3>
                  <p
                    translate="no"
                    className="notranslate text-[9px] sm:text-[10px] tracking-widest uppercase text-text-secondary mt-0.5 truncate"
                  >
                    {project.category}
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                translate="no"
                className="notranslate text-text-secondary group-hover:text-accent-bright group-hover:translate-x-1.5 transition-all duration-300 text-base sm:text-lg shrink-0"
              >
                →
              </span>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
};
