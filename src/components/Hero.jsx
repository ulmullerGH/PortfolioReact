export default function Hero({ t }) {
  return (
    <section className="py-20 text-center">
      <div className="flex justify-center mb-6">
        <div className="h-24 w-24 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white flex items-center justify-center text-3xl font-bold">
          UM
        </div>
      </div>
      <h1 className="text-3xl font-bold">{t("hero.title")}</h1>
      <p className="mt-2 text-sm text-black/70 dark:text-white/70">{t("hero.subtitle")}</p>
      <div className="mt-6 flex justify-center gap-3">
        <a href="#proyectos" className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-black">{t("hero.ctaProjects")}</a>
        <a href="#contacto" className="rounded-xl border border-black/10 px-4 py-2 text-sm font-semibold hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10">{t("hero.ctaContact")}</a>
      </div>
    </section>
  );
}