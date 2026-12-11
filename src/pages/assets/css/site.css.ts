// /assets/css/site.css — all partials in src/styles, bundled (see src/lib/css-bundle.ts)
import type { APIRoute } from 'astro';
import { bundleCss } from '../../../lib/css-bundle';

export const GET: APIRoute = () => new Response(bundleCss(), { headers: { 'Content-Type': 'text/css' } });
