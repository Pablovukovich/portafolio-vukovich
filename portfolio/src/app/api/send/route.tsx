import { render } from "@react-email/render";
import { Resend } from "resend";

import { EmailTemplate } from "@/components/secciones/contacto/resend/email-template";
import {
  FIELDS,
  HONEYPOT_FIELD,
  validateField,
  type FieldErrors,
} from "@/lib/contact-validation";

/** The form sends well under 3 KB; anything bigger is not the form. */
const MAX_BODY_BYTES = 10_000;

const GENERIC_ERROR = "No se pudo enviar el mensaje. Probá de nuevo más tarde.";

function error(message: string, status: number, fields?: FieldErrors) {
  return Response.json(fields ? { error: message, fields } : { error: message }, {
    status,
  });
}

export async function POST(request: Request) {
  try {
    // Reject an oversized request from its declared length before reading it,
    // and check the real size in bytes once it is read.
    const declared = Number(request.headers.get("content-length"));
    if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
      return error("La solicitud es demasiado grande.", 413);
    }
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
      return error("La solicitud es demasiado grande.", 413);
    }

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return error("La solicitud no es válida.", 400);
    }
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return error("La solicitud no es válida.", 400);
    }
    const input = body as Record<string, unknown>;

    // Honeypot: a hidden field that people never fill. A bot that fills it
    // gets a normal-looking answer, and nothing is sent.
    if (typeof input[HONEYPOT_FIELD] === "string" &&
      (input[HONEYPOT_FIELD] as string).trim() !== "") {
      console.warn("[contact] honeypot filled: message dropped");
      return Response.json({ ok: true });
    }

    // Every field must be a string that passes the same rules as the form.
    const fieldErrors: FieldErrors = {};
    for (const field of FIELDS) {
      const value = input[field];
      fieldErrors[field] =
        typeof value === "string"
          ? validateField(field, value)
          : "Este campo es obligatorio.";
    }
    if (FIELDS.some((field) => fieldErrors[field])) {
      const fields = Object.fromEntries(
        Object.entries(fieldErrors).filter(([, message]) => message),
      ) as FieldErrors;
      return error("Hay campos inválidos.", 400, fields);
    }

    const name = (input.name as string).trim();
    const email = (input.email as string).trim();
    const message = (input.message as string).trim();

    // Built here, not at import time, so a missing key fails this request
    // with a clear log line instead of breaking the build.
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("[contact] RESEND_API_KEY is not set");
      return error(GENERIC_ERROR, 500);
    }
    const resend = new Resend(apiKey);

    const emailHtml = await render(EmailTemplate({ name, email, message }));

    const { error: sendError } = await resend.emails.send({
      from: "Contacto Web <onboarding@resend.dev>",
      to: ["pablovukovich@gmail.com"],
      replyTo: email,
      // The subject is a header: collapse line breaks in the visitor's name.
      subject: `Nuevo mensaje de ${name.replace(/\s+/g, " ")}`,
      html: emailHtml,
    });

    if (sendError) {
      // The detail stays in the server log; the browser gets a generic message.
      console.error("[contact] Resend rejected the message:", sendError);
      return error(GENERIC_ERROR, 500);
    }

    return Response.json({ ok: true });
  } catch (cause) {
    console.error("[contact] Unexpected error in /api/send:", cause);
    return error(GENERIC_ERROR, 500);
  }
}
