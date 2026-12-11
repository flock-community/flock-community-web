// SITE_ENV=production builds the public site. Any other build (local, branch previews) is
// kept out of search engines: noindex on every page, robots.txt disallows all, no CNAME/sitemap.
export default {
  production: process.env.SITE_ENV === 'production',
};
