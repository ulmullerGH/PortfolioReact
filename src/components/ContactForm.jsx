// src/components/ContactForm.jsx
import { useMemo, useState } from "react";
import Modal from "./Modal"; // ⬅️ usamos el modal reusable

export default function ContactForm({ lang = "es" }) {
  const [form, setForm] = useState({ name: "", email: "", message: "", honey: "" });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [sending, setSending] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [status, setStatus] = useState(null); // { type: "ok"|"error", msg }

  const labels = useMemo(
    () =>
      lang === "es"
        ? {
            name: "Nombre",
            email: "Email",
            message: "Mensaje",
            send: sending ? "Enviando..." : "Enviar",
            required: "Este campo es obligatorio",
            invalidEmail: "Email inválido",
            tryAgain: "Ocurrió un error. Intenta de nuevo.",
            successTitle: "¡Mensaje enviado!",
            successBody: "Gracias por contactarte. Te responderé pronto.",
            close: "Cerrar",
          }
        : {
            name: "Name",
            email: "Email",
            message: "Message",
            send: sending ? "Sending..." : "Send",
            required: "This field is required",
            invalidEmail: "Invalid email",
            tryAgain: "Something went wrong. Try again.",
            successTitle: "Message sent!",
            successBody: "Thanks for reaching out. I’ll get back to you soon.",
            close: "Close",
          },
    [lang, sending]
  );

  const FORM_ENDPOINT = (import.meta.env.VITE_FORMSPREE_ENDPOINT || "").trim();

  function validate(values = form) {
    const errs = {};
    if (!values.name.trim()) errs.name = labels.required;
    if (!values.email.trim()) errs.email = labels.required;
    else if (!/.+@.+\..+/.test(values.email)) errs.email = labels.invalidEmail;
    if (!values.message.trim()) errs.message = labels.required;
    if (values.honey) errs.honey = labels.tryAgain; // honeypot
    return errs;
  }

  const errors = validate();
  const isInvalid = (field) => touched[field] && errors[field];

  function onBlur(e) {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
  }
  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus(null);
    setTouched({ name: true, email: true, message: true });

    const errs = validate();
    if (Object.keys(errs).length) {
      const first = ["name", "email", "message"].find((k) => errs[k]);
      if (first) e.currentTarget.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    if (!FORM_ENDPOINT) {
      setStatus({
        type: "error",
        msg:
          lang === "es"
            ? "Falta configurar VITE_FORMSPREE_ENDPOINT en .env"
            : "Missing VITE_FORMSPREE_ENDPOINT in .env",
      });
      return;
    }

    try {
      setSending(true);
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
      });
      if (!res.ok) throw new Error("Network");
      setModalOpen(true);
      setForm({ name: "", email: "", message: "", honey: "" });
      setTouched({ name: false, email: false, message: false });
    } catch {
      setStatus({ type: "error", msg: labels.tryAgain });
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <form onSubmit={onSubmit} className="mt-6 max-w-xl">
        {/* Honeypot oculto */}
        <input
          type="text"
          name="honey"
          value={form.honey}
          onChange={onChange}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
        />

        <div className="grid gap-4">
          <label className="grid gap-1">
            <span className="text-sm font-medium">{labels.name}</span>
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={onChange}
              onBlur={onBlur}
              aria-invalid={!!isInvalid("name")}
              className={`h-10 rounded-xl border bg-white px-3 text-sm outline-none focus:border-black/30 dark:bg-black dark:text-white ${
                isInvalid("name")
                  ? "border-red-500 dark:border-red-500"
                  : "border-black/10 dark:border-white/10"
              }`}
              required
            />
            {isInvalid("name") && <span className="text-xs text-red-600">{errors.name}</span>}
          </label>

          <label className="grid gap-1">
            <span className="text-sm font-medium">{labels.email}</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              onBlur={onBlur}
              aria-invalid={!!isInvalid("email")}
              className={`h-10 rounded-xl border bg-white px-3 text-sm outline-none focus:border-black/30 dark:bg-black dark:text-white ${
                isInvalid("email")
                  ? "border-red-500 dark:border-red-500"
                  : "border-black/10 dark:border-white/10"
              }`}
              required
            />
            {isInvalid("email") && <span className="text-xs text-red-600">{errors.email}</span>}
          </label>

          <label className="grid gap-1">
            <span className="text-sm font-medium">{labels.message}</span>
            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={onChange}
              onBlur={onBlur}
              aria-invalid={!!isInvalid("message")}
              className={`rounded-xl border bg-white px-3 py-2 text-sm outline-none focus:border-black/30 dark:bg-black dark:text-white ${
                isInvalid("message")
                  ? "border-red-500 dark:border-red-500"
                  : "border-black/10 dark:border-white/10"
              }`}
              required
            />
            {isInvalid("message") && <span className="text-xs text-red-600">{errors.message}</span>}
          </label>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white active:scale-95 transition disabled:opacity-60 disabled:pointer-events-none dark:bg-white dark:text-black"
            >
              {sending && (
                <svg viewBox="0 0 24 24" className="size-4 animate-spin" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.25" />
                  <path d="M22 12a10 10 0 0 1-10 10" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              )}
              {labels.send}
            </button>

            {/* Estado accesible */}
            <span className="sr-only" aria-live="polite">
              {sending ? (lang === "es" ? "Enviando" : "Sending") : ""}
            </span>
            {status?.type === "error" && (
              <span className="text-sm text-red-600" role="alert">
                {status.msg}
              </span>
            )}
          </div>
        </div>
      </form>

      {/* Modal de éxito reutilizable */}
      <Modal
  open={modalOpen}
  onClose={() => setModalOpen(false)}
  title={lang === "es" ? "¡Mensaje enviado!" : "Message sent!"}
>
  <p className="text-sm text-black/70 dark:text-white/70">
    {lang === "es"
      ? "Gracias por contactarte. Te responderé pronto."
      : "Thanks for reaching out. I’ll get back to you soon."}
  </p>
  <div className="mt-5 flex justify-end">
    <button
      onClick={() => setModalOpen(false)}
      className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white active:scale-95 transition dark:bg-white dark:text-black"
    >
      {lang === "es" ? "Cerrar" : "Close"}
    </button>
  </div>
</Modal>
    </>
  );
}
