import { motion } from "motion/react";

const education = [
  {
    degree: "Tecnicatura Universitaria en Programación",
    institution: "Universidad Nacional Almirante Brown",
    period: "2025 - 2027",
  },
  {
    degree: "Backend Java & Spring Boot",
    institution: "Talento Tech",
    period: "2026",
  },
];

const skills = [
  "JAVA 17+",
  "SPRING BOOT",
  "SPRING SECURITY",
  "SPRING DATA JPA",
  "REACT",
  "TAILWIND CSS",
  "MYSQL",
  "RESTFUL APIS",
  "HIBERNATE",
  "DOCKER",
  "GIT & GITHUB",
  "CLOUDINARY",
];

const processSteps = [
  {
    step: "01",
    title: "DISCOVER",
    description:
      "Analyzing business rules, system requirements, and core workflows.",
    icon: "🔍",
  },
  {
    step: "02",
    title: "ARCHITECTURE",
    description:
      "Designing relational database schemas, DTOs, and REST API endpoints.",
    icon: "📐",
  },
  {
    step: "03",
    title: "BUILD BACKEND",
    description:
      "Developing secure, modular services with Java, Spring Boot & MySQL.",
    icon: "⚙️",
  },
  {
    step: "04",
    title: "CRAFT FRONTEND",
    description:
      "Building fast, responsive UI components with React and Tailwind CSS.",
    icon: "</>",
  },
  {
    step: "05",
    title: "DEPLOY & SCALE",
    description:
      "Testing, optimizing queries, and shipping production-ready systems.",
    icon: "🚀",
  },
];

export const AboutProcess = () => {
  const editorialEase = [0.22, 1, 0.36, 1];

  return (
    <section
      id="about"
      className="w-full bg-bg-primary border-b border-border-subtle overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12">
        {/* COLUMN 1: EDUCATION & SKILLS */}
        <div className="md:col-span-1 lg:col-span-5 min-w-0 px-5 sm:px-8 lg:px-12 py-12 sm:py-14 border-b md:border-r border-border-subtle flex flex-col justify-between gap-10 lg:gap-12">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: editorialEase }}
              className="font-display text-2xl sm:text-3xl tracking-wide uppercase text-text-primary mb-7 sm:mb-8"
            >
              <span>EDUCATION &amp; SKILLS</span>
            </motion.h2>

            {/* Education Sub-section */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15 },
                },
              }}
              className="mb-9 sm:mb-10"
            >
              <h3 className="text-[11px] font-semibold tracking-widest uppercase text-accent-bright mb-4 sm:mb-5">
                <span>EDUCATION</span>
              </h3>
              <div className="space-y-4 sm:space-y-5">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    variants={{
                      hidden: { opacity: 0, x: -16 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.6, ease: editorialEase },
                      },
                    }}
                    className="flex flex-col xs:flex-row sm:flex-row justify-between items-start gap-1 sm:gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-text-primary">
                        <span>{edu.degree}</span>
                      </p>
                      <p className="text-xs text-text-secondary mt-0.5">
                        <span>{edu.institution}</span>
                      </p>
                    </div>
                    <span
                      translate="no"
                      className="notranslate text-[10px] sm:text-[11px] font-medium text-accent-bright whitespace-nowrap shrink-0"
                    >
                      {edu.period}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Skills Matrix */}
            <div>
              <h3 className="text-[11px] font-semibold tracking-widest uppercase text-accent-bright mb-4 sm:mb-5">
                <span>TECH STACK &amp; SKILLS</span>
              </h3>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.045 },
                  },
                }}
                className="flex flex-wrap gap-2 sm:gap-2.5"
              >
                {skills.map((skill, index) => (
                  <motion.span
                    key={index}
                    translate="no"
                    variants={{
                      hidden: { opacity: 0, scale: 0.9, y: 10 },
                      visible: {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        transition: { duration: 0.4, ease: editorialEase },
                      },
                    }}
                    whileHover={{ y: -2, scale: 1.03 }}
                    className="notranslate px-3 sm:px-3.5 py-1.5 sm:py-2 text-[9px] sm:text-[10px] tracking-widest uppercase font-medium bg-bg-surface text-text-secondary border border-border-subtle hover:border-accent-bright hover:text-text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* COLUMN 2: WORK PROCESS */}
        <div
          id="process"
          className="md:col-span-1 lg:col-span-4 min-w-0 px-5 sm:px-8 lg:px-10 py-12 sm:py-14 border-b lg:border-b-0 lg:border-r border-border-subtle"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: editorialEase }}
            className="font-display text-2xl sm:text-3xl tracking-wide uppercase text-text-primary mb-7 sm:mb-8"
          >
            <span>WORK PROCESS</span>
          </motion.h2>

          <div className="relative space-y-5 sm:space-y-6">
            {/* Animated Vertical Connecting Line (aligned with center of 36px circle: 24px num + 12px/16px gap + 18px half-icon) */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, ease: editorialEase }}
              style={{ originY: 0 }}
              className="absolute left-[49px] sm:left-[53px] top-4 bottom-4 w-[1px] bg-gradient-to-b from-accent-bright via-border-subtle to-border-subtle"
            />

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.14, delayChildren: 0.1 },
                },
              }}
              className="space-y-5 sm:space-y-6"
            >
              {processSteps.map((item) => (
                <motion.div
                  key={item.step}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.6, ease: editorialEase },
                    },
                  }}
                  className="relative flex items-start gap-3 sm:gap-4 group"
                >
                  {/* Step Number */}
                  <span
                    translate="no"
                    className="notranslate font-display text-lg sm:text-xl text-accent-bright w-5 sm:w-6 pt-1 shrink-0"
                  >
                    {item.step}
                  </span>

                  {/* Circular Icon Node */}
                  <motion.div
                    whileHover={{ scale: 1.12 }}
                    transition={{ duration: 0.2 }}
                    translate="no"
                    className="notranslate relative z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-bg-surface border border-border-subtle group-hover:border-accent-bright flex items-center justify-center text-xs text-text-primary shrink-0 transition-colors"
                  >
                    {item.icon}
                  </motion.div>

                  {/* Step Text */}
                  <div className="pt-0.5 min-w-0">
                    <h3 className="text-xs font-semibold tracking-wider uppercase text-accent-bright">
                      <span>{item.title}</span>
                    </h3>
                    <p className="text-xs text-text-secondary leading-relaxed mt-1">
                      <span>{item.description}</span>
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* COLUMN 3: CRIMSON QUOTE & SIGNATURE BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: editorialEase }}
          className="md:col-span-2 lg:col-span-3 min-w-0 bg-gradient-to-b from-accent-primary to-accent-dark px-6 sm:px-8 py-12 sm:py-14 flex flex-col justify-between lg:min-h-[420px]"
        >
          <div className="max-w-xl lg:max-w-none">
            {/* Giant Quotation Mark */}
            <motion.span
              aria-hidden="true"
              translate="no"
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: editorialEase }}
              className="notranslate font-display text-5xl sm:text-6xl text-accent-bright/80 leading-none block mb-3 sm:mb-4"
            >
              “
            </motion.span>

            <motion.blockquote
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3, ease: editorialEase }}
              className="text-base sm:text-lg lg:text-xl font-medium leading-snug text-text-primary"
            >
              <span>
                Great software is not just clean code on the server, it&apos;s
                how seamlessly the user experiences it.
              </span>
            </motion.blockquote>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5, ease: editorialEase }}
              className="mt-6 sm:mt-8"
            >
              <span
                translate="no"
                className="notranslate font-script text-4xl sm:text-5xl text-text-primary/90 inline-block -rotate-3"
              >
                Ariel
              </span>
            </motion.div>
          </div>

          {/* Bottom Callout */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="pt-8 sm:pt-10 border-t border-white/10 mt-8 sm:mt-10 flex items-center justify-between lg:block"
          >
            <p className="text-[10px] tracking-widest uppercase text-text-primary/80 leading-relaxed">
              <span>LET&apos;S BUILD SOMETHING SCALABLE TOGETHER.</span>
            </p>
            <motion.span
              aria-hidden="true"
              translate="no"
              animate={{ rotate: [0, 90, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="notranslate text-accent-bright text-xs lg:mt-2 inline-block shrink-0"
            >
              ✦
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
