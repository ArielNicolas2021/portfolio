import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Navbar } from '../components/Navbar.jsx'
import { Footer } from '../components/Footer.jsx'
import { proyects } from '../utils/proyects.js'
import { Chip } from '@mui/material'

export const DetailProyect = () => {
  let { id } = useParams()
  const [activeImage, setActiveImage] = useState(false)
  const [currentImage, setCurrentImage] = useState("")
  const [currentNav, setCurrentNav] = useState(0)

  const proyect = proyects.filter((item) => item.id == id)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const minusNav = () => {
    if (currentNav == 0) {
      setCurrentNav(proyect[0].imagenes.length - 1)
      setCurrentImage(proyect[0].imagenes[proyect[0].imagenes.length - 1])
    } else {
      setCurrentNav(currentNav - 1)
      setCurrentImage(proyect[0].imagenes[currentNav - 1])
    }
  }
  const plusNav = () => {
    if (currentNav == proyect[0].imagenes.length - 1) {
      setCurrentNav(0)
      setCurrentImage(proyect[0].imagenes[0])
    } else {
      setCurrentNav(currentNav + 1)
      setCurrentImage(proyect[0].imagenes[currentNav + 1])
    }
  }
  const handleViewImage = (event) => {
    setCurrentNav(parseInt(event.target.alt))
    window.innerWidth <= 448 ? setCurrentImage(proyect[0].imagenes_mobile[parseInt(event.target.alt)]) : setCurrentImage(proyect[0].imagenes[parseInt(event.target.alt)])
    setActiveImage(true)
  }
  const handleActiveImage = (event) => {
    event.target.className.includes("bg-[#000000cc]") && setActiveImage(false)
  }

  return (
    <>
      <Navbar />
      <section className='mt-[60px]'>
        <div className='px-4 sm:px-[48px] pt-8 max-w-4xl mx-auto flex flex-col gap-8'>
          <h1 className='text-2xl font-bold text-white'>{proyect[0].titulo}</h1>
          <div className='flex justify-center items-center'>
            {
              window.innerWidth <= 448 ?
                <img src={proyect[0].imagenes_mobile[0]} alt={proyect[0].id} className='rounded-2xl object-cover' /> :
                <img src={proyect[0].imagenes[0]} alt={proyect[0].id} className='rounded-2xl object-cover' />

            }
          </div>
          <div className='flex flex-col sm:flex-row justify-end items-center gap-8'>
            {
              proyect[0].repositorio != "" &&
              <a href={proyect[0].repositorio} className='text-blue-500 font-semibold hover:text-blue-600 duration-300' target='_blank'>Ver repositorio</a>
            }
            {
              proyect[0].link != "" &&
              <a href={proyect[0].link} className='text-white font-semibold bg-blue-500 px-4 py-3 rounded-lg hover:bg-blue-600 duration-300' target='_blank'>Ver sitio web</a>
            }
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
          <div className='flex flex-col gap-8'>
            <div className='border-l-4 border-blue-500 p-4'>
              <h2 className='text-xl font-bold text-white'>Imágenes</h2>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4'>
              {
                window.innerWidth <= 448 ?
                  proyect[0].imagenes_mobile.map((img, index) => (
                    <img src={img} alt={index} key={index} className='rounded-2xl object-cover cursor-pointer hover:scale-105 duration-300' onClick={handleViewImage} />
                  )) :
                  proyect[0].imagenes.map((img, index) => (
                    <img src={img} alt={index} key={index} className='rounded-2xl object-cover cursor-pointer hover:scale-105 duration-300' onClick={handleViewImage} />
                  ))
              }
            </div>
            {
              activeImage &&
              <div className='bg-[#000000cc] fixed top-0 left-0 w-dvw h-dvh flex flex-col justify-center items-center' onClick={handleActiveImage}>
                <div className='flex justify-center items-center'>
                  <div>
                    <box-icon name='chevron-left' size='50px' color='white' className='cursor-pointer' onClick={minusNav} ></box-icon>
                  </div>
                  <div>
                    <img src={currentImage} alt={currentImage} className='object-cover select-none rounded-2xl h-[75dvh]' /> :
                  </div>
                  <div>
                    <box-icon name='chevron-right' size='50px' color='white' className='cursor-pointer' onClick={plusNav} ></box-icon>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
