"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import sendMail from "@/app/actions/actions";
import { schema } from "@/lib/types";
import { ContactFormSchema } from "@/lib/types";

export default function ContactForm({ className }: { className: string }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormSchema>({
    mode: "onChange",
    resolver: zodResolver(schema),
  });

  return (
    <form
      onSubmit={handleSubmit((data) => sendMail(data))}
      className="flex flex-col w-[50%] gap-3"
    >
      {/* Username */}
      <label htmlFor="email">Dovydas</label>
      <input type="name" {...register("firstName")} className="box" />
      <p className="text-smui text-danger">{errors.firstName?.message}</p>

      {/* User email */}
      <input type="email" {...register("email")} className="box" />
      <p className="text-smui text-danger">{errors.email?.message}</p>

      {/* Message title */}
      <input {...register("subject")} className="box" />
      <p className="text-smui text-danger">{errors.subject?.message}</p>

      {/* Meassage */}
      <input {...register("message")} className="box" />
      <p className="text-smui text-danger">{errors.message?.message}</p>

      <button type="submit" className="border">
        Send
      </button>
    </form>
  );
}
