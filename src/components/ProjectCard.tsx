import Link from "next/link";
import { FaRegFolder } from "react-icons/fa";
import { FiArrowUpRight, FiStar } from "react-icons/fi";
import Markdown from "react-markdown";
import type { ProjectSummary } from "@/lib/github";
import TechBadge from "./TechBadge";

type ProjectCardProps = { project: ProjectSummary; className?: string };

const ProjectCard = ({ project, className }: ProjectCardProps) => {
  const summary = project.summary || project.description;

  return (
    <div
      className={`${className} box group flex h-full flex-col gap-3 p-5`}
    >
      <div className="flex items-center gap-2">
        <FaRegFolder className="size-4 shrink-0 text-accent/60"/>
        <h3 className="flex-1 truncate font-bold text-subheading">
          {project.name}
        </h3>
        <div className="box px-1 text-ui flex items-center gap-2">
          <FiStar size={14} className="text-accent" />
          {project.stars}
        </div>
        {/* <FiArrowUpRight className="size-4 shrink-0 text-fg-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" /> */}
      </div>

      <div>
        {summary && (
          <div className="line-clamp-3 leading-6 [&_code]:text-accent text-ui">
            <Markdown disallowedElements={["a"]} unwrapDisallowed>
              {summary}
            </Markdown>
          </div>
        )}
      </div>

      <div className="mt-auto">
        {project.language && (
          <div className=" flex flex-wrap gap-2 ">
            <TechBadge name={project.language} size="sm" />
          </div>
        )}
      </div>

      <div className="text-smui">
        <span className="flex justify-between text-fg-base/60">
          <span className="flex gap-2">
            <span className="text-accent">d6ef787</span>
            <span>{`changed new project`}</span>
          </span>
          <span>{`15h ago`}</span>
        </span>
        <span className="flex justify-between text-fg-base/60">
          <span className="flex gap-2">
            <span className="text-accent">+138</span>
            <span className="text-primary">{`-465`}</span>
            <span className="text-fg-base/60">11 files</span>
          </span>
          <span>{`dluksa.dev0`}</span>
        </span>
      </div>

      <Link
        href={`/projects/${project.slug}`}
        className="flex justify-center items-center gap-2 box p-2 bg-accent/90 text-surface-base text-ui hover:bg-accent/80"
      >
        <span>View project</span>
        <FiArrowUpRight />
      </Link>
      <div className="flex justify-center gap-2 underline text-ui underline-offset-3 text-fg-base/60">
        <h4>Source</h4>
        <h4>Live Site</h4>
        <h4>Changelog</h4>
      </div>
    </div>
  );
};

export default ProjectCard;
