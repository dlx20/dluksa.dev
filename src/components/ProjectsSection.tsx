import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import type { Project } from "@/lib/github";
import TechBadge from "./TechBadge";

// How many project cards to show on the right (the rest live on /projects)
const MAX_CARDS = 6;

type ProjectsSectionProps = {
  // Full projects from getProjects(); pass [] when GitHub is unavailable
  projects: Project[];
};

// ---------- small syntax-highlighting helpers for the left buffer ----------

// One token of code: text plus the colour class it should be drawn in
type Token = { text: string; className?: string };

// Syntax colours, all taken from theme tokens so they follow every theme
const KW = "text-orchid-purple"; // keywords: const, export
const KEY = "text-sky-blue"; // object keys
const STR = "text-accent"; // strings
const NUM = "text-primary"; // numbers and booleans
const PUN = "text-fg-muted"; // brackets, commas
const COMMENT = "italic text-fg-muted/70"; // comments

// Pad a line number like Neovim does: 1 -> "01"
const lineNumber = (n: number) => String(n).padStart(2, "0");

// Escape text so it is safe inside a TypeScript string literal
const quote = (value: string) =>
  `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;

// Turn the README summary (markdown) into plain text for the cards
const plainText = (markdown: string) =>
  markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "") // images
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // links -> their text
    .replace(/[*_~`]/g, "") // emphasis and inline code marks
    .replace(/\s+/g, " ")
    .trim();

// ---------- stats, all computed from the real project fields ----------

function getStats(projects: Project[]) {
  const languageCounts = new Map<string, number>();
  for (const project of projects) {
    if (!project.language) continue;
    languageCounts.set(
      project.language,
      (languageCounts.get(project.language) ?? 0) + 1,
    );
  }

  // Most used language first, ties broken alphabetically
  const languages = [...languageCounts.entries()].sort(
    ([aName, aCount], [bName, bCount]) =>
      bCount - aCount || aName.localeCompare(bName),
  );

  return {
    total: projects.length,
    languages,
    withLanguage: projects.filter((p) => p.language).length,
    withDescription: projects.filter((p) => p.description).length,
    withReadme: projects.filter((p) => p.readme.trim().length > 0).length,
  };
}

// Build the lines of the `projectStats` TypeScript object shown on the left
function buildStatsLines(projects: Project[]): Token[][] {
  const stats = getStats(projects);
  const lines: Token[][] = [];

  lines.push([{ text: "// projects-stats.ts — generated from GitHub", className: COMMENT }]);

  if (projects.length === 0) {
    lines.push([{ text: "// no projects loaded right now", className: COMMENT }]);
  }

  lines.push([]);
  lines.push([
    { text: "export const", className: KW },
    { text: " projectStats = " },
    { text: "{", className: PUN },
  ]);
  lines.push([
    { text: "  total", className: KEY },
    { text: ": ", className: PUN },
    { text: String(stats.total), className: NUM },
    { text: ",", className: PUN },
  ]);

  // languages: [ { name: "TypeScript", count: 4 }, ... ]
  if (stats.languages.length === 0) {
    lines.push([
      { text: "  languages", className: KEY },
      { text: ": ", className: PUN },
      { text: "[]", className: PUN },
      { text: ",", className: PUN },
    ]);
  } else {
    lines.push([
      { text: "  languages", className: KEY },
      { text: ": ", className: PUN },
      { text: "[", className: PUN },
    ]);
    stats.languages.forEach(([name, count], index) => {
      const last = index === stats.languages.length - 1;
      lines.push([
        { text: "    " },
        { text: "{ ", className: PUN },
        { text: "name", className: KEY },
        { text: ": ", className: PUN },
        { text: quote(name), className: STR },
        { text: ", ", className: PUN },
        { text: "count", className: KEY },
        { text: ": ", className: PUN },
        { text: String(count), className: NUM },
        { text: " }", className: PUN },
        ...(last ? [] : [{ text: ",", className: PUN }]),
      ]);
    });
    lines.push([
      { text: "  " },
      { text: "]", className: PUN },
      { text: ",", className: PUN },
    ]);
  }

  const counts: [string, number][] = [
    ["languageCount", stats.languages.length],
    ["withLanguage", stats.withLanguage],
    ["withDescription", stats.withDescription],
    ["withReadme", stats.withReadme],
  ];
  counts.forEach(([key, value], index) => {
    lines.push([
      { text: `  ${key}`, className: KEY },
      { text: ": ", className: PUN },
      { text: String(value), className: NUM },
      ...(index === counts.length - 1 ? [] : [{ text: ",", className: PUN }]),
    ]);
  });

  lines.push([{ text: "};", className: PUN }]);
  lines.push([]);
  lines.push([{ text: "~", className: "text-sky-blue/70" }]);

  return lines;
}

// ---------- component ----------

const ProjectsSection = ({ projects }: ProjectsSectionProps) => {
  const statsLines = buildStatsLines(projects);
  const cards = projects.slice(0, MAX_CARDS);
  const repoLabel = `${projects.length} ${projects.length === 1 ? "repo" : "repos"}`;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="w-full">
      {/* section heading, in the site's terminal style */}
      <div className="mb-6 flex flex-col gap-3">
        <div className="flex items-center gap-4">
          <span className="text-ui font-light text-fg-muted">exe</span>
          <span className="h-px flex-1 bg-accent/20" />
        </div>
        <h2 id="projects-heading" className="text-heading font-bold">
          <span className="text-accent/60">$ </span>
          <span className="text-accent">ls</span> projects
        </h2>
      </div>

      {/* the Neovim window */}
      <div className="overflow-hidden border border-border/50 bg-surface-elevated/30">
        {/* buffer tab bar */}
        <div className="flex items-stretch border-b border-border/40 bg-surface-elevated/60 text-ui">
          <span className="flex items-center gap-2 border-r border-border/40 bg-surface-base px-4 py-2 text-fg-base">
            projects.ts
          </span>
          <span className="hidden items-center px-4 py-2 text-fg-muted sm:flex">
            projects-stats.ts
          </span>
        </div>

        {/* left buffer + right cards */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* LEFT: project stats as a syntax-highlighted TypeScript buffer */}
          <div className="min-w-0 border-b border-border/40 py-4 lg:border-b-0 lg:border-r">
            <pre className="overflow-x-auto font-ubuntu-mono text-[0.95rem] leading-[1.8] text-fg-base">
              <code>
                {statsLines.map((tokens, index) => (
                  <span key={index} className="flex whitespace-pre">
                    {/* line-number gutter */}
                    <span
                      aria-hidden
                      className="w-12 shrink-0 select-none border-r border-border/40 pr-4 text-right text-border sm:w-14"
                    >
                      {lineNumber(index + 1)}
                    </span>
                    <span className="pl-5 pr-4">
                      {tokens.length === 0
                        ? " "
                        : tokens.map((token, tokenIndex) => (
                            <span key={tokenIndex} className={token.className}>
                              {token.text}
                            </span>
                          ))}
                    </span>
                  </span>
                ))}
              </code>
            </pre>
          </div>

          {/* RIGHT: project cards */}
          <div className="min-w-0 p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-ui text-fg-muted">
                <span className="text-accent">:</span>Projects
                <span className="text-fg-muted/70"> — showing {cards.length} of {projects.length}</span>
              </p>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-ui text-fg-muted transition-colors hover:text-accent"
              >
                View all <FiArrowRight aria-hidden />
              </Link>
            </div>

            {cards.length === 0 ? (
              <p className="border border-dashed border-border/50 p-6 text-center text-fg-muted">
                <span className="text-accent">{"// "}</span>
                Projects couldn&apos;t be loaded right now.{" "}
                <Link
                  href="/projects"
                  className="text-accent underline underline-offset-4"
                >
                  Try /projects
                </Link>
              </p>
            ) : (
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {cards.map((project, index) => {
                  const summary = plainText(
                    project.summary || project.description || "",
                  );
                  return (
                    <li key={project.slug} className="min-w-0">
                      <article className="group relative flex h-full flex-col gap-3 border border-accent/20 bg-surface-elevated/40 p-4 transition-colors hover:border-accent/60 hover:bg-surface-hovered/40">
                        <div className="flex items-center justify-between gap-2 text-ui text-fg-muted">
                          <span>{lineNumber(index + 1)}</span>
                          {project.language && (
                            <TechBadge name={project.language} size="sm" />
                          )}
                        </div>

                        <h3 className="break-words font-bold text-fg-base">
                          {/* stretched link: the whole card opens the project page */}
                          <Link
                            href={`/projects/${project.slug}`}
                            className="transition-colors after:absolute after:inset-0 group-hover:text-accent"
                          >
                            {project.name}
                          </Link>
                        </h3>

                        {summary && (
                          <p className="line-clamp-3 text-ui leading-6 text-fg-muted">
                            {summary}
                          </p>
                        )}

                        <div className="mt-auto flex items-center justify-between pt-1 text-ui">
                          <span className="inline-flex items-center gap-1.5 text-fg-muted group-hover:text-accent">
                            read <FiArrowRight aria-hidden />
                          </span>
                          {/* sits above the stretched link so it stays clickable */}
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.name} on GitHub`}
                            className="relative z-10 inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-accent"
                          >
                            GitHub <FiArrowUpRight aria-hidden />
                          </a>
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Neovim-style statusline */}
        <div className="flex items-stretch overflow-hidden border-t border-border/40 bg-surface-elevated text-ui">
          <span className="flex items-center bg-accent px-3 py-1.5 font-bold text-surface-base">
            NORMAL
          </span>
          <span className="flex items-center bg-surface-hovered px-3 py-1.5 text-fg-base">
            main
          </span>
          <span className="flex min-w-0 items-center truncate px-3 py-1.5 text-fg-muted">
            projects.ts
          </span>
          <span className="ml-auto hidden items-center bg-surface-hovered px-3 py-1.5 text-fg-muted sm:flex">
            utf-8
          </span>
          <span className="flex items-center bg-primary px-3 py-1.5 font-bold text-surface-base">
            {repoLabel}
          </span>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
