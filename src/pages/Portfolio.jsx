import Home from "../components/Home";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Project";
import Contact from "../components/Contact";
import "../App.css";
import Nav from "../components/Nav";

const Portfolio = () => {
  return (
    <div>
      <Nav/>
      <Home />
      <About/>
      <Skills/>
      <Projects/>
      <Contact/>
    </div>
  );
};

export default Portfolio;
