export default function Header({ t, lang, setLang }) {
  return (
    <header className="border-b border-black/10 bg-white dark:bg-black dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          <span className="font-bold text-lg">{t("brand")}</span>
          <nav className="hidden sm:flex items-center gap-4 text-sm">
            <a href="#proyectos" className="hover:underline">{t("nav.projects")}</a>
            <a href="#contacto" className="hover:underline">{t("nav.contact")}</a>
          </nav>
          <button
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2 text-xs font-medium active:scale-95 transition dark:bg-white/5 dark:text-white dark:border-white/10"
            aria-label="Cambiar idioma"
            title={lang === "es" ? "Switch to English" : "Cambiar a Español"}
          >
            <span>{lang.toUpperCase()}</span>
          </button>
        </div>
      </div>
    </header>
  );
}