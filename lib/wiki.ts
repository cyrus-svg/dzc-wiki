import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const wikiDirectory = path.join(process.cwd(), 'content/wiki')

export interface Post {
  slug: string
  title: string
  date: string
  description?: string
  tags?: string[]
  content: string
}

export interface PostMeta {
  slug: string
  title: string
  date: string
  description?: string
  tags?: string[]
}

// 确保目录存在
function ensureDirectory() {
  if (!fs.existsSync(wikiDirectory)) {
    fs.mkdirSync(wikiDirectory, { recursive: true })
  }
}

// 获取所有文章
export function getAllPosts(): PostMeta[] {
  ensureDirectory()

  const files = fs.readdirSync(wikiDirectory)
  const posts = files
    .filter(file => file.endsWith('.mdx') || file.endsWith('.md'))
    .map(file => {
      const slug = file.replace(/\.mdx?$/, '')
      const post = getPostBySlug(slug)
      if (!post) return null
      const meta: PostMeta = { slug, title: post.title, date: post.date, description: post.description, tags: post.tags }
      return meta
    })
    .filter((post): post is PostMeta => post !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return posts
}

// 根据 slug 获取文章
export function getPostBySlug(slug: string): Post | null {
  ensureDirectory()

  const filePath = path.join(wikiDirectory, `${slug}.mdx`)
  const filePathMd = path.join(wikiDirectory, `${slug}.md`)

  let fullPath = ''
  if (fs.existsSync(filePath)) {
    fullPath = filePath
  } else if (fs.existsSync(filePathMd)) {
    fullPath = filePathMd
  } else {
    return null
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  return {
    slug,
    title: data.title || slug,
    date: data.date || new Date().toISOString(),
    description: data.description,
    tags: data.tags || [],
    content,
  }
}

// 创建新文章
export function createPost(slug: string, title: string, content: string, tags?: string[]): Post {
  ensureDirectory()

  const filePath = path.join(wikiDirectory, `${slug}.mdx`)
  const frontmatter = `---
title: "${title}"
date: "${new Date().toISOString()}"
${tags && tags.length > 0 ? `tags: [${tags.map(t => `"${t}"`).join(', ')}]` : ''}
---

`
  const fullContent = frontmatter + content
  fs.writeFileSync(filePath, fullContent, 'utf8')

  return {
    slug,
    title,
    date: new Date().toISOString(),
    tags: tags || [],
    content,
  }
}

// 更新文章
export function updatePost(slug: string, title: string, content: string, tags?: string[]): Post | null {
  ensureDirectory()

  const post = getPostBySlug(slug)
  if (!post) return null

  const filePath = path.join(wikiDirectory, `${slug}.mdx`)
  const frontmatter = `---
title: "${title}"
date: "${post.date}"
${tags && tags.length > 0 ? `tags: [${tags.map(t => `"${t}"`).join(', ')}]` : ''}
---

`
  const fullContent = frontmatter + content
  fs.writeFileSync(filePath, fullContent, 'utf8')

  return {
    slug,
    title,
    date: post.date,
    tags: tags || [],
    content,
  }
}

// 删除文章
export function deletePost(slug: string): boolean {
  const filePath = path.join(wikiDirectory, `${slug}.mdx`)
  const filePathMd = path.join(wikiDirectory, `${slug}.md`)

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath)
    return true
  }
  if (fs.existsSync(filePathMd)) {
    fs.unlinkSync(filePathMd)
    return true
  }
  return false
}

// 获取所有标签
export function getAllTags(): string[] {
  const posts = getAllPosts()
  const tags = new Set<string>()
  posts.forEach(post => {
    post.tags?.forEach(tag => tags.add(tag))
  })
  return Array.from(tags).sort()
}