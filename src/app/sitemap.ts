import type { MetadataRoute } from 'next'
import { getAllArticles, getAllBlogPosts } from '@/lib/articles'

const base = 'https://ceodev.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const staticPaths = [
    '',
    '/about',
    '/story',
    '/portfolio-ventures',
    '/learn',
    '/blog',
    '/contact',
    '/services',
    '/services/web-development',
    '/services/consulting',
    '/services/business-strategy',
    '/services/training',
    '/services/custom-development',
  ]

  const articlePaths = Object.keys(getAllArticles()).map((slug) => `/learn/${slug}`)
  const blogPaths = Object.keys(getAllBlogPosts()).map((slug) => `/blog/${slug}`)

  return [...staticPaths, ...articlePaths, ...blogPaths].map((path) => ({
    url: `${base}${path || '/'}`,
    lastModified,
  }))
}
