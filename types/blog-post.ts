export interface BlogPostSection {
  title: string
  table?: { headers: string[]; rows: string[][] }
  paragraphs: string[]
}

export interface BlogPost {
  id: string
  slug: string
  category: string
  title: string
  excerpt: string
  status: 'planned' | 'published'
  readingTime?: string
  publishedAt?: string
  updatedAt?: string
  seoTitle?: string
  tags?: string[]
  contactTitle?: string
  contactText?: string
  cover?: {
    src: string
    alt: string
    caption: string
    provider?: string
    author: string
    source: string
    license: string
    licenseUrl: string
  }
  sources?: { label: string; url: string }[]
  sections?: BlogPostSection[]
}
