import { Github, Instagram, Linkedin } from "lucide-react";
import { useState, useRef } from "react";
import { motion } from "motion/react";
import emailjs from "@emailjs/browser";

export const Contacto = ({ dark }) => {
  const [messageSent, setMessageSent] = useState("");
  const form = useRef();
  const [success, setSuccess] = useState(false);

  const handleMail = (event) => {
    event.preventDefault();
    emailjs
      .sendForm('service_3nmq6ed', 'template_k2nu6h7', form.current, {
        publicKey: 'hZeTZlVLWy98Ya1tR',
      })
      .then(
        () => {
          setSuccess(true);
          event.target.reset();
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
    event.target.reset();
    setMessageSent("Tu mensaje fue enviado. Gracias!");
  }

  return (
    <section className="px-5 py-10 flex flex-col gap-10 max-w-xl mx-auto" id="contacto">
      <motion.div className="text-center">
        <h2 className="text-2xl font-semibold" id="servicios">Contacto</h2>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: '1rem' }}
        whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
        viewport={{ once: true }}
        className={dark ? "bg-[#ffffff08] p-4 border border-gray-800 rounded-md" : "bg-neutral-50 p-4 border border-gray-300 rounded-md"}
      >
        <form className="flex flex-col gap-4" ref={form} onSubmit={handleMail}>
          <h3 className="text-xl font-semibold">Formulario de contacto</h3>
          <p className="text-neutral-500">Si necesitas contactarte conmigo, podés dejarme un mensaje y lo voy a recibir en mi correo electrónico.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="w-full flex flex-col gap-2">
              <label htmlFor="nombre">Nombre</label>
              <input type="text" name="nombre" id="nombre" placeholder="Ingrese su nombre" className="text-sm p-4 border border-gray-200 rounded-sm placeholder:text-neutral-500" required />
            </div>
            <div className="w-full flex flex-col gap-2">
              <label htmlFor="apellido">Apellido</label>
              <input type="text" name="apellido" id="apellido" placeholder="Ingrese su apellido" className="text-sm p-4 border border-gray-200 rounded-sm placeholder:text-neutral-500" required />
            </div>
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="email">Email</label>
            <input type="email" name="email" id="email" placeholder="Ingrese su email" className="text-sm p-4 border border-gray-200 rounded-sm placeholder:text-neutral-500" required />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="Asunto">Asunto</label>
            <input type="text" name="asunto" id="asunto" placeholder="Ingrese el asunto" className="text-sm p-4 border border-gray-200 rounded-sm placeholder:text-neutral-500" required />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label htmlFor="nombre">Mensaje</label>
            <textarea name="mensaje" id="mensaje" placeholder="Ingrese el mensaje" className="text-sm p-4 border border-gray-200 rounded-sm placeholder:text-neutral-500" required></textarea>
          </div>
          <button type="submit" className="text-sm font-bold bg-blue-500 text-neutral-50 p-4 rounded-md hover:bg-blue-600 transition duration-300 cursor-pointer">Enviar mensaje</button>
          <p>{messageSent}</p>
        </form>
      </motion.div>
      <div className="flex flex-col items-center gap-4">
        <motion.p
          className="text-center"
          initial={{ opacity: 0, y: '1rem' }}
          whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
          viewport={{ once: true }}
        >
          Tambien podés contactarme en mis redes sociales.
        </motion.p>
        <div className="flex gap-4">
          <motion.div
            className={dark ? "p-4 rounded-full border border-gray-800 bg-[#ffffff08]" : "p-4 rounded-full border border-gray-300 bg-neutral-50"}
            initial={{ opacity: 0, y: '1rem' }}
            whileInView={{ opacity: 1, y: '0', transition: { duration: 1 } }}
            viewport={{ once: true }}
          >
            <a href="https://www.linkedin.com/in/arielaguilar2021/" target="_blank"><Linkedin /></a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: '1rem' }}
            whileInView={{ opacity: 1, y: '0', transition: { duration: 1, delay: .2 } }}
            viewport={{ once: true }}
            className={dark ? "p-4 rounded-full border border-gray-800 bg-[#ffffff08]" : "p-4 rounded-full border border-gray-300 bg-neutral-50"}
          >
            <a href="https://www.instagram.com/arielaguilar02/" target="_blank"><Instagram /></a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: '1rem' }}
            whileInView={{ opacity: 1, y: '0', transition: { duration: 1, delay: .4 } }}
            viewport={{ once: true }}
            className={dark ? "p-4 rounded-full border border-gray-800 bg-[#ffffff08]" : "p-4 rounded-full border border-gray-300 bg-neutral-50"}
          >
            <a href="https://github.com/ArielNicolas2021/" target="_blank"><Github /></a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
