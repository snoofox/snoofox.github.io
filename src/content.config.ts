import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(["Systems & AI", "Frontend & Libraries", "Apps, Web & Bots"]),
    tools: z.array(z.string()),
    featured: z.boolean().default(false),
    order: z.number(),
    year: z.string(),
    image: z.string().optional(),
    repo: z.url().optional(),
    live: z.url().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    description: z.string().optional(),
    style: z.enum(["fill", "border"]).default("fill"),
  }),
});

export const collections = { projects, blog };
