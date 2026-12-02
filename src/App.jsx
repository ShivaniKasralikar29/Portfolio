
import React, { Suspense, lazy } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const Home = lazy(() => import("./sections/Home"));
const About = lazy(() => import("./sections/About"));
const Skills = lazy(() => import("./sections/Skills"));
const Resume = lazy(() => import("./sections/Resume"));
const Contact = lazy(() => import("./sections/Contact"));
const Projects = lazy(() => import("./sections/Projects"));

function App() {
  return (
    <>
      <Navbar />

      <Suspense fallback={<div className="text-center p-5">Loading...</div>}>
        <Home />
        <About />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </Suspense>

      <Footer />
    </>
  );
}

export default App;
