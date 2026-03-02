import 'boxicons';
import '../tailwind.css';
import { useState } from 'react';
import { Hero } from '../components/Hero';
import { Navbar } from '../components/Navbar';
import { SobreMi } from '../components/SobreMi';
import { Proyectos } from '../components/Proyectos';
import { Contacto } from '../components/Contacto';
import { Footer } from '../components/Footer';
import { Servicios } from '../components/Servicios';

export const App = () => {
	const [dark, setDark] = useState(false);

	return (
		<>
			<Navbar dark={dark} setDark={setDark} />
			<main className={ dark ? 'bg-slate-900 text-neutral-50' : 'bg-indigo-50 text-neutral-950'}>
				<Hero dark={dark} />
				<SobreMi dark={dark} />
				<Proyectos dark={dark} />
				<Servicios dark={dark} />
				<Contacto dark={dark} />
			</main>
			<Footer />
		</>
	)
}