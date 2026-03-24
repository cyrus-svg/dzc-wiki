import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-24 text-center">
      <div className="w-20 h-20 rounded-full bg-apple-gray-100 dark:bg-apple-gray-500/30 mx-auto mb-6 flex items-center justify-center">
        <span className="text-3xl">🔍</span>
      </div>
      <h1 className="text-3xl font-bold text-apple-gray-600 dark:text-white mb-4">
        页面未找到
      </h1>
      <p className="text-apple-gray-400 mb-8">
        你访问的页面不存在或已被删除
      </p>
      <Link href="/" className="btn-primary">
        返回首页
      </Link>
    </div>
  )
}