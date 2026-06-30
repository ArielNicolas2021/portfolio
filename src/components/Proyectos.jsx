import { Github, Link } from "lucide-react";
import { motion } from "motion/react";

export const Proyectos = ({ dark }) => {
  return (
    <section className="px-4 py-8 flex flex-col gap-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: '2rem' }}
        whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="text-2xl font-semibold" id="proyectos">Proyectos</h2>
        <p className="text-gray-400">Aquí hay algunos de mis proyectos destacados.</p>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

        {/* Proyecto */}
        <motion.div
          initial={{ opacity: 0, y: '2rem' }}
          whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
          viewport={{ once: true }}
          className={dark ? "border border-gray-800 rounded-md flex flex-col" : "border border-gray-300 rounded-md flex flex-col"}
        >
          <img src="/gestion-de-gastos.png" alt="Mi comercio web" className="rounded-t-md object-contain" />
          <div className={dark ? "bg-[#ffffff08] flex flex-col gap-4 p-4 h-full rounded-b-md" : "bg-neutral-50 flex flex-col gap-4 p-4 h-full rounded-b-md"}>
            <h3 className="text-lg font-medium">Gestion de gastos</h3>
            <p className="text-neutral-500 h-full">Sistema web diseñado para ayudar a las personas a llevar un control eficiente de sus ingresos, gastos y movimientos financieros.</p>
            <span className="text-xs text-blue-500">Java - SpringBoot - React - TailwindCSS</span>
            <div className="flex justify-between items-center">
              <a href="https://github.com/ArielNicolas2021/Grupo6-DDS" target="_blank" className="text-sm text-neutral-50 font-medium bg-blue-500 rounded-md px-4 py-2 hover:bg-blue-600 transition duration-300">Ver más</a>
              <div className="flex gap-4">
                <a href="https://gestion-gastos-dds.netlify.app" target="_blank" className={dark ? "border border-gray-800 p-2 rounded-full" : "border border-gray-200 p-2 rounded-full text-gray-700"}><Link /></a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Proyecto */}
        <motion.div
          initial={{ opacity: 0, y: '2rem' }}
          whileInView={{ opacity: 1, y: '0', transition: { duration: 1, delay: window.screen.width >= 640 ? .5 : 0 } }}
          viewport={{ once: true }}
          className={dark ? "border border-gray-800 rounded-md flex flex-col" : "border border-gray-300 rounded-md flex flex-col"}
        >
          <img src="/mi-comercio.png" alt="Mi comercio web" className="rounded-t-md object-contain" />
          <div className={dark ? "bg-[#ffffff08] flex flex-col gap-4 p-4 h-full rounded-b-md" : "bg-neutral-50 flex flex-col gap-4 p-4 h-full rounded-b-md"}>
            <h3 className="text-lg font-medium">Mi comercio web</h3>
            <p className="text-neutral-500 h-full">Plataforma de gestión de comercio para gestionar de manera integral una tienda.</p>
            <span className="text-xs text-blue-500">MongoDB - ExpressJS - React - NodeJS</span>
            <div className="flex justify-between items-center">
              <a href="https://github.com/ArielNicolas2021/Mi-comercio" target="_blank" className="text-sm text-neutral-50 font-medium bg-blue-500 rounded-md px-4 py-2 hover:bg-blue-600 transition duration-300">Ver más</a>
              <div className="flex gap-4">
                <a href="https://mi-comercio-web.vercel.app/" target="_blank" className={dark ? "border border-gray-800 p-2 rounded-full" : "border border-gray-200 p-2 rounded-full text-gray-700"}><Link /></a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Proyecto */}
        <motion.div
          initial={{ opacity: 0, y: '2rem' }}
          whileInView={{ opacity: 1, y: '0', transition: { duration: 1, delay: window.screen.width >= 640 ? 1 : 0 } }}
          viewport={{ once: true }}
          className={dark ? "border border-gray-800 rounded-md flex flex-col" : "border border-gray-300 rounded-md flex flex-col"}
        >
          <img src="/estudio-peralta.png" alt="Mi comercio web" className="rounded-t-md object-contain" />
          <div className={dark ? "bg-[#ffffff08] flex flex-col gap-4 p-4 h-full rounded-b-md" : "bg-neutral-50 flex flex-col gap-4 p-4 h-full rounded-b-md"}>
            <h3 className="text-lg font-medium">Estudio Peralta</h3>
            <p className="text-neutral-500 h-full">Página web de un estudio jurídico para un abogado recién egresado.</p>
            <span className="text-xs text-blue-500">React - Motion</span>
            <div className="flex justify-between items-center">
              <a href="#" className="text-sm text-neutral-50 font-medium bg-blue-500 rounded-md px-4 py-2 hover:bg-blue-600 transition duration-300">Ver más</a>
              <div className="flex gap-4">
                <a href="https://estudioperalta.netlify.app/" target="_blank" className={dark ? "border border-gray-800 p-2 rounded-full" : "border border-gray-200 p-2 rounded-full text-gray-700"}><Link /></a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Proyecto */}
        <motion.div
          initial={{ opacity: 0, y: '2rem' }}
          whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
          viewport={{ once: true }}
          className={dark ? "border border-gray-800 rounded-md flex flex-col" : "border border-gray-300 rounded-md flex flex-col"}
        >
          <img src="/punto-penal.png" alt="Mi comercio web" className="rounded-t-md object-contain" />
          <div className={dark ? "bg-[#ffffff08] flex flex-col gap-4 p-4 h-full rounded-b-md" : "bg-neutral-50 flex flex-col gap-4 p-4 h-full rounded-b-md"}>
            <h3 className="text-lg font-medium">Punto Penal</h3>
            <p className="text-neutral-500 h-full">Sitio web para un complejo deportivo que alquila canchas de fútbol.</p>
            <span className="text-xs text-blue-500">HTML - CSS - Javascript</span>
            <div className="flex justify-between items-center">
              <a href="https://github.com/ArielNicolas2021/PuntoPenal" target="_blank" className="text-sm text-neutral-50 font-medium bg-blue-500 rounded-md px-4 py-2 hover:bg-blue-600 transition duration-300">Ver más</a>
              <div className="flex gap-4">
                <a href="https://arielnicolas2021.github.io/PuntoPenal/" target="_blank" className={dark ? "border border-gray-800 p-2 rounded-full" : "border border-gray-200 p-2 rounded-full text-gray-700"}><Link /></a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
