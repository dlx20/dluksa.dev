"use client";

import { ProjectSummary } from "@/lib/github";
import ProjectCard from "./ProjectCard";
import type { View } from "./ViewToggle";

type ProjectGridProps = {
  project: ProjectSummary[];
  view?: View;
  query?: string;
};

export default function ProjectGrid({
  view = "grid",
  project,
  query = "",
}: ProjectGridProps) {
  const q = query.toLowerCase();
  const filteredProjects = project.filter(
    (data) =>
    [data.name, data.summary, data.language ?? "", ...data.topics].some(
      (field) => field.toLowerCase().includes(q)
    )
  );



  if (filteredProjects.length === 0) {
    return (
      <p>
        {
          project.length === 0
          ? "No project to show yet."
          : `No projects match ${query}.`
        }
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      <div
        className={`grid grid-cols-1 gap-4 ${view === "grid" ? "sm:grid-cols-2 md:grid-cols-3" : ""}`}
      >
        {filteredProjects.map((_project) => (
          <ProjectCard key={_project.slug} project={_project} />
        ))}
      </div>
    </div>
  );
}
