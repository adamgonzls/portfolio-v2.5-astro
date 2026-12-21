import type { Post } from "../types/posts"

import { format, parseISO } from "date-fns"

export function sortPosts(posts: Post[]) {
  return posts.sort((a, b) => {
    const aDate = new Date(a.frontmatter.pubDate)
    const bDate = new Date(b.frontmatter.pubDate)

    return bDate.getTime() - aDate.getTime()
  })
}

export function getPublishedPosts(posts: Post[]) {
  return posts.filter((post) => !post.frontmatter.draft)
}

export function getBlogPosts(posts: Post[]) {
  return posts.filter((post) => post.frontmatter.contentType !== "case-study")
}

export function getCaseStudies(posts: Post[]) {
  return posts.filter((post) => post.frontmatter.contentType === "case-study")
}

export function readableDate(date: string) {
  return format(parseISO(date), "do MMM yyyy")
}

export function normalizeGitHubRepoName(name) {
  return name.replace(/-/g, " ").replace(/^./, (x) => x.toUpperCase())
}

export const getYearsOfExperience = () => {
  const startDate = new Date(2016, 2, 1)
  const today = new Date()

  let years = today.getFullYear() - startDate.getFullYear()

  if (
    today.getMonth() < startDate.getMonth() ||
    (today.getMonth() === startDate.getMonth() &&
      today.getDate() < startDate.getDate())
  ) {
    years--
  }

  return years
}
