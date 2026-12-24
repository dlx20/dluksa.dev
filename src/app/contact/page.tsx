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
const profiles = SocialLinks.filter(({ url }) => url.startsWith("http"));

// Centered layout: heading, form card, then email and profile links
export default function ContactPage() {
  return (
    <main className="flex w-full flex-1 flex-col bg-surface-base">
      <PageSection
        className="flex flex-1"
        className2="flex flex-col items-center justify-center gap-6 px-5 py-6 sm:px-10 lg:gap-8 lg:py-8"
      >
        <div className="flex flex-col items-center gap-3 text-center lg:gap-4">
          <p className="inline-flex w-fit items-center gap-2 border border-accent/40 px-3.5 py-1.5 text-ui text-accent">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-success" />
            Open to roles · replies in &lt; 24h
          </p>
          <h1 className="text-4xl leading-none font-bold sm:text-5xl lg:text-heading">
            Let&apos;s build something <span className="text-accent">good.</span>
          </h1>
          <p className="text-body text-fg-muted [@media(max-height:760px)]:hidden">
            Full stack Next.js roles in London, or freelance work.
          </p>
        </div>

        <div className="w-full max-w-2xl border-[1.5px] border-fg-muted/20 p-4 text-left sm:p-6">
          <ContactForm className="" />
        </div>

        <div className="flex flex-col items-center gap-3 text-ui text-fg-muted sm:flex-row sm:gap-4">
          <span className="flex items-center gap-2">
            or email
            <a
              href={`mailto:${EMAIL}`}
              className="font-bold text-accent underline-offset-4 hover:underline"
            >
              {EMAIL}
            </a>
          </span>
          <div className="flex items-center gap-4">
            <CopyEmail email={EMAIL} />
            <span aria-hidden className="h-3.5 w-px bg-fg-muted/30" />
            {profiles.map(({ title, url }) => (
              <a
                key={title}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                {title} <span aria-hidden>↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>
      </PageSection>
    </main>
  );
}
