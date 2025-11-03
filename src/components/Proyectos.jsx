import { useState } from "react"
import { proyects } from "../utils/proyects"
import { Chip } from "@mui/material"
import { useNavigate } from "react-router-dom"

export const Proyectos = () => {
  const [filter, setFilter] = useState("todo")
  const [filterProyects, setFilterProyects] = useState(proyects)
  const navigate = useNavigate()

  const todoFilter = () => {
    setFilter("todo")
    setFilterProyects(proyects)
  }
  const frontendFilter = () => {
    setFilter("frontend")
    setFilterProyects(proyects.filter(item => item.stack == "Frontend"))
  }
  const backendFilter = () => {
    setFilter("backend")
    setFilterProyects(proyects.filter(item => item.stack == "Backend"))
  }
  const fullstackFilter = () => {
    setFilter("fullstack")
    setFilterProyects(proyects.filter(item => item.stack == "Fullstack"))
  }

  const handleImgClick = (id) => {
    navigate(`proyecto/${id}`)
  }

  return (
    <section className="px-5 py-10 bg-gray-950 flex flex-col gap-10 max-w-4xl mx-auto">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white" id="proyectos">Proyectos</h2>
        <p className="text-gray-400">Aquí hay algunos de mis proyectos destacados.</p>
      </div>
      <div className="flex gap-4">
        <Chip color="primary" variant={filter == "todo" ? "filled" : "outlined"} label="Todo" onClick={todoFilter} />
        <Chip color="primary" variant={filter == "frontend" ? "filled" : "outlined"} label="Frontend" onClick={frontendFilter} />
        <Chip color="primary" variant={filter == "backend" ? "filled" : "outlined"} label="Backend" onClick={backendFilter} />
        <Chip color="primary" variant={filter == "fullstack" ? "filled" : "outlined"} label="Fullstack" onClick={fullstackFilter} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filterProyects.map((item) => (
          <div key={item.id} className="flex flex-col gap-2">
            <img src={item.imagenes[0]} alt={item.titulo} className="w-full h-auto rounded-md cursor-pointer hover:scale-105 duration-300" onClick={() => handleImgClick(item.id)} />
            <span className="text-blue-500">{item.stack}</span>
            <h3 className="text-xl font-semibold text-white">{item.titulo}</h3>
            <p className="text-gray-400">{item.descripcion}</p>
            <div className="flex flex-wrap gap-4">
              {item.tecnologias.map((tec, index) => (
                <Chip color="primary" variant="outlined" key={index} label={tec} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
