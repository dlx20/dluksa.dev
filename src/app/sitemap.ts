import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { getProjects } from "@/lib/github";

const STATIC_ROUTES = ["", "/projects"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route)=>({
        url: `${SITE_URL}${route}`,
        changeFrequency: "weekly",
        priority: route === "" ? 1 : 0.8,
    }));

    const projects = await getProjects().catch((error)=> {
        console.error("sitemap: failed to load projects", error);
        return [];
    })

    const projectEntries: MetadataRoute.Sitemap = projects.map((project)=>({
        url: `${SITE_URL}/projects/${encodeURIComponent(project.slug)}`,
        changeFrequency: "monthly",
        priority: 0.6,
        lastModified: new Date(project.pushedAt)
    }));
    return [...staticEntries, ...projectEntries]
}