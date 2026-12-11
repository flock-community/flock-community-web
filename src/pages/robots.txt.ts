// Production allows crawling and points to the sitemap; every other build disallows all.
import type { APIRoute } from 'astro';
import site from '../data/site.json';
import { production } from '../lib/env';

export const GET: APIRoute = () =>
  new Response(production ? `Sitemap: ${site.url}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n', {
    headers: { 'Content-Type': 'text/plain' },
  });
