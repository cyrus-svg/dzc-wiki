import { notFound } from 'next/navigation'
import Link from 'next/link'
import { FiArrowLeft, FiEdit2, FiCalendar } from 'react-icons/fi'
import { getPostBySlug, getAllPosts } from '@/lib/wiki'
import { TableOfContents } from '@/components/wiki/TableOfContents'
import { TagList } from '@/components/wiki/TagList'
import DeleteButton from './DeleteButton'

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)
  if (!post) return { title: 'Not Found' }

  return {
    title: post.title,
    description: post.description,
  }
}

export default function WikiPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Back Button */}
      <Link
        href="/wiki"
        className="inline-flex items-center gap-2 text-apple-gray-400 hover:text-apple-blue-500 transition-colors mb-8 group"
      >
        <FiArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        返回列表
      </Link>

      <div className="flex gap-10">
        {/* Main Content */}
        <article className="flex-1 min-w-0">
          {/* Header */}
          <header className="glass-card p-8 mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-apple-gray-600 dark:text-white mb-4 tracking-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-apple-gray-400 mb-4">
              <span className="flex items-center gap-1.5">
                <FiCalendar className="w-4 h-4" />
                {new Date(post.date).toLocaleDateString('zh-CN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>

            {post.tags && post.tags.length > 0 && (
              <TagList tags={post.tags} />
            )}
          </header>

          {/* Content */}
          <div className="glass-card p-8">
            <div
              className="prose-wiki"
              dangerouslySetInnerHTML={{ __html: formatContent(post.content) }}
            />
          </div>

          {/* Actions */}
          <div className="mt-8 flex items-center gap-4">
            <Link
              href={`/wiki/${post.slug}/edit`}
              className="btn-secondary flex items-center gap-2"
            >
              <FiEdit2 className="w-4 h-4" />
              编辑
            </Link>
            <DeleteButton slug={post.slug} />
          </div>
        </article>

        {/* Sidebar - Table of Contents */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24 glass-card p-5">
            <TableOfContents content={post.content} />
          </div>
        </aside>
      </div>
    </div>
  )
}

// Simple markdown to HTML converter (for demo, use a proper library in production)
function formatContent(content: string): string {
  let html = content
    // Headers
    .replace(/^### (.+)$/gm, '<h3 id="$1">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 id="$1">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 id="$1">$1</h1>')
    // Bold and italic
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // Code blocks
    .replace(/```(\w+)?\n([\s\S]+?)```/g, '<pre><code>$2</code></pre>')
    // Inline code
    .replace(/`(.+?)`/g, '<code>$1</code>')
    // Links
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    // Lists
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
    // Paragraphs
    .replace(/\n\n/g, '</p><p>')
    // Wrap in paragraph
    .replace(/^(.+)$/gm, '<p>$1</p>')

  return html
}