import Footer from "../components/layout/Footer";
import SheetStack from "../components/layout/SheetStack";

import Hero from "../components/portfolio/Hero";
import AtAGlance from "../components/portfolio/AtAGlance";
import About from "../components/portfolio/About";
import Skills from "../components/portfolio/Skills";
import Experience from "../components/portfolio/Experience";
import Projects from "../components/portfolio/Projects";
import Contact from "../components/portfolio/Contact";

const sheets = [
  {
    id: "home",
    content: (
      <>
        <Hero />
        <AtAGlance />
      </>
    ),
  },
  { id: "about", content: <About /> },
  { id: "skills", content: <Skills /> },
  { id: "experience", content: <Experience /> },
  { id: "projects", content: <Projects /> },
  { id: "contact", content: <Contact /> },
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <SheetStack sheets={sheets} />

      <Footer />
    </>
  );
}
