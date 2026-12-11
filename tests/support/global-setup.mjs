// Build the site before every test run so the candidate server always serves a fresh _site.
import { execSync } from 'node:child_process';

export default function globalSetup() {
  if (process.env.SKIP_BUILD) return;
  execSync('npx @11ty/eleventy --quiet', { stdio: 'inherit' });
}
