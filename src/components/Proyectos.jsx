export const Proyectos = () => {
  return (
    <section className="px-5 py-10 bg-gray-950 flex flex-col gap-10 max-w-4xl mx-auto" id="proyectos">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white">Proyectos</h2>
        <p className="text-gray-400">Aquí hay algunos de mis proyectos destacados.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-gray-800 p-4 rounded-lg">
          <img src="/controldegastosdesktop.png" alt="control de gastos" className="w-full h-auto rounded-md mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Control de gastos</h3>
          <p className="text-gray-400 mb-4">Sitio web para gestionar y controlar gastos personales.</p>
          <a href="#" className="text-blue-500 hover:text-blue-600 transition-colors duration-300">Ver Proyecto</a>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
          <img src="/eisenhowerappdesktop.jpeg" alt="Eisenhower App" className="w-full h-auto rounded-md mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Eisenhower App</h3>
          <p className="text-gray-400 mb-4">Una aplicación para gestionar tareas utilizando la matriz de Eisenhower.</p>
          <a href="#" className="text-blue-500 hover:text-blue-600 transition-colors duration-300">Ver Proyecto</a>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
          <img src="/puntopenaldesktop.jpeg" alt="punto penal" className="w-full h-auto rounded-md mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Punto Penal</h3>
          <p className="text-gray-400 mb-4">Sitio web para reservas de canchas de fútbol.</p>
          <a href="#" className="text-blue-500 hover:text-blue-600 transition-colors duration-300">Ver Proyecto</a>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
          <img src="/productdesktop.jpeg" alt="product list" className="w-full h-auto rounded-md mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Product list</h3>
          <p className="text-gray-400 mb-4">Una aplicación que simula compras en línea, con función de carrito.</p>
          <a href="#" className="text-blue-500 hover:text-blue-600 transition-colors duration-300">Ver Proyecto</a>
        </div>
      </div>
    </section>
  )
}
