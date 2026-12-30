import NavBar from "./library/NavBar.tsx";
import Hero from "./library/Hero.tsx";
import AboutUs from "./library/AboutUs.tsx";
import Services from "./library/Services.tsx";
import Projects from "./library/Projects.tsx";
import Credentials from "./library/Credentials.tsx";
import ContactUs from "./library/ContactUs.tsx";

function App() {
  return (
    <>
      <div className="w-full h-full absolute bg-white">
        
      <NavBar />
      <section id="hero">
        <Hero  />
      </section>
      <section id="about">
        <AboutUs  />
      </section>
      <Services />
      <Projects />
      <Credentials />
      <ContactUs />
        
      </div>
    </>
  );
}

export default App;
