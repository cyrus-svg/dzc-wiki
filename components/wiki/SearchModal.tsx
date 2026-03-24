'use client'

import { useState, useEffect, useCallback } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'
import Link from 'next/link'

interface SearchResult {
  slug: string
  title: string
  description?: string
}

interface SearchModalProps {
  open: boolean
  onClose: () => void
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])

  const search = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults([])
      return
    }

    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`)
      const data = await res.json()
      setResults(data.results || [])
    } catch {
      setResults([])
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => search(query), 200)
    return () => clearTimeout(timer)
  }, [query, search])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
      }
      if (e.key === 'Escape' && open) {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50" onClick={onClose}>
      <div className="absolute inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-md" />
      <div
        className="absolute top-[20%] left-1/2 -translate-x-1/2 w-full max-w-xl px-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="glass-card overflow-hidden animate-slide-up shadow-2xl">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-apple-gray-200/50 dark:border-apple-gray-500/20">
            <FiSearch className="w-5 h-5 text-apple-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索文章..."
              className="flex-1 bg-transparent outline-none text-apple-gray-600 dark:text-white placeholder:text-apple-gray-400 text-base"
              autoFocus
            />
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-apple-gray-200/50 dark:hover:bg-apple-gray-500/30 transition-colors"
            >
              <FiX className="w-4 h-4 text-apple-gray-400" />
            </button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {results.length > 0 ? (
              <ul>
                {results.map((result) => (
                  <li key={result.slug}>
                    <Link
                      href={`/wiki/${result.slug}`}
                      onClick={onClose}
                      className="block px-5 py-3.5 hover:bg-apple-blue-50 dark:hover:bg-apple-blue-500/10 transition-colors"
                    >
                      <div className="font-medium text-apple-gray-600 dark:text-white">
                        {result.title}
                      </div>
                      {result.description && (
                        <div className="text-sm text-apple-gray-400 mt-1 line-clamp-1">
                          {result.description}
                        </div>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : query ? (
              <div className="px-5 py-10 text-center text-apple-gray-400">
                没有找到相关结果
              </div>
            ) : (
              <div className="px-5 py-10 text-center text-apple-gray-400">
                输入关键词开始搜索
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}