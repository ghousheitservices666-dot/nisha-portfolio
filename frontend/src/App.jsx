import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [projectCount, setProjectCount] = useState(null);

  return (
    <>
      <Navbar />
      <Hero projectCount={projectCount} />
      <About />
      <Skills />
      <Projects onLoaded={setProjectCount} />
      <Contact />
      <Footer />
    </>
  );
}
