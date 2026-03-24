'use client'

import { useEffect, useState } from 'react'

interface TableOfContentsProps {
  content: string
}

interface TOCItem {
  id: string
  text: string
  level: number
}

export function TableOfContents({ content }: TableOfContentsProps) {
  const [headings, setHeadings] = useState<TOCItem[]>([])
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    // Extract headings from content
    const lines = content.split('\n')
    const items: TOCItem[] = []
    lines.forEach((line, index) => {
      const match = line.match(/^(#{1,3})\s+(.+)$/)
      if (match) {
        const level = match[1].length
        const text = match[2]
        const id = `heading-${index}`
        items.push({ id, text, level })
      }
    })
    setHeadings(items)
  }, [content])

  useEffect(() => {
    // Set up intersection observer for scroll tracking
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-20% 0% -35% 0%' }
    )

    headings.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <nav>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-apple-gray-400 mb-4">
        目录
      </h4>
      <ul className="space-y-1 border-l border-apple-gray-200 dark:border-apple-gray-500/30">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={`block text-sm py-1.5 px-3 -ml-px border-l-2 transition-all ${
                heading.level === 3 ? 'pl-6' : 'pl-3'
              } ${
                activeId === heading.id
                  ? 'text-apple-blue-500 border-apple-blue-500 bg-apple-blue-50/50 dark:bg-apple-blue-500/10'
                  : 'text-apple-gray-400 border-transparent hover:text-apple-gray-600 dark:hover:text-white hover:border-apple-gray-300'
              }`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}