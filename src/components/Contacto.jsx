import { useState } from "react"
import { Button, TextField } from "@mui/material"

export const Contacto = () => {
  const [formMessage, setFormMessage] = useState("")
  const handleForm = (e) => {
    e.preventDefault()
    if (e.target[0].value == "" || e.target[1].value == "" || e.target[2].value == "") {
      setFormMessage("Por favor, completa todos los campos antes de enviar el formulario.")
      return
    } else {
      setFormMessage("Gracias por dejar tu mensaje! Me pondré en contacto contigo pronto.")
      e.target.reset()
    }
  }

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-10 px-5 py-10" id="contacto">
      <div className="w-full">
        <div className="space-y-3">
          <h1 className="text-2xl font-bold text-center">Contacto</h1>
          <p className="text-gray-400 text-center">Siempre estoy abierto a discutir nuevos proyectos, ideas creativas u oportunidades. No dudes en ponerte en contacto.</p>
        </div>
      </div>
      <div className="w-full">
        <form className="space-y-6" onSubmit={handleForm}>
          <div className="flex gap-4">
            <TextField label="Nombre" variant="outlined" sx={{bgcolor: '#dbeafe', borderRadius: '.5rem'}} fullWidth />
            <TextField label="Email" variant="outlined" sx={{bgcolor: '#dbeafe', borderRadius: '.5rem'}} fullWidth />
          </div>
          <div>
            <TextField label="Mensaje" variant="outlined" sx={{bgcolor: '#dbeafe', borderRadius: '.5rem'}} fullWidth multiline rows={5} />
          </div>
          <div className="flex justify-center">
            <Button variant="contained" type="submit" sx={{ fontFamily: 'Work Sans' }}>Enviar mensaje</Button>
          </div>
          <p className="text-sm text-gray-400 mt-4">{formMessage}</p>
        </form>
      </div>
      <div className="space-y-4 flex flex-col items-center">
        <p>ariel.nicolas.aguilar@gmail.com</p>
        <div className="flex space-x-4">
          <a className="bg-gray-800 hover:bg-gray-900 transition-colors duration-300 flex items-center justify-center w-12 h-12 rounded-full" href="https://github.com/ArielNicolas2021" target="_blank" rel="noreferrer">
            <box-icon type='logo' name='github' className="fill-blue-500 hover:fill-blue-700 transition-colors duration-300"></box-icon>
          </a>
          <a className="bg-gray-800 hover:bg-gray-900 transition-colors duration-300 flex items-center justify-center w-12 h-12 rounded-full" href="https://www.linkedin.com/in/arielaguilar2021/" target="_blank" rel="noreferrer">
            <box-icon type='logo' name='linkedin' className="fill-blue-500 hover:fill-blue-700 transition-colors duration-300"></box-icon>
          </a>
          <a className="bg-gray-800 hover:bg-gray-900 transition-colors duration-300 flex items-center justify-center w-12 h-12 rounded-full" href="https://www.instagram.com/arielaguilar02/" target="_blank" rel="noreferrer">
            <box-icon type='logo' name='instagram' className="fill-blue-500 hover:fill-blue-700 transition-colors duration-300"></box-icon>
          </a>
        </div>
      </div>
    </div>
  )
}
