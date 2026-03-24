import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-apple-gray-200/50 dark:border-apple-gray-500/20 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-apple-gray-400">
          <p>© {new Date().getFullYear()} Dzc's Wiki. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/wiki" className="hover:text-apple-blue-500 transition-colors">
              Wiki
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-apple-blue-500 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}