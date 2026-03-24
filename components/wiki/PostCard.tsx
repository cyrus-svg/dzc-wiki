import Link from 'next/link'
import { FiCalendar, FiTag, FiArrowRight } from 'react-icons/fi'
import type { PostMeta } from '@/lib/wiki'

interface PostCardProps {
  post: PostMeta
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/wiki/${post.slug}`} className="block h-full">
      <article className="glass-card p-6 h-full flex flex-col group">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-apple-gray-600 dark:text-white mb-3 line-clamp-2 group-hover:text-apple-blue-500 transition-colors">
            {post.title}
          </h3>
          {post.description && (
            <p className="text-apple-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">
              {post.description}
            </p>
          )}
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-apple-gray-200/50 dark:border-apple-gray-500/20">
          <div className="flex items-center gap-3 text-xs text-apple-gray-400">
            <span className="flex items-center gap-1">
              <FiCalendar className="w-3 h-3" />
              {new Date(post.date).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })}
            </span>
            {post.tags && post.tags.length > 0 && (
              <span className="flex items-center gap-1">
                <FiTag className="w-3 h-3" />
                {post.tags[0]}
              </span>
            )}
          </div>
          <FiArrowRight className="w-4 h-4 text-apple-gray-300 group-hover:text-apple-blue-500 group-hover:translate-x-1 transition-all" />
        </div>
      </article>
    </Link>
  )
}