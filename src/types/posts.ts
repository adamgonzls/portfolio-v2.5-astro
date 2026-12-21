export interface Post {
  frontmatter: Frontmatter
  url: string | undefined
}

export interface Frontmatter {
  layout: string
  featuredImage: {
    url: string
    alt: string
  }
  pageTitle: string
  description: string
  pubDate: string
  updatedDate: string | null
  draft: boolean
  contentType: ContentType
  organization: string | null
  tags: string[]
}

type ContentType = "article" | "case-study"
