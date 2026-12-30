import { useState } from "react";
import { content, personalInfo, techStack } from "./data/portfolioData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import Education from "./components/Education";
import Contact from "./components/Contact";
import About from "./components/About";

export default function App() {
  const [lang, setLang] = useState("es");
  const t = content[lang];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30">
      <Navbar
        nav={t.nav}
        lang={lang}
        setLang={setLang}
        name={personalInfo.name}
      />
      <main>
        <Hero data={t.hero} info={personalInfo} />
        <Projects title={t.projectsTitle} projects={t.projects} lang={lang} />
        <About data={t.about} name={personalInfo.fullName} />
        <Stack title={t.stackTitle} stack={techStack} />
        <Education title={t.educationTitle} items={t.education} />
        <Contact data={t.contact} info={personalInfo} />
      </main>
    </div>
  );
}
