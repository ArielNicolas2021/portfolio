export const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="max-w-4xl mx-auto text-center flex flex-col md:flex-row items-center justify-between px-4 gap-8">
        <p className="text-gray-400">&copy; 2025 Ariel Aguilar. Todos los derechos reservados.</p>
        <ul className="flex flex-col sm:flex-row gap-4 text-white font-bold">
          <li><a href="#hero" className="hover:text-gray-300 transition-colors duration-300">Inicio</a></li>
          <li><a href="#sobreMi" className="hover:text-gray-300 transition-colors duration-300">Sobre mí</a></li>
          <li><a href="#proyectos" className="hover:text-gray-300 transition-colors duration-300">Proyectos</a></li>
          <li><a href="#servicios" className="hover:text-gray-300 transition-colors duration-300">Servicios</a></li>
          <li><a href="#contacto" className="hover:text-gray-300 transition-colors duration-300">Contacto</a></li>
        </ul>
      </div>
    </footer>
  )
}
