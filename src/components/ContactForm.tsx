"use client";

import {
  FormState,
  useForm,
  SubmitHandler,
  FieldValues,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z, { object } from "zod";
import sendMail from "@/app/actions/actions";

type ContactFormProps = {
  className?: string;
};

const schema = z.object({
  firstName: z
    .string()
    .min(1, "Name is Required")
    .min(2, "Name must be longer than 2 characters"),
  email: z.email().min(1, "Email is required!"),
  title: z.string().min(3, "Must be longer than 3 characters."),
  message: z.string().min(10, "Message required!"),
});

export default function ContactForm({ className }: ContactFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onChange", resolver: zodResolver(schema) });

  const onSubmit = async (data: FieldValues) => sendMail(data);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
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
      <input {...register("title")} className="box" />
      <p className="text-smui text-danger">{errors.title?.message}</p>

      {/* Meassage */}
      <input {...register("message")} className="box" />
      <p className="text-smui text-danger">{errors.message?.message}</p>

      <button type="submit" className="border">
        Submit
      </button>
    </form>
  );
}
