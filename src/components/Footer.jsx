export default function Footer({ t, lang }) {
  const labels =
    lang === "es"
      ? { made: "Hecho con", and: "y", rights: "Todos los derechos reservados" }
      : { made: "Built with", and: "and", rights: "All rights reserved" };

  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-black/10 py-10 text-sm text-black/70 dark:border-white/10 dark:text-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Brand + rights */}
          <div>
            <div className="font-semibold text-black/80 dark:text-white/80">{t("brand")}</div>
            <div className="mt-1 text-xs">
              © {year} · {labels.rights}
            </div>
          </div>

          {/* Socials (placeholders) */}
          <nav className="flex items-center gap-4">
            <a href="#" className="hover:underline" aria-label="GitHub">GitHub</a>
            <a href="#" className="hover:underline" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" className="hover:underline" aria-label="X / Twitter">X</a>
          </nav>
        </div>

        <div className="mt-6 text-xs">
          {labels.made} <span className="font-medium">React</span> {labels.and} <span className="font-medium">Tailwind CSS</span>.
        </div>
      </div>
    </footer>
  );
}