// generate-sitemap.js
// Runs automatically via "postbuild" in package.json on every Vercel deploy.
// Writes sitemap to BOTH:
//   → dist/sitemap.xml  (served live by Vercel at fiixup.in/sitemap.xml)
//   → public/sitemap.xml (used locally / dev)

import fs from 'fs';
import { SitemapStream, streamToPromise } from 'sitemap';

const HOSTNAME = 'https://fiixup.in'; // ← update when domain is live

// ── Load dynamic data ──────────────────────────────────────────────────────
const blogPosts = JSON.parse(
  fs.readFileSync('./src/app/data/blogPosts.json', 'utf-8')
);

// ── Service slugs — add new slugs here as you add services ────────────────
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

// ── City slugs — add new cities here as you expand ────────────────────────
const citySlugs = [
  'bengaluru',
  'chennai',
  'hyderabad',
  'mumbai',
];

// ── Static pages ───────────────────────────────────────────────────────────
const staticLinks = [
  { url: '/',         changefreq: 'daily',   priority: 1.0 },
  { url: '/about',    changefreq: 'monthly', priority: 0.7 },
  { url: '/services', changefreq: 'weekly',  priority: 0.9 },
  { url: '/blog',     changefreq: 'weekly',  priority: 0.7 },
  { url: '/contact',  changefreq: 'monthly', priority: 0.6 },
  { url: '/faq',      changefreq: 'monthly', priority: 0.6 },
];

// ── Service pages ──────────────────────────────────────────────────────────
const serviceLinks = serviceSlugs.map((slug) => ({
  url: `/services/${slug}`,
  changefreq: 'weekly',
  priority: 0.8,
}));

// ── City pages — both /bengaluru and /city/bengaluru ──────────────────────
const cityLinks = citySlugs.flatMap((slug) => [
  { url: `/${slug}`,      changefreq: 'weekly', priority: 0.9 },
  { url: `/city/${slug}`, changefreq: 'weekly', priority: 0.8 },
]);

// ── Blog post pages ────────────────────────────────────────────────────────
const blogLinks = blogPosts.map((post) => ({
  url: `/blog/${post.id}`,
  changefreq: 'monthly',
  priority: 0.6,
}));

// ── Combine all ────────────────────────────────────────────────────────────
const allLinks = [
  ...staticLinks,
  ...serviceLinks,
  ...cityLinks,
  ...blogLinks,
];

// ── Generate and write ─────────────────────────────────────────────────────
const sitemap = new SitemapStream({ hostname: HOSTNAME });

streamToPromise(sitemap).then((data) => {
  const xml = data.toString();

  // Always write to public/ (local dev + source)
  if (!fs.existsSync('./public')) fs.mkdirSync('./public');
  fs.writeFileSync('./public/sitemap.xml', xml);

  // Also write to dist/ so Vercel serves the latest version immediately
  // dist/ is created by Vite build before postbuild runs
  if (fs.existsSync('./dist')) {
    fs.writeFileSync('./dist/sitemap.xml', xml);
    console.log('✅ Sitemap written → dist/sitemap.xml (Vercel live)');
  }

  console.log('✅ Sitemap written → public/sitemap.xml (local)');
  console.log(`   📄 Static:   ${staticLinks.length} pages`);
  console.log(`   🔧 Services: ${serviceLinks.length} pages`);
  console.log(`   🏙️  Cities:  ${cityLinks.length} pages`);
  console.log(`   📝 Blog:     ${blogLinks.length} posts`);
  console.log(`   📊 Total:    ${allLinks.length} URLs`);
});

allLinks.forEach((link) => sitemap.write(link));
sitemap.end();
