// generate-sitemap.js
// Runs automatically after every build via "postbuild" in package.json
// Add a new service to services data → sitemap updates automatically
// Add a new city to cities data → sitemap updates automatically
// Add a new blog post → sitemap updates automatically

import fs from 'fs';
import { SitemapStream, streamToPromise } from 'sitemap';

const HOSTNAME = 'https://fiixup.in'; // ← update when domain is finalised

// ── Load dynamic data ──────────────────────────────────────────────────────
const blogPosts = JSON.parse(
  fs.readFileSync('./src/app/data/blogPosts.json', 'utf-8')
);

// Service slugs — kept in sync with services.ts
// Add a new slug here whenever you add a service to services.ts
const serviceSlugs = [
  'car-general-repair',
  'car-brake-service',
  'car-oil-change',
  'car-engine-diagnostics',
  'car-ac-service',
  'car-battery-electrical',
  'bike-general-service',
  'bike-engine-repair',
  'bike-electrical-repair',
  'bike-brake-clutch',
  'bike-parts-replacement',
  'bike-regular-maintenance',
];

// City slugs — add new cities here as you expand
const citySlugs = [
  'bengaluru',
  'chennai',
  'hyderabad',
  'mumbai',
];

// ── Static pages ───────────────────────────────────────────────────────────
const staticLinks = [
  { url: '/',        changefreq: 'daily',   priority: 1.0 },
  { url: '/about',   changefreq: 'monthly', priority: 0.7 },
  { url: '/services',changefreq: 'weekly',  priority: 0.9 },
  { url: '/blog',    changefreq: 'weekly',  priority: 0.7 },
  { url: '/contact', changefreq: 'monthly', priority: 0.6 },
  { url: '/faq',     changefreq: 'monthly', priority: 0.6 },
];

// ── Dynamic: service detail pages ─────────────────────────────────────────
const serviceLinks = serviceSlugs.map((slug) => ({
  url: `/services/${slug}`,
  changefreq: 'weekly',
  priority: 0.8,
}));

// ── Dynamic: city pages (both /city/slug and /slug) ───────────────────────
const cityLinks = citySlugs.flatMap((slug) => [
  { url: `/${slug}`,       changefreq: 'weekly', priority: 0.9 },
  { url: `/city/${slug}`,  changefreq: 'weekly', priority: 0.8 },
]);

// ── Dynamic: blog post pages ───────────────────────────────────────────────
const blogLinks = blogPosts.map((post) => ({
  url: `/blog/${post.id}`,
  changefreq: 'monthly',
  priority: 0.6,
}));

// ── Combine all links ──────────────────────────────────────────────────────
const allLinks = [
  ...staticLinks,
  ...serviceLinks,
  ...cityLinks,
  ...blogLinks,
];

// ── Generate sitemap ───────────────────────────────────────────────────────
const sitemap = new SitemapStream({ hostname: HOSTNAME });

streamToPromise(sitemap).then((data) => {
  fs.writeFileSync('./public/sitemap.xml', data.toString());
  console.log(`✅ Sitemap generated → public/sitemap.xml`);
  console.log(`   📄 Static pages:  ${staticLinks.length}`);
  console.log(`   🔧 Service pages: ${serviceLinks.length}`);
  console.log(`   🏙️  City pages:   ${cityLinks.length}`);
  console.log(`   📝 Blog posts:    ${blogLinks.length}`);
  console.log(`   📊 Total URLs:    ${allLinks.length}`);
});

allLinks.forEach((link) => sitemap.write(link));
sitemap.end();
