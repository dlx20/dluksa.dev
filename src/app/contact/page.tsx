import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import PageSection from "@/components/PageSection";
import { SocialLinks } from "@/lib/constants";

export const metadata: Metadata = {
  title: "contact",
  description:
    "Get in touch about Next.js full stack roles in London, or freelance work.",
  alternates: { canonical: "/contact" },
};

const EMAIL = "ddev@dluksa.dev";

// Mail points back at /contact, so only show the external profiles
const profiles = SocialLinks.filter(({ url }) => url.startsWith("http"));

// Shared look for the outline buttons under the address
const outlineButton =
  "flex h-12 items-center justify-center gap-2 border-[1.5px] border-fg-muted/30 px-5 text-body text-fg-base transition-colors hover:border-accent hover:text-accent sm:h-11";

export default function ContactPage() {
  return (
    <main className="flex w-full flex-1 flex-col bg-surface-base">
      {/* Email first: fills the screen above the form on desktop */}
      <PageSection
        className="flex lg:flex-1"
        className2="flex flex-col justify-center gap-4.5 px-5 pt-9 pb-8 sm:px-10 lg:gap-6 lg:px-20 lg:py-16"
      >
        <p className="inline-flex w-fit items-center gap-2 text-ui text-fg-muted">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-success" />
          Open to roles · replies in &lt; 24h
        </p>

        <h1 className="text-2xl leading-tight font-normal text-fg-muted lg:text-4xl">
          The quickest way to reach me
        </h1>

        {/* Phones break the address after the @ */}
        <a
          href={`mailto:${EMAIL}`}
          className="w-fit text-[2.75rem] leading-none font-bold tracking-tight text-fg-base underline-offset-8 hover:text-accent hover:underline sm:text-6xl lg:text-8xl"
        >
          ddev@
          <br className="sm:hidden" />
          dluksa.dev
        </a>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
          <CopyEmail
            email={EMAIL}
            label={
              <>
                <span className="sm:hidden">Copy</span>
                <span className="hidden sm:inline">Copy address</span>
              </>
            }
            className="h-12 justify-center border-[1.5px] border-accent bg-accent px-5 text-body font-bold text-surface-base transition-colors hover:bg-accent/85 sm:h-11"
          />
          <a href={`mailto:${EMAIL}`} className={outlineButton}>
            <span>
              <span className="hidden sm:inline">Open mail</span>
              <span className="sm:hidden">Mail</span> app
            </span>
            <span aria-hidden>↗</span>
          </a>
          {profiles.map(({ title, url }) => (
            <a
              key={title}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={outlineButton}
            >
              {title} <span aria-hidden>↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </PageSection>

      {/* Form second: a darker band; fills the rest of the screen on phones */}
      <PageSection
        className="flex flex-1 bg-black/15 lg:flex-none"
        className2="flex flex-col gap-3.5 px-5 pt-7 pb-8 sm:px-10 lg:px-20 lg:pt-9 lg:pb-11"
      >
        <h2 className="text-ui text-fg-muted">…or leave a message here</h2>
        <ContactForm className="" />
      </PageSection>
    </main>
  );
}
