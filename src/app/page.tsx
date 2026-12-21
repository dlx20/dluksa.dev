import Cta from "@/components/Cta";
import PageSection from "@/components/PageSection";
import ProjectCard from "@/components/ProjectCard";
import Link from "next/link";
import { getProjects } from "@/lib/github";
import ContactForm from "@/components/ContactForm";
import clsx from "clsx";

export default async function Home() {
  // A GitHub failure shouldn't take down the rest of the home page.
  const repos = await getProjects().catch((error) => {
    console.error("Failed to load projects:", error);
    return [];
  });

  const featured = [...repos]
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))
    .slice(0, 3);

  return (
    <main className="w-full flex-1 flex flex-col items-center ">
      {/* Hero/CTA */}
      <PageSection className2="max-w-full">
        <Cta />
      </PageSection>

      {/* <ProjectGrid /> */}
      <PageSection
        className="flex justify-center bg-surface-elevated px-6 py-16 md:p-20"
        className2="flex flex-col gap-10"
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-fg-muted">
              ~/dluksa.dev $ ls projects/ --sort=updated
            </span>
            <h2 className="font-bold text-5xl text-fg-base">Projects</h2>
          </div>
          <div className="flex max-w-md flex-col items-start gap-3 md:items-end md:text-right">
            <p className="text-fg-muted">
              Things I build and use. Each card pulls its stack, stars and
              latest commit live from GitHub.
            </p>
            <Link
              href="/projects"
              className="border-b border-accent/40 text-accent hover:border-accent"
            >
              All projects ({repos.length}) -&gt;
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((repo) => (
            <ProjectCard
              className="bg-surface-base/60"
              key={repo.name}
              project={repo}
            />
          ))}
        </div>
      </PageSection>

      <PageSection className="py-16" className2="p-2">
        <ContactForm className={clsx('flex flex-col gap-2')}>

        </ContactForm>
      </PageSection>
    </main>
  );
}
