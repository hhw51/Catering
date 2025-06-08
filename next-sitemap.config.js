/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://www.foziaskitchen.com',
    generateRobotsTxt: true,
    changefreq: 'weekly',
    priority: 0.7,
    sitemapSize: 5000,
    exclude: [], // add private routes if any (e.g., /admin)
  };
  