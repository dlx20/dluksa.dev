import Link from "next/link";
import { FaRegFolder } from "react-icons/fa";
import { FiArrowUpRight, FiStar } from "react-icons/fi";
import Markdown from "react-markdown";
import type { ProjectSummary } from "@/lib/github";
import TechBadge from "./TechBadge";

type ProjectCardProps = {project: ProjectSummary, className?: string}

const ProjectCard = ({ project, className }: ProjectCardProps) => {
  const summary = project.summary || project.description;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`${className} box group flex h-full flex-col gap-3 p-4 transition-colors hover:border-accent/40 hover:bg-surface-hovered/40`}
    >
      <div className="flex items-center gap-2">
        <FaRegFolder className="size-4 shrink-0 text-accent/60 transition-colors group-hover:text-accent" />
        <h3 className="flex-1 truncate font-bold text-subheading transition-colors group-hover:text-accent">
          {project.name}
        </h3>
        <div className="box p-0.5 px-1 flex items-center gap-3">
          <FiStar />
          {project.stars}
        </div>
        {/* <FiArrowUpRight className="size-4 shrink-0 text-fg-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" /> */}
      </div>

      {summary && (
        <div className="line-clamp-3 text-body leading-6 text-fg-muted [&_code]:text-accent [&_p]:text-fg-muted">
          <Markdown disallowedElements={["a"]} unwrapDisallowed>
            {summary}
          </Markdown>
        </div>
      )}

      {project.language && (
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          <TechBadge name={project.language} size="sm" />
        </div>
      )}

      <div>
        
      </div>
    </Link>
  );
};

export default ProjectCard;
