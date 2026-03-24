'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FiArrowLeft, FiSave } from 'react-icons/fi'

export default function NewPostPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState('')
  const [saving, setSaving] = useState(false)

  // Auto-generate slug from title
  const handleTitleChange = (value: string) => {
    setTitle(value)
    if (!slug) {
      setSlug(value
        .toLowerCase()
        .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
        .replace(/^-|-$/g, '')
      )
    }
  }

  const handleSave = async () => {
    if (!title.trim() || !slug.trim()) {
      alert('请填写标题和路径')
      return
    }

    setSaving(true)
    try {
      const res = await fetch('/api/wiki', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: slug.trim(),
          title: title.trim(),
          content,
          tags: tags.split(',').map(t => t.trim()).filter(Boolean),
        }),
      })

      if (res.ok) {
        router.push(`/wiki/${slug.trim()}`)
      } else {
        const data = await res.json()
        alert(data.error || '保存失败')
      }
    } catch {
      alert('保存失败')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link
        href="/wiki"
        className="inline-flex items-center gap-2 text-apple-gray-400 hover:text-apple-blue-500 transition-colors mb-8"
      >
        <FiArrowLeft className="w-4 h-4" />
        返回
      </Link>

      <h1 className="text-3xl font-bold text-apple-gray-600 dark:text-white mb-8">
        新建文章
      </h1>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-apple-gray-500 dark:text-apple-gray-300 mb-2">
            标题
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="文章标题"
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-apple-gray-500 dark:text-apple-gray-300 mb-2">
            路径 (slug)
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="article-url-slug"
            className="input-field font-mono"
          />
          <p className="text-xs text-apple-gray-400 mt-1">
            文章的 URL 路径，只能包含字母、数字、中文和连字符
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-apple-gray-500 dark:text-apple-gray-300 mb-2">
            标签
          </label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="标签1, 标签2, 标签3"
            className="input-field"
          />
          <p className="text-xs text-apple-gray-400 mt-1">
            多个标签用逗号分隔
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-apple-gray-500 dark:text-apple-gray-300 mb-2">
            内容 (Markdown)
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="使用 Markdown 语法编写内容..."
            className="input-field min-h-[400px] font-mono text-sm"
          />
        </div>

        <div className="flex items-center gap-4 pt-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-primary flex items-center gap-2 disabled:opacity-50"
          >
            <FiSave className="w-4 h-4" />
            {saving ? '保存中...' : '保存'}
          </button>
          <Link href="/wiki" className="btn-secondary">
            取消
          </Link>
        </div>
      </div>
    </div>
  )
}