"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, CodeXml, Link2, LoaderCircle, Send, TriangleAlert } from "lucide-react";
import { useState, type FocusEvent, type FormEvent, type ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";
import { duration, ease } from "@/lib/motion";

type FieldName = "name" | "email" | "message";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "success" | "error";

const FIELDS: FieldName[] = ["name", "email", "message"];
const LIMITS: Record<FieldName, number> = { name: 80, email: 120, message: 2000 };
const MIN_MESSAGE = 10;

function isFieldName(name: string): name is FieldName {
  return (FIELDS as string[]).includes(name);
}

/** Returns the error message for a field, or undefined when it is valid. */
function validate(field: FieldName, raw: string): string | undefined {
  const value = raw.trim();
  if (!value) {
    return {
      name: "Escribí tu nombre.",
      email: "Escribí tu email.",
      message: "Escribí tu mensaje.",
    }[field];
  }
  if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Revisá el email: parece incompleto.";
  }
  if (field === "message" && value.length < MIN_MESSAGE) {
    return `Contame un poco más (mínimo ${MIN_MESSAGE} caracteres).`;
  }
  return undefined;
}

const fade = {
  initial: { opacity: 0, y: -6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: duration.fast, ease },
};

export const Contacto = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  const sending = status === "sending";

  // The form is uncontrolled: the browser owns the values and we read them
  // from the form when validating or sending.
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    // A new attempt clears the previous result banner.
    setStatus("idle");

    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    const nextErrors: Errors = {};
    for (const field of FIELDS) {
      const error = validate(field, values[field]);
      if (error) nextErrors[field] = error;
    }
    setErrors(nextErrors);

    const firstInvalid = FIELDS.find((field) => nextErrors[field]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    // Honeypot: a hidden field that people never fill. If it has a value it
    // is a bot, so pretend it worked and send nothing.
    if (String(data.get("website") ?? "") !== "") {
      setStatus("success");
      form.reset();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error("Error al enviar el formulario de contacto:", error);
      setStatus("error");
    }
  };

  // Check an email/message that has text once the person leaves the field.
  const handleBlur = (event: FocusEvent<HTMLFormElement>) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
    if (!isFieldName(target.name) || !target.value.trim()) return;
    const field = target.name;
    setErrors((current) => ({ ...current, [field]: validate(field, target.value) }));
  };

  // While typing: clear a shown error as soon as the field becomes valid, and
  // drop an old success/error banner once the person edits again.
  const handleInput = (event: FormEvent<HTMLFormElement>) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
    if (status === "success" || status === "error") setStatus("idle");
    if (!isFieldName(target.name)) return;
    const field = target.name;
    setErrors((current) =>
      current[field] ? { ...current, [field]: validate(field, target.value) } : current,
    );
  };

  const fieldProps = (name: FieldName) => ({
    id: name,
    name,
    required: true,
    maxLength: LIMITS[name],
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: "pv-field",
  });

  return (
    <Reveal>
      <div className="pv-card grid gap-12 rounded-[36px]! p-7 sm:p-12 lg:grid-cols-2 lg:p-16">
        <div
          aria-hidden="true"
          className="pv-glow pointer-events-none absolute -bottom-40 -left-32 size-[460px] rounded-full bg-[radial-gradient(circle,rgba(228,127,163,0.25),transparent_70%)]"
        />

        <div className="relative flex flex-col gap-5">
          <p className="pv-eyebrow">04 — CONTACTO</p>
          <h2 className="font-display m-0 text-[clamp(56px,8vw,104px)] leading-[0.9] font-black tracking-[-0.03em]">
            <span className="pv-shimmer">Hablemos.</span>
          </h2>
          <p className="m-0 max-w-[380px] text-[17px] leading-relaxed text-pv-text-lead">
            Escribime por acá y el mensaje llega directo a mi email.
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <a className="pv-chip" href="https://www.linkedin.com/in/pablo-vukovich/" target="_blank" rel="noreferrer">
              <Link2 className="size-3.5" aria-hidden="true" />
              LinkedIn
            </a>
            <a className="pv-chip" href="https://github.com/Pablovukovich" target="_blank" rel="noreferrer">
              <CodeXml className="size-3.5" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>

        <form
          noValidate
          aria-busy={sending}
          className="relative flex flex-col gap-4"
          onSubmit={handleSubmit}
          onBlur={handleBlur}
          onInput={handleInput}
        >
          {/* Honeypot: hidden from people and from assistive technology. */}
          <div aria-hidden="true" className="absolute -left-[9999px] size-0 overflow-hidden">
            <label>
              Sitio web
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="name" label="Nombre" error={errors.name}>
              <input
                {...fieldProps("name")}
                autoComplete="name"
                placeholder="Tu nombre"
              />
            </Field>
            <Field id="email" label="Email" error={errors.email}>
              <input
                {...fieldProps("email")}
                type="email"
                autoComplete="email"
                placeholder="tu@email.com"
              />
            </Field>
          </div>
          <Field id="message" label="Mensaje" error={errors.message}>
            <textarea
              {...fieldProps("message")}
              rows={6}
              placeholder="Contame sobre tu proyecto..."
              className="pv-field resize-y"
            />
          </Field>

          <button
            type="submit"
            className="pv-btn pv-btn-primary min-h-[54px]! w-full"
            disabled={sending}
          >
            {/* The label changes right away with the state (no exit animation
                to wait for) and fades in from below. */}
            <motion.span
              key={sending ? "sending" : "idle"}
              className="inline-flex items-center gap-2.5"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.fast, ease }}
            >
              {sending ? (
                <>
                  Enviando...
                  <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />
                </>
              ) : (
                <>
                  Enviar mensaje
                  <Send className="size-4" aria-hidden="true" />
                </>
              )}
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {status === "success" ? (
              <motion.p
                key="success"
                role="status"
                {...fade}
                className="m-0 flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border border-[rgba(244,194,211,0.35)] bg-[rgba(244,194,211,0.12)] px-4 font-bold text-pv-rose-200"
              >
                <Check className="size-[18px]" aria-hidden="true" />
                ¡Mensaje enviado! Te respondo pronto.
              </motion.p>
            ) : null}
            {status === "error" ? (
              <motion.p
                key="error"
                role="alert"
                {...fade}
                className="m-0 flex items-start gap-2.5 rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive"
              >
                <TriangleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" />
                No pude enviar el mensaje. Probá de nuevo en un rato o escribime por LinkedIn.
              </motion.p>
            ) : null}
          </AnimatePresence>
        </form>
      </div>
    </Reveal>
  );
};

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[13px] font-bold text-pv-text">
        {label}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            key="error"
            id={`${id}-error`}
            role="alert"
            {...fade}
            className="m-0 text-[13px] font-semibold text-destructive"
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
