'use client'

import { FiTag } from 'react-icons/fi'

interface TagListProps {
  tags: string[]
  onClick?: (tag: string) => void
  activeTag?: string
}

export function TagList({ tags, onClick, activeTag }: TagListProps) {
  if (tags.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onClick?.(tag)}
          className={`tag flex items-center gap-1 ${
            activeTag === tag ? 'bg-apple-blue-500 text-white dark:bg-apple-blue-500' : ''
          }`}
        >
          <FiTag className="w-3 h-3" />
          {tag}
        </button>
      ))}
    </div>
  )
}