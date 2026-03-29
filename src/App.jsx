import React, { useState, useEffect } from "react";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import HowIWork from "./sections/HowIWork";
import Experience from "./sections/Experience";
import TechStack from "./sections/TechStack";
import Projects from "./sections/Projects";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import SideBar from "./components/SideBar";
import Loader from "./components/Loader";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

function App() {
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const markAsLoaded = () => {
      setIsPageLoaded(true);
    };

    if (document.readyState === "complete") {
      markAsLoaded();
      return;
    }

    window.addEventListener("load", markAsLoaded);

    return () => window.removeEventListener("load", markAsLoaded);
  }, []);

  return (
    <div>
      {isLoading ? (
        <Loader
          isLoaded={isPageLoaded}
          onComplete={() => setIsLoading(false)}
        />
      ) : (
        <>
        <FloatingWhatsApp />
          <NavBar />
          <SideBar />
          <Hero />
          <About />
          <Services />
          <Projects />
          <HowIWork />
          {/* <Experience /> */}
          <TechStack /> 
          <Testimonials />
          <Contact />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
