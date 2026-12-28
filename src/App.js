import Navbar from './Components/Navbar';
import Home from './Components/Home';
import Projects from './Components/Projects';
import EducationNExperience from './Components/EducationNExperience';
import TechStacks from './Components/TechStacks';
import About from './Components/About';
import Contact from './Components/Contact';
import { Element } from 'react-scroll';

function App() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar />
      <main>
        <Element name="home">
          <Home />
        </Element>
        <Element name="projects">
          <Projects />
        </Element>
        <Element name="experience">
          <EducationNExperience />
        </Element>
        <Element name="capabilities">
          <TechStacks />
        </Element>
        <Element name="about">
          <About />
        </Element>
        <Element name="contact">
          <Contact />
        </Element>
      </main>
    </div>
  );
}

export default App;
