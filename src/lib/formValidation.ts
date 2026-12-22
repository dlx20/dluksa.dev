import z, { email } from "zod"

export const usernameRequestForm = z.object({
    username: z.string().min(3),
    email: z.email(),
    title: z.string().min(20).max(200),
    message: z.string()
})

export type UsernameRequestForm = z.infer<typeof usernameRequestForm>;


