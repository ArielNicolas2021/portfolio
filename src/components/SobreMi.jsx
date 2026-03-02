export const SobreMi = ({ dark }) => {
    return (
        <>
            <section className="px-4 py-8 flex flex-col items-center gap-8 w-full max-w-5xl mx-auto">
                <div className="text-center">
                    <h2 className="text-2xl font-semibold" id="sobreMi">Sobre mí</h2>
                    <p className="text-gray-400">Un breve resumen de mi recorrido como programador.</p>
                </div>
                <div className={dark ? "bg-[#ffffff08] border border-gray-800 p-4 rounded-md w-fit flex flex-col gap-4 w-full max-w-4xl" : "bg-neutral-50 border border-gray-300 p-4 rounded-md w-fit flex flex-col gap-4 w-full max-w-4xl"}>
                    <div className={dark ? "border border-gray-800 p-4 rounded-md flex flex-col gap-4" : "border border-gray-300 p-4 rounded-md flex flex-col gap-4"}>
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
                    </div>
                    <div className={dark ? "border border-gray-800 p-4 rounded-md flex flex-col gap-4" : "border border-gray-300 p-4 rounded-md flex flex-col gap-4"}>
                        <h3 className="text-xl font-semibold">Estudios</h3>
                        <div className="grid sm:grid-cols-2 gap-2">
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
                                <p>Nov 2028</p>
                            </div>
                        </div>
                        <hr className={dark ? "border-gray-800" : "border-gray-300"} />
                        <div className="grid sm:grid-cols-2 gap-2">
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Nombre de la carrera</p>
                                <p>Full Stack Python</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Nombre de la institución</p>
                                <p>Codo a Codo</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Estado</p>
                                <p>Finalizado</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Fecha de inicio</p>
                                <p>Jun 2023</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-gray-500">Fecha de finalización</p>
                                <p>Nov 2023</p>
                            </div>
                        </div>
                        <hr className={dark ? "border-gray-800" : "border-gray-300"} />
                        <div className="grid sm:grid-cols-2 gap-2">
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
                        </div>
                    </div>
                    <div className={dark ? "border border-gray-800 p-4 rounded-md flex flex-col gap-4" : "border border-gray-300 p-4 rounded-md flex flex-col gap-4"}>
                        <h3 className="text-xl font-semibold">Stack tecnológico</h3>
                        <div className="flex flex-col gap-1">
                            <p className="text-gray-500">Frontend</p>
                            <div className="flex flex-wrap gap-4">
                                <span>HTML</span>
                                <span>CSS</span>
                                <span>Javascript</span>
                                <span>React</span>
                                <span>TailwindCSS</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <p className="text-gray-500">Backend</p>
                            <div className="flex flex-wrap gap-4">
                                <span>NodeJS</span>
                                <span>ExpressJS</span>
                                <span>MongoDB</span>
                                <span>Python</span>
                                <span>SQL</span>
                                <span>Flask</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <p className="text-gray-500">Herramientas</p>
                            <div className="flex flex-wrap gap-4">
                                <span>Git</span>
                                <span>Github</span>
                                <span>Figma</span>
                                <span>Motion</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
