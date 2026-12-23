import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageSection from "@/components/PageSection";
import Socials from "@/components/Socials";

export const metadata: Metadata = {
  title: "contact",
  description:
    "Get in touch about Next.js full stack roles in London, or freelance work.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="flex w-full flex-1 flex-col bg-surface-base lg:flex-row">
      <PageSection
        className="flex lg:flex-1"
        className2="flex h-full flex-col justify-between gap-6 px-5 pt-10 pb-6 sm:px-10 lg:p-20 lg:pr-0"
      >
        <div className="flex flex-col gap-5 lg:gap-10">
          <p className="inline-flex w-fit items-center gap-2 border border-accent/40 px-3.5 py-1.5 text-ui text-accent">
            <span className="size-1.5 shrink-0 rounded-full bg-success" />
              Open to roles
          </p>
          <h1 className="text-4xl leading-none font-bold sm:text-5xl lg:text-heading">
            Let&apos;s build <br className="hidden sm:block" /> something{" "}
            <span className="text-accent">good.</span>
          </h1>
        </div>
        <div className="flex flex-col gap-3 text-ui">
          <p>
            avg. reply time: <span className="text-accent">&lt; 24h</span>
          </p>
          <p>
            or email{" "}
            <a
              href="mailto:ddev@dluksa.dev"
              className="text-accent underline-offset-4 hover:underline"
            >ddev@dluksa.dev</a>
          </p>
        </div>
        <Socials />
      </PageSection>

      <PageSection
        className="flex lg:flex-2"
        className2="flex h-full flex-col justify-center px-5 py-8 sm:px-10 lg:py-20 xl:px-[12%]"
      >
        <ContactForm className="mx-auto max-w-2xl" />
      </PageSection>
    </main>
  );
}
