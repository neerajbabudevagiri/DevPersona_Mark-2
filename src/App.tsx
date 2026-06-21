import { ThemeProvider } from './hooks/useTheme';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LoadingScreen from './components/layout/LoadingScreen';
import FloatingActionButton from './components/layout/FloatingActionButton';
import CustomCursor from './components/layout/CustomCursor';
import Starfield from './components/canvas/Starfield';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Journey from './components/sections/Journey';
import Education from './components/sections/Education';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Certifications from './components/sections/Certifications';
import GitHub from './components/sections/GitHub';
import Terminal from './components/sections/Terminal';
import Hobbies from './components/sections/Hobbies';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <ThemeProvider>
      <LoadingScreen />
      <CustomCursor />
      <Starfield />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Journey />
          <Education />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
          <GitHub />
          <Terminal />
          <Hobbies />
          <Contact />
        </main>
        <Footer />
      </div>
      <FloatingActionButton />
    </ThemeProvider>
  );
}
