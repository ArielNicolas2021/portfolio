import { SkillsCard } from "./SkillsCard"

export const SobreMi = () => {
    return (
        <>
            <section className="px-5 py-10 flex flex-col gap-10 max-w-4xl mx-auto">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-white" id="sobreMi">Sobre mí</h2>
                    <p className="text-gray-400">Un breve resumen de mi recorrido como programador.</p>
                </div>
                <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-semibold text-white">Biografía</h3>
                    <p className="text-gray-400">Tengo 23 años, estudio la Tecnicatura Universitaria en Programación en la Universidad Nacional de Almirante Brown. Soy un profesional apasionado y dedicado, con una sólida experiencia en desarrollo y diseño de aplicaciones web. A lo largo de los años, he perfeccionado mis habilidades a través de diversos proyectos y experiencias, siempre esforzándome por la excelencia y el aprendizaje continuo. Estoy comprometido a realizar siempre un trabajo de alta calidad y a generar un impacto positivo en la empresa.</p>
                </div>
                <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-semibold text-white">Habilidades</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4 justify-items-center">
                        <SkillsCard skill="HTML" icon="html5" type="logo" />
                        <SkillsCard skill="CSS" icon="css3" type="logo" />
                        <SkillsCard skill="JavaScript" icon="javascript" type="logo" />
                        <SkillsCard skill="React" icon="react" type="logo" />
                        <SkillsCard skill="Tailwind" icon="tailwind-css" type="logo" />
                        <SkillsCard skill="Node.js" icon="nodejs" type="logo" />
                        <SkillsCard skill="Express.js" icon="code" type="" />
                        <SkillsCard skill="MongoDB" icon="mongodb" type="logo" />
                        <SkillsCard skill="Python" icon="python" type="logo" />
                        <SkillsCard skill="MySQL" icon="data" type="solid" />
                        <SkillsCard skill="Flask" icon="flask" type="logo" />
                        <SkillsCard skill="Git" icon="git" type="logo" />
                        <SkillsCard skill="GitHub" icon="github" type="logo" />
                        <SkillsCard skill="Figma" icon="figma" type="logo" />
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <h3 className="text-2xl font-bold mb-8 text-center">Estudios</h3>
                    <div className="relative">
                        <div className="timeline-item relative pb-8">
                            <div className="flex items-start">
                                <div className="absolute left-0 top-0 flex items-center justify-center w-10 h-10 rounded-full border-2 border-gray-700">
                                    <div className="h-6 w-6 text-primary flex items-center justify-center">
                                        <box-icon type='solid' name='school' className="fill-blue-500 hover:fill-blue-700 transition-colors duration-300"></box-icon>
                                    </div>
                                </div>
                                <div className="ml-16">
                                    <h4 className="font-bold text-lg">Tecnicatura Universitaria en Programación - Universidad Nacional Guillermo Brown</h4>
                                    <p className="text-sm mt-1">2025 - Presente</p>
                                    <p className="mt-2 text-gray-400">Formación en el desarrollo de software y las bases de la informática, algoritmos, bases de datos y diseño de sistemas. Mi objetivo es seguir creciendo en este camino, aplicando lo aprendido en proyectos reales y preparándome para aportar al mundo tecnológico con soluciones innovadoras.</p>
                                </div>
                            </div>
                        </div>
                        <div className="timeline-item relative pb-8">
                            <div className="flex items-start">
                                <div className="absolute left-0 top-0 flex items-center justify-center w-10 h-10 rounded-full border-2 border-gray-700">
                                    <div className="h-6 w-6 text-primary flex items-center justify-center">
                                        <box-icon type='solid' name='graduation' className="fill-blue-500 hover:fill-blue-700 transition-colors duration-300"></box-icon>
                                    </div>
                                </div>
                                <div className="ml-16">
                                    <h4 className="font-bold text-lg">Curso de full stack Python - Codo a Codo</h4>
                                    <p className="text-sm mt-1">2022 - 2023</p>
                                    <p className="mt-2 text-gray-400">Diseño y maquetación de páginas web full stack, front con Vue.js y back con Python y Flask.</p>
                                </div>
                            </div>
                        </div>
                        <div className="timeline-item relative pb-8">
                            <div className="flex items-start">
                                <div className="absolute left-0 top-0 flex items-center justify-center w-10 h-10 rounded-full border-2 border-gray-700">
                                    <div className="h-6 w-6 text-primary flex items-center justify-center">
                                        <box-icon type='solid' name='graduation' className="fill-blue-500 hover:fill-blue-700 transition-colors duration-300"></box-icon>
                                    </div>
                                </div>
                                <div className="ml-16">
                                    <h4 className="font-bold text-lg">Curso de Desarrollo Web con React - Argentina Programa</h4>
                                    <p className="text-sm mt-1">2021 - 2022</p>
                                    <p className="mt-2 text-gray-400">Diseño y maquetación de páginas web utilizando React, con un enfoque en la creación de interfaces de usuario interactivas y responsivas.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
