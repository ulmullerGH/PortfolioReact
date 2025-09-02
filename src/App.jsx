// src/App.jsx
import { useEffect, useRef, useState } from "react";
import { MESSAGES } from "./i18n";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Container from "./components/Container";
import ProjectCards from "./components/ProjectCards";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import Seo from "./components/Seo";
import { PROJECTS } from "./data/projects";

export default function App() {
  const preferEs =
    typeof navigator !== "undefined" &&
    navigator.language?.toLowerCase().startsWith("es");

  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "es" || saved === "en") return saved;
    return preferEs ? "es" : "en";
  });

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.add("scroll-smooth");
  }, []);

  function t(key) {
    return key.split(".").reduce((acc, p) => acc?.[p], MESSAGES[lang]) || key;
  }

  // Proyectos según idioma
  const projects = PROJECTS[lang] || [];
  const linkLabel = lang === "es" ? "Ver más →" : "View more →";
  const projectsWithLabel = projects.map((p) => ({ ...p, linkLabel }));

  // Carrusel
  const trackRef = useRef(null);
  function scrollByCards(dir = 1) {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.8); // ~80% del viewport
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return (
    <main className="min-h-dvh bg-white text-black dark:bg-black dark:text-white">
      <Seo
        lang={lang}
        title={lang === "es" ? "Portfolio de Ulises Muller" : "Ulises Muller Portfolio"}
        description={
          lang === "es"
            ? "Portfolio personal de Ulises Muller, front-end con React y Tailwind CSS."
            : "Personal portfolio of Ulises Muller, front-end developer with React and Tailwind CSS."
        }
        url="https://tusitio.com"
        image="/og-image.jpg"
      />

      <Header t={t} lang={lang} setLang={setLang} />
      <Container>
        <Hero t={t} />

        {/* ── PROYECTOS (Carrusel) ───────────────────────────────────────────── */}
        <section id="proyectos" className="py-20 border-t border-black/10 dark:border-white/10">
          <h2 className="text-2xl font-semibold mb-6">{t("nav.projects")}</h2>

          <div className="relative">
            {/* Track */}
            <div
              ref={trackRef}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-6 pr-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {projectsWithLabel.map((p, i) => (
                <div key={i} className="snap-start shrink-0 w-[85%] sm:w-[60%] lg:w-[40%]">
                  <ProjectCards
                    title={p.title}
                    description={p.description}
                    link={p.link}
                    linkLabel={p.linkLabel}
                    img={p.img}
                    alt={p.alt}
                  />
                </div>
              ))}
            </div>

            {/* Flechas (ocultas en mobile) */}
            <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-1">
              <button
                type="button"
                onClick={() => scrollByCards(-1)}
                className="pointer-events-auto hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/80 backdrop-blur transition hover:bg-white dark:bg-white/10 dark:border-white/15"
                aria-label="Anterior"
                title="Anterior"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => scrollByCards(1)}
                className="pointer-events-auto hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/80 backdrop-blur transition hover:bg-white dark:bg-white/10 dark:border-white/15"
                aria-label="Siguiente"
                title="Siguiente"
              >
                ›
              </button>
            </div>
          </div>
        </section>
        {/* ───────────────────────────────────────────────────────────────────── */}

        <section id="contacto" className="py-20 border-t border-black/10 dark:border-white/10">
          <h2 className="text-2xl font-semibold">{t("nav.contact")}</h2>
          <ContactForm lang={lang} />
        </section>
      </Container>

      <Footer t={t} lang={lang} />
    </main>
  );
}
