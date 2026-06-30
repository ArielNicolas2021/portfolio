import { motion } from "motion/react";

export const Hero = ({ dark }) => {
    return (
        <>
            {
                dark ?
                    <img src="/hero-dark.jpg" alt="hero dark" className="w-dvw h-dvh object-cover" /> :
                    <img src="/hero-light.jpg" alt="hero light" className="w-dvw h-dvh object-cover" />
            }
            <section className="absolute top-0 left-0 w-full h-dvh bg-[#000000bf] flex flex-col items-center justify-center">
                <article id='hero'>
                    <motion.div initial={{ opacity: 0, y: '5rem' }} animate={{ opacity: 1, y: '0', transition: { duration: 1, delay: .5 } }} className="w-full max-w-sm mx-auto text-center mt-[82px]">
                        <div className="mb-6">
                            <img alt="Ariel Aguilar" className="w-32 h-32 mx-auto rounded-full object-cover" src="/foto.jpeg" />
                        </div>
                        <h1 className="text-4xl font-bold text-white">Ariel Aguilar</h1>
                        <h2 className="mt-2 text-lg text-blue-500">Java Backend Developer</h2>
                        <p className="mt-4 text-white max-w-xs mx-auto">Diseño, desarrollo y optimización de APIs REST.</p>
                        <p className="mt-4 text-white max-w-xs mx-auto">Buenos Aires, Argentina.</p>
                        <div className="my-6 flex justify-center space-x-4">
                            <a aria-label="GitHub" href="https://github.com/ArielNicolas2021" target='_blank' rel='noreferrer'>
                                <box-icon type='logo' name='github' size='md' className='fill-blue-500 hover:fill-blue-700 transition-colors duration-300'></box-icon>
                            </a>
                            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/arielaguilar2021/" target='_blank' rel='noreferrer'>
                                <box-icon type='logo' name='linkedin' size='md' className='fill-blue-500 hover:fill-blue-700 transition-colors duration-300'></box-icon>
                            </a>
                            <a aria-label="Email" href="https://www.instagram.com/arielaguilar02/" target='_blank' rel='noreferrer'>
                                <box-icon type='logo' name='instagram' size='md' className='fill-blue-500 hover:fill-blue-700 transition-colors duration-300'></box-icon>
                            </a>
                        </div>
                        <a href="/cv.pdf" target='_blank' className='font-semibold text-neutral-50 bg-blue-500 p-4 rounded-md hover:bg-blue-600 duration-300'>Descargar CV</a>
                    </motion.div>
                </article>
            </section>
        </>
    )
}
