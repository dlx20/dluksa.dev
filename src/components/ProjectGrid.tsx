
import type { ProjectSummary } from "@/lib/github";
import ProjectCard from "./ProjectCard";
import type { View } from "./ViewToggle";

type ProjectGridProps = {
  projects: ProjectSummary[];
  view?: View;
  query?: string;
};

export default function ProjectGrid({
  view = "grid",
  projects,
  query = "",
}: ProjectGridProps) {
  const q = query.toLowerCase();
  const filteredProjects = projects.filter(
    (project) =>
    [project.name, project.summary, project.language ?? "", ...project.topics].some(
      (field) => field.toLowerCase().includes(q)
    )
  );



  if (filteredProjects.length === 0) {
    return (
      <p>
        {
          projects.length === 0
          ? "No project to show yet."
          : `No projects match ${query}.`
        }
      </p>
    );
  }

  return (
      <div
        className={`grid grid-cols-1 gap-4 ${view === "grid" ? "sm:grid-cols-2 md:grid-cols-3" : ""}`}
      >
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
  );
}
