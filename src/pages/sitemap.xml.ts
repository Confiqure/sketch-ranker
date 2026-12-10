import type { GetServerSideProps } from 'next'
import { INDEXED_ROUTES, canonicalUrl } from '@/site.config'

/**
 * /sitemap.xml, built from INDEXED_ROUTES so the list of public pages lives in one place
 * (site.config.ts) and each URL matches the page's own canonical tag. No `lastmod`: these
 * pages change with every vote, so any date would be a guess, and crawlers learn to
 * ignore a sitemap whose dates are guesses.
 */
export const sitemapXml = (): string =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...INDEXED_ROUTES.map((path) => `  <url><loc>${canonicalUrl(path)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader('Content-Type', 'application/xml; charset=utf-8')
  res.setHeader('Cache-Control', 'public, max-age=3600')
  res.end(sitemapXml())
  return { props: {} }
}

const Sitemap = () => null
export default Sitemap
