import Link from "next/link";
import { FaRegFolder } from "react-icons/fa";
import {
  FiArrowUpRight,
  FiCode,
  FiGitCommit,
  FiGlobe,
  FiStar,
} from "react-icons/fi";
import Markdown from "react-markdown";
import type { ProjectSummary } from "@/lib/github";
import TechBadge from "./TechBadge";
import TimeAgo from "./TimeAgo";

type ProjectCardProps = { project: ProjectSummary; className?: string };
const iconLink =
  "grid size-10 place-items-center text-fg-muted transition-colors hover:text-accent";

const ProjectCard = ({ project, className }: ProjectCardProps) => {
  const summary = project.summary || project.description;
  const tags = project.topics.length
    ? project.topics.slice(0, 4)
    : project.language
      ? [project.language]
      : [];
  const commit = project.commit;

  return (
    <article
      className={`${className ?? ""} box group flex h-full flex-col gap-4 p-6 transition-colors hover:border-accent/60`}
    >
      <div className="flex items-center gap-2">
        <FaRegFolder className="size-4 shrink-0 text-accent/60" />
        <h3 className="flex-1 truncate font-bold text-subheading">
          {project.name}
        </h3>
        <div
          className="box flex items-center gap-1.5 px-2 text-ui"
          title="GitHub stars"
        >
          <FiStar size={14} className="text-accent" aria-hidden />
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
      {tags.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-2">
          {tags.map((tag) => (
            <TechBadge key={tag} name={tag} size="sm" />
          ))}
        </div>
      )}

      {commit && (
        <div className="flex flex-col gap-1 border-t border-dashed border-fg-muted/25 pt-3 text-smui">
          <span className="flex gap-2">
            <span className="text-accent">{commit.sha}</span>
            <span className="flex-1 truncate">{commit.message}</span>
            {commit.date && (
              <TimeAgo date={commit.date} className="text-fg-muted" />
            )}
          </span>
          <span className="flex gap-2 text-fg-muted">
            <span className="text-accent">+{commit.additions}</span>
            <span className="text-danger">-{commit.deletions}</span>
            <span className="flex-1">
              {commit.files} {commit.files === 1 ? "file" : "files"}
            </span>
            <span>on {commit.branch}</span>
          </span>
        </div>
      )}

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
    </article>
  );
};

export default ProjectCard;
