export const Navbar = () => {
    return (
        <>
            <header className="bg-transparent absolute w-full z-10">
                <nav className="flex items-center justify-between p-4">
                    <div>
                        <a href="">
                            <img src="/logo.png" alt="logo" />
                        </a>
                    </div>
                    <ul className="flex gap-6 text-white font-bold">
                        <li><a href="#hero" className="hover:text-gray-300 transition-colors duration-300">Inicio</a></li>
                        <li><a href="#sobreMi" className="hover:text-gray-300 transition-colors duration-300">Sobre mí</a></li>
                        <li><a href="#proyectos" className="hover:text-gray-300 transition-colors duration-300">Proyectos</a></li>
                        <li><a href="#contacto" className="hover:text-gray-300 transition-colors duration-300">Contacto</a></li>
                    </ul>
                </nav>
            </header>
        </>
    )
}
