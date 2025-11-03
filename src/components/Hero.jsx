import { Button } from '@mui/material';

const handleCV = () => {
    
}

export const Hero = () => {
    return (
        <>
            <section id='hero' className="flex flex-col items-center justify-center min-h-screen bg-blue-50 dark:bg-gray-900 background-image">
                <div className="w-full max-w-sm mx-auto text-center">
                    <div className="mb-6">
                        <img alt="Ariel Aguilar" className="w-32 h-32 mx-auto rounded-full object-cover" src="/foto.jpeg" />
                    </div>
                    <h1 className="text-4xl font-bold text-white">Ariel Aguilar</h1>
                    <p className="mt-2 text-lg text-gray-500">Full Stack Developer</p>
                    <p className="mt-4 text-base text-white max-w-xs mx-auto">Buenos Aires, Argentina. Diseño, desarrollo y optimización de apps web.</p>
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
                    <a href="/cv.pdf" target='_blank' className='font-semibold bg-blue-500 p-4 rounded-md hover:bg-blue-600 duration-300'>Descargar CV</a>
                </div>
            </section>
        </>
    )
}
