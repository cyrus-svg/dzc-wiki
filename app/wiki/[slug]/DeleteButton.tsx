'use client'

import { useRouter } from 'next/navigation'
import { FiTrash2 } from 'react-icons/fi'

interface DeleteButtonProps {
  slug: string
}

export default function DeleteButton({ slug }: DeleteButtonProps) {
  const router = useRouter()

  const handleDelete = async () => {
    if (!confirm('确定要删除这篇文章吗？此操作不可撤销。')) {
      return
    }

    try {
      const res = await fetch(`/api/wiki/${slug}`, {
        method: 'DELETE',
      })

      if (res.ok) {
        router.push('/wiki')
        router.refresh()
      } else {
        alert('删除失败')
      }
    } catch {
      alert('删除失败')
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
    >
      <FiTrash2 className="w-4 h-4" />
      删除
    </button>
  )
}