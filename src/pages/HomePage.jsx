import { Navbar } from '../components/Navbar.jsx';
import { Hero } from '../components/Hero.jsx';
import { SelectedProjects } from '../components/SelectedProjects.jsx';
import { AboutProcess } from '../components/AboutProcess.jsx';
import { ContactFooter } from '../components/ContactFooter.jsx';

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary selection:bg-accent-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <SelectedProjects />
        <AboutProcess />
      </main>
      <ContactFooter />
    </div>
  );
}