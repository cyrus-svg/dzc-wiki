import Link from 'next/link'
import { FiPlus, FiGrid } from 'react-icons/fi'
import { getAllPosts, getAllTags } from '@/lib/wiki'
import { PostCard } from '@/components/wiki/PostCard'
import { TagList } from '@/components/wiki/TagList'

export default function WikiPage({
  searchParams,
}: {
  searchParams: { tag?: string }
}) {
  const allPosts = getAllPosts()
  const allTags = getAllTags()
  const activeTag = searchParams.tag

  const posts = activeTag
    ? allPosts.filter((post) => post.tags?.includes(activeTag))
    : allPosts

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-apple-gray-600 dark:text-white mb-1 tracking-tight">
            Wiki
          </h1>
          <p className="text-apple-gray-400">
            共 {posts.length} 篇文章
          </p>
        </div>
        <Link href="/wiki/new" className="btn-primary flex items-center gap-2 self-start">
          <FiPlus className="w-4 h-4" />
          新建文章
        </Link>
      </div>

      {/* Tags Filter */}
      {allTags.length > 0 && (
        <div className="mb-8 p-4 glass-card inline-block">
          <TagList tags={allTags} activeTag={activeTag} />
        </div>
      )}

      {/* Posts Grid */}
      {posts.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <div key={post.slug} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
              <PostCard post={post} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass-card">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-apple-gray-100 to-apple-gray-200 dark:from-apple-gray-500/30 dark:to-apple-gray-500/50 mx-auto mb-6 flex items-center justify-center">
            <FiGrid className="w-10 h-10 text-apple-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-apple-gray-600 dark:text-white mb-2">
            还没有文章
          </h3>
          <p className="text-apple-gray-400 mb-6">
            {activeTag ? '该标签下暂无文章' : '开始创建你的第一篇文章吧'}
          </p>
          {!activeTag && (
            <Link href="/wiki/new" className="btn-primary">
              创建文章
            </Link>
          )}
        </div>
      )}
    </div>
  )
}