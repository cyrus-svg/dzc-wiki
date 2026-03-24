import type { Metadata } from 'next'
import './globals.css'
import { Providers } from '@/components/layout/Providers'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: "Dzc's Wiki",
    template: "%s | Dzc's Wiki"
  },
  description: '个人知识库与思考记录',
  keywords: ['wiki', '个人博客', '知识管理'],
  authors: [{ name: 'Dzc' }],
  creator: 'Dzc',
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: "Dzc's Wiki",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <Providers>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}