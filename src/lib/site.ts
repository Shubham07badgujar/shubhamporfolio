/**
 * Absolute origin for share images, the sitemap and robots.txt.
 * Netlify sets `URL` to the site's primary address at build time.
 */
export const siteUrl = process.env.URL ?? "http://localhost:3000";
