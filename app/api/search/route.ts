import { NextRequest, NextResponse } from 'next/server'
import { getAllPosts } from '@/lib/wiki'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('q')?.toLowerCase() || ''

  if (!query) {
    return NextResponse.json({ results: [] })
  }

  const posts = getAllPosts()

  const results = posts
    .filter(post => {
      const titleMatch = post.title.toLowerCase().includes(query)
      const descMatch = post.description?.toLowerCase().includes(query)
      const tagMatch = post.tags?.some(tag => tag.toLowerCase().includes(query))
      return titleMatch || descMatch || tagMatch
    })
    .slice(0, 10)
    .map(post => ({
      slug: post.slug,
      title: post.title,
      description: post.description,
    }))

  return NextResponse.json({ results })
}