import Cta from "@/components/Cta";
import PageSection from "@/components/PageSection";
import ProjectCard from "@/components/ProjectCard";
import ProjectGrid from "@/components/ProjectGrid";

import {
  fetchRepoReadme,
  fetchStarCount,
  getProjects,
  ProjectSummary,
} from "@/lib/github";

export default async function Home() {
  // A GitHub failure shouldn't take down the rest of the home page.
  const repos = await getProjects().catch((error) => {
    console.error("Failed to load projects:", error);
    return [];
  });
  const stars = await fetchStarCount("dluksa.dev");
  console.log(stars);
  const readme = fetchRepoReadme("dluksa.dev");
  console.log(readme);

  return (
    <main className="w-full flex-1 flex flex-col items-center ">
      {/* Hero/CTA */}
      <PageSection className2="max-w-full">
        <Cta />
      </PageSection>

      {/* <ProjectGrid /> */}
      <PageSection className="flex justify-center bg-surface-elevated" className2="flex flex-col gap-10">
        <div className="flex flex-col">
          <span className="text-fg-muted/60">~/dluksa.dev $ ls projects/</span>
          <h1 className="font-bold text-5xl text-fg-base">Projects</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid-rows-auto gap-2 flex-wrap">
          {repos.map((repo) => (
            <ProjectCard
              className="bg-surface-base/60"
              key={repo.name}
              project={repo}
            />
          ))}
        </div>
      </PageSection>

      <div className="w-full h-200">Tools section</div>
    </main>
  );
}
