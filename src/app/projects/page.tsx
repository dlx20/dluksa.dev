import TerminalSection from "@/components/TerminalSection";
import { getProjects } from "@/lib/github";
import ProjectGrid from "@/components/ProjectGrid";
import { Suspense } from "react";
import Search from "@/components/Search";
import ViewToggle, { toView } from "@/components/ViewToggle";
import { Metadata } from "next";

export const metadata: Metadata = {title: "projects"}

type SearchParams = Promise<{
  query?: string;
  view?: string;
}>;

const Page = (props: { searchParams: SearchParams }) => {
  return (
    <main className="w-full p-6">
      <div className="mx-auto w-full max-w-7xl">
        <TerminalSection label="exe" title={["All", "Projects"]} id="projects">
          <section className="flex items-center gap-4">
            {/* Search bar */}
            <Suspense>
              <Search />
            </Suspense>

            {/* Toggle layoout */}
            <Suspense>
              <ViewToggle searchParams={props.searchParams} />
            </Suspense>
          </section>

          {/* Load the projects */}
          <Suspense>
            <Projects searchParams={props.searchParams} />
          </Suspense>
        </TerminalSection>
      </div>
    </main>
  );
};

const Projects = async ({ searchParams }: { searchParams: SearchParams }) => {
  const { query = "", view } = await searchParams;
  const projects = await getProjects();

  return <ProjectGrid query={query} view={toView(view)} projects={projects} />;
};

export default Page;
