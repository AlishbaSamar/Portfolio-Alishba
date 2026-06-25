import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Education from '@/components/sections/Education';
import Contact from '@/components/sections/Contact';
import {
  aboutData,
  educationData,
  experienceData,
  heroData,
  projectsData,
  skillsData,
  contactData,
} from '@/data/portfolio';

export default function Home() {
  return (
    <main className="bg-slate-950 text-white">
      <Navbar />
      <Hero hero={heroData} />
      <About about={aboutData} />
      <Skills skills={skillsData} />
      <Projects projects={projectsData} />
      <Experience experience={experienceData} />
      <Education education={educationData} />
      <Contact contact={contactData} />
      <Footer />
    </main>
  );
}
