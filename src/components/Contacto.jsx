import { Button } from "@mui/material"
import { useState } from "react"

export const Contacto = () => {
  const [formMessage, setFormMessage] = useState("")
  const handleForm = (e) => {
    e.preventDefault()
    if (!e.target.name.value || !e.target.email.value || !e.target.message.value) {
      setFormMessage("Por favor, completa todos los campos antes de enviar el formulario.")
      return
    } else {
      setFormMessage("Gracias por dejar tu mensaje! Me pondré en contacto contigo pronto.")
    }
  }

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-10 px-5 py-10 sm:flex-row" id="contacto">
      <div className="w-full">
        <div className="space-y-3">
          <h1 className="text-2xl font-bold">Contacto</h1>
          <p className="text-gray-400">
            Siempre estoy abierto a discutir nuevos proyectos, ideas creativas u oportunidades. No dudes en ponerte en contacto.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Conéctate conmigo</h2>
          <div className="flex space-x-4">
            <a className="bg-gray-800 hover:bg-gray-900 transition-colors duration-300 flex items-center justify-center w-12 h-12 rounded-full" href="#">
              <box-icon type='logo' name='github' className="fill-blue-500 hover:fill-blue-700 transition-colors duration-300"></box-icon>
            </a>
            <a className="bg-gray-800 hover:bg-gray-900 transition-colors duration-300 flex items-center justify-center w-12 h-12 rounded-full" href="#">
              <box-icon type='logo' name='linkedin' className="fill-blue-500 hover:fill-blue-700 transition-colors duration-300"></box-icon>
            </a>
            <a className="bg-gray-800 hover:bg-gray-900 transition-colors duration-300 flex items-center justify-center w-12 h-12 rounded-full" href="#">
              <box-icon type='logo' name='instagram' className="fill-blue-500 hover:fill-blue-700 transition-colors duration-300"></box-icon>
            </a>
          </div>
        </div>
      </div>
      <div className="w-full bg-gray-800 p-6 md:p-8 rounded-lg">
        <form className="space-y-6" onSubmit={handleForm}>
          <div>
            <label className="block text-sm font-medium text-muted-light dark:text-muted-dark mb-2" for="name">Your Name</label>
            <input className="w-full bg-gray-950 p-2 rounded-lg" id="name" name="name" placeholder="John Doe" type="text" />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-light dark:text-muted-dark mb-2" for="email">Your Email</label>
            <input className="w-full bg-gray-950 p-2 rounded-lg" id="email" name="email" placeholder="john.doe@example.com" type="email" />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-light dark:text-muted-dark mb-2" for="message">Your Message</label>
            <textarea className="form-textarea w-full bg-gray-950 p-2 rounded-lg" id="message" name="message" placeholder="Let's talk about..." rows="5"></textarea>
          </div>
          <Button variant="contained" color="primary" type="submit" className="w-full">Send Message</Button>
          <p className="text-sm text-gray-400 mt-4">{formMessage}</p>
        </form>
      </div>
    </div>
  )
}
