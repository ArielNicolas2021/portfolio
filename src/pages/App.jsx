import 'boxicons'
import '../tailwind.css'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'
import { SobreMi } from '../components/SobreMi'
import { Proyectos } from '../components/Proyectos'
import { Contacto } from '../components/Contacto'
import { Footer } from '../components/Footer'

export const App = () => {
	return (
		<>
			<Navbar />
			<main className='bg-gray-950 text-white'>
				<Hero />
				<SobreMi />
				<Proyectos />
				<Contacto />
			</main>
			<Footer />
		</>
	)
}