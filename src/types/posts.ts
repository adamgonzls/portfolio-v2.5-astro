export interface Post {
  frontmatter: Frontmatter
  url: string | undefined
}

export interface Frontmatter {
  featuredImage: {
    url: string
    alt: string
  }
  pageTitle: string
  pubDate: string
  description: string
  updatedDate?: string
  draft: boolean
  contentType?: ContentType
  organization?: string
  tags: string[]
  layout: string
}

type ContentType = "article" | "case-study"
