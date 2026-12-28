import type { Plugin } from 'vite';

/**
 * Adds search and link-preview metadata to every page at build time, plus
 * sitemap.xml and robots.txt. Titles and descriptions come from each page's own
 * <title> and <meta name="description">, so they are only written once.
 *
 * robots.txt is only read at a domain's root, so on github.io it has no effect;
 * it starts working once the site is on its own domain.
 */
export function seo({ siteUrl, pages, unlisted }: { siteUrl: string; pages: string[]; unlisted: string[] }): Plugin {
  const urlOf = (page: string) => siteUrl + (page === 'index.html' ? '' : page);

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'GLS Services',
    url: siteUrl,
    logo: `${siteUrl}assets/images/logo/gls-logo-full.png`,
    email: 'contact@glsserv.com',
    telephone: '+971526085036',
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: 'Tiffany Towers, Room 508, Jumeirah Lakes Towers',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: 'LV-30-B, Hamriyah Free Zone, Phase II',
        addressLocality: 'Sharjah',
        addressCountry: 'AE',
      },
    ],
    sameAs: ['https://www.linkedin.com/company/glsserv'],
  };

  return {
    name: 'gls-seo',
    apply: 'build',
    transformIndexHtml(html, ctx) {
      const page = ctx.path.replace(/^\//, '');
      // Already HTML-escaped in the source, so these go back in as they are.
      const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? 'GLS Services';
      const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
      const tags = [
        `<link rel="canonical" href="${urlOf(page)}" />`,
        '<meta property="og:type" content="website" />',
        '<meta property="og:site_name" content="GLS Services" />',
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${description}" />`,
        `<meta property="og:url" content="${urlOf(page)}" />`,
        `<meta property="og:image" content="${siteUrl}assets/images/share.jpg" />`,
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        '<meta name="twitter:card" content="summary_large_image" />',
      ];
      if (page === 'index.html') {
        tags.push(`<script type="application/ld+json">${JSON.stringify(organization)}</script>`);
      }
      return html.replace('</head>', `${tags.join('\n')}\n</head>`);
    },
    generateBundle() {
      const urls = pages.filter((page) => !unlisted.includes(page)).map((page) => `  <url><loc>${urlOf(page)}</loc></url>`).join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
      });
    },
  };
}
