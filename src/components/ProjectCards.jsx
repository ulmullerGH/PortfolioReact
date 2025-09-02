// src/components/ProjectCards.jsx
export default function ProjectCards({ title, description, link, linkLabel, img, alt }) {
  return (
    <article className="group rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-black shadow-sm overflow-hidden transition hover:shadow-lg">
      {/* Preview */}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative aspect-[16/9] overflow-hidden"
      >
        {img ? (
          <img
            src={img}
            alt={alt || title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="size-full bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/30" />
        )}

        {/* Overlay hover */}
        <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/80 px-3 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 dark:bg-white/15">
          {linkLabel}
        </span>
      </a>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold mb-1">{title}</h3>
        <p className="text-sm text-black/70 dark:text-white/70">{description}</p>
      </div>
    </article>
  );
}
