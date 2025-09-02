// src/components/Seo.jsx
import { useEffect } from "react";

function setMeta(name, content) {
  if (!content) return;
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setOG(property, content) {
  if (!content) return;
  let tag = document.querySelector(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("property", property);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export default function Seo({ lang = "es", title, description, url, image }) {
  useEffect(() => {
    // <html lang="...">
    document.documentElement.setAttribute("lang", lang);

    // <title>
    if (title) document.title = title;

    // meta básicos
    setMeta("description", description);

    // Open Graph
    setOG("og:type", "website");
    setOG("og:title", title);
    setOG("og:description", description);
    setOG("og:url", url);
    setOG("og:image", image);

    // Twitter (opcional)
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", image);
  }, [lang, title, description, url, image]);

  return null; // no renderiza nada
}
