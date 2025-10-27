import { useState } from "react"
import { useNavigate } from "react-router-dom"


export const Navbar = () => {
    const navigate = useNavigate()
    const [menuActivated, setMenuActivated] = useState(false)

    const handleMenu = () => {
        menuActivated ? setMenuActivated(false) : setMenuActivated(true)
    }

    return (
        <>
            <header className="bg-transparent absolute w-full z-10 top-0 left-0">
                <nav className="flex items-center justify-between gap-4 p-4">
                    <div>
                        <img src="/logo.png" alt="logo" className="cursor-pointer" onClick={() => navigate('/')} />
                    </div>
                    <ul className={menuActivated ? "menu active" : "menu"}>
                        <li><a href="/#sobreMi" className="text-gray-200 font-semibold hover:text-gray-300 transition-colors duration-300">Sobre mí</a></li>
                        <li><a href="/#proyectos" className="text-gray-200 font-semibold hover:text-gray-300 transition-colors duration-300">Proyectos</a></li>
                        <li><a href="/#contacto" className="text-gray-200 font-semibold hover:text-gray-300 transition-colors duration-300">Contacto</a></li>
                    </ul>
                    <box-icon name='menu' color="white" size="48px" className="cursor-pointer block sm:hidden" onClick={handleMenu}></box-icon>
                </nav>
            </header>
        </>
    )
}
