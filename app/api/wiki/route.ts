import { NextRequest, NextResponse } from 'next/server'
import { createPost, getAllPosts } from '@/lib/wiki'

export async function GET() {
  const posts = getAllPosts()
  return NextResponse.json({ posts })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { slug, title, content, tags } = body

    if (!slug || !title) {
      return NextResponse.json({ error: '缺少必要字段' }, { status: 400 })
    }

    // Check if slug already exists
    const existing = getAllPosts().find(p => p.slug === slug)
    if (existing) {
      return NextResponse.json({ error: '该路径已存在' }, { status: 400 })
    }

    const post = createPost(slug, title, content || '', tags)
    return NextResponse.json({ post })
  } catch (error) {
    console.error('Create post error:', error)
    return NextResponse.json({ error: '创建失败' }, { status: 500 })
  }
}