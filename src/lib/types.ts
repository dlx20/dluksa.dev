import z from "zod";

export const MESSAGE_MAX = 2000;
// Contact form schema
export const schema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "Name is Required.")
    .min(2, "Name is too short! ")
    .max(80, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Email is required!")
    .pipe(z.email("Enter a valid email address.")),
  // Optional: the contact page form has no subject field
  subject: z.string().trim().max(120, "Subject is too long.").optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message required!")
    .max(MESSAGE_MAX, `Message must be under ${MESSAGE_MAX} characters.`),
  website: z.string().optional() // honeypot nd spam trap
});

export type ContactFormSchema = z.infer<typeof schema>;
export type FieldErrors = Partial<Record<keyof ContactFormSchema, string[]>>;

export type SendMailResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: FieldErrors };
