import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";

function App() {
  return (
    <main className="bg-[#050816] text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Timeline />
      <Contact />
    </main>
  );
}

export default App;