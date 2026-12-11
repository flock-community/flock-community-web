// Content collections: one folder of markdown files per collection under src/content.
// Front matter is validated by the schemas below; the markdown body (if any) is rendered
// with `renderMarkdown` (src/lib/markdown.ts).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// ids are the file names without extension, e.g. "2022-05-19-flock-day"
const folder = (name: string) =>
  glob({ pattern: '*.md', base: `./src/content/${name}`, generateId: ({ entry }) => entry.replace(/\.md$/, '') });

// strictObject: unknown (e.g. misspelled) front matter fields fail the build

/** ISO date string, e.g. "2024-06-06" */
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}/);
const platforms = z.array(z.enum(['meetup', 'linkedin', 'medium'])).default([]);

/** Case pages: /cases/<id> */
const cases = defineCollection({
  loader: folder('cases'),
  schema: z.strictObject({
    title: z.string(),
    order: z.number(),
    intro: z.string(),
    summary: z.string().optional(),
    color: z.string().optional(),
    thumbnail: z.string(),
    background: z.string(),
    technologies: z.array(z.string()).default([]),
    video: z.string().optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    ogImage: z.string().optional(),
  }),
});

/** Client + featured case cards on /netwerk; the body is the client description */
const clientCases = defineCollection({
  loader: folder('client-cases'),
  schema: z.strictObject({
    name: z.string(),
    order: z.number(),
    logo: z.string(),
    caseImage: z.string(),
    /** id of an entry in `cases` */
    case: z.string(),
  }),
});

/** Carousel slides on /flock-community-days and /flock-hack-days */
const daySlides = defineCollection({
  loader: folder('day-slides'),
  schema: z.strictObject({
    title: z.string(),
    series: z.enum(['community-days', 'hack-days']),
    order: z.number(),
    text: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    youtube: z.string().optional(),
  }),
});

/** Past editions on /flock-community-days and /flock-hack-days */
const editions = defineCollection({
  loader: folder('editions'),
  schema: z.strictObject({
    title: z.string(),
    series: z.enum(['community-days', 'hack-days']),
    order: z.number(),
    date: isoDate,
    hosts: z.array(z.string()).default([]),
    link: z.string().optional(),
    platforms,
  }),
});

/** Upcoming events on /events */
const events = defineCollection({
  loader: folder('events'),
  schema: z.strictObject({
    title: z.string(),
    order: z.number(),
    date: isoDate,
    label: z.string().optional(),
    image: z.string().optional(),
    host: z.string().optional(),
    summary: z.string().optional(),
    link: z.string().optional(),
    platforms,
  }),
});

/** "Deel jij dezelfde passie?" / "Achter de schermen" carousels */
const gallery = defineCollection({
  loader: folder('gallery'),
  schema: z.strictObject({
    title: z.string(),
    order: z.number(),
    image: z.string(),
    imageAlt: z.string().optional(),
    text: z.string(),
  }),
});

/** Client and partner logos */
const organisations = defineCollection({
  loader: folder('organisations'),
  schema: z.strictObject({
    name: z.string(),
    kind: z.enum(['client', 'partner']),
    order: z.number(),
    logo: z.string(),
    url: z.string(),
  }),
});

/** Team members and blog authors; `team: true` shows them in the hero team faces */
const people = defineCollection({
  loader: folder('people'),
  schema: z.strictObject({
    name: z.string(),
    order: z.number(),
    photo: z.string(),
    team: z.boolean().default(false),
  }),
});

/** Blog posts (external links) */
const posts = defineCollection({
  loader: folder('posts'),
  schema: z.strictObject({
    title: z.string(),
    date: isoDate,
    category: z.enum(['persoonlijk', 'technisch']),
    image: z.string(),
    imageAlt: z.string().optional(),
    summary: z.string().optional(),
    /** shown on the homepage "blog" card */
    excerpt: z.string().optional(),
    url: z.string(),
    platforms,
    /** ids of entries in `people` */
    authors: z.array(z.string()).default([]),
  }),
});

/** Speakers on /netwerk; the body is the bio shown in the pop-up */
const speakers = defineCollection({
  loader: folder('speakers'),
  schema: z.strictObject({
    name: z.string(),
    order: z.number(),
    company: z.string(),
    role: z.string(),
    photo: z.string(),
    popupPhoto: z.string(),
    talk: z.string(),
    talkUrl: z.string(),
    talkImage: z.string().optional(),
  }),
});

/** Flock. TV */
const videos = defineCollection({
  loader: folder('videos'),
  schema: z.strictObject({
    title: z.string(),
    date: isoDate,
    duration: z.string().optional(),
    youtube: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = { cases, clientCases, daySlides, editions, events, gallery, organisations, people, posts, speakers, videos };
