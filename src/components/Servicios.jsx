import { motion } from "motion/react";

export const Servicios = ({ dark }) => {
  return (
    <section className="px-5 py-10 flex flex-col gap-10 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: '1rem' }}
        whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="text-2xl font-semibold" id="servicios">Servicios</h2>
        <p className="text-gray-400">Mis servicios a la hora de programar.</p>
      </motion.div>
      <div className="flex flex-col sm:grid sm:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: '1rem' }}
          whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
          viewport={{ once: true }}
          className={dark ? "bg-[#ffffff08] p-4 border border-gray-800 rounded-md flex flex-col items-center gap-4" : "bg-neutral-50 p-4 border border-gray-300 rounded-md flex flex-col items-center gap-4"}
        >
          <div className="border border-gray-700 p-4 rounded-full bg-[#ffffff08]"><span className="text-2xl">🧠</span>
          </div>
          <h3 className="text-xl font-semibold">Desarrollo Frontend Profesional</h3>
          <p className="text-neutral-500 text-center">Desarrollo interfaces modernas y escalables utilizando arquitecturas basadas en componentes. Trabajo con buenas prácticas de organización de código, separación de responsabilidades y patrones que faciliten el mantenimiento a largo plazo. Implemento aplicaciones SPA, consumo de APIs REST, manejo de estado y optimización de renderizado para garantizar rendimiento y escalabilidad.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: '1rem' }}
          whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
          viewport={{ once: true }}
          className={dark ? "bg-[#ffffff08] p-4 border border-gray-800 rounded-md flex flex-col items-center gap-4" : "bg-neutral-50 p-4 border border-gray-300 rounded-md flex flex-col items-center gap-4"}
        >
          <div className="border border-gray-700 p-4 rounded-full bg-[#ffffff08]"><span className="text-2xl">⚙️</span>
          </div>
          <h3 className="text-xl font-semibold">Desarrollo Backend y APIs</h3>
          <p className="text-neutral-500 text-center">Diseño y desarrollo APIs robustas siguiendo principios RESTful, estructuradas para soportar escalabilidad y crecimiento del producto. Trabajo con validaciones, autenticación, control de errores y arquitectura modular, priorizando seguridad, mantenibilidad y claridad en la estructura del proyecto.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: '1rem' }}
          whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
          viewport={{ once: true }}
          className={dark ? "bg-[#ffffff08] p-4 border border-gray-800 rounded-md flex flex-col items-center gap-4" : "bg-neutral-50 p-4 border border-gray-300 rounded-md flex flex-col items-center gap-4"}
        >
          <div className="border border-gray-700 p-4 rounded-full bg-[#ffffff08]"><span className="text-2xl">🏗</span></div>
          <h3 className="text-xl font-semibold">Arquitectura y Buenas Prácticas</h3>
          <p className="text-neutral-500 text-center">Aplico principios como SOLID, separación por capas y organización basada en dominio para lograr código limpio y extensible. Estructuro proyectos pensando en crecimiento, trabajo en equipo y escalabilidad, utilizando control de versiones y flujos colaborativos.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: '1rem' }}
          whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
          viewport={{ once: true }}
          className={dark ? "bg-[#ffffff08] p-4 border border-gray-800 rounded-md flex flex-col items-center gap-4" : "bg-neutral-50 p-4 border border-gray-300 rounded-md flex flex-col items-center gap-4"}
        >
          <div className="border border-gray-700 p-4 rounded-full bg-[#ffffff08]"><span className="text-2xl">🚀</span></div>
          <h3 className="text-xl font-semibold">Optimización y Performance</h3>
          <p className="text-neutral-500 text-center">Optimización de tiempos de carga, reducción de recursos innecesarios y mejora de métricas clave como rendimiento, accesibilidad y SEO técnico. Análisis de cuellos de botella y aplicación de mejoras tanto en frontend como en backend.</p>
        </motion.div>
      </div>
    </section>
  )
}
