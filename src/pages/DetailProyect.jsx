import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Navbar } from '../components/Navbar.jsx'
import { Footer } from '../components/Footer.jsx'
import { proyects } from '../utils/proyects.js'
import { Chip } from '@mui/material'

export const DetailProyect = () => {
  let { id } = useParams()
  const proyect = proyects.filter((item) => item.id == id)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Navbar />
      <section className='mt-[60px]'>
        <div className='px-[48px] pt-8 max-w-4xl mx-auto flex flex-col gap-8'>
          <h1 className='text-2xl font-bold text-white'>{proyect[0].titulo}</h1>
          <div className='flex justify-center items-center'>
            <img src={proyect[0].imagen} alt={proyect[0].id} className='w-[890px] h-[633px] rounded-2xl object-cover' />
          </div>
          <div className='flex flex-col sm:flex-row justify-end items-center gap-8'>
            <a href={proyect[0].repositorio} className='text-blue-500 font-semibold hover:text-blue-600 duration-300' target='_blank'>Ver repositorio</a>
            <a href={proyect[0].link} className='text-white font-semibold bg-blue-500 px-4 py-3 rounded-lg hover:bg-blue-600 duration-300' target='_blank'>Ver sitio web</a>
          </div>
          <div className='flex flex-col gap-8'>
            <div className='border-l-4 border-blue-500 p-4'>
              <h2 className='text-xl font-bold text-white'>Descripción general</h2>
            </div>
            <p className='text-gray-400'>{proyect[0].descripcionDetallada}</p>
          </div>
          <div className='flex flex-col gap-8'>
            <div className='border-l-4 border-blue-500 p-4'>
              <h2 className='text-xl font-bold text-white'>Desafíos</h2>
            </div>
            <p className='text-gray-400'>{proyect[0].desafios}</p>
          </div>
          <div className='flex flex-col gap-8'>
            <div className='border-l-4 border-blue-500 p-4'>
              <h2 className='text-xl font-bold text-white'>Soluciones</h2>
            </div>
            <p className='text-gray-400'>{proyect[0].soluciones}</p>
          </div>
          <div className='flex flex-col gap-8'>
            <div className='border-l-4 border-blue-500 p-4'>
              <h2 className='text-xl font-bold text-white'>Tecnologías utilizadas</h2>
            </div>
            <div className="flex flex-wrap gap-4">
              {proyect[0].tecnologias.map((tec, index) => (
                <Chip color="primary" variant="outlined" key={index} label={tec} />
              ))}
            </div>
          </div>
          <div className='flex flex-col gap-8'>
            <div className='border-l-4 border-blue-500 p-4'>
              <h2 className='text-xl font-bold text-white'>Resultados</h2>
            </div>
            <p className='text-gray-400'>{proyect[0].resultados}</p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
