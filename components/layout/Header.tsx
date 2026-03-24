'use client'

import Link from 'next/link'
import { useTheme } from 'next-themes'
import { FiSun, FiMoon, FiSearch } from 'react-icons/fi'
import { useState } from 'react'
import { SearchModal } from '@/components/wiki/SearchModal'

export function Header() {
  const { theme, setTheme } = useTheme()
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 glass-nav">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="logo">
              <span className="text-white font-bold text-sm">D</span>
            </div>
            <span className="font-semibold text-apple-gray-600 dark:text-white group-hover:text-apple-blue-500 transition-colors">
              Dzc's Wiki
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {/* Search Button */}
            <button
              onClick={() => setSearchOpen(true)}
              className="search-box flex items-center gap-2 text-apple-gray-400"
            >
              <FiSearch className="w-4 h-4" />
              <span className="text-sm hidden sm:inline">搜索</span>
              <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-xs rounded bg-apple-gray-200/50 dark:bg-apple-gray-500/30">
                ⌘K
              </kbd>
            </button>

            {/* Navigation Links */}
            <Link href="/wiki" className="nav-link">
              Wiki
            </Link>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2.5 rounded-full bg-apple-gray-100/50 dark:bg-apple-gray-500/20 hover:bg-apple-gray-200/50 dark:hover:bg-apple-gray-500/30 transition-all"
              aria-label="切换主题"
            >
              {theme === 'dark' ? (
                <FiSun className="w-5 h-5 text-yellow-400" />
              ) : (
                <FiMoon className="w-5 h-5 text-apple-gray-500" />
              )}
            </button>
          </div>
        </nav>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}