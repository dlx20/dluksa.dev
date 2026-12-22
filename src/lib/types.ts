import z from "zod";



// Contact form schema
export const schema = z.object({
  firstName: z
    .string()
    .min(1, "Name is Required.")
    .min(2, "Name is too short! "),
  email: z.email().min(1, "Email is required!"),
  subject: z.string().min(3, "Must be longer than 3 characters."),
  message: z.string().min(10, "Message required!"),
});

export type ContactFormSchema = z.infer<typeof schema>