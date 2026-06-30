export const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="text-center flex flex-col md:flex-row items-center justify-between px-4 gap-8">
        <p className="text-gray-400">&copy; 2025 Ariel Aguilar. Todos los derechos reservados.</p>
        <ul className="flex flex-col sm:flex-row gap-4 text-neutral-50 text-xl font-semibold">
          <li><a href="#hero">Inicio</a></li>
          <li><a href="#sobreMi">Sobre mí</a></li>
          <li><a href="#proyectos">Proyectos</a></li>
          <li><a href="#servicios">Servicios</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </div>
    </footer>
  )
}
