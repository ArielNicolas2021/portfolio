import { motion } from "motion/react";

export const Hero = () => {
  const stats = [
    { number: "3+", label: "YEARS\nEXPERIENCE" },
    { number: "25+", label: "FULL-STACK\nAPPS BUILT" },
    { number: "100%", label: "CLEAN & SCALABLE\nARCHITECTURE" },
  ];

  const editorialEase = [0.22, 1, 0.36, 1];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.25,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: editorialEase },
    },
  };

  return (
    <section className="relative min-h-screen w-full bg-bg-primary flex flex-col justify-between px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 pb-8 overflow-hidden border-b border-border-subtle">
      {/* Contenedor Central con Capas Superpuestas */}
      <div className="relative flex-1 flex flex-col justify-end items-center my-2 sm:my-4">
        {/* CAPA 1 (Fondo): Texto Gigante PORTFOLIO */}
        <div className="pointer-events-none select-none absolute top-4 sm:top-2 lg:top-0 left-1/2 -translate-x-1/2 z-0">
          <motion.h1
            aria-hidden="true"
            translate="no"
            initial={{ opacity: 0, scale: 1.08, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, ease: editorialEase }}
            className="notranslate font-display text-[21.5vw] sm:text-[22vw] lg:text-[21.5vw] leading-[0.82] tracking-tight uppercase text-portfolio-gradient whitespace-nowrap"
          >
            PORTFOLIO
          </motion.h1>
        </div>

        {/* Resplandor rojo ambiental detrás del retrato */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute top-28 sm:top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] lg:w-[460px] lg:h-[460px] bg-accent-primary/20 rounded-full blur-[90px] sm:blur-[110px] z-0 pointer-events-none"
        />

        {/* CAPA 2 (Medio): Fotografía Retrato */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.15, ease: editorialEase }}
          className="relative z-10 w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[500px] xl:max-w-[540px] flex justify-center items-end mt-10 sm:mt-14 lg:mt-12"
        >
          <img
            src="/foto.png"
            alt="Ariel Aguilar - Full-Stack Developer"
            className="w-full h-[320px] sm:h-[420px] lg:h-[540px] xl:h-[580px] object-contain object-bottom grayscale contrast-125 brightness-95 [mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)]"
          />
        </motion.div>

        {/* CAPA 3 (Frente): Grid Responsive (Apilado en móvil/tablet, Superpuesto en Desktop lg+) */}
        <div className="relative lg:absolute inset-x-0 bottom-0 z-20 w-full grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-6 -mt-6 sm:-mt-8 lg:mt-0 pb-2 lg:pb-4">
          {/* Bloque Izquierdo: Saludo + Nombre + Bio */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 min-w-0 flex flex-col items-start"
          >
            <motion.span
              variants={itemVariants}
              translate="no"
              className="notranslate font-script text-2xl sm:text-3xl lg:text-4xl text-text-primary -mb-1.5 sm:-mb-2 ml-0.5"
            >
              Hello, I&apos;m
            </motion.span>

            <motion.h2
              variants={itemVariants}
              translate="no"
              className="notranslate font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl uppercase leading-[0.88] tracking-tight text-text-primary"
            >
              ARIEL <br /> AGUILAR
            </motion.h2>

            <motion.p
              variants={itemVariants}
              translate="no"
              className="notranslate mt-2.5 sm:mt-3 text-[11px] sm:text-xs lg:text-sm font-semibold tracking-wider uppercase text-accent-bright"
            >
              FULL-STACK JAVA &amp; REACT DEVELOPER
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-3 text-xs sm:text-sm text-text-secondary max-w-md lg:max-w-sm leading-relaxed"
            >
              <span>
                I engineer end-to-end web applications combining resilient Java
                &amp; Spring Boot backends with responsive, modern interfaces
                built in React and Tailwind CSS.
              </span>
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-4 sm:mt-5 flex items-center gap-2 text-[10px] sm:text-[11px] tracking-widest uppercase text-text-secondary"
            >
              <span className="w-2 h-2 rounded-full bg-accent-bright animate-pulse shrink-0" />
              <span>AVAILABLE WORLDWIDE</span>
            </motion.div>
          </motion.div>

          {/* Espacio central libre para el retrato en Desktop */}
          <div className="hidden lg:block lg:col-span-4" />

          {/* Bloque Derecho: Tagline con estrella + Métricas */}
          <div className="lg:col-span-3 min-w-0 flex flex-col items-start lg:items-end justify-between h-full gap-6 lg:gap-10">
            {/* Cita flotante con estrella rotativa */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: editorialEase }}
              className="flex items-center gap-3 self-start lg:self-end lg:mb-12 xl:mb-16"
            >
              <motion.div
                whileHover={{ rotate: 90, scale: 1.1 }}
                transition={{ duration: 0.3 }}
                translate="no"
                className="notranslate w-8 h-8 rounded-full border border-border-subtle bg-bg-surface/80 backdrop-blur-sm flex items-center justify-center text-accent-bright shrink-0 cursor-default"
              >
                ✦
              </motion.div>
              <p className="text-[11px] leading-snug text-text-secondary max-w-[200px] lg:max-w-[175px]">
                <span>
                  From database schema to pixel-perfect React interfaces.
                </span>
              </p>
            </motion.div>

            {/* Métricas: Grid de 3 columnas en móvil/tablet -> Columna vertical en Desktop */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15, delayChildren: 0.55 },
                },
              }}
              className="w-full grid grid-cols-3 lg:flex lg:flex-col lg:items-end gap-3 sm:gap-5 border-t lg:border-t-0 border-border-subtle pt-5 lg:pt-0"
            >
              {stats.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={{
                    hidden: { opacity: 0, x: 20 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.6, ease: editorialEase },
                    },
                  }}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-3 min-w-0"
                >
                  <span
                    translate="no"
                    className="notranslate font-display text-2xl sm:text-3xl lg:text-4xl text-accent-bright tracking-tight shrink-0 leading-none"
                  >
                    {item.number}
                  </span>
                  <span className="text-[9px] sm:text-[10px] leading-tight tracking-wider uppercase text-text-secondary whitespace-pre-line text-left">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
