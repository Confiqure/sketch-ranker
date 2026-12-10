import type { GetServerSideProps } from 'next'
import { canonicalUrl } from '@/site.config'

/** /robots.txt: crawl everything but the API, and find the pages through the sitemap. */
export const robotsTxt = (): string =>
  [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${canonicalUrl('/sitemap.xml')}`,
    '',
  ].join('\n')

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', 'public, max-age=3600')
  res.end(robotsTxt())
  return { props: {} }
}

const Robots = () => null
export default Robots
