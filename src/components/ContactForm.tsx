"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import sendMail from "@/app/actions/sendMail";
import { schema } from "@/lib/types";
import { ContactFormSchema } from "@/lib/types";
import clsx from "clsx";

export default function ContactForm({ className }: { className: string }) {
  const {
    register,
    handleSubmit,
    resetDefaultValues,
    formState: { errors, isSubmitting, isLoading },
  } = useForm<ContactFormSchema>({
    mode: "onChange",
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: ContactFormSchema) => {
    await sendMail(data)

    resetDefaultValues(data)
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={clsx(className, "flex flex-col w-full gap-3 text-ui")}
    >
      <div className="block gap-2 md:flex">
        {/* Username */}
        <div className="flex flex-1 flex-col">
          <label htmlFor="email" className="input-label">
            Name
          </label>
          <input
            placeholder="David"
            type="name"
            {...register("firstName")}
            className="input-field"
          />
          <p className="text-smui text-danger">{errors.firstName?.message}</p>
        </div>

        {/* User email */}
        <div className="flex flex-1 flex-col">
          <label htmlFor="email" className="input-label">
            Email
          </label>
          <input
            placeholder="david@email.com"
            type="email"
            {...register("email")}
            className="input-field"
          />
          <p className="text-smui text-danger">{errors.email?.message}</p>
        </div>
      </div>

      {/* Message title */}
      <div className="flex flex-col">
        <label htmlFor="email" className="input-label">
          Subject
        </label>
        <input
          placeholder="What's it about?"
          {...register("subject")}
          className="input-field"
        />
        <p className="text-smui text-danger">{errors.subject?.message}</p>
      </div>

      {/* Meassage */}
      <div className="flex flex-col">
        <label htmlFor="message" className="input-label">
          Message
        </label>
        <textarea
          placeholder="Tell me a bit about it..."
          {...register("message")}
          className="input-field h-40  block"
        />
        <p className="text-smui text-danger">{errors.message?.message}</p>
      </div>

      <button
        type="submit"
        className="box h-10 bg-accent/80 text-surface-base text-body"
      >
        Send
      </button>

      <div>{isSubmitting && <p>form being submitted</p>}</div>
    </form>
  );
}
