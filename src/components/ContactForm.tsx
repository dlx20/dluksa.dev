"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { FiCheck, FiAlertTriangle, FiLoader } from "react-icons/fi";
import sendMail from "@/app/actions/sendMail";
import { schema, MESSAGE_MAX, type ContactFormSchema } from "@/lib/types";


// reset inputs
const EMPTY: ContactFormSchema = {
  firstName: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

type Status = "idle" | "success" | "error";

export default function ContactForm({ className }: { className: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormSchema>({
    mode: "onTouched",
    defaultValues: EMPTY,
    resolver: zodResolver(schema),
  });

  const messageLength = useWatch({ control, name: "message" })?.length ?? 0;

  const onSubmit = async (data: ContactFormSchema) => {
    setStatus("idle");
    setServerError("");

    try {
      const result = await sendMail(data);
      if (result.ok) {
        reset(EMPTY);
        setStatus("success");
        return;
      }
      for (const [name, messages] of Object.entries(result.fieldErrors ?? {})) {
        setError(name as keyof ContactFormSchema, { message: messages?.[0] });
      }
      setServerError(result.error);
      setStatus("error");
    } catch {
      setServerError("Network error. Check your connection and try again.");
      setStatus("error");
    }
  };

  useEffect(() => {
    if (status != "idle") statusRef.current?.focus();
  }, [status]);

  if (status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className={clsx(
          className,
          "box flex w-full flex-col gap-4 p-6 text-ui outline-none",
        )}
      >
        <p className="flex items-center gap-2 text-subheading font-bold text-success">
          <FiCheck aria-hidden /> Message sent
        </p>
        <p>Thanks for reaching out. I usually reply within 24 hours.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn w-fit px-3"
        >
          Send another message
        </button>
      </div>
    );
  }

  const fieldProps = (name: keyof ContactFormSchema, extra?: string) => ({
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: clsx("input-field", errors[name] && "border-danger/70", extra),
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className={clsx(className, "flex w-full flex-col gap-1 text-ui")}
    >
      {/* One row on desktop: name | email | message | send */}
      <div className="grid grid-cols-1 gap-x-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,2.4fr)_auto]">
        {/* Username */}
        <div className="flex flex-col gap-1">
          <label htmlFor="firstName" className="input-label">
            Name
          </label>
          <input
            type="text"
            autoComplete="given-name"
            placeholder="David"
            {...register("firstName")}
            {...fieldProps("firstName")}
          />
          <FieldError
            id="firstName-error"
            message={errors.firstName?.message}
          />
        </div>

        {/* User email */}
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="input-label">
            Email
          </label>
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="david@email.com"
            {...register("email")}
            {...fieldProps("email")}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>

        {/* Message: 3 lines on phones, one input-height line on desktop */}
        <div className="flex flex-col gap-1">
          <div className="flex justify-between">
            <label htmlFor="message" className="input-label">
              Message
            </label>
            {/* Counter only appears near the limit */}
            {messageLength > MESSAGE_MAX - 200 && (
              <span
                className={clsx(
                  "text-smui",
                  messageLength > MESSAGE_MAX ? "text-danger" : "text-fg-muted",
                )}
              >
                {messageLength}/{MESSAGE_MAX}
              </span>
            )}
          </div>
          <textarea
            rows={3}
            placeholder="Short and sweet works"
            {...register("message")}
            {...fieldProps(
              "message",
              "h-auto min-h-24 resize-y lg:h-12 lg:min-h-0 lg:resize-none lg:py-3",
            )}
          />
          <FieldError id="message-error" message={errors.message?.message} />
        </div>

        {/* Send: an empty label-height spacer lines it up with the fields on desktop */}
        <div className="flex flex-col gap-1">
          <span aria-hidden className="input-label hidden lg:block">
            &nbsp;
          </span>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 bg-accent px-7 text-body font-bold text-surface-base transition-colors hover:bg-accent/85 disabled:cursor-wait disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <FiLoader aria-hidden className="animate-spin" />
                Sending...
              </>
            ) : (
              "Send"
            )}
          </button>
        </div>
      </div>

      {/* Honeypot for bots */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {status === "error" && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="mb-2 flex items-start gap-2 border border-danger/50 bg-danger/10 p-3 text-danger outline-none"
        >
          <FiAlertTriangle aria-hidden className="mt-0.5 shrink-0" />
          <span>
            {serverError}{" "}
            <a href="mailto:ddev@dluksa.dev" className="underline">
              Or email me directly
            </a>
          </span>
        </div>
      )}
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <p id={id} className="min-h-5 text-smui text-danger">
      {message}
    </p>
  );
}
