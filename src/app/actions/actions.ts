"use server";

import { FieldValues } from "react-hook-form";
import { Resend } from "resend";

export default async function sendMail(data: FieldValues) {
  const usr = await data;
  console.log(usr);
  const resend = new Resend(process.env.RESEND_ACCESS_TOKEN);
  resend.emails.send({
    from: "onboarding@resend.dev",
    to: "ddev@dluksa.dev",
    subject: `${usr["title"]}`,
    html: `
    <h1>${usr["title"]}</h1>
    
    <p>${usr["firstName"]}
    
    </p>`,
  });
  return {};
}
