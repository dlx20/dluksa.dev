import Cta from "@/components/Cta";
import ProjectsSection from "@/components/ProjectsSection";

import { getProjects } from "@/lib/github";

export default async function Home() {
  // A GitHub failure shouldn't take down the rest of the home page.
  const repos = await getProjects().catch((error) => {
    console.error("Failed to load projects:", error);
    return [];
  });

  return (
    <div className="w-full flex-1 flex flex-col ">
      <Cta></Cta>

      <main className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <ProjectsSection projects={repos} />
      </main>
    </div>
  );
}
