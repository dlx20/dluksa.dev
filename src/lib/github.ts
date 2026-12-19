// Fetch GitHub repositories

import { cache } from "react";
import { formatReadme, getReadmeSummary } from "./readme";
const requireUsername = () => { if (!USERNAME) throw new Error("GITHUB_USERNAME is not set"); return USERNAME; };

const TOKEN = process.env.GITHUB_ACCESS_TOKEN;
const USERNAME = process.env.GITHUB_USERNAME;

export type Project = {
  name: string;
  slug: string;
  url: string;
  readme: string;
  summary: string;
  description: string | null;
  language: string | null;
  topics: string[];
  homepage: string | null;
  stars: number;
  pushedAt: string;
  commit: LatestCommit | null;
};

// Card-sized project data, without the full README (safe to send to the client)
export type ProjectSummary = Omit<Project, "readme">;

// repo types
type GithubRepo = {
  name: string;
  full_name: string;
  html_url: string;
  homepage: string | null;
  default_branch: string;
  description: string | null;
  language: string | null;
  languages_url: string;
  topics?: string[];
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};

export type LatestCommit = {
  sha: string;
  message: string;
  date: string;
  additions: number;
  deletions: number;
  files: number;
  branch: string;
};
// project types
const toProject = (
  repo: GithubRepo,
  rawReadme = "",
  commit: LatestCommit | null,
): Project => {
  const readme = formatReadme(rawReadme, repo.full_name, repo.default_branch);

  return {
    slug: repo.name,
    name: repo.name,
    url: repo.html_url,
    readme,
    summary: getReadmeSummary(readme),
    description: repo.description,
    language: repo.language,
    topics: repo.topics ?? [],
    homepage: repo.homepage || null,
    stars: repo.stargazers_count,
    pushedAt: repo.pushed_at,
    commit,
  };
};

// Request data
const request = async ({
  url,
  headers = {},
  responseType = "json",
}: {
  url: string;
  headers?: Record<string, string>;
  responseType?: "json" | "text";
}) => {
  try {
    const res = await fetch(url, {
      headers: {
        ...(TOKEN && { Authorization: `Bearer ${TOKEN}` }),
        "User-Agent": "ddev-portfolio",
        ...headers,
      },
      next: { revalidate: 3600 },
    });
    if (!res.ok) {
      throw new Error(`Request Failed ${res.status} ${res.statusText}`);
    }
    return responseType === "text" ? await res.text() : await res.json();
  } catch (error) {
    console.log("API request failed:", error);
    throw error;
  }
};

// Fetch Json data from url
const fetchJson = async <T>(url: string): Promise<T> => {
  return await request({ url });
};

// fetch repos
const fetchGithubRepos = async (): Promise<GithubRepo[]> => {
  if (!USERNAME) {
    throw new Error("Username not found!");
  }

  const repos = await request({
    url: `https://api.github.com/users/${encodeURIComponent(USERNAME)}/repos?per_page=100&sort=pushed`,
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });

  return repos as GithubRepo[];
};

// fetch readme
export const fetchRepoReadme = cache(
  async (repoName: string): Promise<string | null> => {
    if (!USERNAME) {
      throw new Error("Username not found!");
    }
    try {
      const readme = await request({
        url: `https://api.github.com/repos/${encodeURIComponent(USERNAME)}/${encodeURIComponent(repoName)}/readme`,
        headers: {
          Accept: "application/vnd.github.raw+json",
        },
        responseType: "text",
      });

      return readme;
    } catch (error) {
      console.error(`Failed to fetch README for ${repoName}:`, error);
      return null;
    }
  },
);

// fetch stargazers
type githubCommit = {
  sha: string;
  commit: { message: string; author: { date: string } | null };
  stats?: { additions: number; deletions: number };
  files?: unknown[];
};

export const fetchLatestCommit = cache(
  async (repoName: string, branch: string): Promise<LatestCommit | null> => {
    if (!USERNAME) throw new Error("Username not found");
    const baseUrl = `https://api.github.com/repos/${encodeURIComponent(USERNAME)}/${encodeURIComponent(repoName)}`;
    try {
      const [head] = await fetchJson<{ sha: string }[]>(
        `${baseUrl}/commits?sha=${encodeURIComponent(branch)}&per_page=1`,
      );
      if (!head) return null;

      const commit = await fetchJson<githubCommit>(
        `${baseUrl}/commits/${head.sha}`,
      );

      return {
        sha: commit.sha.slice(0, 7),
        message: commit.commit.message.split("\n")[0],
        date: commit.commit.author?.date ?? "",
        additions: commit.stats?.additions ?? 0,
        deletions: commit.stats?.deletions ?? 0,
        files: commit.files?.length ?? 0,
        branch,
      };
    } catch (error) {
      console.error(`Failed to fetch latest commit for ${repoName}: `, error);
      return null;
    }
  },
);

export const getLanguages = async (
  url: string,
): Promise<Record<string, number>> => {
  return await fetchJson<Record<string, number>>(url);
};

export const getProjects = cache(async (): Promise<Project[]> => {
  const repos = (await fetchGithubRepos()).filter(
    (repo) => !repo.fork && !repo.archived,
  );

  return Promise.all(
    repos.map(async (repo) => {
      const [readme, commit] = await Promise.all([
        fetchRepoReadme(repo.name),
        fetchLatestCommit(repo.name, repo.default_branch),
      ]);
      return toProject(repo, readme ?? "", commit);
    }),
  );
});

export const getProject = async (
  slug: string,
): Promise<Project | undefined> => {
  const projects = await getProjects();
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return undefined;
  return { ...project };
};
