import Link from 'next/link'
import { FiArrowRight, FiBook, FiEdit3, FiUser, FiSparkles } from 'react-icons/fi'
import { getAllPosts } from '@/lib/wiki'
import { PostCard } from '@/components/wiki/PostCard'

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3)

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Hero Section */}
      <section className="text-center mb-20 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-apple-blue-500 text-sm mb-8">
          <FiSparkles className="w-4 h-4" />
          <span>个人知识库</span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-apple-gray-600 dark:text-white mb-6 tracking-tight leading-tight">
          Welcome to{' '}
          <span className="text-gradient">Dzc's Wiki</span>
        </h1>
        <p className="text-lg sm:text-xl text-apple-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          记录思考、整理知识、分享见解。<br className="hidden sm:block" />
          这里是个人成长的知识花园。
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/wiki" className="btn-primary flex items-center gap-2 text-base px-6 py-3">
            开始探索
            <FiArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/wiki/new" className="btn-secondary flex items-center gap-2 text-base px-6 py-3">
            <FiEdit3 className="w-4 h-4" />
            写点什么
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        <FeatureCard
          icon={<FiBook className="w-6 h-6" />}
          title="知识管理"
          description="结构化组织你的想法和笔记，让知识触手可及"
        />
        <FeatureCard
          icon={<FiEdit3 className="w-6 h-6" />}
          title="Markdown 写作"
          description="使用简洁的 Markdown 语法，专注于内容本身"
        />
        <FeatureCard
          icon={<FiUser className="w-6 h-6" />}
          title="个人空间"
          description="打造专属的知识体系，记录成长的足迹"
        />
      </section>

      {/* Recent Posts */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-apple-gray-600 dark:text-white tracking-tight">
            最近更新
          </h2>
          <Link href="/wiki" className="group flex items-center gap-1 text-sm text-apple-gray-500 hover:text-apple-blue-500 transition-colors">
            查看全部
            <FiArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.length > 0 ? (
            posts.map((post, index) => (
              <div key={post.slug} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <PostCard post={post} />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-16 glass-card">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-apple-blue-100 to-purple-100 dark:from-apple-blue-500/20 dark:to-purple-500/20 mx-auto mb-4 flex items-center justify-center">
                <FiBook className="w-8 h-8 text-apple-blue-500" />
              </div>
              <p className="text-apple-gray-400 mb-4">还没有文章</p>
              <Link href="/wiki/new" className="text-apple-blue-500 hover:underline font-medium">
                创建第一篇文章
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="glass-card p-6">
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-apple-blue-500 to-purple-500 flex items-center justify-center text-white mb-5 shadow-lg">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-apple-gray-600 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-apple-gray-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  )
}