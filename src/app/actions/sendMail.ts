"use server";

import { schema, type SendMailResult } from "@/lib/types";
import z from "zod";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_ACCESS_TOKEN);

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );

export default async function sendMail(
  input: unknown,
): Promise<SendMailResult> {
  const parsed = schema.safeParse(input);

  // Check for errors and validate on the server
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  // destructure parsed
  const { firstName, email, subject, message, website } = parsed.data;
  // Honeypot
  if (website) return { ok: true };

  if (!process.env.RESEND_ACCESS_TOKEN) {
    console.error("sendMail: RESEND_ACCES_TOKEN is not set.");
    return { ok: false, error: "Mail is not configured." };
  }
  // Await to send and check for result
  try {
    const { error } = await resend.emails.send({
      from: "dluksa.dev <contact@dluksa.dev>",
      to: "ddev@dluksa.dev",
      replyTo: email,
      subject: `[dluksa.dev] ${subject || `New message from ${firstName}`}`,
      text: `From: ${firstName} <${email}> \n\n${message}`,
      html: `
          <p><strong>${escapeHtml(firstName)}</strong>&lt;${escapeHtml(email)}&gt;</p>
          <p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });

    if (error) {
      console.error("sendMail: Resend error", error);
      return {
        ok: false,
        error: "Couldn't send your message. Please try again later.",
      };
    }
    return { ok: true };
  } catch (err) {
    console.error("sendMail: unexpected error", err);
    return {
      ok: false,
      error: "Something went wrong. Please try again later.",
    };
  }
}
