"use server";

import { ContactFormSchema } from "@/lib/types";
import { Resend } from "resend";

export default async function sendMail(data: ContactFormSchema) {
  const usr = await data;
  console.log(usr);
  const resend = new Resend(process.env.RESEND_ACCESS_TOKEN);
  resend.emails.send({
    from: "contact@dluksa.dev",
    replyTo: usr.email,
    to: "ddev@dluksa.dev",
    subject: usr.subject,
    html: `
    <h1>${usr.firstName}</h1>
    
    <p>${usr.message}
    
    </p>`,
  });
  return {};
}
