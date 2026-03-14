import fs from 'fs';
import { SitemapStream, streamToPromise } from 'sitemap';

// Load JSON manually
const blogPosts = JSON.parse(
  fs.readFileSync('./src/app/data/blogPosts.json', 'utf-8')
);

const links = [
  { url: '/', changefreq: 'daily', priority: 1.0 },
  { url: '/about', changefreq: 'monthly', priority: 0.6 },
  { url: '/services', changefreq: 'weekly', priority: 0.8 },
  { url: '/blog', changefreq: 'weekly', priority: 0.7 },
  { url: '/contact', changefreq: 'monthly', priority: 0.5 },
  // City pages
  { url: '/chennai', changefreq: 'weekly', priority: 0.8 },
  { url: '/bengaluru', changefreq: 'weekly', priority: 0.8 },
  { url: '/hyderabad', changefreq: 'weekly', priority: 0.8 }
];

// Add blog posts dynamically
blogPosts.forEach(post => {
  links.push({
    url: `/blog/${post.id}`,
    changefreq: 'monthly',
    priority: 0.6
  });
});

const sitemap = new SitemapStream({ hostname: 'https://fiixup.vercel.app' });

streamToPromise(sitemap).then((data) => {
  fs.writeFileSync('./public/sitemap.xml', data.toString());
  console.log('✅ Sitemap generated at public/sitemap.xml');
});

links.forEach(link => sitemap.write(link));
sitemap.end();
