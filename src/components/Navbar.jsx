import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { motion } from 'motion/react';

export const Navbar = ({ dark, setDark }) => {
    const navigate = useNavigate();
    const [menuActivated, setMenuActivated] = useState(false);

    const handleMenu = () => {
        menuActivated ? setMenuActivated(false) : setMenuActivated(true);
    };

    return (
        <>
            <motion.header initial={{ opaticy: 0, y:"-5rem" }} animate={{ opacity: 1, y: 0, transition: { duration: 1 } }} className={dark ? "bg-slate-900 fixed w-full z-1 top-0 left-0" : "bg-neutral-50 fixed w-full z-1 top-0 left-0"}>
                <nav className="flex items-center gap-4 p-4 justify-between">
                    <div className="w-full sm:w-fit">
                        <img src="/logo.png" alt="logo" className="cursor-pointer" onClick={() => navigate('/')} />
                    </div>
                    {
                        dark ?
                            <ul className={
                                menuActivated ?
                                    "fixed top-0 left-0 w-full h-dvh bg-slate-900 text-neutral-50 flex flex-col justify-center items-center gap-4" :
                                    "fixed top-0 left-0 w-0 h-dvh bg-neutral-50 text-neutral-50 overflow-hidden sm:static sm:w-fit sm:h-fit sm:bg-transparent sm:flex sm:items-center sm:gap-4"
                            }>
                                <li><a href="/#sobreMi" className="font-semibold" onClick={() => setMenuActivated(false)}>Sobre mí</a></li>
                                <li><a href="/#proyectos" className="font-semibold" onClick={() => setMenuActivated(false)}>Proyectos</a></li>
                                <li><a href="/#servicios" className="font-semibold" onClick={() => setMenuActivated(false)}>Servicios</a></li>
                                <li><a href="/#contacto" className="font-semibold" onClick={() => setMenuActivated(false)}>Contacto</a></li>
                                <li className="border border-gray-700 p-3 cursor-pointer rounded-lg hidden sm:block" onClick={() => setDark(false)}>
                                    <Moon className="text-neutral-50 size-6" />
                                </li>
                            </ul> :
                            <ul className={
                                menuActivated ?
                                    "fixed top-0 left-0 w-full h-dvh bg-neutral-50 text-neutral-950 flex flex-col justify-center items-center gap-4" :
                                    "fixed top-0 left-0 w-0 h-dvh bg-neutral-50 overflow-hidden sm:static sm:w-fit sm:h-fit sm:bg-transparent sm:flex sm:items-center sm:gap-4"
                            }>
                                <li><a href="/#sobreMi" className="font-semibold" onClick={() => setMenuActivated(false)}>Sobre mí</a></li>
                                <li><a href="/#proyectos" className="font-semibold" onClick={() => setMenuActivated(false)}>Proyectos</a></li>
                                <li><a href="/#servicios" className="font-semibold" onClick={() => setMenuActivated(false)}>Servicios</a></li>
                                <li><a href="/#contacto" className="font-semibold" onClick={() => setMenuActivated(false)}>Contacto</a></li>
                                <li className="border border-gray-700 p-3 cursor-pointer rounded-lg hidden sm:block" onClick={() => setDark(true)}>
                                    <Sun className="text-neutral-950 size-6" />
                                </li>
                            </ul>
                    }
                    {
                        dark ?
                            <div className="border border-gray-800 p-3 cursor-pointer rounded-lg sm:hidden" onClick={() => setDark(false)}>
                                <Moon className="text-neutral-50 size-6" />
                            </div> :
                            <div className="border border-gray-300 p-3 cursor-pointer rounded-lg sm:hidden" onClick={() => setDark(true)}>
                                <Sun className="text-neutral-950 size-6" />
                            </div>
                    }
                    {
                        menuActivated ?
                            <div className={dark ? "border border-gray-800 p-3 cursor-pointer rounded-lg fixed right-4 z-1 sm:hidden" : "border border-gray-300 p-3 cursor-pointer rounded-lg fixed right-4 z-1 sm:hidden"} onClick={handleMenu}>
                                <X className={dark ? "text-neutral-50 size-6" : "text-neutral-950 size-6 block sm:hidden"} />
                            </div> :
                            <div className={dark ? "border border-gray-800 p-3 cursor-pointer rounded-lg sm:hidden" : "border border-gray-300 p-3 cursor-pointer rounded-lg sm:hidden"} onClick={handleMenu}>
                                <Menu className={dark ? "text-neutral-50 size-6" : "text-neutral-950 size-6"} />
                            </div>
                    }
                </nav>
            </motion.header >
        </>
    );
}
