import { motion } from "motion/react";

export const SobreMi = ({ dark }) => {
    return (
        <>
            <section className="px-4 py-8 flex flex-col items-center gap-8 w-full max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: '1rem' }}
                    whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h2 className="text-2xl font-semibold" id="sobreMi">Sobre mí</h2>
                    <p className="text-gray-400">Un breve resumen de mi recorrido como programador.</p>
                </motion.div>
                <div className={dark ? "bg-[#ffffff08] border border-gray-800 p-4 rounded-md w-fit flex flex-col gap-4 w-full max-w-4xl" : "bg-neutral-50 border border-gray-300 p-4 rounded-md w-fit flex flex-col gap-4 w-full max-w-4xl"}>
                    <motion.div
                        initial={{ opacity: 0, y: '1rem' }}
                        whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
                        viewport={{ once: true }}
                        className={dark ? "border border-gray-800 p-4 rounded-md flex flex-col gap-4" : "border border-gray-300 p-4 rounded-md flex flex-col gap-4"}
                    >
                        <h3 className="text-xl font-semibold">Información personal</h3>
                        <div className="grid sm:grid-cols-2 gap-2">
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Nombre</p>
                                <p>Ariel</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Apellido</p>
                                <p>Aguilar</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Email</p>
                                <p>ariel.nicolas.aguilar@gmail.com</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Teléfono</p>
                                <p>+54 9 11 6232-6948</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Edad</p>
                                <p>24 años</p>
                            </div>
                        </div>
                    </motion.div>
                    <div className={dark ? "border border-gray-800 p-4 rounded-md flex flex-col gap-4" : "border border-gray-300 p-4 rounded-md flex flex-col gap-4"}>
                        <motion.h3
                            initial={{ opacity: 0, y: '1rem' }}
                            whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
                            viewport={{ once: true }}
                            className="text-xl font-semibold"
                        >
                            Estudios
                        </motion.h3>
                        <motion.div
                            initial={{ opacity: 0, y: '1rem' }}
                            whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
                            viewport={{ once: true }}
                            className="grid sm:grid-cols-2 gap-2"
                        >
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Nombre de la carrera</p>
                                <p>Tecnicatura Universitaria en Programación</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Nombre de la institución</p>
                                <p>Universidad Nacional de Almirante Brown</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Estado</p>
                                <p>En curso (2do año)</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Fecha de inicio</p>
                                <p>Mar 2025</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Fecha de finalización</p>
                                <p>Nov 2027</p>
                            </div>
                        </motion.div>
                        <hr className={dark ? "border-gray-800" : "border-gray-300"} />
                        <motion.div
                            initial={{ opacity: 0, y: '1rem' }}
                            whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
                            viewport={{ once: true }}
                            className="grid sm:grid-cols-2 gap-2"
                        >
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Nombre de la carrera</p>
                                <p>Curso de Java Spring Boot</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Nombre de la institución</p>
                                <p>Talento Tech</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Estado</p>
                                <p>En curso</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Fecha de inicio</p>
                                <p>Mar 2026</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Fecha de finalización</p>
                                <p>Ago 2026</p>
                            </div>
                        </motion.div>
                        <hr className={dark ? "border-gray-800" : "border-gray-300"} />
                        <motion.div
                            initial={{ opacity: 0, y: '1rem' }}
                            whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
                            viewport={{ once: true }}
                            className="grid sm:grid-cols-2 gap-2"
                        >
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Nombre de la carrera</p>
                                <p>Desarrollo web con React</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Nombre de la institución</p>
                                <p>Argentina Programa</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Estado</p>
                                <p>Finalizado</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Fecha de inicio</p>
                                <p>Mar 2022</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Fecha de finalización</p>
                                <p>Ago 2022</p>
                            </div>
                        </motion.div>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: '1rem' }}
                        whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
                        viewport={{ once: true }}
                        className={dark ? "border border-gray-800 p-4 rounded-md flex flex-col gap-4" : "border border-gray-300 p-4 rounded-md flex flex-col gap-4"}
                    >
                        <h3 className="text-xl font-semibold">Stack tecnológico</h3>
                        <div className="flex flex-col gap-1">
                            <p className="text-gray-500">Backend</p>
                            <div className="flex flex-wrap gap-4">
                                <span>Java</span>
                                <span>SpringBoot</span>
                                <span>Spring Data JPA</span>
                                <span>Hibernate</span>
                                <span>Maven</span>
                                <span>Flask</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <p className="text-gray-500">Bases de datos</p>
                            <div className="flex flex-warp gap-4">
                                <span>MySQL</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <p className="text-gray-500">Frontend</p>
                            <div className="flex flex-wrap gap-4">
                                <span>React</span>
                                <span>TailwindCSS</span>
                                <span>Motion</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <p className="text-gray-500">Herramientas</p>
                            <div className="flex flex-wrap gap-4">
                                <span>Git</span>
                                <span>Github</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <p className="text-gray-500">IA</p>
                            <div className="flex flex-wrap gap-4">
                                <span>Claude Code</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    )
}
