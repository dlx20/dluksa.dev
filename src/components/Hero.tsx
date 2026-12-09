import Link from "next/link";
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiMail } from "react-icons/fi";
import TechBadge from "@/components/TechBadge";
import { NowStatus, Skills, SocialLinks } from "@/lib/constants";
import type { ProjectSummary } from "@/lib/github";
import { screenClass } from "@/lib/layout";

// Everything on this screen comes from text that already lives in the project
const find = (title: string) =>
  NowStatus.find((item) => item.title === title)?.description;
const focus = find("Focus");
const github = SocialLinks.find((link) => link.title === "GitHub");
const allTech = Skills.flatMap((group) => group.technologies);

// Shared by every button: same height, same focus ring
const button =
  "group inline-flex h-10 items-center gap-2 rounded-card px-4 text-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// One prompt line in the terminal card
const Prompt = ({ children }: { children?: React.ReactNode }) => (
  <p className="text-fg-muted">
    <span className="text-accent">$ </span>
    {children}
  </p>
);

// A small number or fact with a label above it
const Fact = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-1">
    <dt className="text-ui text-fg-muted">{label}</dt>
    <dd className="text-body text-fg-base">{children}</dd>
  </div>
);

// Right column: `cat now.md` and `ls ~/projects` as terminal output
const TerminalCard = ({ projects }: { projects: ProjectSummary[] }) => (
  <div className="hidden self-stretch overflow-hidden rounded-card border border-border/50 bg-surface-elevated/60 shadow-sm backdrop-blur-sm lg:flex lg:flex-col">
    <div className="flex items-center gap-2 border-b border-border/50 px-4 py-2.5 text-ui text-fg-muted">
      <span aria-hidden className="size-2 rounded-full bg-fg-muted/30" />
      <span aria-hidden className="size-2 rounded-full bg-fg-muted/30" />
      <span aria-hidden className="size-2 rounded-full bg-fg-muted/30" />
      <span className="ml-2">ddev -zsh</span>
    </div>

    <div className="flex flex-1 flex-col gap-6 p-5 text-ui leading-5">
      <div className="flex flex-col gap-3">
        <Prompt>cat now.md</Prompt>
        <dl className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2">
          {NowStatus.filter(({ title }) => title !== "Focus").map(({ title, description }) => (
            <div key={title} className="col-span-2 grid grid-cols-subgrid">
              <dt className="text-fg-muted">{title}</dt>
              <dd className="text-fg-base">{description}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* only when the GitHub data loaded */}
      {projects.length > 0 && (
        <div className="flex flex-col gap-3">
          <Prompt>ls ~/projects</Prompt>
          <ul className="flex flex-col gap-2">
            {projects.slice(0, 5).map((project) => (
              <li key={project.slug} className="flex items-center gap-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="flex-1 truncate text-fg-base transition-colors hover:text-accent"
                >
                  {project.name}/
                </Link>
                <span className="text-fg-muted">{project.language}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Prompt>
        <span className="inline-block h-3.5 w-1.5 translate-y-0.5 animate-blink bg-accent/70" />
      </Prompt>
    </div>
  </div>
);

// Bottom band: the whole stack as small chips (one row on phones)
const TechStrip = () => (
  <div className="flex items-start gap-4 border-t border-border/40 pt-5">
    <span className="pt-1.5 text-ui text-fg-muted max-sm:hidden">stack</span>
    <ul className="flex flex-wrap gap-2 max-sm:max-h-[4.25rem] max-sm:overflow-hidden">
      {allTech.map((name) => (
        <li key={name}>
          <TechBadge name={name} size="sm" />
        </li>
      ))}
    </ul>
  </div>
);

// First screen: pitch and facts on the left, terminal on the right, stack along the bottom
const Hero = ({ projects = [] }: { projects?: ProjectSummary[] }) => {
  return (
    <section
      id="hero"
      className={`relative isolate flex flex-col border-l border-fg-base/10 pt-8 pb-6 pl-6 lg:pl-10 ${screenClass}`}
    >
      {/* background: faint dot grid that fades out, plus a soft accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 text-fg-base/10 [mask-image:radial-gradient(ellipse_70%_60%_at_65%_40%,black,transparent)] bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-[size:24px_24px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/4 right-0 -z-10 hidden size-96 rounded-full bg-accent/10 blur-3xl lg:block"
      />

      {/* my-auto centers the block between the top and the stack strip */}
      <div className="relative my-auto flex flex-col gap-8 py-8 lg:gap-10">
        {/* accent tick on the left rule, like the other sections */}
        <div className="absolute top-8 -left-[calc(1.5rem+1px)] h-4 w-0.5 bg-accent lg:-left-[calc(2.5rem+1px)]" />

        <div className="flex items-center gap-4">
          <span className="text-ui font-light text-fg-muted">ddev</span>
          <span className="h-px flex-1 bg-accent/20" />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          {/* left: the pitch */}
          <div className="flex flex-col items-start gap-6">
            {/* level 1: prompt */}
            <p className="text-ui text-fg-muted">
              <span className="text-accent">$ </span>whoami
            </p>

            {/* level 2: name */}
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Dovydas Lukša
            </h1>

            {/* level 3: role and summary, kept to about 60 characters per line */}
            <div className="flex max-w-[60ch] flex-col gap-3">
              <p className="text-subheading text-fg-base">{focus}</p>
              <p className="text-body leading-7 text-fg-muted">
                MSc in Robotics, AI and Autonomous Systems. Looking for Next.js
                full-stack or AI/ML roles in London.
              </p>
            </div>

            {/* availability */}
            <p className="inline-flex h-7 items-center gap-2 rounded-full border border-border/50 bg-surface-elevated/60 px-3 text-ui text-fg-muted">
              <span className="size-1.5 rounded-full bg-success" />
              Open to roles
            </p>

            {/* calls to action */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className={`${button} bg-accent font-bold text-surface-base hover:opacity-90`}
              >
                View projects
                <FiArrowRight
                  aria-hidden
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/contact"
                className={`${button} border border-border bg-surface-elevated/50 text-fg-base hover:border-accent/50 hover:text-accent`}
              >
                <FiMail aria-hidden />
                Contact
              </Link>
              {github && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${button} px-2 text-fg-muted hover:text-fg-base max-sm:hidden`}
                >
                  GitHub
                  <FiArrowUpRight aria-hidden />
                </a>
              )}
            </div>

            {/* quick facts (hidden on phones) */}
            <dl className="hidden w-full max-w-[60ch] grid-cols-[1.6fr_1fr_1fr] gap-6 border-t border-border/40 pt-6 sm:grid">
              <Fact label="Education">MSc, Robotics, AI and Autonomous Systems</Fact>
              {projects.length > 0 && <Fact label="Projects">{projects.length}</Fact>}
              <Fact label="Technologies">{allTech.length}</Fact>
            </dl>
          </div>

          {/* right: terminal card (large screens only) */}
          <TerminalCard projects={projects} />
        </div>
      </div>

      {/* bottom band */}
      <div className="flex flex-col gap-4">
        <TechStrip />
        <a
          href="#usr"
          className="group flex w-fit items-center gap-2 rounded-sm text-ui text-fg-muted transition-colors hover:text-fg-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          scroll
          <FiArrowDown
            aria-hidden
            className="transition-transform group-hover:translate-y-0.5"
          />
        </a>
      </div>
    </section>
  );
};

export default Hero;
