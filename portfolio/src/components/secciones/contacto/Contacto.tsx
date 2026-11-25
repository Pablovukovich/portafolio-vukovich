"use client";

import { Check, Send } from "lucide-react";
import React, { useState } from "react";

import { Reveal } from "@/components/ui/reveal";

type Status = "" | "sending" | "success" | "error";

export const Contacto = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setStatus("sending");
      setFeedback("");

      const formData = new FormData(e.currentTarget);
      const dataToSend = {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        message: formData.get("message") as string,
      };

      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSend),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Error al enviar el mensaje.");
      }

      setStatus("success");
      setFeedback("¡Mensaje enviado! Te respondo pronto.");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Error capturado en el formulario:", error);
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Hubo un error al enviar el mensaje. Intenta nuevamente.",
      );
    }
  };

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
              LinkedIn
            </a>
            <a className="pv-chip" href="https://github.com/Pablovukovich" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <form className="relative flex flex-col gap-4" method="post" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nombre" htmlFor="name">
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                placeholder="Tu nombre"
                className="pv-field"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Field>
            <Field label="Email" htmlFor="email">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="tu@email.com"
                className="pv-field"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>
          </div>
          <Field label="Mensaje" htmlFor="message">
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              placeholder="Contame sobre tu proyecto..."
              className="pv-field resize-y"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </Field>

          <button
            type="submit"
            className="pv-btn pv-btn-primary min-h-[54px]! w-full"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Enviando..." : "Enviar mensaje"}
            <Send className="size-4" aria-hidden="true" />
          </button>

          {feedback ? (
            <p
              role="status"
              className={
                status === "success"
                  ? "m-0 flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border border-[rgba(244,194,211,0.35)] bg-[rgba(244,194,211,0.12)] px-4 font-bold text-pv-rose-200"
                  : "m-0 text-sm text-destructive"
              }
            >
              {status === "success" ? <Check className="size-[18px]" aria-hidden="true" /> : null}
              {feedback}
            </p>
          ) : null}
        </form>
      </div>
    </Reveal>
  );
};

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-[13px] font-bold text-pv-text">
        {label}
      </label>
      {children}
    </div>
  );
}
